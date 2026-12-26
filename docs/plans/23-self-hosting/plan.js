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
  "status": "planned",
  "sized": "2026-12-26T01:04:40Z",
  "parent": null,
  "fixOf": null,
  "branch": null,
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
    "step": "plan",
    "since": "2026-12-26T01:12:12Z",
    "updated": "2026-12-26T02:31:52Z",
    "detail": "The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off.",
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
      "considered",
      "verdict"
    ],
    "questions": [],
    "research": {
      "phase": "complete",
      "drafted": 0,
      "since": {
        "complete": "2026-12-26T01:12:12Z"
      },
      "nothing": true
    },
    "interview": [],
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
          "state": "current",
          "started": "2026-12-26T02:31:52Z"
        }
      ]
    },
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "plan-stage",
      "at": "2026-12-26T02:31:52Z"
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
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null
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
  "tests": null,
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
