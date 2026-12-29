/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 79,
  "slug": "79-self-publication",
  "folder": "docs/plans/79-self-publication",
  "kind": "issue",
  "title": "The framework's modules on a release",
  "issueTitle": "The framework's own modules built and published by its latest release",
  "function": "The framework's four modules, its three plugins and its version catalog, are built and published by `build-logic`, the unpublished conventions of this repository. Its releases therefore skip the checks that every library's release passes. This work moves the four onto the framework's latest release, taken from Maven Central as a library takes it. `build-logic` keeps what no release gives a Gradle plugin module, and the publication of `markers-core`. The published files and the API reference are compared with today's, and no version moves: the next release of the framework is the first that its own plugin publishes. It is a unit of the roadmap after 1.0.0 (#65) and ends #56. What it waited for is there: #23 and SpartanLaboratories/.github#36 have landed, and the publishing plugin on Maven Central takes both kinds of module since `1.1.0` (#78).",
  "status": "building",
  "sized": "2026-12-29T05:14:10Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-79-self-publication",
  "baseline": {
    "ref": "main",
    "sha": "48a134c26cb0b14f8b602146de48d198f99f23e4",
    "date": "2026-12-28"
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
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 2,
      "top": "Version catalog",
      "status": "built",
      "board": "docs/dashboards/version-catalog/index.html"
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-29T12:38:22Z",
    "updated": "2026-12-29T14:46:50Z",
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
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-29T12:26:23Z"
    },
    "stages": [
      {
        "id": "version",
        "name": "The release in use",
        "state": "done",
        "rows": [
          "release-in-use"
        ],
        "brief": "This build takes release 1.2.0 of the framework, the newest on Maven Central, in a commit of its own ahead of the rest.",
        "kind": "work",
        "ref": "plan.md#version",
        "started": "2026-12-29T08:10:22Z",
        "finished": "2026-12-29T08:14:33Z",
        "report": "This repository's build now takes release 1.2.0 of the framework, in place of 1.0.0, through the one version the root settings name. The full build passes, and so do the nested-build tests run for the two modules the release builds, test-harness and acceptance-tests."
      },
      {
        "id": "declared-sets",
        "name": "The test sets in one place",
        "state": "done",
        "rows": [
          "test-sets",
          "convention-tests"
        ],
        "brief": "One function of build-logic names a module's test sets, and both test modules use it.",
        "kind": "work",
        "steps": [
          {
            "id": "function",
            "name": "function",
            "state": "done",
            "finished": "2026-12-29T08:16:48Z"
          },
          {
            "id": "modules",
            "name": "modules",
            "state": "done",
            "finished": "2026-12-29T08:16:53Z"
          },
          {
            "id": "sample",
            "name": "sample",
            "state": "done",
            "finished": "2026-12-29T08:49:16Z"
          }
        ],
        "ref": "plan.md#declared-sets",
        "started": "2026-12-29T08:14:33Z",
        "finished": "2026-12-29T08:49:17Z",
        "report": "One function, declareTestSets, now names a module's test sets on top of the framework's JVM library plugin: a named set fails when it has no test, and test runs the named sets that start no nested build. test-harness and acceptance-tests use it in place of their repeated statements. The Kotlin sample takes the framework from the release this build runs on, and a new test shows that a named set without a test fails. The full build and the nested-build tests that exercise the change pass."
      },
      {
        "id": "test-repository",
        "name": "The test repository",
        "state": "done",
        "rows": [
          "publication-convention",
          "convention-tests"
        ],
        "brief": "A convention of its own gives each of the five published modules the repository the tests read.",
        "kind": "work",
        "steps": [
          {
            "id": "convention",
            "name": "convention",
            "state": "done",
            "finished": "2026-12-29T08:53:30Z"
          },
          {
            "id": "modules",
            "name": "modules",
            "state": "done",
            "finished": "2026-12-29T08:54:56Z"
          },
          {
            "id": "samples",
            "name": "samples",
            "state": "done",
            "finished": "2026-12-29T09:05:40Z"
          }
        ],
        "ref": "plan.md#test-repository",
        "started": "2026-12-29T08:49:17Z",
        "finished": "2026-12-29T09:05:49Z",
        "report": "The test repository that the tests read published files from, and the rule that leaves a publication made only there unsigned, are now a convention of their own, buildframework.test-repository. All five published modules apply it after the convention that publishes them, and buildframework.publication no longer adds it. The sample of two publishing modules is now two multiplatform libraries. The full build and the nested-build tests that exercise the change pass."
      },
      {
        "id": "four-modules",
        "name": "The four modules",
        "state": "done",
        "rows": [
          "release-in-use",
          "plugin-modules",
          "catalog-module",
          "plugin-module-convention",
          "publication-convention",
          "test-sets",
          "convention-tests"
        ],
        "brief": "The release builds, checks and publishes the four modules, and build-logic keeps what no release gives them.",
        "kind": "work",
        "steps": [
          {
            "id": "root",
            "name": "root",
            "state": "done",
            "finished": "2026-12-29T09:08:10Z"
          },
          {
            "id": "conventions",
            "name": "conventions",
            "state": "done",
            "finished": "2026-12-29T09:08:31Z"
          },
          {
            "id": "scripts",
            "name": "scripts",
            "state": "done",
            "finished": "2026-12-29T09:10:30Z"
          },
          {
            "id": "tests",
            "name": "tests",
            "state": "done",
            "finished": "2026-12-29T09:12:28Z"
          },
          {
            "id": "sample",
            "name": "sample",
            "state": "done",
            "finished": "2026-12-29T09:36:18Z"
          }
        ],
        "ref": "plan.md#four-modules",
        "started": "2026-12-29T09:05:49Z",
        "finished": "2026-12-29T09:36:18Z",
        "report": "The framework's latest release, 1.2.0, now builds, checks and publishes build-base, build-jvm-library, build-publishing and build-catalog. The repository's own conventions keep what no release gives them: the compile-only standard library, SAM conversions compiled to classes, the nested-build settings and the test repository. The publication convention serves the multiplatform library alone, and the unpublished Kotlin convention is gone. The generated POMs of the four modules and their plugin markers are unchanged."
      },
      {
        "id": "two-lines",
        "name": "The two version lines",
        "state": "done",
        "rows": [
          "release-beside-upload"
        ],
        "brief": "A test of this repository's own build shows that a release of either line beside a mere upload of the other is refused.",
        "kind": "work",
        "steps": [
          {
            "id": "copier",
            "name": "copier",
            "state": "done",
            "finished": "2026-12-29T09:37:58Z"
          },
          {
            "id": "test",
            "name": "test",
            "state": "done",
            "finished": "2026-12-29T09:40:34Z"
          }
        ],
        "ref": "plan.md#two-lines",
        "started": "2026-12-29T09:36:18Z",
        "finished": "2026-12-29T09:40:34Z",
        "report": "A test on a copy of this repository's own build files shows that both version lines are guarded in one build. A release of the four framework modules beside a mere upload of markers-core is refused and names markers-core alone. The reverse is refused and names each of the four. A release of everything passes and releases exactly the five published modules. All three builds are dry runs, and a refused build runs no task. A module published later fails the test until it is added."
      },
      {
        "id": "prose",
        "name": "The guide and the records",
        "state": "done",
        "rows": [
          "contributors-guide"
        ],
        "brief": "The contributors' guide, the changelog and the older records say which modules the release builds.",
        "kind": "work",
        "steps": [
          {
            "id": "guide",
            "name": "guide",
            "state": "done",
            "finished": "2026-12-29T09:41:50Z"
          },
          {
            "id": "changelog",
            "name": "changelog",
            "state": "done",
            "finished": "2026-12-29T09:41:50Z"
          },
          {
            "id": "marks",
            "name": "marks",
            "state": "done",
            "finished": "2026-12-29T09:43:59Z"
          }
        ],
        "ref": "plan.md#prose",
        "started": "2026-12-29T09:40:34Z",
        "finished": "2026-12-29T09:43:59Z",
        "report": "The contributors' guide says which modules the latest release builds, checks and publishes, and what the repository's own conventions still give. The changelog names the change. The older design documents and records carry dated marks where this change corrects, meets or closes what they say. One mark, on the release process's file check, waits for the rehearsal of the release."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "published-files",
          "convention-tests",
          "contributors-guide",
          "release-beside-upload"
        ],
        "brief": "The build, the nested-build sets, the published files against today's, the release's rehearsal and faults put in on purpose show that the change does what it promises.",
        "kind": "check",
        "steps": [
          {
            "id": "sets",
            "name": "sets",
            "state": "done",
            "finished": "2026-12-29T10:00:31Z"
          },
          {
            "id": "files",
            "name": "files",
            "state": "done",
            "finished": "2026-12-29T10:02:15Z"
          },
          {
            "id": "rehearsal",
            "name": "rehearsal",
            "state": "done",
            "finished": "2026-12-29T10:02:53Z"
          },
          {
            "id": "faults",
            "name": "faults",
            "state": "done",
            "finished": "2026-12-29T10:12:11Z"
          }
        ],
        "started": "2026-12-29T09:43:59Z",
        "finished": "2026-12-29T10:12:11Z",
        "report": "The build and the nested-build sets pass, with no test failed or skipped. The published files are those of before but for one comment in the style sheet of four javadoc jars, and the API reference differs in that style sheet alone. The release's rehearsal passes the release process's file check with no error; it warns that these versions are already on Maven Central. Fifteen faults put in on purpose were each caught and undone. Row convention-tests: passed (build-logic 224, test-harness integration 59 and nonfunctional 34). Row published-files: passed (41 files, 4 differ by that comment alone; 78 reference pages the same). Row release-beside-upload: passed, 4 of 4 tests of RepositoryReleaseIntegrationTest, and 2 of them fail when the guard is removed; no check that runs with the ordinary build catches that removal. Row contributors-guide: the last mark, on the release process's file check, is written in commit 21ac13e.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-29T14:46:50Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T05:14:10Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T05:14:10Z",
          "ended": "2026-12-29T07:09:54Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-29T05:14:10Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T07:09:54Z",
          "ended": "2026-12-29T08:07:52Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T08:06:53Z"
          },
          "detail": "consequences.md records that the published files stay the same but for a comment in four javadoc jars, that #56 closes, that the first upload through the framework's own plugin waits for its next release, and that a change to the framework reaches the six modules only with the release that holds it.",
          "plan": {
            "state": "writing",
            "since": "2026-12-29T07:09:54Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T07:09:54Z",
                "finished": "2026-12-29T07:23:22Z",
                "report": "The plan is drafted, with its edits to existing files as diffs that apply to the code in the order of its units."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T07:23:22Z",
                "finished": "2026-12-29T07:56:59Z",
                "report": "The check found the design sound, proved in trial builds what the draft had not tried, the test of the two version lines among it, and corrected wording, comments and marks in place.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T07:56:59Z",
                "finished": "2026-12-29T08:06:53Z",
                "report": "consequences.md records that the published files stay the same but for a comment in four javadoc jars, that #56 closes, that the first upload through the framework's own plugin waits for its next release, and that a change to the framework reaches the six modules only with the release that holds it."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T08:06:53Z",
                "finished": "2026-12-29T08:07:52Z",
                "report": "The plan stands with no open question: seven stages take the build to release 1.2.0 and the four modules onto its plugins."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T08:07:52Z",
          "ended": "2026-12-29T08:10:22Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T08:07:52Z"
          },
          "detail": "The plan stands with no open question: seven stages take the build to release 1.2.0 and the four modules onto its plugins.",
          "branch": "feat/issue-79-self-publication"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T08:10:22Z",
          "ended": "2026-12-29T10:13:06Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T10:12:11Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The build and the nested-build sets pass, with no test failed or skipped. The published files are those of before but for one comment in the style sheet of four javadoc jars, and the API reference differs in that style sheet alone. The release's rehearsal passes the release process's file check with no error; it warns that these versions are already on Maven Central. Fifteen faults put in on purpose were each caught and undone. Row convention-tests: passed (build-logic 224, test-harness integration 59 and nonfunctional 34). Row published-files: passed (41 files, 4 differ by that comment alone; 78 reference pages the same). Row release-beside-upload: passed, 4 of 4 tests of RepositoryReleaseIntegrationTest, and 2 of them fail when the guard is removed; no check that runs with the ordinary build catches that removal. Row contributors-guide: the last mark, on the release process's file check, is written in commit 21ac13e.",
          "stages": [
            {
              "id": "version",
              "name": "The release in use",
              "state": "done",
              "rows": [
                "release-in-use"
              ],
              "brief": "This build takes release 1.2.0 of the framework, the newest on Maven Central, in a commit of its own ahead of the rest.",
              "kind": "work",
              "ref": "plan.md#version",
              "started": "2026-12-29T08:10:22Z",
              "finished": "2026-12-29T08:14:33Z",
              "report": "This repository's build now takes release 1.2.0 of the framework, in place of 1.0.0, through the one version the root settings name. The full build passes, and so do the nested-build tests run for the two modules the release builds, test-harness and acceptance-tests."
            },
            {
              "id": "declared-sets",
              "name": "The test sets in one place",
              "state": "done",
              "rows": [
                "test-sets",
                "convention-tests"
              ],
              "brief": "One function of build-logic names a module's test sets, and both test modules use it.",
              "kind": "work",
              "steps": [
                {
                  "id": "function",
                  "name": "function",
                  "state": "done",
                  "finished": "2026-12-29T08:16:48Z"
                },
                {
                  "id": "modules",
                  "name": "modules",
                  "state": "done",
                  "finished": "2026-12-29T08:16:53Z"
                },
                {
                  "id": "sample",
                  "name": "sample",
                  "state": "done",
                  "finished": "2026-12-29T08:49:16Z"
                }
              ],
              "ref": "plan.md#declared-sets",
              "started": "2026-12-29T08:14:33Z",
              "finished": "2026-12-29T08:49:17Z",
              "report": "One function, declareTestSets, now names a module's test sets on top of the framework's JVM library plugin: a named set fails when it has no test, and test runs the named sets that start no nested build. test-harness and acceptance-tests use it in place of their repeated statements. The Kotlin sample takes the framework from the release this build runs on, and a new test shows that a named set without a test fails. The full build and the nested-build tests that exercise the change pass."
            },
            {
              "id": "test-repository",
              "name": "The test repository",
              "state": "done",
              "rows": [
                "publication-convention",
                "convention-tests"
              ],
              "brief": "A convention of its own gives each of the five published modules the repository the tests read.",
              "kind": "work",
              "steps": [
                {
                  "id": "convention",
                  "name": "convention",
                  "state": "done",
                  "finished": "2026-12-29T08:53:30Z"
                },
                {
                  "id": "modules",
                  "name": "modules",
                  "state": "done",
                  "finished": "2026-12-29T08:54:56Z"
                },
                {
                  "id": "samples",
                  "name": "samples",
                  "state": "done",
                  "finished": "2026-12-29T09:05:40Z"
                }
              ],
              "ref": "plan.md#test-repository",
              "started": "2026-12-29T08:49:17Z",
              "finished": "2026-12-29T09:05:49Z",
              "report": "The test repository that the tests read published files from, and the rule that leaves a publication made only there unsigned, are now a convention of their own, buildframework.test-repository. All five published modules apply it after the convention that publishes them, and buildframework.publication no longer adds it. The sample of two publishing modules is now two multiplatform libraries. The full build and the nested-build tests that exercise the change pass."
            },
            {
              "id": "four-modules",
              "name": "The four modules",
              "state": "done",
              "rows": [
                "release-in-use",
                "plugin-modules",
                "catalog-module",
                "plugin-module-convention",
                "publication-convention",
                "test-sets",
                "convention-tests"
              ],
              "brief": "The release builds, checks and publishes the four modules, and build-logic keeps what no release gives them.",
              "kind": "work",
              "steps": [
                {
                  "id": "root",
                  "name": "root",
                  "state": "done",
                  "finished": "2026-12-29T09:08:10Z"
                },
                {
                  "id": "conventions",
                  "name": "conventions",
                  "state": "done",
                  "finished": "2026-12-29T09:08:31Z"
                },
                {
                  "id": "scripts",
                  "name": "scripts",
                  "state": "done",
                  "finished": "2026-12-29T09:10:30Z"
                },
                {
                  "id": "tests",
                  "name": "tests",
                  "state": "done",
                  "finished": "2026-12-29T09:12:28Z"
                },
                {
                  "id": "sample",
                  "name": "sample",
                  "state": "done",
                  "finished": "2026-12-29T09:36:18Z"
                }
              ],
              "ref": "plan.md#four-modules",
              "started": "2026-12-29T09:05:49Z",
              "finished": "2026-12-29T09:36:18Z",
              "report": "The framework's latest release, 1.2.0, now builds, checks and publishes build-base, build-jvm-library, build-publishing and build-catalog. The repository's own conventions keep what no release gives them: the compile-only standard library, SAM conversions compiled to classes, the nested-build settings and the test repository. The publication convention serves the multiplatform library alone, and the unpublished Kotlin convention is gone. The generated POMs of the four modules and their plugin markers are unchanged."
            },
            {
              "id": "two-lines",
              "name": "The two version lines",
              "state": "done",
              "rows": [
                "release-beside-upload"
              ],
              "brief": "A test of this repository's own build shows that a release of either line beside a mere upload of the other is refused.",
              "kind": "work",
              "steps": [
                {
                  "id": "copier",
                  "name": "copier",
                  "state": "done",
                  "finished": "2026-12-29T09:37:58Z"
                },
                {
                  "id": "test",
                  "name": "test",
                  "state": "done",
                  "finished": "2026-12-29T09:40:34Z"
                }
              ],
              "ref": "plan.md#two-lines",
              "started": "2026-12-29T09:36:18Z",
              "finished": "2026-12-29T09:40:34Z",
              "report": "A test on a copy of this repository's own build files shows that both version lines are guarded in one build. A release of the four framework modules beside a mere upload of markers-core is refused and names markers-core alone. The reverse is refused and names each of the four. A release of everything passes and releases exactly the five published modules. All three builds are dry runs, and a refused build runs no task. A module published later fails the test until it is added."
            },
            {
              "id": "prose",
              "name": "The guide and the records",
              "state": "done",
              "rows": [
                "contributors-guide"
              ],
              "brief": "The contributors' guide, the changelog and the older records say which modules the release builds.",
              "kind": "work",
              "steps": [
                {
                  "id": "guide",
                  "name": "guide",
                  "state": "done",
                  "finished": "2026-12-29T09:41:50Z"
                },
                {
                  "id": "changelog",
                  "name": "changelog",
                  "state": "done",
                  "finished": "2026-12-29T09:41:50Z"
                },
                {
                  "id": "marks",
                  "name": "marks",
                  "state": "done",
                  "finished": "2026-12-29T09:43:59Z"
                }
              ],
              "ref": "plan.md#prose",
              "started": "2026-12-29T09:40:34Z",
              "finished": "2026-12-29T09:43:59Z",
              "report": "The contributors' guide says which modules the latest release builds, checks and publishes, and what the repository's own conventions still give. The changelog names the change. The older design documents and records carry dated marks where this change corrects, meets or closes what they say. One mark, on the release process's file check, waits for the rehearsal of the release."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "published-files",
                "convention-tests",
                "contributors-guide",
                "release-beside-upload"
              ],
              "brief": "The build, the nested-build sets, the published files against today's, the release's rehearsal and faults put in on purpose show that the change does what it promises.",
              "kind": "check",
              "steps": [
                {
                  "id": "sets",
                  "name": "sets",
                  "state": "done",
                  "finished": "2026-12-29T10:00:31Z"
                },
                {
                  "id": "files",
                  "name": "files",
                  "state": "done",
                  "finished": "2026-12-29T10:02:15Z"
                },
                {
                  "id": "rehearsal",
                  "name": "rehearsal",
                  "state": "done",
                  "finished": "2026-12-29T10:02:53Z"
                },
                {
                  "id": "faults",
                  "name": "faults",
                  "state": "done",
                  "finished": "2026-12-29T10:12:11Z"
                }
              ],
              "started": "2026-12-29T09:43:59Z",
              "finished": "2026-12-29T10:12:11Z",
              "report": "The build and the nested-build sets pass, with no test failed or skipped. The published files are those of before but for one comment in the style sheet of four javadoc jars, and the API reference differs in that style sheet alone. The release's rehearsal passes the release process's file check with no error; it warns that these versions are already on Maven Central. Fifteen faults put in on purpose were each caught and undone. Row convention-tests: passed (build-logic 224, test-harness integration 59 and nonfunctional 34). Row published-files: passed (41 files, 4 differ by that comment alone; 78 reference pages the same). Row release-beside-upload: passed, 4 of 4 tests of RepositoryReleaseIntegrationTest, and 2 of them fail when the guard is removed; no check that runs with the ordinary build catches that removal. Row contributors-guide: the last mark, on the release process's file check, is written in commit 21ac13e.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T10:13:06Z",
          "ended": "2026-12-29T10:37:12Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T10:13:06Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T10:37:12Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on six findings: all on the tests, none on the code. Four are minor, each a missing check: the footer that `themeDokka()` gives the API reference, the text of `RepositoryBuild.DOKKA_FOOTER`, the line that gives the catalog module its standard library, and a call of `declareTestSets` in the gating set. The fifth is that no nested build applies `buildframework.test-sets`, the convention `markers-core` still uses, so the plan's claim that no check is lost does not hold. These five touch four Rows: the catalog module, the publication convention, the test sets and the tests that hold the conventions. The sixth is that `RepositoryBuildFilesComponentTest` of `test-harness`, the test of a support class, works on real files. The run declines it, because the test follows this repository's pattern: twelve of the fifteen component test classes of `test-harness` do the same. The run reports that all 1497 tests of the change pass, with none skipped. The plan is corrected and the fixes are made side by side, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-29T12:06:18Z",
          "ended": "2026-12-29T12:26:23Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T12:06:18Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T12:26:23Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on one finding, on the plan's text and not on the code. The code is right, and the check of the test sets finds nothing. The plan says that the change of the four modules can be taken back alone when a release publishes one of them wrongly. That no longer applies cleanly, since the fixes after Quality Review 1 changed two of the tests that came with it. The plan is to say what goes with it. The two Rows named, the three plugin modules and the version catalog module, stay built as they are. The run reports that all 1519 tests of the change pass, with none skipped. The plan alone is corrected, with no stage of fixes, then comes Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-29T12:35:57Z",
          "ended": "2026-12-29T12:38:22Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T12:35:57Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-29",
              "at": "2026-12-29T12:38:22Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "note": "Approved, with no finding left. The way back that the plan now gives holds against the commits: when a release publishes one of the four modules wrongly, their change is reverted and two gating tests go back with it. The Row on the release in use holds that statement and stays as planned. Nothing but the plan changed since Quality Review 2, so its test results stand, and the Tests Tab keeps them under that review. The run reports that all 1519 tests of the change pass, with none skipped, and that the whole build passes at this head."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T10:37:12Z",
          "ended": "2026-12-29T12:06:18Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T12:06:18Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The nested build is built as the plan has it: the harness's multiplatform library sample applies the test-set convention of the markers, and a nested build runs its one declared set alone, with the configuration cache. Every fault put into that convention was caught, five by the nested build and all but one of the eight in memory. The totals now are 225 tests in build-logic, and 314 fast, 61 integration and 34 nonfunctional tests in test-harness, with none failed or skipped. The callout on the convention's isolated-projects case in the markers' older record is worded after it.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-29T10:37:55Z",
                "finished": "2026-12-29T11:31:52Z",
                "report": "The four small checks are in and each fails when its line is broken. The plan now says which test holds each claim of the tests that went, in place of the claim that no check is lost, and has the harness's multiplatform library sample apply the test-set convention that the markers use. The replaced plan is kept beside it. Row convention-tests changes with it: what the conventions still do is held by the build's own tests and by nested builds of the harness's samples, and a nested build runs buildframework.test-sets for as long as markers-core applies it."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-29T10:37:55Z",
                "finished": "2026-12-29T12:06:18Z",
                "report": "The nested build is built as the plan has it: the harness's multiplatform library sample applies the test-set convention of the markers, and a nested build runs its one declared set alone, with the configuration cache. Every fault put into that convention was caught, five by the nested build and all but one of the eight in memory. The totals now are 225 tests in build-logic, and 314 fast, 61 integration and 34 nonfunctional tests in test-harness, with none failed or skipped. The callout on the convention's isolated-projects case in the markers' older record is worded after it."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-29T12:06:18Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T10:37:12Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on six findings: all on the tests, none on the code. Four are minor, each a missing check: the footer that `themeDokka()` gives the API reference, the text of `RepositoryBuild.DOKKA_FOOTER`, the line that gives the catalog module its standard library, and a call of `declareTestSets` in the gating set. The fifth is that no nested build applies `buildframework.test-sets`, the convention `markers-core` still uses, so the plan's claim that no check is lost does not hold. These five touch four Rows: the catalog module, the publication convention, the test sets and the tests that hold the conventions. The sixth is that `RepositoryBuildFilesComponentTest` of `test-harness`, the test of a support class, works on real files. The run declines it, because the test follows this repository's pattern: twelve of the fifteen component test classes of `test-harness` do the same. The run reports that all 1497 tests of the change pass, with none skipped. The plan is corrected and the fixes are made side by side, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-29T12:26:23Z",
          "ended": "2026-12-29T12:35:57Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T12:35:48Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The plan's way back now names what goes with it. When a release publishes a module wrongly, the four modules' change is taken back together with two gating tests that gained checks after it: PublishedModuleScriptsGatingTest is deleted, and ConventionsApplyGatingTest takes back the text it had before. Everything else stays and works on the old scripts, the harness's samples and the footer check of MultiplatformPublicationComponentTest among it, and the change is made again on the fixed release with both tests. This was worked out by merging the texts, not by building the result. No code or test changed.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-29T12:26:45Z",
                "finished": "2026-12-29T12:35:48Z",
                "report": "The plan's way back now names what goes with it. When a release publishes a module wrongly, the four modules' change is taken back together with two gating tests that gained checks after it: PublishedModuleScriptsGatingTest is deleted, and ConventionsApplyGatingTest takes back the text it had before. Everything else stays and works on the old scripts, the harness's samples and the footer check of MultiplatformPublicationComponentTest among it, and the change is made again on the fixed release with both tests. This was worked out by merging the texts, not by building the result. No code or test changed."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-29T12:35:48Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T12:26:23Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on one finding, on the plan's text and not on the code. The code is right, and the check of the test sets finds nothing. The plan says that the change of the four modules can be taken back alone when a release publishes one of them wrongly. That no longer applies cleanly, since the fixes after Quality Review 1 changed two of the tests that came with it. The plan is to say what goes with it. The two Rows named, the three plugin modules and the version catalog module, stay built as they are. The run reports that all 1519 tests of the change pass, with none skipped. The plan alone is corrected, with no stage of fixes, then comes Quality Review 3."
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
        "date": "2026-12-29",
        "at": "2026-12-29T10:37:12Z",
        "findings": {
          "test": 6,
          "code": 0
        },
        "severity": {
          "minor": 4,
          "other": 2
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on six findings: all on the tests, none on the code. Four are minor, each a missing check: the footer that `themeDokka()` gives the API reference, the text of `RepositoryBuild.DOKKA_FOOTER`, the line that gives the catalog module its standard library, and a call of `declareTestSets` in the gating set. The fifth is that no nested build applies `buildframework.test-sets`, the convention `markers-core` still uses, so the plan's claim that no check is lost does not hold. These five touch four Rows: the catalog module, the publication convention, the test sets and the tests that hold the conventions. The sixth is that `RepositoryBuildFilesComponentTest` of `test-harness`, the test of a support class, works on real files. The run declines it, because the test follows this repository's pattern: twelve of the fifteen component test classes of `test-harness` do the same. The run reports that all 1497 tests of the change pass, with none skipped. The plan is corrected and the fixes are made side by side, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T12:26:23Z",
        "findings": {
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on one finding, on the plan's text and not on the code. The code is right, and the check of the test sets finds nothing. The plan says that the change of the four modules can be taken back alone when a release publishes one of them wrongly. That no longer applies cleanly, since the fixes after Quality Review 1 changed two of the tests that came with it. The plan is to say what goes with it. The two Rows named, the three plugin modules and the version catalog module, stay built as they are. The run reports that all 1519 tests of the change pass, with none skipped. The plan alone is corrected, with no stage of fixes, then comes Quality Review 3."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-29",
        "at": "2026-12-29T12:38:22Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "note": "Approved, with no finding left. The way back that the plan now gives holds against the commits: when a release publishes one of the four modules wrongly, their change is reverted and two gating tests go back with it. The Row on the release in use holds that statement and stays as planned. Nothing but the plan changed since Quality Review 2, so its test results stand, and the Tests Tab keeps them under that review. The run reports that all 1519 tests of the change pass, with none skipped, and that the whole build passes at this head."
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
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T12:38:36Z",
          "finished": "2026-12-29T12:56:29Z",
          "report": "The review of the changed code and build files has 14 findings. Twelve are comments and descriptions to add or reword, two of them inaccurate: when the task test is skipped, and when a build signs. Two on the API reference are left: build-jvm-library has no public API to show, which was so before, and the publication convention sets up the reference for a multiplatform library alone, as planned."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T12:56:29Z",
          "finished": "2026-12-29T13:21:24Z",
          "report": "The second review of the documentation left five small gaps, all filled: a security note on the check that refuses an upload, the thread two test helpers read files on, and three comments in tests. The build and the API reference pass with no warnings."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-29T13:21:24Z",
          "report": "The second review of the documentation left five small gaps, all filled: a security note on the check that refuses an upload, the thread two test helpers read files on, and three comments in tests. The build and the API reference pass with no warnings."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T13:21:24Z",
          "finished": "2026-12-29T13:56:07Z",
          "report": "The plan documents say what was built: ten acceptance points met, four deviations, all in comments or the contributors' guide, and two more known gaps, both about code that goes with issue 80. Hosted runners are shown to resolve release 1.2.0 from Maven Central; CI's mirror is still to be seen."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-29T13:56:07Z",
          "finished": "2026-12-29T13:57:42Z",
          "report": "The changelog's entry and the README are right as they stand. The contributors' guide now says that check renders each plugin module's own API reference, which the framework's release brings, and not the one aggregated at the root."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T13:57:42Z",
          "finished": "2026-12-29T14:14:47Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T14:14:47Z",
          "finished": "2026-12-29T14:46:50Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Current state read",
      "date": "2026-12-29",
      "ref": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build",
      "note": "No question needed research. The gaps come from the issue, the roadmap's design and its trial, what #23, #68 and #78 left to this issue, and the code at the baseline."
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "The roadmap's options stand. `plan.md` weighs those for the test sets, the tests and the contributors' guide, and adds the ones it ruled out for the shared values and the `test` repository."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "Release `1.2.0` builds, checks and publishes the four modules. `build-logic` keeps `markers-core` and what no release gives a Gradle plugin module."
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted, with its edits to existing files as diffs that apply to the code in the order of its units."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found the design sound, proved in trial builds what the draft had not tried, the test of the two version lines among it, and corrected wording, comments and marks in place."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records that the published files stay the same but for a comment in four javadoc jars, that #56 closes, that the first upload through the framework's own plugin waits for its next release, and that a change to the framework reaches the six modules only with the release that holds it."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-79-self-publication` cut; implementation starts at version"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "version done; declared-sets current: The test sets in one place"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "declared-sets done; test-repository current: The test repository"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "test-repository done; four-modules current: The four modules"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "four-modules done; two-lines current: The two version lines"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "two-lines done; prose current: The guide and the records"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 6 findings (4 minor, 2 other; 6 test)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution of Quality Review 2: Plan re-pass for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: approved"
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
      "label": "Document: README and CHANGELOG current"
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
    }
  ],
  "rows": [
    {
      "id": "release-in-use",
      "group": "Code",
      "name": "The release that builds this repository",
      "system": "repository-build",
      "where": "`settings.gradle.kts` and `build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The settings name release `1.0.0`, which cannot publish the four modules. Its publishing plugin refuses a Gradle plugin module and a version catalog. `1.1.0` is the first release that takes both, and `1.2.0`, the latest, was released on 2026-12-29. The root script asks for the JVM library plugin of the release and the tools it carries, and for neither the publishing plugin nor the Maven publish plugin that one brings.",
        "evidence": [
          "`settings.gradle.kts:23` — the catalog of `1.0.0`, which names the release for every plugin of the framework",
          "`build.gradle.kts:10-17` — what the root script asks for: no publishing plugin and no Maven publish plugin",
          "`CHANGELOG.md:29-31` — the two kinds of module, new in `1.1.0`",
          "`CONTRIBUTING.md:390` — after a release, this repository's own build moves to it in a change of its own"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "latest-release",
          "name": "The latest release, named by the catalog the settings import",
          "verdict": "accepted",
          "summary": "One line names the release for every plugin of the framework, as it does since #23, and the files are met as Maven Central serves them.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "own-source",
          "name": "This build made from its own current source",
          "verdict": "declined",
          "why": "A fault in the source then stops the build that has to make its fix, and nothing here meets the files as Maven Central serves them.",
          "summary": "The plugins would come from an included build or from the build's own output, in place of a release.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The settings import the released catalog at `1.2.0`, the one line of `settings.gradle.kts` that names a release.",
            "state": "as-planned"
          },
          {
            "text": "The move was made in a commit of its own, `e51abdd`, which changed that line alone and came ahead of the rest.",
            "state": "as-planned"
          },
          {
            "text": "The root script was made to name the release's JVM library and publishing plugins, and beside them detekt, the validator, Dokka, the Kotlin plugin and the Maven publish plugin. All but Dokka are named without being applied, and `RootBuildFilesGatingTest` holds the block line by line.",
            "state": "as-planned"
          },
          {
            "text": "The way back for the version was kept as decided: it stands on its one line. The scripts now need what `1.1.0` was the first to bring, so that stays the lowest. The four modules moved onto the release in one commit, `6a6b71f`. Should a release publish one of them wrongly, the plan has that commit reverted. Each file the revert conflicts in goes back whole to what it was, two gating tests that gained checks later among them: `PublishedModuleScriptsGatingTest` is deleted, and `ConventionsApplyGatingTest` takes back its earlier text. One KDoc, that of `organizationDefaults()`, is set right by hand, since neither a conflict nor a test shows it. The rest stays, and the move is made again on the fixed release, with both tests. The run worked this out by merging the texts; no build has shown it.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The settings name release 1.2.0 of the framework, in the version of the released catalog they import.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "`settings.gradle.kts:23` is the only place, now `1.2.0`. The scripts take the plugins by the catalog's aliases. `test-harness/build.gradle.kts` hands the version to its samples as the system property `buildframework.release.version`.",
              "hash": "70be25dc3986"
            }
          },
          {
            "text": "The move to 1.2.0 is a commit of its own ahead of the rest of the change.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "`settings.gradle.kts:23` is the only place, now `1.2.0`. The scripts take the plugins by the catalog's aliases. `test-harness/build.gradle.kts` hands the version to its samples as the system property `buildframework.release.version`.",
              "hash": "70be25dc3986"
            }
          },
          {
            "text": "The root script names each released plugin and each tool it brings, so one copy of each tool serves every module.",
            "ref": "plan.md#52-one-copy-of-each-carried-tool",
            "excerpt": {
              "ref": "plan.md#52-one-copy-of-each-carried-tool",
              "heading": "5.2 One copy of each carried tool",
              "paragraph": "What the root's `plugins {}` block resolves serves every module and hides the copies `build-logic` brings; the newer version in that block wins. So the root names each released plugin a module applies and each tool those plugins bring:",
              "hash": "96f2a2c3357f"
            }
          },
          {
            "text": "A release found faulty later is undone by setting the version back, to 1.1.0 at the lowest.",
            "ref": "plan.md#510-when-a-release-is-at-fault",
            "excerpt": {
              "ref": "plan.md#510-when-a-release-is-at-fault",
              "heading": "5.10 When a release is at fault",
              "paragraph": "A later release is faulty: the version line alone goes back, to `1.1.0` at the lowest, since the scripts need the two kinds of module and `kotlinFloor`. · The release publishes a plugin module or a catalog wrongly: the `four-modules` unit is reverted (roadmap 7.1). Each file in which the revert conflicts goes back whole to what it was before the unit. What this change adds to those files after the unit is comments, the title of a region, and further checks in two gating tests of `build-logic`, which go with the revert: · `PublishedModuleScriptsGatingTest` is deleted. It reads the scripts that …",
              "hash": "68abbb726126"
            }
          }
        ],
        "defense": "`1.1.0` is the first release that takes the two kinds of module and the Kotlin floor, and `1.2.0` is the latest. In a copy of the repository the build passes with the version move alone. The move is a commit of its own because that is the rule for a change that needs what the release holds. What the root script names serves every module and hides the copies `build-logic` brings, so each released plugin a module applies, and each tool those plugins bring, stands there.",
        "steps": [
          {
            "id": "version",
            "what": "Name release `1.2.0` in the version of the released catalog.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "`./gradlew build` passes with that one line changed",
            "link": "plan.md#version"
          },
          {
            "id": "root-script",
            "what": "Ask for the release's publishing plugin and for the Maven publish plugin, and apply neither.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "`RootBuildFilesGatingTest` passes with the new block",
            "link": "plan.md#four-modules"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, changed: the root script loads the release's two plugins with the tools they carry, and applies none of them"
        ],
        "risks": [
          "CI's mirror may lack a fresh release while Maven Central answers 429. The job is then run once more.",
          "Nothing reports that the release in use has fallen behind, and every check then passes on the older one.",
          "A tool's version below the release's has no effect, and nothing says so."
        ],
        "source": "plan.md §5.1, §5.2, §5.10, §10",
        "link": "plan.md#51-what-names-the-release"
      }
    },
    {
      "id": "plugin-modules",
      "group": "Code",
      "name": "The three plugin modules",
      "system": "repository-build",
      "where": "the scripts of `build-base`, `build-jvm-library` and `build-publishing`",
      "gap": {
        "kind": "debt",
        "summary": "The framework's own plugins are not built by the conventions they ship. Their three scripts apply four conventions of `build-logic`, one of them for the publication, so none of the published-output checks reads what they publish. They also do not state the Kotlin they promise their consumers in `kotlinFloor`, a setting of the framework since `1.1.0`.",
        "evidence": [
          "`build-base/build.gradle.kts:11-16`, `build-jvm-library/build.gradle.kts:10-15`, `build-publishing/build.gradle.kts:11-16` — the same four conventions in each",
          "`docs/plans/1-jvm-build-framework/14-first-release/consequences.md:185` — the framework's own release runs none of the checks",
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:41` — in a trial the released plugins' checks passed on the three with no change to a source file",
          "`docs/plans/68-kotlin-consumer-floor/consequences.md:81` — the Kotlin floor the three can state, left to this issue or a later change"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "whole-in-one-change",
          "name": "Compilation, checks, tests and publication moved in one change",
          "verdict": "accepted",
          "summary": "Each script changes once. With `build-catalog` they are the four modules of the framework's version line.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "half-with-23",
          "name": "Everything but the publication, already with #23",
          "verdict": "declined",
          "why": "Three scripts would change twice, and the smallest step would carry published modules.",
          "summary": "Release `1.0.0` could take that half. It would have been the step to take if the release with the two kinds had been long delayed.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "no-more-than-23",
          "name": "Nothing more than #23",
          "verdict": "declined",
          "why": "The framework's releases would go on without the checks a library's pass, and two thirds of `build-logic` would stay.",
          "summary": "`build-logic` would go on building and publishing every published module.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "after-multiplatform",
          "name": "After the multiplatform library plugin (#15)",
          "verdict": "declined",
          "why": "The releases before it would still be made by `build-logic`, and a library's first upload through the plugin could come before the framework's own.",
          "summary": "The publishing plugin would have learned its three further kinds of module in one design.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "embedded-kotlin-floor",
          "name": "The Kotlin floor read from `embeddedKotlinVersion`",
          "verdict": "declined",
          "why": "A floor is a promise that must not move with the Gradle wrapper.",
          "summary": "The floor would follow the Kotlin of whatever Gradle this repository builds with.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-three-plugin-modules"
        },
        {
          "id": "values-set-in-build-logic",
          "name": "The shared values set once, in `build-logic`",
          "verdict": "declined",
          "why": "`build-logic` takes nothing from a release, so it cannot compile the block `spartanBuild`.",
          "summary": "The scripts would not repeat what they share. Stating each value once is left to #21.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-three-plugin-modules"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The three scripts apply the release's JVM library and publishing plugins after `java-gradle-plugin`, then the three conventions of `build-logic` for what no release gives. Their `mavenPublishing` blocks went, and `spartanBuild` took over their descriptions word for word.",
            "state": "as-planned"
          },
          {
            "text": "Each script states the Kotlin floor in `spartanBuild`, through the new constant `PLUGIN_MODULE_KOTLIN_FLOOR`, `2.4.0`.",
            "state": "as-planned"
          },
          {
            "text": "The floors, the marker, the repository's address and branch, the inception year and the footer are constants of `RepositoryBuild`, two of them new. Each script states them itself, and `PublishedModuleScriptsGatingTest` holds the lines and the constants' values.",
            "state": "as-planned"
          },
          {
            "text": "Each script leaves logback out of the tests' run time, and the same gating test holds the line.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The release's plugins build, check and publish build-base, build-jvm-library and build-publishing.",
            "ref": "plan.md#53-the-three-plugin-modules",
            "excerpt": {
              "ref": "plan.md#53-the-three-plugin-modules",
              "heading": "5.3 The three plugin modules",
              "paragraph": "Each script applies, in this order:",
              "hash": "b0d11c5f698e"
            }
          },
          {
            "text": "Each of the three states the Kotlin floor 2.4.0, the Kotlin that Gradle 9.7.1 compiles a library's scripts with.",
            "ref": "plan.md#53-the-three-plugin-modules",
            "excerpt": {
              "ref": "plan.md#53-the-three-plugin-modules",
              "heading": "5.3 The three plugin modules",
              "paragraph": "Each script applies, in this order:",
              "hash": "b0d11c5f698e"
            }
          },
          {
            "text": "The values the modules share are constants of build-logic, which each script states itself.",
            "ref": "plan.md#53-the-three-plugin-modules",
            "excerpt": {
              "ref": "plan.md#53-the-three-plugin-modules",
              "heading": "5.3 The three plugin modules",
              "paragraph": "Each script applies, in this order:",
              "hash": "b0d11c5f698e"
            }
          },
          {
            "text": "logback is left out of the tests' run time, so one logging provider binds.",
            "ref": "plan.md#53-the-three-plugin-modules",
            "excerpt": {
              "ref": "plan.md#53-the-three-plugin-modules",
              "heading": "5.3 The three plugin modules",
              "paragraph": "Each script applies, in this order:",
              "hash": "b0d11c5f698e"
            }
          }
        ],
        "defense": "The released plugins give a plugin module all that `build-logic` gave it but two lines, a lock on its nested builds and the `test` repository, which stay conventions. Every setting that moves is listed with the place it moves to. In a copy of the repository the published files came out the same but for a comment. No check is lost: each claim about a plugin module's files is held by the tests of the published plugins or of `acceptance-tests`.",
        "steps": [
          {
            "id": "constants",
            "what": "Add the Kotlin floor and the inception year to the constants the scripts share.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "`PublishedModuleScriptsGatingTest` passes with the constants' literal values",
            "link": "plan.md#four-modules"
          },
          {
            "id": "scripts",
            "what": "Put the release's two plugins and the block `spartanBuild` in the three scripts, in place of the four conventions of `build-logic`.",
            "files": [
              "build-base/build.gradle.kts",
              "build-jvm-library/build.gradle.kts",
              "build-publishing/build.gradle.kts"
            ],
            "check": "the three modules' `gatingTest` and `check` pass, with the release's checks of what they publish",
            "link": "plan.md#four-modules"
          },
          {
            "id": "logback-out",
            "what": "Leave logback out of the tests' run time in each script.",
            "files": [
              "build-base/build.gradle.kts",
              "build-jvm-library/build.gradle.kts",
              "build-publishing/build.gradle.kts"
            ],
            "check": "`PublishedModuleScriptsGatingTest` finds the line in each script",
            "link": "plan.md#four-modules"
          }
        ],
        "tests": [
          "gating — `PublishedModuleScriptsGatingTest`, new: the plugins and the values of each script, line by line",
          "e2e — `PluginModuleFilesEndToEndTest`, only its KDoc changed: the two floors in the published files"
        ],
        "risks": [
          "A wrong floor passes `check`: beside the gating test of the scripts, only the end-to-end set of `acceptance-tests` finds it.",
          "A change to a plugin module reaches this build only with the release that holds it."
        ],
        "source": "plan.md §5.3, §6, §7, §9.1, §9.4",
        "link": "plan.md#53-the-three-plugin-modules"
      }
    },
    {
      "id": "catalog-module",
      "group": "Code",
      "name": "The version catalog module",
      "system": "version-catalog",
      "where": "`build-catalog/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "None of the published-output checks reads the catalog. `build-logic` publishes it, and the module is the last user of `buildframework.kotlin-jvm`, which it applies for its tests alone. In a trial the released JVM library plugin asked the module for an API dump, though it has no API, and detekt found two things in its tests.",
        "evidence": [
          "`build-catalog/build.gradle.kts:16-21` — the plugins the module applies",
          "`CONTRIBUTING.md:145` — `buildframework.kotlin-jvm` has the catalog module as its one user",
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:42` — what the trial met in the catalog module"
        ],
        "source": "the trial, §2",
        "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#2-on-a-release-that-publishes-the-two-kinds"
      },
      "options": [
        {
          "id": "with-the-plugin-modules",
          "name": "On the release together with the three plugin modules",
          "verdict": "accepted",
          "summary": "Its tests and its publication move in one change, and `buildframework.kotlin-jvm` goes with its last user.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "left-on-build-logic",
          "name": "The catalog left on `build-logic`",
          "verdict": "declined",
          "why": "The publication convention's signing rule and release guard would stay for one more module, whose release would run none of the checks.",
          "summary": "It was the way out had the release-metadata check found no rule for a catalog. #78 gave it one.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`build-catalog` applies the release's two plugins and the `test` repository's convention, in place of three conventions of `build-logic`. It declares the standard library itself.",
            "state": "as-planned"
          },
          {
            "text": "Nothing was switched off. The two test lines that detekt finds too long were wrapped, in `CatalogAliasesGatingTest` and `CatalogPublicationGatingTest`, with their values unchanged.",
            "state": "as-planned"
          },
          {
            "text": "The empty dump was committed as `build-catalog/api/build-catalog.api`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`PublishedModuleScriptsGatingTest` also holds the line with which the catalog module's script declares the standard library.",
            "why": "`kotlin-test-junit5` brings the library too, so the module builds without the line and no test noticed its loss.",
            "when": "Quality Review 1 · Resolution",
            "ref": "df00001",
            "link": "plan.md#91-the-tests"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The release checks and publishes the version catalog.",
            "ref": "plan.md#54-the-catalog-module",
            "excerpt": {
              "ref": "plan.md#54-the-catalog-module",
              "heading": "5.4 The catalog module",
              "paragraph": "`build-catalog` applies `version-catalog`, the two released aliases and `buildframework.test-repository`.",
              "hash": "487ebb6bf013"
            }
          },
          {
            "text": "The module meets every convention of the release, so nothing is switched off.",
            "ref": "plan.md#54-the-catalog-module",
            "excerpt": {
              "ref": "plan.md#54-the-catalog-module",
              "heading": "5.4 The catalog module",
              "paragraph": "`build-catalog` applies `version-catalog`, the two released aliases and `buildframework.test-repository`.",
              "hash": "487ebb6bf013"
            }
          },
          {
            "text": "An empty API dump is committed for the module.",
            "ref": "plan.md#54-the-catalog-module",
            "excerpt": {
              "ref": "plan.md#54-the-catalog-module",
              "heading": "5.4 The catalog module",
              "paragraph": "`build-catalog` applies `version-catalog`, the two released aliases and `buildframework.test-repository`.",
              "hash": "487ebb6bf013"
            }
          }
        ],
        "defense": "The trial met two things in this module: an API dump it was asked for and two findings of detekt. An empty dump and two wrapped lines answer them, so no convention needs an exception. The Java floor of the tests is 17, because the harness's variants are Java 17. The module publishes no jar, so it states no footer, no Kotlin floor and no marker.",
        "steps": [
          {
            "id": "script",
            "what": "Put the release's two plugins and the block `spartanBuild` in the script, in place of the three conventions, and declare the standard library there.",
            "files": [
              "build-catalog/build.gradle.kts"
            ],
            "check": "`:build-catalog:check` passes, with the check of its release metadata",
            "link": "plan.md#four-modules"
          },
          {
            "id": "dump",
            "what": "Commit the empty API dump.",
            "files": [
              "build-catalog/api/build-catalog.api"
            ],
            "check": "`:build-catalog:apiCheck` passes",
            "link": "plan.md#four-modules"
          },
          {
            "id": "long-lines",
            "what": "Wrap the two test lines that detekt finds too long.",
            "files": [
              "build-catalog/src/test/kotlin/"
            ],
            "check": "detekt passes over the module's tests",
            "link": "plan.md#54-the-catalog-module"
          }
        ],
        "tests": [
          "gating — `PublishedModuleScriptsGatingTest`, new: the catalog module's script with the three others",
          "gating — `CatalogAliasesGatingTest` and `CatalogPublicationGatingTest`, two lines wrapped: what the catalog names and how it is published"
        ],
        "risks": [
          "No version catalog from the publishing plugin has been uploaded to Maven Central yet."
        ],
        "source": "plan.md §5.4, §6, §9.4",
        "link": "plan.md#54-the-catalog-module"
      }
    },
    {
      "id": "plugin-module-convention",
      "group": "Code",
      "name": "The convention of a plugin module",
      "system": "repository-build",
      "where": "`build-logic`, `buildframework.plugin-module`",
      "gap": {
        "kind": "debt",
        "summary": "`buildframework.plugin-module` repeats by hand what the JVM library plugin gives a library: the toolchain, the Kotlin versions, the Java floor, explicit API mode, the API check and detekt. Only two of its lines have no counterpart in a release: Gradle's own Kotlin standard library as `compileOnly`, and the compiler option `-Xsam-conversions=class`.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:24-72` — the settings, the API check and detekt",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:39` — the compiler option, with the limit on the Java API beside it",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:50` — the standard library",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:546` — what a release takes over, and what stays"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "two-lines-stay",
          "name": "The convention kept for the two lines no release gives",
          "verdict": "accepted",
          "summary": "The rest comes from the released plugins, and each module's script states its own settings.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "plugin-of-the-framework",
          "name": "A plugin of the framework for Gradle plugin modules",
          "verdict": "declined",
          "why": "It would be a name to keep through `1.x` for two lines and one user.",
          "summary": "It would hold `java-gradle-plugin` and the two lines behind an id and a catalog alias. It waits for a second repository that publishes a Gradle plugin.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The convention kept the standard library as `compileOnly`, at the version Gradle embeds, and `PluginModuleConventionComponentTest` finds it in no other configuration.",
            "state": "as-planned"
          },
          {
            "text": "It kept `-Xsam-conversions=class` on every Kotlin compilation, also on one added after the convention.",
            "state": "as-planned"
          },
          {
            "text": "These two statements are all that is left of it. It applies no plugin, and the rewritten component test holds that.",
            "state": "as-planned"
          },
          {
            "text": "`buildframework.kotlin-jvm` was deleted together with its component test. `ConventionIdsGatingTest` lists the eight conventions that remain.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The convention keeps Gradle's own Kotlin standard library as compileOnly.",
            "ref": "plan.md#55-the-plugin-module-convention",
            "excerpt": {
              "ref": "plan.md#55-the-plugin-module-convention",
              "heading": "5.5 The plugin-module convention",
              "paragraph": "The whole of `buildframework.plugin-module.gradle.kts`:",
              "hash": "f4867d6c18d9"
            }
          },
          {
            "text": "The convention keeps the compiler option -Xsam-conversions=class.",
            "ref": "plan.md#55-the-plugin-module-convention",
            "excerpt": {
              "ref": "plan.md#55-the-plugin-module-convention",
              "heading": "5.5 The plugin-module convention",
              "paragraph": "The whole of `buildframework.plugin-module.gradle.kts`:",
              "hash": "f4867d6c18d9"
            }
          },
          {
            "text": "The convention applies no plugin.",
            "ref": "plan.md#55-the-plugin-module-convention",
            "excerpt": {
              "ref": "plan.md#55-the-plugin-module-convention",
              "heading": "5.5 The plugin-module convention",
              "paragraph": "The whole of `buildframework.plugin-module.gradle.kts`:",
              "hash": "f4867d6c18d9"
            }
          },
          {
            "text": "buildframework.kotlin-jvm is deleted, since it loses its last user.",
            "ref": "plan.md#55-the-plugin-module-convention",
            "excerpt": {
              "ref": "plan.md#55-the-plugin-module-convention",
              "heading": "5.5 The plugin-module convention",
              "paragraph": "The whole of `buildframework.plugin-module.gradle.kts`:",
              "hash": "f4867d6c18d9"
            }
          }
        ],
        "defense": "Everything else the convention set comes from the release's JVM library plugin and the block `spartanBuild`. The two lines belong to a Gradle plugin module alone: Gradle supplies the standard library and pins it at its own version, and the compiler option is what `kotlin-dsl` sets for Gradle's configuration cache and incremental build. Applied before the Java plugin the convention fails, and says that there is no configuration `compileOnly`.",
        "steps": [
          {
            "id": "shrink",
            "what": "Cut the convention to its two statements.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts"
            ],
            "check": "`PluginModuleConventionComponentTest` passes: the standard library, the option, and no plugin applied",
            "link": "plan.md#55-the-plugin-module-convention"
          },
          {
            "id": "kotlin-jvm-out",
            "what": "Delete `buildframework.kotlin-jvm` with its test.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.kotlin-jvm.gradle.kts",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt"
            ],
            "check": "`ConventionIdsGatingTest` passes with eight conventions, this one out and the `test` repository's in",
            "link": "plan.md#four-modules"
          }
        ],
        "tests": [
          "component — `PluginModuleConventionComponentTest`, rewritten: the two statements, and that the convention applies no plugin",
          "gating — `ConventionIdsGatingTest` and `ConventionsApplyGatingTest`, changed: which conventions there are, and the shape of a plugin module"
        ],
        "risks": [
          "The line that applies the convention can be lost from a script without a failing build, so a gating test holds it."
        ],
        "source": "plan.md §5.5, §6, §9.1, §9.4",
        "link": "plan.md#55-the-plugin-module-convention"
      }
    },
    {
      "id": "publication-convention",
      "group": "Code",
      "name": "The publication convention",
      "system": "repository-build",
      "where": "`build-logic`, `buildframework.publication`",
      "gap": {
        "kind": "debt",
        "summary": "The publication convention does by hand what the publishing plugin does since `1.1.0`: it has a branch for a Gradle plugin module and one for a catalog. The first has a fault no module meets today: a plugin module without Kotlin would get a javadoc jar from a task it does not have (#56). The convention also holds what no release gives the four modules, the `test` repository their acceptance tests read and the rule that a publication to it alone is not signed.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:56-63` — the branch for each of the two kinds",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:80-86` — the API reference of a plugin module, only where it has Kotlin",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:89-94` — the `test` repository and its signing rule",
          "`acceptance-tests/build.gradle.kts:68-77` — the acceptance tests publish the four modules there and read the files"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "two-kinds-leave",
          "name": "The two kinds leave, and the convention stays for `markers-core`",
          "verdict": "accepted",
          "summary": "The `test` repository and its signing rule stay in `build-logic`. #56 ends with the branch it is about: the publishing plugin refuses a plugin module without Kotlin, and says why.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "test-repository-stays-inside",
          "name": "The `test` repository left in `buildframework.publication` as well",
          "verdict": "declined",
          "why": "Two conventions of this build never add the same thing.",
          "summary": "`markers-core` would keep it from there, and the four modules would take it from the new convention.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-publication-convention-and-the-test-repository"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The branches for a Gradle plugin module and for a catalog were taken out, with the API reference of a plugin module. Of the published modules `markers-core` alone still applies the convention.",
            "state": "as-planned"
          },
          {
            "text": "`buildframework.test-repository` was built as a convention of its own, with the `test` repository and the rule that leaves a publication made only there unsigned. All five published modules apply it after what publishes them.",
            "state": "as-planned"
          },
          {
            "text": "With its branch gone, the convention gives a Gradle plugin module neither Dokka nor a javadoc jar, with Kotlin or without. A new test in `PublicationConventionComponentTest` holds that, which is the end of #56.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Two tests hold the footer of the API reference. `MultiplatformPublicationComponentTest` reads the one that `themeDokka()` sets, and `PublishedModuleScriptsGatingTest` the text of `RepositoryBuild.DOKKA_FOOTER`.",
            "why": "No test read either of them, so a lost footer or another text would have passed.",
            "when": "Quality Review 1 · Resolution",
            "ref": "df00001",
            "link": "plan.md#91-the-tests"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The convention publishes a Kotlin Multiplatform library alone.",
            "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
            "excerpt": {
              "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
              "heading": "5.6 The publication convention and the test repository",
              "paragraph": "`buildframework.publication` keeps the multiplatform kind, Maven Central, signing, the POM and the guard. The two kind branches, the API documentation region and the test repository region go, with the four imports they leave unused. · `buildframework.test-repository` is new. It calls `addTestRepository()` and `leaveTestPublicationsUnsigned()`. All five published modules apply it, after the plugin or convention that publishes them. Two conventions never add the same thing (`CONTRIBUTING.md:154`), so `buildframework.publication` stops doing it. · The last sentence of …",
              "hash": "ee4f666bb176"
            }
          },
          {
            "text": "The test repository and its signing rule are a convention of their own, buildframework.test-repository, which all five published modules apply.",
            "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
            "excerpt": {
              "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
              "heading": "5.6 The publication convention and the test repository",
              "paragraph": "`buildframework.publication` keeps the multiplatform kind, Maven Central, signing, the POM and the guard. The two kind branches, the API documentation region and the test repository region go, with the four imports they leave unused. · `buildframework.test-repository` is new. It calls `addTestRepository()` and `leaveTestPublicationsUnsigned()`. All five published modules apply it, after the plugin or convention that publishes them. Two conventions never add the same thing (`CONTRIBUTING.md:154`), so `buildframework.publication` stops doing it. · The last sentence of …",
              "hash": "ee4f666bb176"
            }
          },
          {
            "text": "#56 ends with the branch for a Gradle plugin module.",
            "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
            "excerpt": {
              "ref": "plan.md#56-the-publication-convention-and-the-test-repository",
              "heading": "5.6 The publication convention and the test repository",
              "paragraph": "`buildframework.publication` keeps the multiplatform kind, Maven Central, signing, the POM and the guard. The two kind branches, the API documentation region and the test repository region go, with the four imports they leave unused. · `buildframework.test-repository` is new. It calls `addTestRepository()` and `leaveTestPublicationsUnsigned()`. All five published modules apply it, after the plugin or convention that publishes them. Two conventions never add the same thing (`CONTRIBUTING.md:154`), so `buildframework.publication` stops doing it. · The last sentence of …",
              "hash": "ee4f666bb176"
            }
          }
        ],
        "defense": "The four modules leave with their two branches, and what no release gives them, the `test` repository with its signing rule, moves to a convention that all five published modules can apply. The rule was run beside both publishing plugins: a build that publishes to `test` alone signs nothing, and one that publishes elsewhere as well signs everything. It does not change, and it also holds for signing that is set up after it. The guard against a releasing upload stays for `markers-core`.",
        "steps": [
          {
            "id": "test-repository",
            "what": "Write the convention `buildframework.test-repository`, take its part out of the publication convention, and correct the KDoc of the signing rule.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.test-repository.gradle.kts",
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "`TestRepositoryConventionComponentTest` passes",
            "link": "plan.md#test-repository"
          },
          {
            "id": "five-scripts",
            "what": "Apply it in the five published modules, after what publishes them.",
            "files": [
              "build-base/build.gradle.kts",
              "build-jvm-library/build.gradle.kts",
              "build-publishing/build.gradle.kts",
              "build-catalog/build.gradle.kts",
              "markers-core/build.gradle.kts"
            ],
            "check": "`MarkersPublicationGatingTest` and `PublishedModuleScriptsGatingTest` pass, and the end-to-end set of `acceptance-tests` finds each module's files",
            "link": "plan.md#test-repository"
          },
          {
            "id": "two-kinds-out",
            "what": "Take the two kinds of module and their API reference out of the publication convention.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "`PublicationConventionComponentTest` passes, with a plugin module that gets no Dokka and no javadoc jar",
            "link": "plan.md#four-modules"
          }
        ],
        "tests": [
          "component — `TestRepositoryConventionComponentTest`, new: the repository, its emptying before each publication and the signing condition",
          "component — `PublicationConventionComponentTest`, changed: a Gradle plugin module gets no Dokka and no javadoc jar, with Kotlin or without, which ends #56",
          "component — `MultiplatformPublicationComponentTest`, changed: with the new convention",
          "integration — `MultiModulePublicationSigningIntegrationTest` and `MultiplatformLibraryConventionsIntegrationTest`, changed: their samples apply the new convention"
        ],
        "risks": [
          "The signing rule decides whether a publication is signed. It leaves signing off only where every publish task of a module ends in the `test` repository.",
          "Until #80 two upload guards with the same text stand in two places, and no test compares them."
        ],
        "source": "plan.md §5.6, §6, §9.1, §10; consequences.md §8",
        "link": "plan.md#56-the-publication-convention-and-the-test-repository"
      }
    },
    {
      "id": "test-sets",
      "group": "Code",
      "name": "The test sets of the four modules",
      "system": "repository-build",
      "where": "the test-set lines of the four scripts",
      "gap": {
        "kind": "debt",
        "summary": "The four modules declare their test sets through `buildframework.test-sets`, which cannot stand beside the released JVM library plugin: both register the same tasks. The two modules already on a release each carry the same two statements by hand, so that a named set without a test fails and `test` starts no nested build. #23 left it to this issue to weigh one place for them.",
        "evidence": [
          "`build-base/build.gradle.kts:65`, `build-publishing/build.gradle.kts:65`, `build-catalog/build.gradle.kts:49` — the sets as `build-logic`'s convention takes them",
          "`test-harness/build.gradle.kts:78-81`, `acceptance-tests/build.gradle.kts:45-48` — the two statements, repeated",
          "`docs/plans/23-self-hosting/plan.md:266-268` — why the two cannot stand together, and what is left to weigh here"
        ],
        "source": "#23, plan.md §5.5",
        "link": "../23-self-hosting/plan.md#55-the-test-sets"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`declareTestSets` was written in `build-logic`, and all six modules on the release name their sets with it: the two test modules first, then the four published ones, each with the sets it had. Their `TestSetsGatingTest` reads the names from the call.",
            "state": "as-planned"
          },
          {
            "text": "The task of a named set was made to fail when it selects no test. `DeclaredTestSetsComponentTest` and `ConventionsApplyGatingTest` hold it, and the harness's Kotlin sample shows it in a nested build.",
            "state": "as-planned"
          },
          {
            "text": "`test` was made to run the named sets that start no nested build, and it is skipped where every named set starts one.",
            "state": "as-planned"
          },
          {
            "text": "`buildframework.test-sets` was left as it was. `markers-core` is the one module that still applies it. The harness's multiplatform library sample applies it too, so a nested build runs the sample's one declared set alone, and the configuration cache holds the tasks. The run reports eight faults put into the convention on purpose. Each was caught, five by the nested builds and all but one in memory.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`ConventionsApplyGatingTest` calls `declareTestSets` beside the conventions of a plugin module, and holds that the set it names fails without a test.",
            "why": "The gating set did not call the function. Only `DeclaredTestSetsComponentTest` and the harness's nested builds did.",
            "when": "Quality Review 1 · Resolution",
            "ref": "df00001",
            "link": "plan.md#91-the-tests"
          },
          {
            "what": "The KDoc of `declareTestSets` says that `test` is skipped where every named set starts nested builds. The plan's text has it skipped where none is named. Other comments in the changed files say more than the plan's texts too; no statement and no test differs.",
            "why": "A call names at least one set, so the case the plan's text gives does not occur.",
            "when": "Document",
            "ref": "9946a17",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One function of build-logic, declareTestSets, names a module's test sets.",
            "ref": "plan.md#57-the-test-sets",
            "excerpt": {
              "ref": "plan.md#57-the-test-sets",
              "heading": "5.7 The test sets",
              "paragraph": "New `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt`:",
              "hash": "276c0a9b73e6"
            }
          },
          {
            "text": "A named set fails when it selects no test.",
            "ref": "plan.md#57-the-test-sets",
            "excerpt": {
              "ref": "plan.md#57-the-test-sets",
              "heading": "5.7 The test sets",
              "paragraph": "New `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt`:",
              "hash": "276c0a9b73e6"
            }
          },
          {
            "text": "The task test runs the named sets that start no nested build.",
            "ref": "plan.md#57-the-test-sets",
            "excerpt": {
              "ref": "plan.md#57-the-test-sets",
              "heading": "5.7 The test sets",
              "paragraph": "New `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt`:",
              "hash": "276c0a9b73e6"
            }
          },
          {
            "text": "buildframework.test-sets stays for markers-core until it moves onto a release.",
            "ref": "plan.md#57-the-test-sets",
            "excerpt": {
              "ref": "plan.md#57-the-test-sets",
              "heading": "5.7 The test sets",
              "paragraph": "New `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt`:",
              "hash": "276c0a9b73e6"
            }
          }
        ],
        "defense": "The release registers a task for every set, lets one without tests pass and runs them all under `test`. The function adds the two things this build wants besides: a named set that is empty fails, and no nested build starts under `test`. With it the statements that two scripts repeat stand in one place, which #23 left to this issue. A set whose task is missing is a mistake in the script, and throws.",
        "steps": [
          {
            "id": "function",
            "what": "Write `declareTestSets`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt"
            ],
            "check": "`DeclaredTestSetsComponentTest` passes",
            "link": "plan.md#57-the-test-sets"
          },
          {
            "id": "test-modules",
            "what": "Use it in the two test modules, in place of the value and the two statements.",
            "files": [
              "test-harness/build.gradle.kts",
              "acceptance-tests/build.gradle.kts"
            ],
            "check": "their `TestSetsGatingTest` reads the names from the call",
            "link": "plan.md#declared-sets"
          },
          {
            "id": "four-modules",
            "what": "Use it in the four modules, with the sets each has today.",
            "files": [
              "build-base/build.gradle.kts",
              "build-jvm-library/build.gradle.kts",
              "build-publishing/build.gradle.kts",
              "build-catalog/build.gradle.kts"
            ],
            "check": "their `TestSetsGatingTest` passes",
            "link": "plan.md#four-modules"
          }
        ],
        "tests": [
          "component — `DeclaredTestSetsComponentTest`, new: a named set without a test, a set not named, what `test` selects, and a missing task",
          "integration — `KotlinModuleConventionsIntegrationTest`, changed: in a real build on the release, a named set without a test fails",
          "gating — the `TestSetsGatingTest` of the six modules, changed: the sets of the script match the folders"
        ],
        "risks": [
          "The function has no automated case with isolated projects. It was run with them by hand.",
          "The `java` branch of `buildframework.test-sets` has no user until #80."
        ],
        "source": "plan.md §5.7, §6, §9.1; consequences.md §8",
        "link": "plan.md#57-the-test-sets"
      },
      "options": [
        {
          "id": "function-in-build-logic",
          "name": "A function in build-logic",
          "verdict": "accepted",
          "signature": "fun Project.declareTestSets(first: TestSet, vararg others: TestSet)",
          "link": "plan.md#57-the-test-sets",
          "summary": "Each of the six modules on the release calls it once, after the plugin. It replaces the two statements that the test modules repeat.",
          "source": "plan.md §5.7"
        },
        {
          "id": "third-branch-in-test-sets",
          "name": "A third branch in buildframework.test-sets",
          "why": "That convention registers its own tasks and goes whole with #80.",
          "verdict": "declined",
          "summary": "The convention would also know a module that stands on the release's plugin.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-test-sets"
        },
        {
          "id": "convention-with-extension",
          "name": "A convention with an extension",
          "why": "It adds one more id and an evaluation order for a single call.",
          "verdict": "declined",
          "summary": "A module would apply it and name its sets in a block.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-test-sets"
        },
        {
          "id": "nested-build-convention",
          "name": "The sets left out of test by buildframework.nested-build-tests",
          "why": "A module without that convention would still run them.",
          "verdict": "declined",
          "summary": "The convention that locks the nested builds would also keep their sets out of `test`.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-test-sets"
        }
      ]
    },
    {
      "id": "release-beside-upload",
      "group": "Tests",
      "name": "A release beside an upload of the other version line",
      "system": "repository-build",
      "where": "the guards of `build-publishing` and of `buildframework.publication`",
      "gap": {
        "kind": "risk",
        "summary": "No test has a module under each of the two release guards in one build. A build sends its modules to Maven Central as one upload, so the release of one would release them all, and each module's own guard refuses that. Today `build-logic`'s guard covers all five published modules. With the four on the released plugin, `markers-core` alone stays under it, and each version line is refused by a guard of its own.",
        "evidence": [
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt` — two modules, both on `build-logic`'s guard",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt:159` — two libraries, both on the plugin's guard",
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:47-49` — the trial planned such a build and ran none; `markers-core` had no guard then",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:630-638` — which guard refuses what, and that this issue shows it by test"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "both-directions-by-test",
          "name": "A test for each direction",
          "verdict": "accepted",
          "summary": "A release of either version line beside a mere upload of the other is refused, each by the guard of the module that is only uploaded.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`RepositoryReleaseIntegrationTest` was written in `test-harness`. It makes three dry runs on a copy of this repository's own build files, which the new helper `RepositoryBuildFiles` puts into a workspace without any module's sources."
          },
          {
            "state": "as-planned",
            "text": "Both directions were put under test. A release of the four modules beside a mere upload of `markers-core` is refused and names `markers-core` alone, and the reverse is refused and names each of the four. A refused build runs no task. The run reports that all four tests of the class pass, and that two fail with the guard of `buildframework.publication` taken out. No check of the ordinary build catches that removal."
          },
          {
            "state": "as-planned",
            "text": "All three builds were made dry runs at release versions, so none uploads anything or needs a signing key or a Maven Central account."
          },
          {
            "state": "as-planned",
            "text": "The third run releases every published module, and the test was made to expect exactly the five of today. One that joins later fails it until it is added."
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A nested-build test runs three dry runs on a copy of this repository's own build files.",
            "ref": "plan.md#58-two-version-lines-in-one-build",
            "excerpt": {
              "ref": "plan.md#58-two-version-lines-in-one-build",
              "heading": "5.8 Two version lines in one build",
              "paragraph": "The released guard covers the four modules, and `build-logic`'s covers `markers-core` (2.2). `RepositoryReleaseIntegrationTest` shows both on a copy of this repository's build files, in three dry runs with `-Pversion=2.0.0 -PmarkersVersion=3.0.0`. Nothing is uploaded and no key is needed.",
              "hash": "be64552ec896"
            }
          },
          {
            "text": "A release of either version line beside a mere upload of the other is refused.",
            "ref": "plan.md#58-two-version-lines-in-one-build",
            "excerpt": {
              "ref": "plan.md#58-two-version-lines-in-one-build",
              "heading": "5.8 Two version lines in one build",
              "paragraph": "The released guard covers the four modules, and `build-logic`'s covers `markers-core` (2.2). `RepositoryReleaseIntegrationTest` shows both on a copy of this repository's build files, in three dry runs with `-Pversion=2.0.0 -PmarkersVersion=3.0.0`. Nothing is uploaded and no key is needed.",
              "hash": "be64552ec896"
            }
          },
          {
            "text": "The dry runs upload nothing.",
            "ref": "plan.md#58-two-version-lines-in-one-build",
            "excerpt": {
              "ref": "plan.md#58-two-version-lines-in-one-build",
              "heading": "5.8 Two version lines in one build",
              "paragraph": "The released guard covers the four modules, and `build-logic`'s covers `markers-core` (2.2). `RepositoryReleaseIntegrationTest` shows both on a copy of this repository's build files, in three dry runs with `-Pversion=2.0.0 -PmarkersVersion=3.0.0`. Nothing is uploaded and no key is needed.",
              "hash": "be64552ec896"
            }
          },
          {
            "text": "A published module that joins later fails the test until it is added.",
            "ref": "plan.md#58-two-version-lines-in-one-build",
            "excerpt": {
              "ref": "plan.md#58-two-version-lines-in-one-build",
              "heading": "5.8 Two version lines in one build",
              "paragraph": "The released guard covers the four modules, and `build-logic`'s covers `markers-core` (2.2). `RepositoryReleaseIntegrationTest` shows both on a copy of this repository's build files, in three dry runs with `-Pversion=2.0.0 -PmarkersVersion=3.0.0`. Nothing is uploaded and no key is needed.",
              "hash": "be64552ec896"
            }
          }
        ],
        "defense": "Each guard belongs to the module that is only uploaded, and acts before any task runs, so a dry run shows it, with no key needed and nothing uploaded. The two guards say the same words, so the names of the refused modules show which one spoke. The test gives the same results on the build files of the baseline, so it also survives the way back of a faulty release.",
        "steps": [
          {
            "id": "copier",
            "what": "Copy this repository's own build files into a workspace.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryBuildFiles.kt"
            ],
            "check": "`RepositoryBuildFilesComponentTest` passes",
            "link": "plan.md#two-lines"
          },
          {
            "id": "three-runs",
            "what": "Run the release of each line beside an upload of the other, and a release of all five modules, and rerun the set when a build file changes.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/RepositoryReleaseIntegrationTest.kt",
              "test-harness/build.gradle.kts"
            ],
            "check": "`RepositoryReleaseIntegrationTest` passes: two runs refused with the modules named, the third accepted with five modules",
            "link": "plan.md#two-lines"
          }
        ],
        "tests": [
          "integration — `RepositoryReleaseIntegrationTest`, new: the three runs, and that a refused build runs no task",
          "component — `RepositoryBuildFilesComponentTest`, new: exactly these files are copied, and each failure"
        ],
        "risks": [
          "The release process publishes with a script of its own, so the guards act only on a release from a computer."
        ],
        "source": "plan.md §2.1, §5.8, §6, §9.1",
        "link": "plan.md#58-two-version-lines-in-one-build"
      }
    },
    {
      "id": "published-files",
      "group": "Tests",
      "name": "The published files and the API reference, compared",
      "system": "repository-build",
      "where": "what the four modules publish, and the API reference over the modules",
      "gap": {
        "kind": "risk",
        "summary": "Nothing yet shows that the four modules publish the same files from a released plugin. A trial on 2026-12-25 found 21 files and the API reference's 124 identical to those of `build-logic`. It ran at commit `988ddea`, on a trial release of its own. The plugin modules have changed since, the publishing plugin among them, in `1.0.1`, `1.1.0` and `1.2.0`.",
        "evidence": [
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:20-21` — how the trial was made",
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:45-46` — what it found the same",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:655-658` — why the files are compared, with each difference named"
        ],
        "source": "the trial, §2",
        "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#2-on-a-release-that-publishes-the-two-kinds"
      },
      "options": [
        {
          "id": "compared-again",
          "name": "The files and the API reference compared with today's, each difference named",
          "verdict": "accepted",
          "summary": "It is what shows that a move onto shared build logic is done. The script #23 wrote compares the published files of two trees.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The 41 files of the five published modules were compared with those of the baseline, and four differ. The release process's own file check was run over them too: it found no error, and warned that these versions are on Maven Central already. Both results rest on the run's report, since no results file is on the branch."
          },
          {
            "state": "as-planned",
            "text": "The four files that differ are javadoc jars, each in one comment of its style sheet alone, as the run reports. The comment was changed in `docs/dokka/styles/dokka-styles.css`, where it now names the framework's publishing plugin among what loads the sheet."
          },
          {
            "state": "as-planned",
            "text": "The API reference was compared in the same way. The run reports the same 78 pages, with a difference in the style sheet alone."
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The published files are compared with those of today.",
            "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
            "excerpt": {
              "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
              "heading": "9.3 The published files and the API reference, compared",
              "paragraph": "Once, at the end. The script is that of [#23][i23]'s plan, section 9.3, with the tree before from `mkdir <tree before> && git archive 48a134c | tar -x -C <tree before>`. Then, for the API reference:",
              "hash": "95badcb35783"
            }
          },
          {
            "text": "The one difference is a comment in the style sheet of four javadoc jars.",
            "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
            "excerpt": {
              "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
              "heading": "9.3 The published files and the API reference, compared",
              "paragraph": "Once, at the end. The script is that of [#23][i23]'s plan, section 9.3, with the tree before from `mkdir <tree before> && git archive 48a134c | tar -x -C <tree before>`. Then, for the API reference:",
              "hash": "95badcb35783"
            }
          },
          {
            "text": "The API reference is compared in the same way, and only its style sheet differs.",
            "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
            "excerpt": {
              "ref": "plan.md#93-the-published-files-and-the-api-reference-compared",
              "heading": "9.3 The published files and the API reference, compared",
              "paragraph": "Once, at the end. The script is that of [#23][i23]'s plan, section 9.3, with the tree before from `mkdir <tree before> && git archive 48a134c | tar -x -C <tree before>`. Then, for the API reference:",
              "hash": "95badcb35783"
            }
          }
        ],
        "defense": "The comparison is what shows that nothing a library receives has changed. It uses the script #23 wrote, over the 41 files of the five published modules, and a plain comparison of the 78 pages of the API reference. In copies of the repository both came out as the plan says. The one difference has a cause: the comment in the style sheet says what loads it, and that is now the release's plugin for four of the modules.",
        "steps": [
          {
            "id": "files",
            "what": "Compare the published files of the five modules with those of `48a134c`.",
            "check": "exactly four of the 41 files differ, the javadoc jars of `build-base`, `build-publishing`, `markers-core` and `markers-core-jvm`, each in its style sheet alone",
            "link": "plan.md#93-the-published-files-and-the-api-reference-compared"
          },
          {
            "id": "reference",
            "what": "Compare the API reference in the same way.",
            "check": "only the style sheet differs over the 78 pages",
            "link": "plan.md#93-the-published-files-and-the-api-reference-compared"
          },
          {
            "id": "rehearsal",
            "what": "Run the release process's own check over the files of the five modules.",
            "check": "it reports no error",
            "link": "plan.md#93-the-published-files-and-the-api-reference-compared"
          },
          {
            "id": "faults",
            "what": "Put in faults on purpose, one at a time, and undo each.",
            "check": "each fails where the plan says",
            "link": "plan.md#94-faults-put-in-on-purpose"
          }
        ],
        "tests": [
          "No standing test: the comparison is run once, at the end.",
          "e2e — the end-to-end set of `acceptance-tests`: the four modules' own published files, read from their `test` repositories"
        ],
        "risks": [
          "After the change nothing compares the files again. What the two floors do to them is held by the end-to-end set, off `check`.",
          "Only the release workflow's rehearsal on the pull request shows the files built on GitHub."
        ],
        "source": "plan.md §2.3, §9.3 to §9.5",
        "link": "plan.md#93-the-published-files-and-the-api-reference-compared"
      }
    },
    {
      "id": "convention-tests",
      "group": "Tests",
      "name": "The tests that hold the conventions as they are",
      "system": "repository-build",
      "where": "the test sets of `build-logic`, `test-harness` and the four modules",
      "gap": {
        "kind": "debt",
        "summary": "Many tests hold the conventions and the scripts to their present form. `build-logic`'s own tests name all eight conventions and cover the parts that leave. The nested builds of `test-harness` that show the signing rule and the release guard do it with plugin modules, a kind the publication convention will not know. Each module's `TestSetsGatingTest` reads the script line that changes, and was the one test of each that failed in the trial.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt:37-51` — the script plugins are exactly the eight conventions",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:112-405` — the catalog's and the plugin module's publication",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:226` — what the root script loads of the release",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt:123-131` — the two sample modules, each a plugin module",
          "`docs/plans/65-roadmap-after-1-0-0/research/own-build-on-a-release.md:41` — the three tests that failed in the trial"
        ],
        "source": "the trial, §2",
        "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#2-on-a-release-that-publishes-the-two-kinds"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The KDoc of `PluginModuleConventionsIntegrationTest` already names `buildframework.test-repository`. The plan names no edit of that class in this stage.",
            "why": "The class's sample applies the convention from this stage on, and what the KDoc says of the emptied repository and of signing is that convention's. The KDoc also stays right should the stage of the four modules, which rewrites it, be reverted.",
            "when": "The test repository",
            "ref": "b3b075c",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The harness's multiplatform library sample applies `buildframework.test-sets`, as `markers-core` does, and declares one of the two sets it has tests for. `MultiplatformLibraryConventionsIntegrationTest` and `ConfigurationCacheNonFunctionalTest` run `test` and `componentTest` on it.",
            "why": "The first plan moved the Kotlin sample off the convention, and no other nested build applied it, so a fault that only a real build shows would have passed. The two classes keep the convention under test until it goes with #80.",
            "when": "Quality Review 1 · Resolution",
            "ref": "926650c",
            "link": "plan.md#declared-sets"
          },
          {
            "what": "The plan says which test holds each claim of the tests that went, in memory and in a nested build, and no longer that no check is lost. One claim goes: that Dokka takes the language version and the API version each from its own compiler option.",
            "why": "Quality Review 1 found the first plan's statement wrong. The one module left on that code takes both versions from one constant, so a mix-up of the two cannot show there.",
            "when": "Quality Review 1 · Resolution",
            "ref": "bfe2de1",
            "link": "plan.md#91-the-tests"
          },
          {
            "what": "The KDoc of `PublishedModuleScriptsGatingTest` says that a script can lose several of the lines the test holds and still build and pass every other test on `check`. It said so of each line. The plan's list of files for this step does not name the class.",
            "why": "It does not hold of each: without its `javaFloor` a module stops the build, and without its `experimentalMarker` the API check of `build-base` fails.",
            "when": "Quality Review 1 · Resolution",
            "ref": "926650c",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "text": "The tests of `build-logic` were cut back to what its conventions still do, and hold signing and the release settings on a multiplatform module. The harness's samples were moved onto the release, and nested builds of them hold the conventions too, `buildframework.test-sets` among them. One claim has no test any more: that the API reference takes the language version and the API version each from its own compiler option. The run reports that all tests pass, with none skipped: 225 in the sets of `build-logic` that `check` runs, and 314 fast, 61 integration and 34 nonfunctional tests in `test-harness`."
          },
          {
            "state": "as-planned",
            "text": "`PublishedModuleScriptsGatingTest` was written in `build-logic`. It holds the four scripts to their plugins, their `spartanBuild` values and the logback line, the catalog module's script to its standard library as well, and the constants to their literal values. The run also reports that it put in fifteen faults on purpose at the end, and that each was caught and undone."
          }
        ]
      },
      "options": [
        {
          "id": "claims-kept-scripts-held",
          "name": "Each claim kept where its code now stands, and the four scripts held by a test",
          "verdict": "accepted",
          "summary": "A test of a convention that leaves goes with it, where the published plugins' own tests hold the same claim. What `build-logic` keeps stays tested there. The values the scripts state get a gating test, because some can be lost without a failure in any set.",
          "source": "plan.md §9.1",
          "link": "plan.md#91-the-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The tests of build-logic keep every claim about what its conventions still do.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "Paths: `BL` is `build-logic/src/test/kotlin/com/spartanlabs/testing/`, `TH` is `test-harness/src/test/kotlin/com/spartanlabs/testing/`.",
              "hash": "1de8d5df8cd8"
            }
          },
          {
            "text": "A new gating test holds the four modules' scripts to the values they must state.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "Paths: `BL` is `build-logic/src/test/kotlin/com/spartanlabs/testing/`, `TH` is `test-harness/src/test/kotlin/com/spartanlabs/testing/`.",
              "hash": "1de8d5df8cd8"
            }
          }
        ],
        "defense": "With the new build files and the old tests, 42 of the 245 tests of `build-logic` fail, all in seven classes, and the plan says of each class what becomes of it. For every claim that leaves `build-logic` it names the test of the published plugins that holds it. The gating test of the scripts is there because the source branch, the inception year, the convention's line and the logback line can be lost without a failure anywhere else, and the two floors without a failure of `check`.",
        "steps": [
          {
            "id": "scripts-test",
            "what": "Write the gating test of the four scripts and of the constants' values.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PublishedModuleScriptsGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt"
            ],
            "check": "it passes, and fails for each value taken out on purpose",
            "link": "plan.md#91-the-tests"
          },
          {
            "id": "build-logic-tests",
            "what": "Change the seven classes that fail to what the conventions still do, and delete the one whose convention goes.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/"
            ],
            "check": "`:build-logic:check` passes",
            "link": "plan.md#91-the-tests"
          },
          {
            "id": "samples",
            "what": "Build the harness's Kotlin and plugin samples on the release, and the publishing samples on two multiplatform modules.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt"
            ],
            "check": "`:test-harness:integrationTest` and `:test-harness:nonfunctionalTest` pass",
            "link": "plan.md#declared-sets"
          }
        ],
        "tests": [
          "gating — `PublishedModuleScriptsGatingTest`, new: the plugins, the values and the logback line of each script",
          "component — the changed classes of `build-logic`: the plugin-module convention, the publication and the multiplatform publication",
          "integration and nonfunctional — the harness's samples, on the release: signing, the test sets, the configuration cache and isolated projects",
          "deterministic — `ConventionSamplesDeterministicTest`, changed: the samples' files"
        ],
        "risks": [
          "The scripts are read as text, so the gating test holds what they say and not what it does.",
          "Where the mirror lacks a fresh release and Maven Central answers 429, the harness's samples fail, since they lack the repository's five tries."
        ],
        "source": "plan.md §2.3, §6, §9.1, §9.4, §10; consequences.md §8",
        "link": "plan.md#91-the-tests"
      }
    },
    {
      "id": "contributors-guide",
      "group": "Documents",
      "name": "The contributors' guide",
      "system": "repository-build",
      "where": "`CONTRIBUTING.md`",
      "gap": {
        "kind": "debt",
        "summary": "The contributors' guide describes the build as it is before this change. It says that `build-logic` builds every module but the two test modules, lists what each of its conventions adds and who applies it, and tells the author of a plugin module or of the catalog which conventions to apply.",
        "evidence": [
          "`CONTRIBUTING.md:138-152` — `build-logic`, and the table of its conventions",
          "`CONTRIBUTING.md:166-170` — the modules the latest release builds, two today",
          "`CONTRIBUTING.md:195-198`, `CONTRIBUTING.md:230-232` — what a plugin module and the catalog module apply"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The guide gives the Java floor and the repository's address to all four published modules, and the Kotlin floor to the three plugin modules alone. The plan's text for the guide has the four share both floors.",
            "why": "`build-catalog` publishes no jar and states no Kotlin floor, as the plan has it for the catalog module (§5.4).",
            "when": "The guide and the records",
            "ref": "67493e7",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The mark on the isolated-projects case, in the consequences of #11, says that the multiplatform library sample applies `buildframework.test-sets`, and that `IsolatedProjectsNonFunctionalTest` configures it without running a set's task.",
            "why": "Its first wording said that `markers-core` alone applies the convention, which the nested build made wrong.",
            "when": "Quality Review 1 · Resolution",
            "ref": "0547b4f",
            "link": "plan.md#83-marks-on-the-older-documents"
          },
          {
            "what": "The guide's row on `./gradlew dokkaGeneratePublicationHtml` says that `check` renders each plugin module's own API reference. The plan leaves that row alone.",
            "why": "The release's publishing plugin puts that task on `check`; the reference aggregated at the root is still not part of it.",
            "when": "Document",
            "ref": "6261fd6",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "text": "The section \"The modules the latest release builds\" was made to say what the six modules have, and what each takes from the release and from `build-logic`. It gives the Kotlin floor to the three plugin modules alone, where the plan's text has all four published modules share it. The table of commands also says that `check` renders each plugin module's own API reference, which the release brings, and not the one aggregated at the root.",
            "state": "amended"
          },
          {
            "text": "The sections on a plugin module and on the catalog were cut back to their own. The changelog has its entry under \"Unreleased\", and sixteen older documents have their dated marks. The mark on the release process's file check was written in `21ac13e`, once the rehearsal had passed. One mark in the record of the markers was worded again in `0547b4f`, after Quality Review 1.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One section of the guide says what every module built by the release has.",
            "ref": "plan.md#82-the-contributors-guide",
            "excerpt": {
              "ref": "plan.md#82-the-contributors-guide",
              "heading": "8.2 The contributors' guide",
              "paragraph": "One section says what every module on the release has, and each kind's section names only its own. Repeating it in each kind's section is the other arrangement, which states the same rule in three places.",
              "hash": "6dd2dbc5a2cc"
            }
          },
          {
            "text": "Each kind of module's section names only its own.",
            "ref": "plan.md#82-the-contributors-guide",
            "excerpt": {
              "ref": "plan.md#82-the-contributors-guide",
              "heading": "8.2 The contributors' guide",
              "paragraph": "One section says what every module on the release has, and each kind's section names only its own. Repeating it in each kind's section is the other arrangement, which states the same rule in three places.",
              "hash": "6dd2dbc5a2cc"
            }
          }
        ],
        "defense": "Six of the eight modules now stand on the release, so what they share is the rule and no longer the exception. The table of conventions, the commands and the steps after a release change with it, and the list of places a new module is added to grows by two. The changelog says that the published files stay the same but for a comment. Sixteen older documents get marks where this change overtakes them, and no other edit.",
        "steps": [
          {
            "id": "guide",
            "what": "Rewrite the section on the modules the latest release builds, and the places of the guide that name the conventions.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "each statement holds for the code as built",
            "link": "plan.md#82-the-contributors-guide"
          },
          {
            "id": "changelog",
            "what": "Add the entry under \"Unreleased\".",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "it names #79 and #56",
            "link": "plan.md#prose"
          },
          {
            "id": "marks",
            "what": "Mark the older plan documents where this change overtakes them.",
            "files": [
              "docs/plans/"
            ],
            "check": "each place of the plan's list has its mark",
            "link": "plan.md#83-marks-on-the-older-documents"
          }
        ],
        "tests": [
          "No test reads the guide's text; it is read against the code at the end."
        ],
        "risks": [],
        "source": "plan.md §8.1 to §8.3",
        "link": "plan.md#82-the-contributors-guide"
      },
      "options": [
        {
          "id": "one-section",
          "name": "One section for every module on the release",
          "verdict": "accepted",
          "link": "plan.md#82-the-contributors-guide",
          "summary": "The section \"The modules the latest release builds\" names the six modules, what each takes from the release and what from `build-logic`.",
          "source": "plan.md §8.2"
        },
        {
          "id": "each-kinds-section",
          "name": "The rule repeated in each kind's section",
          "why": "It states the same rule in three places.",
          "verdict": "declined",
          "summary": "The sections on a plugin module, on the catalog and on the test modules would each say it.",
          "source": "plan.md §8.2",
          "link": "plan.md#82-the-contributors-guide"
        }
      ]
    },
    {
      "id": "next-release",
      "group": "Release",
      "name": "The framework's next release",
      "system": "repository-build",
      "where": "`gradle.properties` and the release that follows",
      "gap": {
        "kind": "risk",
        "summary": "The framework has uploaded nothing through its own publishing plugin. `build-logic` made each of its releases, up to `1.2.0`. Maven Central has therefore not yet answered an upload by the plugin of a Gradle plugin module or a version catalog. If it refuses one, nothing is published and the version stays free.",
        "evidence": [
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:260` — the assumption that Maven Central takes both kinds, open until that release",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:1153-1156` — the risk of the first release after this change",
          "`gradle.properties:6` — the framework's version line at `1.2.0`"
        ],
        "source": "the roadmap §11",
        "link": "../65-roadmap-after-1-0-0/architecture.md#11-risks-at-the-systems-level"
      },
      "options": [
        {
          "id": "no-version-moves",
          "name": "No version moves with this change",
          "verdict": "accepted",
          "summary": "It changes what builds the modules, not what they publish. The next release of the framework is the first its own plugin publishes.",
          "source": "the roadmap §10.2",
          "link": "../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No version was moved: `gradle.properties` keeps `1.2.0` for the framework line and `1.0.0` for the markers. The changelog has the change under \"Unreleased\".",
            "state": "as-planned"
          },
          {
            "text": "The four modules were given the publishing plugin of `1.2.0`, so the next release of the framework line goes out through it. The change released nothing and nothing has been uploaded this way yet: that release is still to be made, as a step of its own.",
            "state": "as-planned"
          }
        ],
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "67493e7"
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No version moves, since the published files change in a comment alone.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "`markers-core` and `markers-core-commoncheck` on a release. No release builds a Kotlin Multiplatform library: the plugin for one is [#15][i15]'s, and the two modules move onto it with [#80][i80]. · Anything in `build-logic` from a release. · Sharing the assignments the three plugin modules' scripts repeat ([#21][i21] and the roadmap's unit 20). · The two test modules' sources meeting detekt and the other conventions switched off there ([#82][i82]). · Any change to a source of the published plugins. · A mirror for the Pages workflow ([#74][i74]). · A release or a version move. The published …",
              "hash": "da955fbbf904"
            }
          },
          {
            "text": "The next release of the framework line is the first that its own plugin publishes.",
            "ref": "plan.md#follow-ups",
            "excerpt": {
              "ref": "plan.md#follow-ups",
              "heading": "Follow-ups",
              "paragraph": "The first upload to Maven Central through the publishing plugin, with the next release of the framework (the roadmap's A10). · `markers-core` on a release ([#80][i80]). · The values the scripts repeat ([#21][i21] and the roadmap's unit 20). · The test modules' sources and detekt ([#82][i82]). · Nothing reports that the release in use has fallen behind.",
              "hash": "444337beaf66"
            }
          }
        ],
        "defense": "A release is a step of its own, and nothing here is worth one: a library would receive the same plugins. When the next one comes, the release in use builds, checks and publishes the framework's four modules. Maven Central's answer to a plugin module and a catalog from that plugin stays open until then.",
        "risks": [
          "Maven Central may refuse a kind of module it has not yet met from this plugin. Nothing is then published, and the version stays free."
        ],
        "source": "plan.md §4, §13; consequences.md §7",
        "link": "plan.md#4-non-goals"
      }
    },
    {
      "id": "markers",
      "group": "Left for later",
      "name": "The markers",
      "system": "repository-build",
      "where": "`markers-core/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "`markers-core` stays on `build-logic`, because no release can build it. It is a Kotlin Multiplatform library, a kind the publishing plugin refuses and no released plugin configures. Until it moves, two sources of conventions stand in this build.",
        "evidence": [
          "`markers-core/build.gradle.kts:11-18` — the five conventions it applies",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:23` — a multiplatform module among the kinds the plugin does not publish",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:547-548` — what its move needs first"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "left-to-80",
          "name": "Left to #80, on a release that holds the multiplatform plugin",
          "verdict": "accepted",
          "summary": "#80 follows #15 and takes the last library conventions out of `build-logic`.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "base-plugin-alone",
          "name": "The base plugin alone on `markers-core` now",
          "verdict": "declined",
          "why": "It would take 17 lines out of a convention that goes whole with #80.",
          "summary": "It would give the module its toolchain and detekt, and nothing of its publication.",
          "source": "the roadmap §7.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`markers-core` and `markers-core-commoncheck` stayed on `build-logic`. The script of `markers-core` gained one line, the convention `buildframework.test-repository`, and that of its check module did not change. Their move is left to #80.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "In the terms of R-151 (Systems — the system types and the adoption state) this repository's build stays augmented. The framework now builds six of its eight modules, and `build-logic` adds what no release gives them. Every module of the build, with its verdict:",
              "hash": "4b2866f528fb"
            }
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "markers-core and its check module stay on build-logic, since no release builds a Kotlin Multiplatform library.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "`markers-core` and `markers-core-commoncheck` on a release. No release builds a Kotlin Multiplatform library: the plugin for one is [#15][i15]'s, and the two modules move onto it with [#80][i80]. · Anything in `build-logic` from a release. · Sharing the assignments the three plugin modules' scripts repeat ([#21][i21] and the roadmap's unit 20). · The two test modules' sources meeting detekt and the other conventions switched off there ([#82][i82]). · Any change to a source of the published plugins. · A mirror for the Pages workflow ([#74][i74]). · A release or a version move. The published …",
              "hash": "da955fbbf904"
            }
          }
        ],
        "defense": "The plugin for a multiplatform library is #15's, and `markers-core` moves onto it with #80. Until then it keeps the publication convention, with its guard, and `buildframework.test-sets`. It gains one line here, the convention of the `test` repository, which will also work beside the released plugin.",
        "risks": [
          "Two sources of conventions stand in this build until #80."
        ],
        "source": "plan.md §4, §5.6, §5.7, §12",
        "link": "plan.md#4-non-goals"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The release before it, and no longer `build-logic`, makes, checks and publishes the framework's own plugins and catalog. No library sees it: the published files stay the same but for a comment in four javadoc jars, nothing is published and no version moves. Inside the repository six of the eight modules now stand on a release, and a change to the framework reaches them only with the release that holds it.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "neither version line moves: the published files change in a comment alone. The next release of the framework line is the first its own plugin publishes"
    },
    "none": null,
    "downstream": [
      {
        "who": "`build-base`, `build-jvm-library`, `build-publishing` and `build-catalog`",
        "kind": "artifact",
        "system": "repository-build",
        "effect": "none",
        "summary": "The same files, but for a comment in the style sheet of the javadoc jars of `build-base` and `build-publishing`. No POM and no module metadata changes. From the next release on, the release before it makes them and holds them to its checks.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`markers-core`",
        "kind": "artifact",
        "system": "repository-build",
        "effect": "none",
        "summary": "`build-logic` still makes its files. The javadoc jars of `markers-core` and `markers-core-jvm` hold the same style sheet, and so the same new comment.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that builds on the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "It sees nothing of this change. The plugins and the catalog it applies stay as `1.2.0` has them.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Whoever works on the framework's plugins",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "A change to a plugin reaches the six modules only once it is released and the version in the settings has moved. That holds for detekt's configuration too. The modules' own tests run on the source beside them.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "Whoever builds this repository",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "`check` runs 206 tasks in place of 166, the release's checks of what each module publishes among them. Each of the four modules has a task for every test set, so a set it does not name passes without a test. The first build on a machine also downloads the release's publishing plugin.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The pull request's checks",
        "kind": "operator",
        "system": null,
        "effect": "none",
        "summary": "CI and the rehearsal of the release run before the merge. The rehearsal starts because a comment in `gradle.properties` changes. It signs nothing and publishes nothing.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#80, #70, #15, #67, #17 and #18, later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "#80 can take the last library conventions out of `build-logic` whole, since the `test` repository is a convention of its own. The harness's multiplatform samples and the tests that build them change in the same step. The Gradle of #70 has to be one the release in use runs on. Each later plugin module is built, checked and published by the release from its first version on.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#56",
        "kind": "system",
        "system": "repository-build",
        "effect": "none",
        "summary": "It closes with this change: the publication convention loses its branch for a plugin module, and the publishing plugin refuses one without the Kotlin JVM plugin, with a reason.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "The organization's release process",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Nothing changes there. Its own record names a gap that the rehearsal on this change can close: no plugin module and no catalog made by the publishing plugin has been checked by it yet.",
        "link": "consequences.md#7-follow-ups-this-unit-leaves"
      }
    ],
    "adaptation": [
      {
        "who": "A library that builds on the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to set and nothing to change.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A new module of the framework line",
        "need": "required",
        "system": "repository-build",
        "summary": "It takes the release's plugins as the four modules do, and it is added to the lists the contributors' guide names, the release test's and the scripts' gating test's among them.",
        "link": "plan.md#82-the-contributors-guide"
      },
      {
        "who": "Whoever takes up a later release here",
        "need": "required",
        "system": "repository-build",
        "summary": "What the release newly reports is now held against the framework's own published modules too, and is answered with the move of the version.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md §1 to §5, §7, §8; plan.md §5.10, §8.2",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.6",
        "system": null,
        "what": "The harness's multiplatform samples and the tests that build them change with #80 too.",
        "why": "The revised plan has a sample apply `buildframework.test-sets`, one of the two conventions that go with #80. The other, `buildframework.publication`, is in the samples already.",
        "when": "Quality Review 1 · Resolution",
        "ref": "bfe2de1",
        "link": "consequences.md#4-sibling-units"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-29T12:26:23Z",
    "added": [
      {
        "class": "DeclaredTestSetsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/DeclaredTestSetsComponentTest.kt",
        "tests": 5,
        "rows": [
          "test-sets"
        ],
        "stage": "declared-sets",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestRepositoryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestRepositoryConventionComponentTest.kt",
        "tests": 5,
        "rows": [
          "publication-convention",
          "convention-tests"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "PublishedModuleScriptsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PublishedModuleScriptsGatingTest.kt",
        "tests": 7,
        "rows": [
          "plugin-modules",
          "catalog-module",
          "publication-convention",
          "convention-tests"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "RepositoryBuildFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/RepositoryBuildFilesComponentTest.kt",
        "tests": 8,
        "rows": [
          "release-beside-upload"
        ],
        "stage": "two-lines",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "RepositoryReleaseIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/RepositoryReleaseIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "release-beside-upload"
        ],
        "stage": "two-lines",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      }
    ],
    "amended": [
      {
        "class": "TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "declared-sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "declared-sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
        "tests": 9,
        "rows": [
          "convention-tests"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "test-sets",
          "convention-tests"
        ],
        "stage": "declared-sets",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
        "tests": 6,
        "rows": [
          "convention-tests",
          "publication-convention",
          "test-sets"
        ],
        "stage": "declared-sets",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 6,
        "rows": [
          "publication-convention",
          "convention-tests"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt",
        "tests": 13,
        "rows": [
          "publication-convention",
          "markers",
          "convention-tests"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
        "tests": 5,
        "rows": [
          "convention-tests"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 3,
        "rows": [
          "convention-tests",
          "test-sets"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/SigningDecisionDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "publication-convention"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "MarkersPublicationGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersPublicationGatingTest.kt",
        "tests": 8,
        "rows": [
          "markers"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "HarnessModuleGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt",
        "tests": 3,
        "rows": [
          "publication-convention"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
        "tests": 7,
        "rows": [
          "publication-convention"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationSigningIntegrationTest.kt",
        "tests": 3,
        "rows": [
          "publication-convention",
          "convention-tests"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt",
        "tests": 11,
        "rows": [
          "publication-convention",
          "markers",
          "convention-tests",
          "test-sets"
        ],
        "stage": "test-repository",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
        "tests": 10,
        "rows": [
          "publication-convention",
          "convention-tests",
          "plugin-module-convention"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/IsolatedProjectsNonFunctionalTest.kt",
        "tests": 5,
        "rows": [
          "publication-convention",
          "convention-tests"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
        "tests": 3,
        "rows": [
          "plugin-module-convention"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 26,
        "rows": [
          "release-in-use"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 26,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "test-sets"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "CatalogAliasesGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogAliasesGatingTest.kt",
        "tests": 6,
        "rows": [
          "catalog-module"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "CatalogPublicationGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPublicationGatingTest.kt",
        "tests": 5,
        "rows": [
          "catalog-module"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      },
      {
        "class": "PluginModuleFilesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
        "tests": 14,
        "rows": [
          "published-files"
        ],
        "stage": "four-modules",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T12:26:23Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "build-base": {
          "integration": 6
        },
        "build-publishing": {
          "integration": 21
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "The first runs on GitHub with this change",
      "note": "CI and the rehearsal of the release, on the pull request, before the merge (consequences.md §7)."
    },
    {
      "name": "The first upload through the framework's own publishing plugin",
      "note": "With the next release of the framework line: Maven Central's answer to a Gradle plugin module and a version catalog from that plugin (consequences.md §7)."
    },
    {
      "issue": 80,
      "name": "`markers-core` on a release",
      "note": "The last library conventions leave `build-logic`. It waits for #20 and for a release that holds #15 (consequences.md §4, §7)."
    },
    {
      "issue": 21,
      "name": "The values the four scripts repeat",
      "note": "Each value stated once, in the way a library states it; then the roadmap's unit `roots-adopt` (consequences.md §7)."
    },
    {
      "issue": 82,
      "name": "The sources of the two test modules under every convention",
      "note": "detekt over the tests of `test-harness` and `acceptance-tests`, the new ones among them (consequences.md §7)."
    },
    {
      "name": "A report that the release in use has fallen behind",
      "note": "No issue yet. Dependabot passes over a release whose version does not end as the one in use does, and every check then passes on the older one (consequences.md §7, §8)."
    },
    {
      "name": "A look at the first change Dependabot opens for a release",
      "note": "With the next release it offers, as #23 left it (consequences.md §7)."
    },
    {
      "name": "The release process's record of its known gaps",
      "note": "In SpartanLaboratories/.github, once the rehearsal on this change has passed (consequences.md §7)."
    }
  ],
  "documents": [
    {
      "label": "This repository's own build, step by step",
      "path": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build",
      "note": "what a release takes over of each convention, what `build-logic` keeps, and the way back when a release is at fault"
    },
    {
      "label": "The roadmap's units, in order",
      "path": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is the unit `self-publication`"
    },
    {
      "label": "The alternatives the roadmap weighed",
      "path": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered",
      "note": "the options on this board come from there"
    },
    {
      "label": "Findings: this repository's modules on a release",
      "path": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md",
      "note": "the trial of 2026-12-25: what passed, what failed and which files were the same"
    },
    {
      "label": "Findings: the two kinds of module in the publishing plugin",
      "path": "../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md",
      "note": "what the plugin needed for a Gradle plugin module and a catalog"
    },
    {
      "label": "What #78 leaves to this issue",
      "path": "../78-plugin-and-catalog-modules/consequences.md#4-sibling-units",
      "note": "the two kinds in the publishing plugin, and what no release has shown yet"
    },
    {
      "label": "What #23 leaves to this issue",
      "path": "../23-self-hosting/consequences.md#4-sibling-units",
      "note": "the script that compares published files, and the test-set statements to weigh one place for"
    },
    {
      "label": "The Kotlin floor the plugin modules can state",
      "path": "../68-kotlin-consumer-floor/consequences.md#3-adoption",
      "note": "`\"2.4.0\"`, with this issue or a later change"
    },
    {
      "label": "The first plan of this issue",
      "path": "superseded/plan-2026-12-29.md",
      "note": "what the verdicts were written from; `plan.md` is its revision after Quality Review 1, corrected after Quality Review 2"
    }
  ],
  "notes": {
    "corrections": [
      {
        "when": "2026-12-29",
        "what": "Two reports of the plan's stages arrived late, at 08:08:27 and 08:08:28 UTC. The first was recorded at its arrival and not at its own time, so the second could not be written and the acceptance left the last stage unrecorded. The plan's record is restored from the reports as they were sent: the check ended and the consequences began at 07:56:59, the consequences ended and the closing report began at 08:06:53, and the plan was accepted at 08:07:52 UTC. The record before the first of them was rebuilt and shown to give the board as it stood, and the reports were then applied to it again in their order at their own times."
      },
      {
        "when": "2026-12-29",
        "what": "Two reports of finished substages of the stage \"The test sets in one place\" arrived 33 minutes late and were recorded at their arrival, 08:50:09 and 08:50:10 UTC, after the end of the stage itself. The substages function and modules now stand at the times the reports gave, 08:16:48 and 08:16:53 UTC. The record before the first of them was rebuilt and shown to give the board as it stood, and the reports were then applied to it again in their order at their own times; nothing else changed."
      },
      {
        "what": "A Document step report was recorded at 2026-12-29 12:56:30 UTC: The run sent an estimated time, 12:59:40, which the arrival time replaced. The clock read 12:56:29. It is recorded at 12:56:29 UTC.",
        "when": "2026-12-29",
        "retime": {
          "event": "document",
          "from": "2026-12-29T12:56:30Z",
          "to": "2026-12-29T12:56:29Z"
        }
      },
      {
        "what": "A Document step report was recorded at 2026-12-29 12:38:40 UTC: The time sent was estimated, not read. The run's own log has the event at 12:38:36. It is recorded at 12:38:36 UTC.",
        "when": "2026-12-29",
        "retime": {
          "event": "document",
          "from": "2026-12-29T12:38:40Z",
          "to": "2026-12-29T12:38:36Z"
        }
      },
      {
        "what": "A Quality Review was recorded at 2026-12-29 12:35:50 UTC: The time sent was estimated, not read. The run's own log has the event at 12:35:57. It is recorded at 12:35:57 UTC; the visits it bounds (qa, remediation) move with it.",
        "when": "2026-12-29",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-29T12:35:50Z",
          "to": "2026-12-29T12:35:57Z"
        }
      },
      {
        "what": "A Document step report was recorded at 2026-12-29 13:21:40 UTC: The time sent was estimated, not read. The run's own log has the event at 13:21:24. It is recorded at 13:21:24 UTC.",
        "when": "2026-12-29",
        "retime": {
          "event": "document",
          "from": "2026-12-29T13:21:40Z",
          "to": "2026-12-29T13:21:24Z"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "repository-build": "../../dashboards/repository-build/index.html",
      "version-catalog": "../../dashboards/version-catalog/index.html"
    }
  },
  "issueBoards": {
    "11": "../1-jvm-build-framework/11-markers/dashboard.html",
    "23": "../23-self-hosting/dashboard.html",
    "65": "../65-roadmap-after-1-0-0/dashboard.html",
    "68": "../68-kotlin-consumer-floor/dashboard.html",
    "78": "../78-plugin-and-catalog-modules/dashboard.html"
  }
}
);
