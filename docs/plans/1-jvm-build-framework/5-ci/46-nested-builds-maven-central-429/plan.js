/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 46,
  "slug": "46-nested-builds-maven-central-429",
  "folder": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429",
  "kind": "issue",
  "title": "Nested builds maven central 429",
  "issueTitle": "CI on main fails at a66ec8b: Plugin tests (TestKit) nested builds get HTTP 429 from Maven Central",
  "function": "Maven Central refuses the CI jobs' requests for rate, and the jobs have nowhere else to get their dependencies. The nested builds of the plugin tests start from an empty Gradle home and download everything they resolve in each run; on `main`, two runs failed at `Plugin tests (TestKit)` with HTTP 429, on 2026-12-20 and 2026-12-24. The `API docs (Dokka)` job, which starts no nested build, failed on the same answer once, on 2026-12-22. The fix the issue proposes: let the builds resolve from the machine, through a shared read-only dependency cache or a repository mirror, or, as a smaller step, retry once a set that failed only on a 429. A bug fix to continuous integration.",
  "status": "building",
  "sized": "2026-12-25T16:52:29Z",
  "parent": null,
  "fixOf": {
    "issue": 5,
    "title": "Continuous integration",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-46-testkit-maven-central-429",
  "baseline": {
    "ref": "main",
    "sha": "5ef76dd68df79b1b0e955bc1a527a2975a114a3c",
    "date": "2026-12-24"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html"
    }
  ],
  "wip": {
    "step": "qa",
    "since": "2026-12-25T17:35:30Z",
    "updated": "2026-12-25T17:35:30Z",
    "detail": "Quality Review 1 running.",
    "steps": [
      "sizing",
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
        "id": "fix",
        "name": "The mirror script, the workflow step and their tests, test-first",
        "state": "done",
        "rows": [
          "nested-build-downloads",
          "job-downloads",
          "workflow-test"
        ],
        "started": "2026-12-25T17:28:00Z",
        "finished": "2026-12-25T17:34:54Z",
        "report": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "qa-pass",
      "at": "2026-12-25T17:35:30Z",
      "note": "Quality Review 1: running"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T16:52:29Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T16:52:29Z",
          "ended": "2026-12-25T17:12:00Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-25T16:52:29Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-25T16:52:29Z"
          },
          "held": true,
          "asked": [
            {
              "text": "Which source should the builds in continuous integration ask for dependencies first?",
              "options": [
                "Google's mirror of Maven Central, with Maven Central behind it",
                "Gradle's read-only dependency cache, filled by each job's own build",
                "A repository manager the organization hosts"
              ],
              "answer": "Google's mirror of Maven Central first, with Maven Central behind it.",
              "asked": "2026-12-25T17:12:00Z",
              "answered": "2026-12-25T17:22:39Z"
            }
          ]
        },
        {
          "since": "2026-12-25T17:22:39Z",
          "ended": "2026-12-25T17:23:43Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T17:22:39Z"
          },
          "detail": "Builds in continuous integration will ask Google's mirror of Maven Central first, with Maven Central behind it.",
          "plan": {
            "state": "writing",
            "since": "2026-12-25T16:52:29Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T17:23:43Z",
          "ended": "2026-12-25T17:28:00Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T17:23:43Z"
          },
          "detail": "The plan has every build of a continuous integration job ask Google's mirror of Maven Central first, through a Gradle init script.",
          "branch": "fix/issue-46-testkit-maven-central-429"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T17:28:00Z",
          "ended": "2026-12-25T17:35:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T17:34:54Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request.",
          "stages": [
            {
              "id": "fix",
              "name": "The mirror script, the workflow step and their tests, test-first",
              "state": "done",
              "rows": [
                "nested-build-downloads",
                "job-downloads",
                "workflow-test"
              ],
              "started": "2026-12-25T17:28:00Z",
              "finished": "2026-12-25T17:34:54Z",
              "report": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request."
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "running",
        "date": "2026-12-25",
        "at": "2026-12-25T17:35:30Z",
        "findings": {}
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
        "text": "Which source should the builds in continuous integration ask for dependencies first?",
        "options": [
          "Google's mirror of Maven Central, with Maven Central behind it",
          "Gradle's read-only dependency cache, filled by each job's own build",
          "A repository manager the organization hosts"
        ],
        "answer": "Google's mirror of Maven Central first, with Maven Central behind it.",
        "asked": "2026-12-25T17:12:00Z",
        "answered": "2026-12-25T17:22:39Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-25T17:12:00Z",
        "ended": "2026-12-25T17:22:39Z",
        "by": "halted"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-25",
      "ref": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46",
      "note": "no research step: the gaps from the issue, the failed runs' reports and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §3 and §4"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "every build of a CI job asks Google's mirror of Maven Central first, with Maven Central behind it"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (which source the builds in continuous integration ask for dependencies first)"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Branch `fix/issue-46-testkit-maven-central-429` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    }
  ],
  "rows": [
    {
      "id": "nested-build-downloads",
      "group": "Code",
      "name": "Where the nested builds get their dependencies",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml, nested-build-set",
      "gap": {
        "kind": "bug",
        "summary": "Every nested build depends on Maven Central answering it. The nested builds share one Gradle home, `build/testkit/home`, which is empty on a hosted runner and is not among the folders the Gradle action caches, so each of the three jobs downloads all its nested builds resolve, in every run. When Maven Central answers 429, the builds that need `kotlin-stdlib`, `detekt-cli`, the Kotlin Gradle plugin or Dokka fail, and `Plugin tests (TestKit)`, a required check, fails with them. The longer retries in `gradle.properties` are the repository's own build's: nothing hands them to a nested build.",
        "evidence": [
          "run 50680122840 (push to `main`, a66ec8b, 2026-12-20): 27 tests failed over five test tasks; its reports hold the answer 429 for `kotlin-stdlib` 2.5.0, `detekt-cli`, the Kotlin Gradle plugin's modules and Dokka 2.3.1",
          "run 51486812388 (push to `main`, 2026-12-24), after the sets were split into a job each: `Nested builds (integrationTest)` failed 49 tests over four test tasks, its reports holding the same answer for the same modules",
          "`.github/workflows/ci.yml:69-95`: the `nested-build-set` job, whose one cache is `setup-gradle`'s",
          "`TestKitHomeLock.kt:42`, `:49`: the nested builds' home, the root's `build/testkit/home`",
          "`PluginSource.kt:39`, `:76`: a sample build's repository is `mavenCentral()`",
          "`gradle.properties:41-42`: the retries, 5 tries from 2 s; no sample build sets them (`SampleProject.kt:126-131` is their `gradle.properties`)"
        ],
        "source": "issue #46; #5's plan §5.1, which chose no cache of this home",
        "link": "../plan.md#51-the-workflow"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The nested builds' home got the init script in every CI job that runs Gradle, so their settings list Google's mirror before Maven Central and the Plugin Portal.",
            "state": "as-planned"
          },
          {
            "text": "Maven Central and the Plugin Portal stayed in the list, behind the mirror, for what it does not hold.",
            "state": "as-planned"
          },
          {
            "text": "The script, `maven-central-mirror.init.gradle.kts`, changed only the repositories the settings name; a build script's own stayed as written.",
            "state": "as-planned"
          },
          {
            "text": "In `build`, `docs` and `nested-build-set`, the step directly before the Gradle command copied the script into `build/testkit/home/init.d`.",
            "state": "as-planned"
          }
        ],
        "files": [
          ".github/gradle/maven-central-mirror.init.gradle.kts",
          ".github/workflows/ci.yml"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every nested build of a CI job asks Google's mirror of Maven Central before Maven Central and the Plugin Portal.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          },
          {
            "text": "What the mirror does not hold comes from the repository behind it.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          },
          {
            "text": "A Gradle init script adds the mirror to the repositories a build's settings name, and leaves a build script's own alone.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          },
          {
            "text": "Each job that runs Gradle copies the script into `build/testkit/home/init.d`, the nested builds' home, before its Gradle command.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          }
        ],
        "defense": "A fix to the CI workflow's surroundings, not to the builds themselves. An init script in a Gradle user home's `init.d` folder applies to every build run with that home, so one script covers the nested builds of every module, and a module that joins later needs no change. The nested builds' home still starts empty, so a run still proves that a cold home resolves.",
        "steps": [
          {
            "id": "3.1",
            "what": "Add the init script that puts Google's mirror first wherever a build's settings name Maven Central or the Plugin Portal.",
            "files": [
              ".github/gradle/maven-central-mirror.init.gradle.kts"
            ],
            "check": "the integration test of §4",
            "link": "plan.md#3-fix"
          },
          {
            "id": "3.2",
            "what": "In `nested-build-set`, directly before the Gradle command, add the step that installs the script into the nested builds' home, with a comment saying why.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`WorkflowsGatingTest`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `MavenCentralMirrorIntegrationTest`, new: the order of the repositories a nested build ends up with",
          "gating — `WorkflowsGatingTest`: the step stands before each Gradle command and names the nested builds' home",
          "the pull request's CI run with the script installed, every job green"
        ],
        "risks": [
          "The mirror is not an officially supported Google product, and Gradle goes on to the next repository only on \"not found\": a 429 or a server error from the mirror fails the build. Removing the step restores Maven Central",
          "The mirror's files are trusted as Maven Central's are, over HTTPS, with no dependency verification; CI publishes no artifact",
          "If a new Gradle no longer compiles the script, every job fails at its settings, not silently"
        ],
        "source": "plan.md §3 items 1 and 2, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "mirror-by-init-script",
          "name": "A mirror of Maven Central added by an init script",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "summary": "Google's copy of Maven Central, synced 12 times a day, asked before Maven Central and the Plugin Portal; a version released hours ago, which the mirror does not hold yet, still comes from the repository behind it. Checked on Gradle 9.7.1, with the configuration cache and isolated projects.",
          "source": "plan.md §3"
        },
        {
          "id": "read-only-dependency-cache",
          "name": "Gradle's read-only dependency cache",
          "why": "Incubating, read from a seeded copy, and a cold job stays on Maven Central.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3; #5's research on the nested-build job"
        },
        {
          "id": "nested-home-in-actions-cache",
          "name": "The nested builds' home in the Actions cache",
          "why": "About 1.1 GB an entry, and a run could pass that an empty home fails.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "retry-after-429",
          "name": "A retry after a 429",
          "why": "It adds requests to a repository that is refusing them, and needs a second Gradle command or continue-on-error, which the workflow's tests forbid.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ]
    },
    {
      "id": "job-downloads",
      "group": "Code",
      "name": "Where the jobs' own builds get their dependencies",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml, build and docs",
      "gap": {
        "kind": "bug",
        "summary": "A job with no nested build fails on the same answer. What the restored Gradle home does not hold, a job's own build requests from Maven Central, its only repository for dependencies. In `API docs (Dokka)` one 429 for the Kotlin Gradle plugin's jar made Gradle disable the repository for the rest of the build, so the next module, `kotlin-stdlib` 2.3.0, failed too and is the one the error names first. The retries in `gradle.properties` apply to this build and did not prevent it, so a remedy for the nested builds alone does not cover it.",
        "evidence": [
          "run 51119651591, first attempt (pull request #50, 2026-12-22): `API docs (Dokka)` failed on `./gradlew dokkaGeneratePublicationHtml` with 429 for `org.jetbrains.kotlin.jvm.gradle.plugin-2.5.0.jar`; the second attempt passed",
          "`.github/workflows/ci.yml:42-43`, `:64-65`: the `build` and `docs` jobs, `setup-gradle` with its default caching",
          "`.github/workflows/pages.yml:41-42`: the site's build runs the same Dokka command the same way",
          "`settings.gradle.kts:7`, `:14`: `mavenCentral()` alone, for plugins and dependencies",
          "`gradle.properties:41-42`: the retries, 5 tries from 2 s"
        ],
        "source": "issue #46, its comment on run 51119651591",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The same step copied the script into `~/.gradle/init.d`, the home of the job's own build and of `build-logic`.",
            "state": "as-planned"
          },
          {
            "text": "`pages.yml`, the site's workflow, was left as it was, on Maven Central alone.",
            "state": "as-planned"
          }
        ],
        "files": [
          ".github/workflows/ci.yml"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each job that runs Gradle copies the same init script into `~/.gradle/init.d`, so its own build and `build-logic` ask the mirror first.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          },
          {
            "text": "The site's workflow keeps resolving from Maven Central; giving it the step is a follow-up.",
            "ref": "plan.md#5-risks",
            "excerpt": {
              "ref": "plan.md#5-risks",
              "heading": "5. Risks",
              "paragraph": "The mirror is not an officially supported Google product. Gradle goes on to the next repository only on \"not found\", so a 429 or a server error from the mirror fails the build. Removing the step restores Central. · Until the mirror syncs a new release, that file comes from Maven Central. · The mirror's files are trusted as Central's are, over HTTPS, with no dependency verification. CI publishes no artifact, so nothing released is built from them. · `pages.yml`, the project site's workflow, is left on Maven Central alone and can meet the same 429. It is not a required check, and none of its …",
              "hash": "871899d58010"
            }
          }
        ],
        "defense": "The same script in the job's own Gradle home covers the failure that starts no nested build, the `API docs (Dokka)` job's. The three required checks keep their names and commands, and builds outside this workflow are untouched.",
        "steps": [
          {
            "id": "3.2",
            "what": "In `build`, `docs` and `nested-build-set`, the same step installs the script into `~/.gradle/init.d`, which serves the job's own build and `build-logic`; `plugin-tests` runs no Gradle and takes no step.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`WorkflowsGatingTest`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`: the step before each of the three Gradle commands",
          "the pull request's CI run with the script installed, every job green"
        ],
        "risks": [
          "The site's workflow, `pages.yml`, can still meet the same 429; it is no required check, and none of its runs has failed on one",
          "The cached Gradle home holds Maven Central's metadata: the first run after the change asks the mirror for it again"
        ],
        "source": "plan.md §3 item 2, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "mirror-by-init-script",
          "name": "A mirror of Maven Central added by an init script",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "summary": "One step copies one script into both of a job's Gradle homes, so every build of the job is covered, the included `build-logic` too.",
          "source": "plan.md §3"
        },
        {
          "id": "read-only-dependency-cache",
          "name": "Gradle's read-only dependency cache",
          "why": "Incubating, read from a seeded copy, and a cold job stays on Maven Central.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3; #5's research on the nested-build job"
        },
        {
          "id": "repository-manager",
          "name": "A repository manager the organization hosts",
          "why": "A service to run and secure.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ]
    },
    {
      "id": "workflow-test",
      "group": "Tests",
      "name": "The workflow's gating test",
      "system": "continuous-integration",
      "where": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
      "gap": {
        "kind": "missing",
        "summary": "No test says where a CI job's builds get their dependencies. `WorkflowsGatingTest` holds the jobs' names, commands, conditions, permissions and pins, and nothing of a cache or a mirror. It also holds `ci.yml` to three Gradle commands, two conditions and no `continue-on-error`, so a step that fills a cache with Gradle, or retries a set, does not pass it as it stands.",
        "evidence": [
          "`WorkflowsGatingTest.kt:74-83`: the only conditions are `failure()` and `always()`, and nothing continues on an error",
          "`WorkflowsGatingTest.kt:105-117`: the three commands, each compared whole",
          "`WorkflowsGatingTest.kt:187-196`: exactly three `./gradlew` in the file, with two options"
        ],
        "source": "the code at the baseline"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "A new test in `WorkflowsGatingTest` compared the line before each of the three Gradle commands with the whole step, both homes in it.",
            "state": "as-planned"
          },
          {
            "text": "The same test checked that `TestKitHomeLock.kt` sets `build/testkit/home`, the home the step names.",
            "state": "as-planned"
          },
          {
            "text": "`MavenCentralMirrorIntegrationTest` asserted the order of the repositories in two tests, each with an offline nested build of its own sample.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`MavenCentralMirrorIntegrationTest` starts two offline nested builds, not one (plan section 3, item 3). Section 4 asks for two samples with different settings, and a build has one settings file, so each sample is a build of its own. The comment above the test sets in `build-logic/build.gradle.kts` says one nested build a test.",
              "hash": "0ebf0d624358"
            }
          }
        ],
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt",
          "build-logic/build.gradle.kts"
        ],
        "changes": [
          {
            "what": "The mirror script's test starts two offline nested builds, one for each sample project, where the plan says one.",
            "why": "The two samples need different settings, and a build has one settings file.",
            "when": "The mirror script, the workflow step and their tests",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`WorkflowsGatingTest` asserts that the line directly before each job's Gradle command is the step that installs the script into both homes.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Both fail today, with no script and no step, and pass after the fix.",
              "hash": "62d1598dcad0"
            }
          },
          {
            "text": "The same test asserts that the nested builds' home the step names is the one `TestKitHomeLock.kt` sets.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Both fail today, with no script and no step, and pass after the fix.",
              "hash": "62d1598dcad0"
            }
          },
          {
            "text": "A new integration test of `build-logic` runs a nested build with the script and asserts the order of its repositories.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Both fail today, with no script and no step, and pass after the fix.",
              "hash": "62d1598dcad0"
            }
          }
        ],
        "defense": "Two tests, since each sees what the other cannot: the gating test holds the step in the workflow, and the integration test shows the order Gradle ends up with. Both fail before the fix and pass after it.",
        "steps": [
          {
            "id": "4.1",
            "what": "Add the test of the step to `WorkflowsGatingTest`, and name the step in the class comment.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "4.2",
            "what": "Add the integration test, which runs one offline nested build on each of two samples: settings that name their plugin repository, and settings that name none.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-logic:integrationTest`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "3.3",
            "what": "Declare the script as an input of the tests that read the repository's files, and name its test in the integration task's description.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, a new test",
          "integration — `MavenCentralMirrorIntegrationTest`, new"
        ],
        "risks": [],
        "source": "plan.md §3 items 3 and 4, §4",
        "link": "plan.md#4-regression-test"
      },
      "options": [
        {
          "id": "workflow-and-behaviour-tests",
          "name": "A gating test of the workflow and an integration test that runs the script",
          "verdict": "accepted",
          "link": "plan.md#4-regression-test",
          "summary": "The gating test compares the line before each Gradle command with the step; the integration test asserts the mirror first for plugins and dependencies, a build script's own repository alone, and no mirror where the settings name neither Maven Central nor the Plugin Portal for dependencies.",
          "source": "plan.md §4"
        },
        {
          "id": "text-check-alone",
          "name": "A text check of the script alone",
          "why": "It would not show the order Gradle ends up with.",
          "verdict": "declined",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        }
      ]
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributor guide's Continuous integration section",
      "system": "continuous-integration",
      "where": "CONTRIBUTING.md, Continuous integration",
      "gap": {
        "kind": "missing",
        "summary": "The contributor guide does not say what a 429 from Maven Central means for a run. Its one entry on a failed request is about a plugin reported as not found; it names a 403 and a dropped connection as causes, and says to re-run the job once. It says nothing of a nested build refused for rate, or of where the jobs' dependencies come from.",
        "evidence": [
          "`CONTRIBUTING.md:77-80`: the entry on `Plugin [id: ...] was not found`",
          "`CONTRIBUTING.md:29`: the first run of the nested sets downloads about 1.5 GB into `build/testkit/home`"
        ],
        "source": "the code at the baseline"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The Continuous integration section gained a bullet: CI's builds ask the mirror first, and a new job that runs Gradle takes the same step.",
            "state": "as-planned"
          },
          {
            "text": "The table's row for `:build-logic:integrationTest` now says that only the assembly script's tests are limited to Linux, and that the init script's tests start offline nested builds on any system.",
            "state": "as-planned"
          }
        ],
        "files": [
          "CONTRIBUTING.md"
        ]
      },
      "options": [
        {
          "id": "bullet-and-table-row",
          "name": "A bullet under Continuous integration, and the commands table's row corrected",
          "verdict": "accepted",
          "summary": "The bullet says that CI's builds ask Google's mirror first, that what it lacks comes from Maven Central, and what a new job that runs Gradle must do; the row of `:build-logic:integrationTest` follows the set's new test, which starts a nested build.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The contributor guide's Continuous integration section says that CI's builds ask the mirror first and that a new job that runs Gradle takes the same step.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          },
          {
            "text": "Its commands table no longer says that `build-logic`'s integration set starts no nested build and is Linux-only as a whole.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          }
        ],
        "defense": "Whoever adds a job learns of the step in the section that describes the jobs, and the commands table stays true once the integration set holds the script's test.",
        "steps": [
          {
            "id": "3.5",
            "what": "Add the bullet under Continuous integration and correct the commands table's row of `:build-logic:integrationTest`.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 5",
        "link": "plan.md#3-fix"
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the fix",
      "system": "continuous-integration",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog's `[Unreleased]` section is empty. The fix changes how CI resolves its dependencies, and nothing records it yet.",
        "evidence": [
          "`CHANGELOG.md:9-11`: `## [Unreleased]`, followed at once by `## [1.0.0]`"
        ],
        "source": "the code at the baseline"
      },
      "options": [
        {
          "id": "fixed-entry",
          "name": "A `### Fixed` entry under `[Unreleased]`",
          "verdict": "accepted",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A `### Fixed` entry under `[Unreleased]` says that CI's builds, the nested builds of the plugin tests among them, ask a mirror of Maven Central first, so its HTTP 429 no longer fails them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "1b5d2b517833"
            }
          }
        ],
        "defense": "The changelog records what lands on the default branch; no version moves, so the entry stays under `[Unreleased]`.",
        "steps": [
          {
            "id": "3.6",
            "what": "Add the `### Fixed` heading and its entry under `[Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 6",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "pending"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "No published artifact changes and no version moves. Every build of the CI workflow, the jobs' own and the nested ones they start, asks Google's mirror of Maven Central first and Maven Central only for what the mirror lacks. Builds on a developer's machine and in the site's workflow resolve as before.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `fix(ci)` change: nothing published changes and no version line moves"
    },
    "none": null,
    "downstream": [
      {
        "who": "The jobs of `ci.yml` that run Gradle: `Build (gradlew build)`, `API docs (Dokka)` and the three nested-build jobs",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "behaviour",
        "summary": "Their builds and the nested builds they start ask the mirror first. A 429 from Maven Central no longer fails them for what the mirror holds; a 429 or a server error from the mirror does.",
        "link": "plan.md#3-fix"
      },
      {
        "who": "`build-logic`'s integration set",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "additive",
        "summary": "It gains the script's test, which starts offline nested builds and runs on every system; the set's other test is still skipped outside Linux.",
        "link": "plan.md#4-regression-test"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever adds a CI job that runs Gradle",
        "need": "required",
        "system": "continuous-integration",
        "summary": "The new job takes the same step directly before its Gradle command, as the contributor guide will say.",
        "link": "plan.md#3-fix"
      },
      {
        "who": "Consumers and other contributors",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt: no artifact, plugin or command changes, and a module whose nested-build tests join later needs no change to the workflow.",
        "link": "plan.md#1-requirements"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "plan.md §1, §3 to §6",
    "link": "plan.md#5-risks"
  },
  "tests": {
    "base": "6ad55579116c1645a3a08b4d923590d8ea284681",
    "updated": "2026-12-25T17:34:54Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MavenCentralMirrorIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt",
        "tests": 2,
        "stage": "fix"
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
        "tests": 1,
        "stage": "fix"
      }
    ],
    "relevant": []
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "Give the project site's workflow the same step",
      "note": "`pages.yml` stays on Maven Central alone and can meet the same 429. It is no required check, and none of its runs has failed on one (plan.md §5)."
    }
  ],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "5": "../dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "continuous-integration": "../../../../dashboards/continuous-integration/index.html"
    }
  }
}
);
