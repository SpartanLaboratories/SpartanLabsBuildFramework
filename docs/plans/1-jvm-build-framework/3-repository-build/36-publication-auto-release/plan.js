/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 36,
  "slug": "36-publication-auto-release",
  "folder": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release",
  "kind": "issue",
  "title": "Publication auto release",
  "issueTitle": "The framework's own publication can release on upload through a Gradle property",
  "function": "The convention `buildframework.publication` in `build-logic` sets up the publication of the five modules this repository publishes. It calls `publishToMavenCentral()` with no arguments, so the Maven publish plugin takes them from Gradle properties: with `mavenCentralAutomaticPublishing=true` set anywhere the build reads properties, the task that uploads the modules also releases them. A release to Maven Central cannot be undone, so the call is to be right before the first one (#14). The fix the issue proposes: both arguments stated in the convention, as the publishing plugin (#8) states them for a library, so that only `publishAndReleaseToMavenCentral` releases, with a component test that sets the property.",
  "status": "building",
  "sized": "2026-12-23T20:29:49Z",
  "parent": null,
  "fixOf": {
    "issue": 3,
    "title": "The repository's own build",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-36-publication-auto-release",
  "baseline": {
    "ref": "main",
    "sha": "9f108577f487159b7a8ff0530017f2c6815b8614",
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
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-23T20:44:01Z",
    "updated": "2026-12-23T21:18:58Z",
    "detail": "Document: 7 of 7 stages done; every stage done.",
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
        "name": "Test-first fix of the publication convention",
        "state": "done",
        "rows": [
          "upload-arguments",
          "release-property-test",
          "changelog",
          "contributing"
        ],
        "started": "2026-12-23T20:37:54Z",
        "finished": "2026-12-23T20:40:14Z",
        "report": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-23T21:18:58Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T20:29:49Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T20:29:49Z",
          "ended": "2026-12-23T20:36:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-23T20:29:49Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-23T20:29:49Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T20:36:58Z",
          "ended": "2026-12-23T20:37:54Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T20:36:58Z"
          },
          "detail": "The publication convention will state both arguments of the upload, with a component test that sets the release properties.",
          "branch": "fix/issue-36-publication-auto-release"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T20:37:54Z",
          "ended": "2026-12-23T20:40:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T20:40:14Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change.",
          "stages": [
            {
              "id": "fix",
              "name": "Test-first fix of the publication convention",
              "state": "done",
              "rows": [
                "upload-arguments",
                "release-property-test",
                "changelog",
                "contributing"
              ],
              "started": "2026-12-23T20:37:54Z",
              "finished": "2026-12-23T20:40:14Z",
              "report": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T20:40:30Z",
          "ended": "2026-12-23T20:44:01Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T20:40:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-23",
              "at": "2026-12-23T20:44:01Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-23",
        "at": "2026-12-23T20:44:01Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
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
          "started": "2026-12-23T20:45:37Z",
          "finished": "2026-12-23T20:52:47Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T20:52:47Z",
          "finished": "2026-12-23T21:03:35Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-23T21:03:35Z",
          "finished": "2026-12-23T21:03:47Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-23T21:03:47Z",
          "finished": "2026-12-23T21:12:15Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-23T21:12:15Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T21:12:54Z",
          "finished": "2026-12-23T21:16:19Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T21:16:19Z",
          "finished": "2026-12-23T21:18:58Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-23",
      "ref": "#36",
      "note": "no research step: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "no architecture: the options weighed for the plan, on the call the publishing plugin already makes for a library"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "A bug fix in one system, the repository's own build, test first: the component test, then the one call of the convention, its documents and the landed records. No version moves, since both lines are at `1.0.0-SNAPSHOT`."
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
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Branch `fix/issue-36-publication-auto-release` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "upload-arguments",
      "group": "Code",
      "name": "The arguments of the framework's upload to Maven Central",
      "system": "repository-build",
      "where": "buildframework.publication.gradle.kts, `mavenPublishing`",
      "gap": {
        "kind": "bug",
        "summary": "An upload of the framework's modules can release them. The convention calls `publishToMavenCentral()` with no arguments, and the Maven publish plugin then reads `automaticRelease` and `validateDeployment` from Gradle properties. With `mavenCentralAutomaticPublishing=true` in a `gradle.properties`, the Gradle home, `-P` or an `ORG_GRADLE_PROJECT_` variable, the upload task depends on the task that releases. The repository sets neither property today. The publishing plugin already gives a library both arguments.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:34` — `publishToMavenCentral()`, in the convention that all five published modules apply",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:19-20` — the convention's own comment, \"with every choice explicit\"",
          "`gradle/libs.versions.toml:10` — the Maven publish plugin at `0.37.0`, whose defaults are the properties `mavenCentralAutomaticPublishing` and `mavenCentralDeploymentValidation`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:55` — a library's call, with `automaticRelease = false` and `DeploymentValidation.VALIDATED`"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
        ],
        "statements": [
          {
            "text": "Gave `publishToMavenCentral` both arguments, `automaticRelease = false` and `DeploymentValidation.VALIDATED`, under a line comment that says why they are given.",
            "state": "as-planned"
          },
          {
            "text": "The upload no longer depends on the task that releases, even with `mavenCentralAutomaticPublishing=true`. The file's header comment says that an upload releases nothing and that `publishAndReleaseToMavenCentral` releases.",
            "state": "as-planned"
          },
          {
            "text": "A release waits at `VALIDATED`, even with `mavenCentralDeploymentValidation=NONE`.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The convention states both arguments of `publishToMavenCentral`, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, so no Gradle property chooses them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "An upload of the framework's modules releases nothing, whatever Gradle property is set.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module that applies `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "fd04d060771a"
            }
          },
          {
            "text": "A release through `publishAndReleaseToMavenCentral` waits until Central has validated the upload.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module that applies `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "fd04d060771a"
            }
          }
        ],
        "defense": "The fault is one call with no arguments, which hands both choices to Gradle properties that any file the build reads can set. Stating them takes the choice away from every property at once, and one call covers all five published modules. `VALIDATED` is what the plugin does with no property set and what a library's publication already states, so a release behaves as it does today. The fix has to land before the first release (#14), since a release cannot be undone.",
        "steps": [
          {
            "id": "both-arguments",
            "what": "In `mavenPublishing { }`, give the call both arguments, with the import of `DeploymentValidation` and a line comment that says why they are given.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the new component test, which failed on the call without arguments, passes",
            "link": "plan.md#3-fix"
          },
          {
            "id": "header-comment",
            "what": "Say in the file's header comment that an upload releases nothing and that `publishAndReleaseToMavenCentral` releases.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the call adds no failure path and no log event",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, its new test with both release properties set"
        ],
        "risks": [
          "A release still takes the whole upload: a build that releases one module and only uploads another releases both, and the convention does not refuse it. A release of the framework names `publishAndReleaseToMavenCentral` for each module it uploads.",
          "A property can no longer switch Central's validation off for a release of the framework."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "both-arguments-validated",
          "name": "Both arguments stated, validation at `VALIDATED`",
          "summary": "An upload releases nothing, and a release waits for Central's validation, as it does with no property set.",
          "verdict": "accepted",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "wait-for-publishing",
          "name": "Validation at `PUBLISHED`",
          "why": "A release would also wait for Central's publishing, which follows by itself once the upload is valid.",
          "verdict": "declined",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.PUBLISHED)",
          "link": "plan.md#3-fix",
          "summary": "The upload still releases nothing; a release waits for one more state of Central's.",
          "source": "plan.md §3"
        },
        {
          "id": "no-validation",
          "name": "Validation at `NONE`",
          "why": "A release would pass before Central has checked anything.",
          "verdict": "declined",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.NONE)",
          "link": "plan.md#3-fix",
          "summary": "The upload still releases nothing; a release does not wait for Central at all.",
          "source": "plan.md §3"
        },
        {
          "id": "refuse-mixed-release",
          "name": "Also refuse a build that releases one module and only uploads another",
          "why": "It guards against another module's release rather than a Gradle property, and a release of the framework releases each module it uploads.",
          "verdict": "declined",
          "link": "plan.md#5-risks-and-edge-cases",
          "summary": "The Maven publish plugin uploads every module of a build in one deployment, so releasing one releases them all. `build-publishing` refuses such a build for a library.",
          "source": "plan.md §5"
        }
      ]
    },
    {
      "id": "release-property-test",
      "group": "Tests",
      "name": "A test of the convention with the release property set",
      "system": "repository-build",
      "where": "PublicationConventionComponentTest.kt, in `build-logic`",
      "gap": {
        "kind": "missing",
        "summary": "No test of the convention sets either property. The one assertion on the upload asks only that the task `publishToMavenCentral` exists, so it passes with the fault in place. The publishing plugin has the test the convention lacks: it writes both properties into the Gradle home, then checks that the upload does not depend on the release.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:227` — the task's name, the one assertion on the upload",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt:134-147` — the publishing plugin's test, with both properties set"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
        ],
        "statements": [
          {
            "text": "Added one test to `PublicationConventionComponentTest`. It writes both properties into the test's Gradle user home, then applies the convention to a version-catalog module. The class's KDoc says what the test covers.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the upload does not depend on the release's task and that `publishAndReleaseToMavenCentral` does. Before the fix the test failed, because the upload depended on that task.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the release's task validates at `VALIDATED`, reading the property by its name. The whole check of `build-logic` passes.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A component test applies the convention to a version-catalog module with `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` set in the test's Gradle user home.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          },
          {
            "text": "The test holds that the upload does not depend on the task that releases, where `publishAndReleaseToMavenCentral` does.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          },
          {
            "text": "The test holds that a release waits at `VALIDATED`.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          }
        ],
        "defense": "The test sets the properties where a developer's own would stand, in the Gradle user home, so it shows the fault as it would happen. Written first, it fails on the untouched convention because the upload depends on the release's task. It also holds that the release task still releases, so the fix cannot pass by switching releases off.",
        "steps": [
          {
            "id": "failing-test",
            "what": "Write the test, with a private helper that names a task's dependencies and one sentence in the class's KDoc.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
            ],
            "check": "with the convention untouched, its first assertion fails",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "build-logic-check",
            "what": "After the fix, run the class again and then `build-logic`'s whole check; no other module's code changes.",
            "check": "`./gradlew :build-logic:check` passes",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, one test added"
        ],
        "risks": [
          "The test reads the validation by the property's name, since the type of the release's task is internal to the Maven publish plugin."
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "options": [
        {
          "id": "one-module-kind",
          "name": "One test on a version-catalog module",
          "summary": "The call is one line of the convention that every kind of module takes, so one kind shows it.",
          "verdict": "accepted",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        },
        {
          "id": "every-module-kind",
          "name": "The same test on every kind of module",
          "why": "Every kind takes the same line, so the other tests would assert the same thing.",
          "verdict": "declined",
          "link": "plan.md#4-regression-test",
          "summary": "The test repeated for a Gradle plugin module and a multiplatform library.",
          "source": "plan.md §4"
        }
      ]
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the upload",
      "system": "repository-build",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of the framework's own upload. The `### Fixed` section of `## [Unreleased]` holds five entries, none of them on what releases the framework's modules.",
        "evidence": [
          "`CHANGELOG.md:91-108` — `### Fixed` and its five entries"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "Added the entry under `### Fixed` of `## [Unreleased]`. It names `mavenCentralAutomaticPublishing`, `SONATYPE_AUTOMATIC_RELEASE` and #36.",
            "state": "as-planned"
          },
          {
            "text": "Left `markers-core/CHANGELOG.md` as it was.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` takes a `### Fixed` entry under `## [Unreleased]` saying that an upload of the repository's own modules no longer releases them when a release property is `true`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "`markers-core/CHANGELOG.md` takes no entry, since the module's published files stay as they are.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "What changes is how the repository uploads its modules, not what it publishes. The root changelog already records the fixes of the repository's own build, and the entry names the properties that no longer release: `mavenCentralAutomaticPublishing` and `SONATYPE_AUTOMATIC_RELEASE`.",
        "steps": [
          {
            "id": "changelog-entry",
            "what": "Write the entry, with both properties named.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "it stands under `### Fixed` of `## [Unreleased]` and names #36",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "root-changelog-only",
          "name": "An entry in the root changelog alone",
          "summary": "The change to the repository's own build is recorded where its other build fixes are.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "markers-changelog-too",
          "name": "An entry in the markers' changelog too",
          "why": "The markers' published files stay as they are, so the entry would tell their user nothing.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "summary": "The markers have a version line and a changelog of their own, and their module takes the same convention.",
          "source": "plan.md §3"
        }
      ]
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributor guide's row on the publication convention",
      "system": "repository-build",
      "where": "CONTRIBUTING.md, the row of `buildframework.publication`",
      "gap": {
        "kind": "missing",
        "summary": "The contributor guide does not say what an upload releases. Its row on `buildframework.publication` lists the signing, the POM, the API reference and the `test` repository, and calls every choice of the publishing plugin explicit, which the upload's two arguments are not.",
        "evidence": [
          "`CONTRIBUTING.md:140` — the convention's row, with nothing on an upload to Maven Central"
        ],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "convention-row",
          "name": "A clause in the convention's own row",
          "verdict": "accepted",
          "summary": "The row already says what the convention does with signing and the `test` repository, so the upload's rule stands beside them.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The row of `buildframework.publication` in `CONTRIBUTING.md` says that an upload to Maven Central releases nothing, whatever Gradle property is set.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The README takes no change, since the project's external shape is as it was.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "A contributor reads what each convention does in this table, so the rule that an upload never releases belongs there. It makes the row's \"every choice explicit\" true of the upload too.",
        "steps": [
          {
            "id": "convention-row-clause",
            "what": "Add the clause to the convention's row.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the row names #36",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CONTRIBUTING.md"
        ],
        "statements": [
          {
            "text": "Added a clause at the end of the convention's row: an upload to Maven Central releases nothing, whatever Gradle property is set. It names #36.",
            "state": "as-planned"
          },
          {
            "text": "Left the README as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "landed-records",
      "group": "Documents",
      "name": "The landed records that carry the release on upload",
      "system": "repository-build",
      "where": "`consequences.md` of #8 and #11",
      "gap": {
        "kind": "debt",
        "summary": "Two landed records will be out of date once the call changes. Those of the publishing plugin (#8) and of the markers (#11) list the release on upload as an open follow-up of this issue. The markers' row is closed for the POMs' address only.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:314` — the follow-up on both arguments, with no closing mark",
          "`docs/plans/1-jvm-build-framework/11-markers/consequences.md:234` — the follow-up on the address and the upload, closed for the address"
        ],
        "source": "#8, consequences §7",
        "link": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves"
      },
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The follow-up rows of #8 and #11 on the release on upload are marked closed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The record of #3 takes a note that the convention gives both arguments, where that issue's plan and as-built record have the call without them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The other places that name #36 as open stay as they are, since they give the position when their units landed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "A reader of a landed record should not find a corrected fault listed as open, nor the old call described with no word that it changed. Each edit links this fix's as-built record, and the landed text around it stays.",
        "steps": [
          {
            "id": "records",
            "what": "Once the change is built, write the note in the record of #3 and the closing marks in those of #8 and #11.",
            "files": [
              "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
              "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
              "docs/plans/1-jvm-build-framework/11-markers/consequences.md"
            ],
            "check": "each edit links this folder's `final-implementation.md`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "close-follow-up-rows",
          "name": "Close the two follow-up rows and note the change in #3's record",
          "summary": "Each record that carries the follow-up says it is done.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "reword-every-mention",
          "name": "Reword every place that names #36 as open",
          "why": "Those places give the position when their units landed.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "summary": "An edit at each place in the landed records that lists this issue as open.",
          "source": "plan.md §3"
        }
      ]
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "An upload of the framework's five modules to Maven Central no longer releases them when a Gradle property says so; only `publishAndReleaseToMavenCentral` releases. No published file changes, nothing is released yet and no version moves. The repository sets neither property and no workflow publishes, so nobody loses a release.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "the change is in the repository's own build; both version lines stay at `1.0.0-SNAPSHOT`"
    },
    "downstream": [
      {
        "who": "Whoever uploads or releases the framework's modules",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "`publishToMavenCentral` uploads and releases nothing, whatever Gradle property is set. `publishAndReleaseToMavenCentral` still releases and always waits for Central's validation, which a property can no longer switch off.",
        "link": "plan.md#1-requirements"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Its uploads cannot turn into a release through a property, which is why this fix lands first. It names `publishAndReleaseToMavenCentral` for each module it uploads, since a release takes the whole upload.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "Consumers of the framework's modules",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "No published file changes, the markers' included.",
        "link": "plan.md#5-risks-and-edge-cases"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever uploads or releases the framework's modules",
        "need": "none",
        "system": "repository-build",
        "summary": "Nothing to change: the repository sets neither property today, and no workflow publishes.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "A library that uses the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to change: the publishing plugin is untouched and has given a library both arguments since #8.",
        "link": "plan.md#2-root-cause"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "plan.md §1, §2, §5, §6",
    "link": "plan.md#5-risks-and-edge-cases"
  },
  "tests": {
    "updated": "2026-12-23T20:44:01Z",
    "added": [],
    "amended": [
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "stage": "fix",
        "tests": 28,
        "rows": [
          "upload-arguments",
          "release-property-test"
        ],
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T20:44:01Z"
        }
      }
    ],
    "relevant": []
  },
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "3": "../dashboard.html",
    "8": "../../8-publishing-plugin/dashboard.html",
    "11": "../../11-markers/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "repository-build": "../../../../dashboards/repository-build/index.html"
    }
  }
}
);
