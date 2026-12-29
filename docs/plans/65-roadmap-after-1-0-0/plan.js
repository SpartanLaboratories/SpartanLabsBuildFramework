/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 65,
  "slug": "65-roadmap-after-1-0-0",
  "folder": "docs/plans/65-roadmap-after-1-0-0",
  "kind": "tracking",
  "title": "Roadmap after 1.0.0",
  "issueTitle": "Roadmap after 1.0.0",
  "function": "SpartanLabsBuildFramework #65 orders the work that follows the framework's `1.0.0`: the open issues of this repository, the move of each of the organization's libraries onto the framework, and the move of this repository's own modules onto the framework's releases, as one order. It waits on 37 issues in ten repositories, each planned and landed on its own. This repository's CI and own build come first, then KotlinBottools' move, the Kotlin a library promises its consumers, the moves of WebTools and MyGameTools, multiplatform modules with the three moves they free, and what a library states once for all its modules. Twelve issues stand beside those stages. The roadmap builds nothing itself and closes once its issues have.",
  "status": "building",
  "sized": null,
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "4236194957039ba01d4329171595b383961d79f0",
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
    },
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
    },
    {
      "slug": "published-output-checks",
      "name": "Published-output checks",
      "slot": 6,
      "top": "Published-output checks",
      "status": "built",
      "board": "docs/dashboards/published-output-checks/index.html"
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
      "slug": "base-plugin",
      "name": "Base plugin",
      "slot": 3,
      "top": "Base plugin",
      "status": "built",
      "board": "docs/dashboards/base-plugin/index.html"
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
      "slug": "markers",
      "name": "Markers",
      "slot": 7,
      "top": "Markers",
      "status": "built",
      "board": "docs/dashboards/markers/index.html"
    },
    {
      "slug": "spartanlabsbuildframework",
      "name": "SpartanLabsBuildFramework",
      "slot": 0,
      "top": "SpartanLabsBuildFramework",
      "status": "built",
      "board": "docs/dashboards/index.html"
    },
    {
      "slug": "another-repository",
      "name": "Another repository",
      "slot": 0,
      "top": "Another repository",
      "status": "built",
      "board": null
    },
    {
      "slug": "project-site",
      "name": "Project site",
      "slot": 11,
      "top": "Project site",
      "status": "built",
      "board": "docs/dashboards/project-site/index.html"
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-25T16:52:29Z",
    "updated": "2026-12-29T04:37:24Z",
    "detail": "10 of 37 units landed; SpartanLaboratories/WebTools#128 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": null,
    "history": {},
    "next": "move-webtools-jvm",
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
      "label": "Current state read",
      "date": "2026-12-24",
      "ref": "architecture.md#2-current-state",
      "note": "the framework at `1.0.0`, its twenty open issues and every public repository of the two organizations, each read at a named commit"
    },
    {
      "column": "considered",
      "label": "Alternatives weighed",
      "date": "2026-12-24",
      "ref": "architecture.md#9-alternatives-considered",
      "note": "the orders and scopes weighed, each with what would make it win"
    },
    {
      "column": "verdict",
      "label": "The units in order",
      "date": "2026-12-24",
      "ref": "architecture.md#10-decomposition",
      "note": "the units, what each needs first and what waits; on `main` since PR #66"
    },
    {
      "column": "verdict",
      "label": "The design amended",
      "date": "2026-12-26",
      "ref": "architecture.md#71-this-repositorys-own-build",
      "note": "this repository's own modules move onto the framework's releases, three new units and three filed issues join, and each need says how it is met; on `main` since PR #77"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#46 started"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#46 landed"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "The design amended: six units join, 37 in all"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#23 started"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#57 landed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "SpartanLaboratories/.github#36 landed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#63 landed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#23 landed"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#73 landed"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#78 landed"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "SpartanLaboratories/KotlinBottools#89 landed"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#68 landed"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#69 landed"
    }
  ],
  "rows": [
    {
      "id": "ci-dependency-resolution",
      "group": "Stage 1: ground",
      "name": "CI's dependency resolution",
      "system": "continuous-integration",
      "where": "the nested-build test jobs and the API docs job",
      "unit": {
        "n": 1,
        "slug": "ci-dependency-resolution",
        "title": "CI on main fails at a66ec8b: Plugin tests (TestKit) nested builds get HTTP 429 from Maven Central",
        "issue": 46,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-25"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-20",
          "landed": {
            "pr": 75,
            "merge": "988ddeaff5c4b809a74939cb2aabf71f2b34bcc3",
            "date": "2026-12-25"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "Maven Central throttles this repository's CI into failure. The nested builds and the API docs job each ask it for the Kotlin standard library, detekt and Dokka, and it answers 429; the push of `095ffaa` to `main` failed that way in two jobs.",
        "evidence": [
          "`superseded/architecture-2026-12-25.md:97` — the push of `095ffaa` failed in `Nested builds (integrationTest)` and `Plugin tests (TestKit)` with Maven Central's answer 429",
          "run 50680122840 at `a66ec8b`, as #46 records it: 6 of 12 tests of `:build-base:integrationTest` failed on 429"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-framework-at-100"
      },
      "options": [
        {
          "id": "resolve-without-central",
          "name": "CI resolves what its builds and nested builds need without Maven Central throttling a job",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "CI's builds and their nested builds ask a mirror of Maven Central first, so that Maven Central's throttling fails no job.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "One system, the continuous integration, first because every later unit lands through its jobs.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "CI's load on its mirror of Maven Central grows with each further plugin module that has nested-build tests."
        ],
        "source": "architecture.md §10.1 unit 1",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#46 landed through PR #75 as 988ddea. Every job of the CI workflow that runs Gradle first installs an init script, so its own build and the nested builds it starts ask Google's mirror of Maven Central first and Maven Central only for what the mirror does not hold. A plugin module whose nested-build tests join later needs no change to the workflow. A mirror that throttles or is down still fails a job.",
        "merge": "988ddeaff5c4b809a74939cb2aabf71f2b34bcc3",
        "pr": 75
      }
    },
    {
      "id": "self-hosting",
      "group": "Stage 1: ground",
      "name": "The framework built by its own release",
      "system": "test-harness",
      "where": "test-harness and acceptance-tests",
      "unit": {
        "n": 2,
        "slug": "self-hosting",
        "title": "test-harness and acceptance-tests built by the latest release",
        "issue": 23,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-07",
          "landed": "2026-12-26"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/23-self-hosting/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-07",
          "landed": {
            "pr": 81,
            "merge": "c9b3b6aebef5d44871065e3739eae297e5d45912",
            "date": "2026-12-26"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing in this repository takes the released artifacts as Maven Central serves them. `build-logic` builds every module, `test-harness` and `acceptance-tests` among them, so a fault in the released plugins would first show in a library's move.",
        "evidence": [
          "`test-harness/build.gradle.kts:18` — the module applies `buildframework.kotlin-jvm` from `build-logic`",
          "`acceptance-tests/build.gradle.kts:19` — the same convention"
        ],
        "source": "architecture.md §7.1",
        "link": "architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "released-plugin",
          "name": "`test-harness` and `acceptance-tests` built by the released JVM library plugin from Maven Central",
          "verdict": "accepted",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "named-in-a-catalog-file",
          "name": "The release named in a catalog file of this repository",
          "verdict": "declined",
          "why": "It works in the build and nothing moves it: GitHub refuses Dependabot's change to a catalog file that the settings declare.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "`test-harness` and `acceptance-tests` are built by the released JVM library plugin from Maven Central.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The import of the released catalog in the settings names the release, for every plugin of the framework.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "01b01ffbe24f"
            }
          },
          {
            "text": "A Dependabot file moves that one version.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Each of the two modules switches off, in its own script, what its sources do not meet as they are.",
            "ref": "architecture.md#104-what-is-new",
            "excerpt": {
              "ref": "architecture.md#104-what-is-new",
              "heading": "10.4 What is new",
              "paragraph": "Each row of the first table is work with no issue at the baseline. This document files none.",
              "hash": "a19eed5205ff"
            }
          },
          {
            "text": "It is the first of three steps that put this repository's own modules on a release, before #79 and #80.",
            "ref": "architecture.md#104-what-is-new",
            "excerpt": {
              "ref": "architecture.md#104-what-is-new",
              "heading": "10.4 What is new",
              "paragraph": "Each row of the first table is work with no issue at the baseline. This document files none.",
              "hash": "a19eed5205ff"
            }
          }
        ],
        "defense": "This repository meets its release before a library does, in two small unpublished modules.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the framework's published modules, to #79 and #80",
          "what the two modules switch off, a unit each once this has shown what they meet"
        ],
        "risks": [],
        "source": "architecture.md §10.1 unit 2",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#23 landed through PR #81 as c9b3b6a. The framework's `1.0.0`, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin, and `build-logic` builds every other module. The settings name the release once. Detekt stays off in both modules, and explicit API mode and the API check in `test-harness`, since their sources do not meet them yet. Dependabot may move the release's version and nothing else; it first ran right after the merge, read `1.0.0` from the settings and had no later one to offer.",
        "merge": "c9b3b6aebef5d44871065e3739eae297e5d45912",
        "pr": 81
      }
    },
    {
      "id": "own-release-guard",
      "group": "Stage 1: ground",
      "name": "This build's release guard",
      "system": "repository-build",
      "where": "build-logic, the publication convention",
      "unit": {
        "n": 3,
        "slug": "own-release-guard",
        "title": "The framework's own build does not refuse a release of one module beside an upload of another",
        "issue": 57,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-23",
          "landed": "2026-12-26"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-23",
          "landed": {
            "pr": 83,
            "merge": "cb54f18e6139cb17a8c1e67da046069df6049493",
            "date": "2026-12-26"
          }
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "This build does not refuse a release of one module beside an upload of another. Maven Central takes what one build uploads as one deployment, so releasing one module releases the other with it, and a release cannot be undone.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:27` — an upload releases nothing and `publishAndReleaseToMavenCentral` releases; the convention holds no refusal of the two together (#57)"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "guard-in-convention",
          "name": "This build refuses a release of one module beside an upload of another",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "This build refuses a release of one module beside an upload of another, as `build-publishing` already does for a library.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It comes before the next release: the first fix release and that of #78 move the framework line alone, and #20 releases the markers alone.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "Its guard stands until #80, which puts `markers-core` under the released plugin's own.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "01b01ffbe24f"
            }
          }
        ],
        "defense": "One convention of this build. It waits for neither #46 nor #23.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 3",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#57 landed through PR #83 as cb54f18. A build that releases one module and only uploads another at a release version fails before any task runs, and the failure names the module and the release. Every other build passes as before while isolated projects are off, as they are here. With them on, an upload at a release version without its release is refused even where nothing would release it.",
        "merge": "cb54f18e6139cb17a8c1e67da046069df6049493",
        "pr": 83
      }
    },
    {
      "id": "release-process",
      "group": "Stage 1: ground",
      "name": "The release process and the publishing plugin",
      "system": "another-repository",
      "where": "SpartanLaboratories/.github · the organization's release process",
      "unit": {
        "n": 4,
        "slug": "release-process",
        "title": "The release process recognises a module the publishing plugin publishes",
        "issue": "SpartanLaboratories/.github#36",
        "blockedBy": [],
        "versions": "no artifact: the organization's documents",
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/dashboard.html",
          "asOf": "2026-12-26",
          "created": "2026-12-25",
          "landed": {
            "pr": 48,
            "merge": "e9cae6a21d5d1d2cc80e3f0516bba93794d95871",
            "date": "2026-12-26"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The organization's release process does not recognise a module the publishing plugin publishes. It finds a published module by the module's `coordinates(...)` call, which a module on the plugin does not make.",
        "evidence": [
          "`architecture.md:853` — the release process recognises a published module by a declaration the plugin replaces"
        ],
        "source": "architecture.md §7.10",
        "link": "architecture.md#710-organization-rules-and-documents"
      },
      "options": [
        {
          "id": "recognise-the-plugin",
          "name": "The release process recognises every module the publishing plugin publishes",
          "verdict": "accepted",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-organization-rules-and-documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The release process recognises every module the publishing plugin publishes: a library's module, a Gradle plugin module with its plugin markers, and a version catalog.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It lands before the first library's move, KotlinBottools#89, and every move needs it.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It lands before #79, after which nothing declares `coordinates(...)` for the framework's four modules.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "Documents only, in the organization's own repository.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 4",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "SpartanLaboratories/.github#36 landed through pull request SpartanLaboratories/.github#48 as e9cae6a. The shared rehearsal's file check asks for the marker of each plugin a module declares and for a version catalog's file, and a missing one stops a rehearsal and a publish. The framework's `1.0.0` files pass. No plugin module or version catalog published by the publishing plugin has been checked: `1.1.0`, the first release whose publishing plugin takes either kind, came out on 2026-12-29, and none has been published with it yet.",
        "merge": "e9cae6a21d5d1d2cc80e3f0516bba93794d95871",
        "pr": 48
      }
    },
    {
      "id": "umbrella-check-missing-folder",
      "group": "Stage 1: ground",
      "name": "Umbrella check: a folder that does not exist",
      "system": "published-output-checks",
      "where": "build-publishing, the umbrella-jar checks",
      "unit": {
        "n": 5,
        "slug": "umbrella-check-missing-folder",
        "title": "The umbrella-jar check does not notice a module folder that does not exist",
        "issue": 63,
        "blockedBy": [],
        "versions": "a fix release of the framework, with #73 and #37",
        "dates": {
          "created": "2026-12-24",
          "landed": "2026-12-26"
        },
        "after": [
          57
        ],
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-24",
          "landed": {
            "pr": 85,
            "merge": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
            "date": "2026-12-26"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "The umbrella-jar check passes a module name that matches no folder. A misspelled name is read as a module with no Kotlin source, so the check can pass over the very fault it is there to find.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:58` — `moduleSources` walks `<module>/src/main/kotlin` and gives an empty list when the folder is not there"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "report-the-folder",
          "name": "The check reports a module folder that does not exist",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The umbrella check reports a module folder that does not exist.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It is released with #73 and #37 as the first fix release: what a check reports is no part of the surface.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          },
          {
            "text": "It follows #57 in the order, so that a release guard stands before that release.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "A bug fix to one published check, in one unit of the order with #73 and #37.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 5",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#63 landed through PR #85 as 1972e01. Both umbrella checks fail on a listed module name that is no folder under the settings directory, whatever the jar holds, and removing a listed folder runs them again. A wrong name that happens to name a folder with no Kotlin source can still pass. The framework line in the repository is at `1.0.1`.",
        "merge": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
        "pr": 85
      }
    },
    {
      "id": "java-floor-versioned-classes",
      "group": "Stage 1: ground",
      "name": "Java-floor check: versioned classes",
      "system": "published-output-checks",
      "where": "build-publishing, the Java-floor check",
      "unit": {
        "n": 6,
        "slug": "java-floor-versioned-classes",
        "blockedBy": [],
        "issue": 73,
        "title": "verifyJavaFloor skips versioned classes that the floor's own Java release loads",
        "after": [
          57
        ],
        "versions": "a fix release of the framework, with #63 and #37",
        "dates": {
          "created": "2026-12-25",
          "landed": "2026-12-27"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-25",
          "landed": {
            "pr": 88,
            "merge": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
            "date": "2026-12-27"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "The Java floor's check can pass a class that fails to load on the floor's own Java release. It leaves out every class under `META-INF/versions/`, whatever its release folder, and a runtime of the floor's release loads those up to its own release.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:139` — no class under `META-INF/versions/` is checked",
          "#73 — reproduced with the same rule in OrganizationPage; here it is read from the code, not run"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "held-where-loaded",
          "name": "A versioned class held to the floor where a runtime of the floor's release loads it",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "statements": [
          {
            "text": "The Java floor's check holds a versioned class to the floor where a runtime of the floor's release loads it.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It is released with #63 and #37 as the first fix release: what a check reports is no part of the surface.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          },
          {
            "text": "It follows #57 in the order, so that a release guard stands before that release.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "A bug fix to one published check, in one unit of the order with #63 and #37.",
        "source": "architecture.md §10.1 unit 5",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#73 landed through PR #88 as f72c54b. `verifyJavaFloor` leaves a class out only where it sits in the folder of a release above the floor under `META-INF/versions/`, and holds every other class of the jars and the runtime classpath to the floor. A class there built for a newer release than its folder names still passes, a follow-up under #86. The fix is out in `1.0.1`, released on 2026-12-27.",
        "merge": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
        "pr": 88
      }
    },
    {
      "id": "isolated-projects-limit",
      "group": "Stage 1: ground",
      "name": "The JVM library plugin under isolated projects",
      "system": "jvm-library-plugin",
      "where": "build-jvm-library",
      "unit": {
        "n": 7,
        "slug": "isolated-projects-limit",
        "title": "With isolated projects, the JVM library plugin fails in a root project with any project below it",
        "issue": 37,
        "blockedBy": [],
        "versions": "a fix release of the framework, with #63 and #73",
        "dates": {
          "created": "2026-12-15",
          "landed": "2026-12-27"
        },
        "after": [
          57
        ],
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-15",
          "landed": {
            "pr": 89,
            "merge": "e2f198c1e4cb5940e23ef3bd3553536debf6b497",
            "date": "2026-12-27"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "With isolated projects, the JVM library plugin fails in a root project that has a project below it. The binary-compatibility validator it applies reaches into every project below, and nothing states the limit.",
        "evidence": [
          "`architecture.md:148` — #19 ends it; until then the limit is stated, or the plugin fails early with a clear message",
          "#37 — `Project ':' cannot access 'Project.configurations' functionality on subprojects via 'allprojects'`"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "state-or-fail-early",
          "name": "The limit is stated, or the plugin fails early with a clear message",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "wait-for-kotlin",
          "name": "Leave it to the Kotlin plugin's own ABI validation, #19",
          "verdict": "declined",
          "why": "#19 ends the limit, but waits for a Kotlin release whose ABI validation needs no opt-in; until then the plugin's users meet an unclear failure.",
          "source": "architecture.md §10.3",
          "link": "architecture.md#103-what-waits-and-for-what"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The plugin's limit under isolated projects is stated, or the plugin fails early.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The rest of the issue waits for #19, which ends it.",
            "ref": "architecture.md#103-what-waits-and-for-what",
            "excerpt": {
              "ref": "architecture.md#103-what-waits-and-for-what",
              "heading": "10.3 What waits, and for what",
              "paragraph": "Three recorded gaps have no issue and no unit here, since no move needs them: the workflows' action pins, which a later change to the Dependabot file of unit 2 can take over (`5-ci/consequences.md:148-150`); a CI job on Windows (`5-ci/consequences.md:153`); and the repository settings that are set by hand.",
              "hash": "3f6300bdd037"
            }
          },
          {
            "text": "It is released with #63 and #73 as the first fix release.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "The half of the defect that does not wait for Kotlin.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the limit itself, which ends with #19"
        ],
        "risks": [],
        "source": "architecture.md §10.1 unit 5",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#37 is open. Its interim part landed through PR #89 as e2f198c and is out in `1.0.1`; its rest waits for #19."
      }
    },
    {
      "id": "plugin-and-catalog-modules",
      "group": "Stage 1: ground",
      "name": "Plugin modules and catalogs in the publishing plugin",
      "system": "publishing-plugin",
      "where": "build-publishing, the kinds of module it publishes",
      "unit": {
        "n": 8,
        "slug": "plugin-and-catalog-modules",
        "blockedBy": [],
        "issue": 78,
        "title": "A Gradle plugin module and a version catalog in the publishing plugin",
        "after": [
          57
        ],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-26",
          "landed": "2026-12-27"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/78-plugin-and-catalog-modules/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-26",
          "landed": {
            "pr": 93,
            "merge": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
            "date": "2026-12-27"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The publishing plugin publishes neither a Gradle plugin module nor a version catalog. This repository has three modules of the first kind and one of the second, so `build-logic`'s own convention publishes them, without the checks the plugin gives a library.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:14` — both kinds are among those the plugin refuses",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:53` — this build's own publication of a plugin module, and at line 57 of a catalog"
        ],
        "source": "architecture.md §7.1",
        "link": "architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "two-more-kinds",
          "name": "Two more kinds of module in the publishing plugin",
          "verdict": "accepted",
          "source": "architecture.md §8",
          "link": "architecture.md#8-extension-and-stability"
        },
        {
          "id": "plugin-for-plugin-modules",
          "name": "A plugin of the framework for Gradle plugin modules, with an id and a catalog alias",
          "verdict": "declined",
          "why": "It is a name to keep through `1.x` for two lines and one user, and the publishing plugin would have to learn the kind all the same.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "plugin-for-catalogs",
          "name": "A plugin of the framework for version catalogs",
          "verdict": "declined",
          "why": "Nothing is left for it to hold: what a catalog module states is its own entries.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "after-multiplatform",
          "name": "The two kinds after the multiplatform plugin, all three in one design",
          "verdict": "declined",
          "why": "`build-logic` would still make the releases of #68, #69 and #15, and a library's first upload through the plugin could come before the framework's own.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [
          "a plugin id for Gradle plugin modules, until a second repository publishes one"
        ],
        "risks": [
          "It is one more release in the framework's namespace on Maven Central, where seven releases a month are counted; one that waits for the next month holds back #79."
        ],
        "statements": [
          {
            "text": "The publishing plugin publishes a Gradle plugin module that has Kotlin, and a version catalog.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The POMs of the plugin markers are filled, each check and the API reference apply by kind, and the release-metadata check gets a rule for a catalog.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It adds no plugin id, setting or task name.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Publishing both kinds is Stable Core: the framework goes on publishing them through `1.x`.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "A Gradle plugin module without Kotlin stays refused, and one that applies `com.gradle.plugin-publish` is not covered.",
            "ref": "architecture.md#4-non-goals",
            "excerpt": {
              "ref": "architecture.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No unit's design. Setting names, task names, file lists and tests belong to each unit's own design or plan. · No dates and no version numbers. R-150 gives each release its number from what it changes. Section 10.2 says only which kind of release a unit rides. · No library's own roadmap. KotlinBottools' phases, GeneralTools `3.0.0`, SpartanGraphics' steps to its first release and MyGameTools' next major release are named only where a move attaches to them. · Module kinds no build of the organization has. The Android and web device-family modules R-133 names (`-android`, `-web`). No unit here …",
              "hash": "94b835a4fef1"
            }
          },
          {
            "text": "The plugin gets its notion of a kind of module from this unit or from #15, whichever lands first.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It is a feature release, which `build-logic`'s convention publishes as it published `1.0.0`.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          },
          {
            "text": "It follows #57 in the order: its release moves the framework line and leaves `markers-core` where it is.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "One addition to the publishing plugin, which #79 needs on Maven Central before this repository's own modules can move.",
        "source": "architecture.md §10.1 unit 5a",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#78 landed through PR #93 as 197ce0f. The publishing plugin publishes a Gradle plugin module written in Kotlin and a version catalog beside a library, and applies its checks and the API reference by the module's kind. A plugin marker's POM takes its name and description from the settings where the plugin's declaration states none. At a release version a catalog that names a snapshot fails its check, unless the one new setting turns that rule off. A module of any other kind is refused with an error that says why. It is out in `1.1.0`, released on 2026-12-29; no module of either kind has been uploaded by this plugin.",
        "merge": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
        "pr": 93,
        "changes": [
          {
            "what": "One setting is added, `checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default. The Verdict has the unit add none.",
            "why": "A catalog that names a snapshot fails at a release version by default, and a library that means to publish one needs a way to allow it.",
            "when": "#78 landing",
            "ref": "architecture.md#8-extension-and-stability"
          },
          {
            "what": "A module that applies `com.gradle.plugin-publish` is refused, with an error that names that plugin. The Verdict left such a module uncovered.",
            "why": "No build of the organization has one, and the error tells its author why the module is not published.",
            "when": "#78 landing",
            "ref": "architecture.md#4-non-goals"
          }
        ]
      }
    },
    {
      "id": "self-publication",
      "group": "Stage 1: ground",
      "name": "The framework's modules on a release",
      "system": "repository-build",
      "where": "build-base, build-jvm-library, build-publishing and build-catalog",
      "unit": {
        "n": 9,
        "slug": "self-publication",
        "blockedBy": [
          23,
          "SpartanLaboratories/.github#36",
          78
        ],
        "issue": 79,
        "title": "The framework's own modules built and published by its latest release",
        "needs": [
          {
            "from": 78,
            "artifact": "io.github.spartanlaboratories:build-publishing",
            "version": "1.1.0",
            "out": true
          }
        ],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-26",
          "landed": null
        },
        "reading": {
          "status": "building",
          "step": "document",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-26"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The framework's releases skip the checks every library's release passes. `build-logic` builds, checks and publishes the three plugin modules and the catalog, and nothing has been uploaded through the publishing plugin yet.",
        "evidence": [
          "`build-publishing/build.gradle.kts:14` — the module is published by `buildframework.publication`, as the other plugin modules are",
          "`build-catalog/build.gradle.kts:20` — the same convention",
          "`docs/plans/1-jvm-build-framework/14-first-release/consequences.md:185` — the framework's own release runs none of the checks"
        ],
        "source": "architecture.md §7.1",
        "link": "architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "whole-in-one-change",
          "name": "The four modules on the latest release, their publication with the rest in one change",
          "verdict": "accepted",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "no-more-than-the-test-modules",
          "name": "Nothing more than #23",
          "verdict": "declined",
          "why": "The framework's releases would go on without the checks a library's pass, and the first upload through the publishing plugin would be a library's.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "half-with-self-hosting",
          "name": "The plugin modules' compile, analysis and test half with #23",
          "verdict": "declined",
          "why": "Three scripts would change twice, and the smallest step would carry published modules.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "catalog-on-build-logic",
          "name": "The catalog left on `build-logic`",
          "verdict": "declined",
          "why": "The publication convention, its signing rule and its release guard would stay for one module, whose release would run none of the checks.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "from-current-source",
          "name": "This build made from its own current source",
          "verdict": "declined",
          "why": "A fault in the source then stops the build that has to make its fix, and nothing here meets the files as Maven Central serves them.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [
          "the two lines no release gives a Gradle plugin module",
          "the conventions for tests that start nested builds, which stay on `build-logic`"
        ],
        "risks": [
          "The first release after it is made by a plugin that has uploaded no module of its two kinds.",
          "Until #80, a build has modules on the released plugin beside `markers-core` on `build-logic`'s convention, which a trial planned and did not run."
        ],
        "statements": [
          {
            "text": "`build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` are built, checked and published by the latest release, with any plugin module that has landed by then.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "a716901f98f0"
            }
          },
          {
            "text": "`buildframework.plugin-module` shrinks to two lines, and the two kinds of module leave `buildframework.publication`.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "a716901f98f0"
            }
          },
          {
            "text": "The files each module publishes are compared with those of the convention it leaves, and each difference is named.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "db16e9a85148"
            }
          },
          {
            "text": "A test shows that a release of either version line beside a mere upload of the other is refused.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "db16e9a85148"
            }
          },
          {
            "text": "It needs #23 and SpartanLaboratories/.github#36 landed, and #78 on Maven Central.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "a716901f98f0"
            }
          },
          {
            "text": "It moves no version: the next release of the framework line is the first that the framework publishes through its own plugin.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          },
          {
            "text": "It closes #56: the branch for a Gradle plugin module leaves the convention.",
            "ref": "architecture.md#103-what-waits-and-for-what",
            "excerpt": {
              "ref": "architecture.md#103-what-waits-and-for-what",
              "heading": "10.3 What waits, and for what",
              "paragraph": "Three recorded gaps have no issue and no unit here, since no move needs them: the workflows' action pins, which a later change to the Dependabot file of unit 2 can take over (`5-ci/consequences.md:148-150`); a CI job on Windows (`5-ci/consequences.md:153`); and the repository settings that are set by hand.",
              "hash": "1cb798cc669c"
            }
          }
        ],
        "defense": "The framework's releases pass the checks a library's do, and this repository meets Maven Central through the plugin before a library has to.",
        "source": "architecture.md §10.1 unit 5b",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "complete",
        "summary": "Built on #79's branch and through its last Quality Review; not merged yet. The framework's `1.2.0`, as Maven Central serves it, builds, checks and publishes `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` through its JVM library and publishing plugins, with the checks every library's release passes. `build-logic` keeps the markers' conventions and what no release gives: two statements for a Gradle plugin module, the test repository, the nested-build tests and the names of a module's test sets. The five published modules give the same 41 files as before but for one comment in the style sheet of the API references. No version moves, so nothing has been uploaded to Maven Central this way yet; the next release of the framework line is the first.",
        "changes": [
          {
            "what": "The test repository, with the rule that leaves a publication to it unsigned, leaves `buildframework.publication` too and is a convention of its own, `buildframework.test-repository`. The Verdict takes only the two kinds of module out of it.",
            "why": "All five published modules need the two, and four of them no longer apply the publication convention.",
            "when": "#79",
            "ref": "../79-self-publication/plan.md#56-the-publication-convention-and-the-test-repository"
          },
          {
            "what": "A module on the release names its test sets with one call, `declareTestSets`, a function of `build-logic` that the roadmap has no unit for.",
            "why": "The scripts of the two test modules repeated the same statements, and four more modules would have too.",
            "when": "#79",
            "ref": "../79-self-publication/plan.md#57-the-test-sets"
          }
        ]
      }
    },
    {
      "id": "move-kotlinbottools",
      "group": "Stage 2: the first library",
      "name": "KotlinBottools onto the framework",
      "system": "another-repository",
      "where": "KotlinBottools · six JVM modules",
      "unit": {
        "n": 10,
        "slug": "move-kotlinbottools",
        "title": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
        "issue": "SpartanLaboratories/KotlinBottools#89",
        "blockedBy": [
          "SpartanLaboratories/.github#36"
        ],
        "versions": "KotlinBottools' own: `1.0.0-SNAPSHOT` today, nothing released",
        "after": [
          23,
          63,
          73,
          37
        ],
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-24",
          "landed": {
            "pr": 106,
            "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
            "date": "2026-12-28"
          }
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "KotlinBottools builds its six modules on conventions of its own. They are the ones the framework's checks were ported from, so each change to them is made twice.",
        "evidence": [
          "KotlinBottools `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:70` at `8224a77` — its own publishing convention",
          "KotlinBottools `build-logic/src/main/kotlin/BotToolsBuild.kt:45` — `1.0.0-SNAPSHOT`: nothing is released"
        ],
        "source": "architecture.md §7.2",
        "link": "architecture.md#72-kotlinbottools-first-and-now"
      },
      "options": [
        {
          "id": "kotlinbottools-first",
          "name": "KotlinBottools moves first, before the library level and the multiplatform plugin",
          "verdict": "accepted",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-kotlinbottools-first-and-now"
        },
        {
          "id": "multiplatform-first",
          "name": "The multiplatform plugin before any library moves",
          "verdict": "declined",
          "why": "It is the largest unit, the consumer floor belongs in the base settings before it, and the publishing plugin has not yet met Maven Central through a library.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "library-level-first",
          "name": "The library level before the first move",
          "verdict": "declined",
          "why": "The first moves are the evidence for those conventions, and they unblock nothing: a library can carry its root block from the README.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "one-library-at-a-time",
          "name": "KotlinBottools finished before the next library begins",
          "verdict": "declined",
          "why": "What it would still carry waits for `test-fixtures` and #17, and the second and third moves are evidence for both.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "Its six modules go onto the JVM library and publishing plugins, with `markers-core` for its marker.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It keeps a smaller build of its own for what the framework does not cover yet: the test-fixtures skip, the root's API reference, its theme files, the values its modules repeat and its nested-build harness.",
            "ref": "architecture.md#72-kotlinbottools-first-and-now",
            "excerpt": {
              "ref": "architecture.md#72-kotlinbottools-first-and-now",
              "heading": "7.2 KotlinBottools: first, and now",
              "paragraph": "Verdict. A candidate, and the first to move. Its issue exists: [KotlinBottools#89][kb89]. · Why first. All six modules are JVM modules. It builds on Gradle 9.7.1 and on the tools the framework carries, each at the framework's version or one step behind it (`settings.gradle.kts:6-8`, `build-logic/build.gradle.kts:17-20`). The framework's checks were ported from its own. And it has released nothing (`build-logic/src/main/kotlin/BotToolsBuild.kt:45`), so no consumer sees its move, the marker's new package included. · Needs first. Nothing from the framework. The organization's release process …",
              "hash": "de46ea01401b"
            }
          },
          {
            "text": "It follows #23 in the order, so that this repository meets a fault of the release before a library does.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It follows the first fix release, #63, #73 and #37, in the order.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "First because all its modules are JVM modules, its tools are at the framework's versions or one step behind, and no consumer sees its move.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the test-fixtures skip, to #69",
          "the root's API reference and the folded jars, to #17",
          "its theme files, to #22",
          "its repeated values, to #21"
        ],
        "risks": [
          "It is the first build of several modules to resolve the framework from Maven Central.",
          "Its skip of the test-fixtures variants is untried on top of the publishing plugin."
        ],
        "source": "architecture.md §10.1 unit 6",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "SpartanLaboratories/KotlinBottools#89 landed through pull request SpartanLaboratories/KotlinBottools#106 as 92bb51d. Its six modules build on the framework's JVM library and publishing plugins at `1.0.1`, with `markers-core` `1.0.0` for the marker. A smaller build of its own keeps the test-fixtures skip with its check, the values the modules share and the tests of its own scripts and workflows; the root script keeps the API reference over the modules. The skip works on top of the publishing plugin once the library's convention makes the publication itself. The pull request's four required checks and its release rehearsal passed on hosted runners. Nothing has been uploaded.",
        "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
        "pr": 106
      }
    },
    {
      "id": "kotlin-consumer-floor",
      "group": "Stage 3: the consumer contract",
      "name": "The Kotlin a library promises its consumers",
      "system": "base-plugin",
      "where": "build-base settings and a published-output check",
      "unit": {
        "n": 11,
        "slug": "kotlin-consumer-floor",
        "title": "The Kotlin a library promises its consumers",
        "issue": 68,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-25",
          "landed": "2026-12-28"
        },
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/68-kotlin-consumer-floor/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-25",
          "landed": {
            "pr": 97,
            "merge": "52c27b7578a42215368c74d25e75f6a48434932c",
            "date": "2026-12-28"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A library cannot state the Kotlin it promises those who compile against it. The language and API version have settings, but the standard library it publishes follows the Kotlin plugin, 2.5.0, which an older compiler cannot read.",
        "evidence": [
          "`README.md:197` — settings for the Kotlin language and API version, and none for the standard library",
          "`architecture.md:235` — three builds hold such a floor by hand: the markers here, GeneralTools' branch and SpartanGraphics"
        ],
        "source": "architecture.md §2.5",
        "link": "architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not"
      },
      "options": [
        {
          "id": "floor-setting",
          "name": "A setting for the floor, which the published standard library follows and a check holds",
          "verdict": "accepted",
          "source": "architecture.md §8",
          "link": "architecture.md#8-extension-and-stability"
        },
        {
          "id": "defaults-everywhere",
          "name": "Every library at the framework's defaults, each consumer's compiler moved first",
          "verdict": "declined",
          "why": "A released library's move would drop consumers it serves today, and the three builds that hold a floor would have nothing to move onto.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "each-library-chooses",
          "name": "Each library choosing at its move between its floor and the defaults",
          "verdict": "declined",
          "why": "A raised floor drops consumers, so it belongs in a major release, which the design already allows.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "A library states the Kotlin it promises its consumers: the standard library it publishes follows it, and a check holds it.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The check passes a module that publishes no Kotlin standard library, as a Gradle plugin module and a version catalog do not.",
            "ref": "architecture.md#104-what-is-new",
            "excerpt": {
              "ref": "architecture.md#104-what-is-new",
              "heading": "10.4 What is new",
              "paragraph": "Each row of the first table is work with no issue at the baseline. This document files none.",
              "hash": "a19eed5205ff"
            }
          },
          {
            "text": "Unset, a library publishes what it does today.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "The setting is Stable Core, the Kotlin counterpart of `javaFloor`.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "It comes before the multiplatform plugin and before a released library moves, since both target plugins read it.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "One setting of the base plugin and one check, which four libraries' moves and that of the markers here, #80, need.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 7",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#68 landed through PR #97 as 52c27b7. `spartanBuild.kotlinFloor` names the Kotlin release a library promises, with no default. While it is set, the library's language version follows it and, with the JVM library plugin, so does the `kotlin-stdlib` it publishes; a version that the script states itself wins. `verifyKotlinFloor`, the sixth published-output check, holds to it what a consumer's compiler reads: the module's own classes, the standard library and what the `api` dependencies expose. A library that sets none publishes what it did before. It is out in `1.1.0`, released on 2026-12-29, and no library has taken the setting.",
        "merge": "52c27b7578a42215368c74d25e75f6a48434932c",
        "pr": 97,
        "changes": [
          {
            "what": "A module that publishes no Kotlin standard library is held for its own classes all the same, and fails where they are above the floor. The Verdict has the check pass such a module. For a version catalog the check is off.",
            "why": "A consumer's compiler reads the module's classes whatever standard library is published. A version catalog publishes no jar.",
            "when": "#68 landing",
            "ref": "architecture.md#104-what-is-new"
          }
        ]
      }
    },
    {
      "id": "test-fixtures",
      "group": "Stage 3: the consumer contract",
      "name": "Test fixtures of a published module",
      "system": "publishing-plugin",
      "where": "the publishing plugin and a published-output check",
      "unit": {
        "n": 12,
        "slug": "test-fixtures",
        "title": "Test fixtures of a published module",
        "issue": 69,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-25",
          "landed": "2026-12-29"
        },
        "after": [
          "SpartanLaboratories/KotlinBottools#89"
        ],
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/69-test-fixtures/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-25",
          "landed": {
            "pr": 99,
            "merge": "d630027f2321777993868cf422b4df7992ac7037",
            "date": "2026-12-29"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework says nothing about a published module's test fixtures. KotlinBottools keeps them out of its publication with a check of its own, and WebTools' `webtools-http` publishes them as a variant on purpose.",
        "evidence": [
          "KotlinBottools `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:70` at `8224a77` — the skip of the fixtures' variants",
          "WebTools `webtools-http/build.gradle.kts:73` at `7a580e4` — the fixtures published as two variants"
        ],
        "source": "architecture.md §2.5",
        "link": "architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not"
      },
      "options": [
        {
          "id": "both-ways",
          "name": "Settings that keep the fixtures out with a check, or publish them as a variant on purpose",
          "verdict": "accepted",
          "source": "architecture.md §8",
          "link": "architecture.md#8-extension-and-stability"
        },
        {
          "id": "kept-out-only",
          "name": "Test fixtures kept out only, with no way to publish them",
          "verdict": "declined",
          "why": "`webtools-http` publishes its fixtures and could then not leave its own conventions, and KotlinBottools#17 plans to publish its own.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "A published module's test fixtures are kept out of the publication with a check, or published as a variant on purpose.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Keeping them out is Stable Core, and publishing them is Experimental.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "Unset, fixtures are published as Gradle publishes them today.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "It follows KotlinBottools#89 in the order, for what that move shows.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "One subject of the publishing plugin, designed once the first move has shown what a library still carries.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 8",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#69 landed through PR #99 as d630027. `spartanBuild.testFixtures.publication` says what a library's or a Gradle plugin module's publication does with its test fixtures, with no default. `KEPT_OUT` leaves out every variant of them, the one with their sources included. `PUBLISHED`, behind `@ExperimentalSpartanBuildApi`, publishes them on purpose: a consumer finds them by the module's published coordinates, and they join its API reference and its explicit API mode. `verifyTestFixturesPublication`, the seventh published-output check, holds the publication to the setting. A module that sets nothing publishes what it did before. It is out in `1.2.0`, released on 2026-12-29, and no library has taken the setting.",
        "merge": "d630027f2321777993868cf422b4df7992ac7037",
        "pr": 99,
        "changes": [
          {
            "what": "The new check holds fixtures that are published on purpose too, and `verifyJavaFloor`, `verifyKotlinFloor` and `verifyNoLoggingBackend` then read the fixtures as well. The Verdict has a check for keeping them out alone.",
            "why": "Fixtures that are published reach a consumer's tests, and whether they are held to the Kotlin floor was left to this unit's design by #68.",
            "when": "#69 landing",
            "ref": "../69-test-fixtures/plan.md#56-what-the-other-checks-read"
          }
        ]
      }
    },
    {
      "id": "move-webtools-jvm",
      "group": "Stage 4: the released JVM libraries",
      "name": "WebTools: the JVM modules",
      "system": "another-repository",
      "where": "WebTools · webtools-udp, webtools-scraping, webtools-browser",
      "unit": {
        "n": 13,
        "slug": "move-webtools-jvm",
        "title": "Move the JVM modules onto the build framework",
        "issue": "SpartanLaboratories/WebTools#128",
        "blockedBy": [
          68,
          "SpartanLaboratories/.github#36"
        ],
        "versions": "WebTools' own: each module at its own version",
        "needs": [
          {
            "from": 68,
            "artifact": "io.github.spartanlaboratories:build-base",
            "version": "1.1.0",
            "out": true
          }
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "WebTools' three JVM modules build on conventions of WebTools' own. They have no explicit API mode, no API dump and no detekt, on Kotlin 2.2.0.",
        "evidence": [
          "WebTools `build-logic/src/main/kotlin/webtools.kotlin-jvm-library.gradle.kts:13` at `7a580e4` — explicit API mode is left off",
          "WebTools `settings.gradle.kts:10` — Kotlin 2.2.0 for the whole build"
        ],
        "source": "architecture.md §7.3",
        "link": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15"
      },
      "options": [
        {
          "id": "two-moves",
          "name": "WebTools in two moves, its JVM modules first",
          "verdict": "accepted",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15"
        },
        {
          "id": "webtools-whole",
          "name": "WebTools whole, after the multiplatform plugin",
          "verdict": "declined",
          "why": "It leaves the organization's most released library on its own conventions through the longest stage, and puts off the first release through the publishing plugin.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "mygametools-second",
          "name": "MyGameTools second, before WebTools",
          "verdict": "declined",
          "why": "It is the largest change to source, and it compiles against WebTools.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "`webtools-udp`, `webtools-scraping` and `webtools-browser` go onto the framework, and the whole build onto its Kotlin and Maven publish plugins.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The multiplatform modules keep WebTools' conventions until its second move, and those conventions then hold the Kotlin floor themselves.",
            "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
            "excerpt": {
              "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
              "heading": "7.3 WebTools: its JVM modules second, its multiplatform modules after #15",
              "paragraph": "Verdict. A candidate, in two moves: its JVM modules in stage 4 ([WebTools#128][wt128]), and its multiplatform modules after [#15][i15] ([WebTools#129][wt129]).",
              "hash": "40b71ce424ba"
            }
          },
          {
            "text": "It needs the consumer floor, #68, in a published release: MyGameTools compiles against WebTools with Kotlin 2.2.0.",
            "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
            "excerpt": {
              "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
              "heading": "7.3 WebTools: its JVM modules second, its multiplatform modules after #15",
              "paragraph": "Verdict. A candidate, in two moves: its JVM modules in stage 4 ([WebTools#128][wt128]), and its multiplatform modules after [#15][i15] ([WebTools#129][wt129]).",
              "hash": "40b71ce424ba"
            }
          }
        ],
        "defense": "The JVM half of one library, which waits for no multiplatform plugin.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the multiplatform modules and the two compile checks, to WebTools#129"
        ],
        "risks": [
          "A build has one Kotlin plugin, so the multiplatform modules compile with 2.5.0 from the same day.",
          "It, or GeneralTools with `3.0.0`, is the first library to release through the publishing plugin."
        ],
        "source": "architecture.md §10.1 unit 9",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/WebTools#128; its run has not started. It starts next."
      }
    },
    {
      "id": "move-mygametools",
      "group": "Stage 4: the released JVM libraries",
      "name": "MyGameTools onto the framework",
      "system": "another-repository",
      "where": "MyGameTools · four JVM modules",
      "unit": {
        "n": 14,
        "slug": "move-mygametools",
        "title": "Move the build onto the build framework",
        "issue": "SpartanLabsGaming/MyGameTools#162",
        "blockedBy": [
          "SpartanLabsGaming/MyGameTools#127",
          68,
          "SpartanLaboratories/.github#36"
        ],
        "versions": "MyGameTools' own",
        "needs": [
          {
            "from": 68,
            "artifact": "io.github.spartanlaboratories:build-base",
            "version": "1.1.0",
            "out": true
          }
        ],
        "after": [
          "SpartanLaboratories/WebTools#128"
        ],
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "MyGameTools builds its four modules on conventions of its own. They have no API dump, no detekt and no Java floor: the toolchain, 23, is also the target.",
        "evidence": [
          "MyGameTools `build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12` at `2c3a718` — `jvmToolchain(23)` and no floor",
          "MyGameTools `settings.gradle.kts:14` — Kotlin 2.2.0"
        ],
        "source": "architecture.md §7.4",
        "link": "architecture.md#74-mygametools-third-all-jvm-the-largest-move"
      },
      "options": [
        {
          "id": "mygametools-third",
          "name": "MyGameTools third, in one move, after WebTools' first",
          "verdict": "accepted",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-mygametools-third-all-jvm-the-largest-move"
        },
        {
          "id": "mygametools-second",
          "name": "MyGameTools second",
          "verdict": "declined",
          "why": "It moves whole, with no mixed build, but it is the largest change to source and compiles against WebTools.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "Its four modules go onto the framework, in one move.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "The build's move changes no API.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "Its copy of the marker is replaced apart from the move, in `6.0.0`, its release on GeneralTools 3 (MyGameTools#165).",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "It needs the consumer floor, #68, in a published release, so that a consumer still needs no more than Kotlin 2.2.0 after the move.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "MyGameTools#127 lands first: an unresolved KDoc link fails the framework's API reference.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          }
        ],
        "defense": "One library, whole; all its modules are JVM modules.",
        "steps": [],
        "tests": [],
        "leaves": [
          "its copy of the marker, to MyGameTools#165"
        ],
        "risks": [
          "It has the most edits to source of any move.",
          "Its two consumers' compilers lag behind what it is next compiled at."
        ],
        "source": "architecture.md §10.1 unit 10",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLabsGaming/MyGameTools#162; its run has not started. It starts once SpartanLabsGaming/MyGameTools#127 and SpartanLaboratories/WebTools#128 have landed."
      }
    },
    {
      "id": "gradle-version",
      "group": "Stage 5: multiplatform",
      "name": "The Gradle the framework is tested on",
      "system": "repository-build",
      "where": "the wrapper, and the README's statement",
      "unit": {
        "n": 15,
        "slug": "gradle-version",
        "title": "The Gradle the framework is built and tested on",
        "issue": 70,
        "blockedBy": [],
        "versions": "a release of the framework only where the plugins have to change for the new Gradle",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework is built and tested on Gradle 9.7.1 alone. SpartanGraphics' wrapper is 9.9.4, past that and past the range the Kotlin plugin 2.5.0 documents.",
        "evidence": [
          "`gradle/wrapper/gradle-wrapper.properties:4` — Gradle 9.7.1",
          "SpartanGraphics `gradle/wrapper/gradle-wrapper.properties:4` at `54c1f62` — Gradle 9.9.4"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-framework-at-100"
      },
      "options": [
        {
          "id": "one-gradle-forward",
          "name": "One Gradle, moved forward on purpose",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "tested-range",
          "name": "A tested range of Gradle versions",
          "verdict": "declined",
          "why": "The nested-build tests would run on the oldest and the newest supported Gradle, which doubles the builds whose requests Maven Central already throttles.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The one Gradle the framework is built and tested on moves to SpartanGraphics' or past it, and the README names it as the version of a library's wrapper.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It says whether it moves with the Kotlin plugin's next move or outside that plugin's documented range.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "The release that builds this repository runs on that Gradle when the wrapper moves.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Where the plugins have to change for it, a release made on the old Gradle comes first, and the wrapper then moves with the version of the release that builds this repository.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          }
        ],
        "defense": "One version of this build, which SpartanGraphics' move needs.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "A newer Gradle is recorded to bring this build two faults, one from 9.8.0 and one at Gradle 10.",
          "Each library that has already moved is on an older Gradle than the framework tests, until its wrapper follows."
        ],
        "source": "architecture.md §10.1 unit 11",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #70; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "multiplatform-library-plugin",
      "group": "Stage 5: multiplatform",
      "name": "The multiplatform library plugin",
      "system": "base-plugin",
      "where": "a new plugin module, the publishing plugin and the target seam",
      "unit": {
        "n": 16,
        "slug": "multiplatform-library-plugin",
        "title": "The multiplatform library plugin",
        "issue": 15,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "after": [
          68
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework builds Kotlin/JVM modules only. The publishing plugin refuses a Kotlin Multiplatform module, so WebTools, GeneralTools and SpartanGraphics each keep multiplatform conventions of their own.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:13` — a multiplatform module is one of the kinds the plugin refuses",
          "`architecture.md:238` — three libraries and the markers here each hold conventions for one"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-framework-at-100"
      },
      "options": [
        {
          "id": "after-the-jvm-moves",
          "name": "The plugin after the floor and the JVM moves, with the publication and the seam in one unit",
          "verdict": "accepted",
          "source": "architecture.md §6",
          "link": "architecture.md#6-interactions"
        },
        {
          "id": "before-any-move",
          "name": "The multiplatform plugin before any library moves",
          "verdict": "declined",
          "why": "It is the largest unit, the floor belongs in the base settings before it, and the publishing plugin has not yet met Maven Central through a library.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "seam-stable-core",
          "name": "The target seam in Stable Core",
          "verdict": "declined",
          "why": "Stable Core is what a library exists to provide, which for the framework is what a library reaches; a seam for another target plugin is a need beside that.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "check-stays-webtools",
          "name": "The compile check of shared code kept as WebTools' own",
          "verdict": "declined",
          "why": "WebTools would keep a `build-logic` for one convention, which rests on a Kotlin behaviour that is announced to change.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "It adds the plugin, the publishing plugin's multiplatform module kind and the compile check of shared code.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The base plugin's target seam leaves the Experimental tier for Supported Extension, with `build-base` on a released `markers-core`.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "Its design says which ABI tool a multiplatform module gets, so that #19 does not change the same dumps a second time.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "This repository's `markers-core` is one of the modules its design has to fit.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The publishing plugin gets its notion of a kind of module from this unit or from #78, whichever lands first.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It follows #68 in the order, which it is designed with in place.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "Three things that cannot land apart: the plugin, the publication of its kind of module and the seam's graduation. It frees three libraries.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "From this unit on, `build-base` depends on a released `markers-core`: each version line builds on a release of the other."
        ],
        "source": "architecture.md §10.1 unit 12",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #15; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "markers-web-targets",
      "group": "Stage 5: multiplatform",
      "name": "The markers for JavaScript and Wasm",
      "system": "markers",
      "where": "markers-core, on the markers' version line",
      "unit": {
        "n": 17,
        "slug": "markers-web-targets",
        "title": "JavaScript and Wasm targets for the markers",
        "issue": 20,
        "blockedBy": [],
        "versions": "a feature release of the markers line alone",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "after": [
          57
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "`markers-core` has one target, the JVM. GeneralTools uses its own copy of the marker in shared code, which a JVM-only module cannot replace.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:12` — the convention's one target is `jvm()`"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "web-targets",
          "name": "JavaScript and Wasm targets of `markers-core`",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "kotlin-2-1-readable",
          "name": "The markers readable by a Kotlin 2.1 compiler",
          "verdict": "declined",
          "why": "They would be compiled at language version 2.2, which Kotlin 2.5.0 deprecates, and the one such consumer moves its compiler in any case.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "`markers-core` gains JavaScript and Wasm targets, on `build-logic`'s convention.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The check module `markers-core-commoncheck` and its convention go.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The markers line's two floors stay, and the new artifacts state the Kotlin their consumers need: 2.5 or later.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "It is built side by side with #15 and does not wait for that plugin's release, since GeneralTools `3.0.0` needs both published.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It follows #57 in the order, which keeps a release of one line from carrying the other.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "#80 puts the module onto the multiplatform plugin afterwards.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "One module, on its own version line.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the module's move onto the multiplatform plugin, to #80"
        ],
        "risks": [],
        "source": "architecture.md §10.1 unit 13",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #20; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "markers-on-a-release",
      "group": "Stage 5: multiplatform",
      "name": "The markers on a release",
      "system": "markers",
      "where": "markers-core, on the markers' version line",
      "unit": {
        "n": 18,
        "slug": "markers-on-a-release",
        "blockedBy": [
          15,
          68,
          20
        ],
        "issue": 80,
        "title": "The markers built and published by the framework's latest release",
        "needs": [
          {
            "from": 68,
            "artifact": "io.github.spartanlaboratories:build-base",
            "version": "1.1.0",
            "out": true
          },
          {
            "from": 15,
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          }
        ],
        "after": [
          79
        ],
        "versions": "no version of the markers moves",
        "dates": {
          "created": "2026-12-26",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-26"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "`markers-core` is built and published by `build-logic`'s conventions alone. No released plugin configures a multiplatform module, so none of the publishing plugin's checks runs on it.",
        "evidence": [
          "`markers-core/build.gradle.kts:14` — the module applies `buildframework.multiplatform-library`, and at line 17 `buildframework.publication`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:14` — a multiplatform module is one of the kinds the publishing plugin refuses"
        ],
        "source": "architecture.md §7.1",
        "link": "architecture.md#71-this-repositorys-own-build"
      },
      "options": [
        {
          "id": "own-unit-after-the-plugin",
          "name": "`markers-core` moved whole, once the multiplatform plugin is released",
          "verdict": "accepted",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-this-repositorys-own-build"
        },
        {
          "id": "targets-on-the-plugin",
          "name": "#20 straight on the released multiplatform plugin, with no unit of its own for the move",
          "verdict": "declined",
          "why": "#20 would wait for that plugin's release, and GeneralTools `3.0.0` needs both published, so its path would grow by a step.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "base-plugin-alone",
          "name": "The base plugin alone on `markers-core`, at `1.0.0`",
          "verdict": "declined",
          "why": "Seventeen lines would leave a convention that goes whole with this unit.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-this-repositorys-own-build"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "The first release of the markers line after it may be the first multiplatform upload.",
          "Nothing could be tried for it: no released plugin builds a multiplatform module."
        ],
        "statements": [
          {
            "text": "`markers-core` is built, checked and published by the latest release.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The last library conventions leave `build-logic`: `buildframework.multiplatform-library`, `buildframework.markers-line`, `buildframework.test-sets`, and `buildframework.publication` but for the `test` repository.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "The files the module publishes are compared with those of the convention it leaves, and each difference is named.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "01b01ffbe24f"
            }
          },
          {
            "text": "It needs #20 landed, and #68 and #15 on Maven Central.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It follows #79 in the order, since the framework's four modules apply the conventions it removes until then.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It waits for a release whose multiplatform plugin holds the module to what the markers line promises.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "",
              "hash": "b19317a08821"
            }
          },
          {
            "text": "It moves no version: the next release of the markers line is the first that the framework's plugins publish.",
            "ref": "architecture.md#102-the-releases-the-order-implies",
            "excerpt": {
              "ref": "architecture.md#102-the-releases-the-order-implies",
              "heading": "10.2 The releases the order implies",
              "paragraph": "Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b and 13a leave the published files identical (section 7.1). · Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`). Note 2026-12-26 ([#63][i63] as built): [#63][i63] is the first of the three to be built, and moves the framework line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 …",
              "hash": "05de90dce4a0"
            }
          }
        ],
        "defense": "One module, the last published one that no release builds. No library's move waits for it.",
        "source": "architecture.md §10.1 unit 13a",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #80; its run has not started. It is held for a published version."
      }
    },
    {
      "id": "move-generaltools",
      "group": "Stage 5: multiplatform",
      "name": "GeneralTools 3.0.0 onto the framework",
      "system": "another-repository",
      "where": "GeneralTools · the multiplatform build of 3.0.0",
      "unit": {
        "n": 19,
        "slug": "move-generaltools",
        "title": "Move the build of 3.0.0 onto the build framework",
        "issue": "SpartanLaboratories/GeneralTools#41",
        "blockedBy": [
          20,
          15,
          68,
          "SpartanLaboratories/.github#36",
          "SpartanLaboratories/GeneralTools#21"
        ],
        "versions": "GeneralTools' own: its `3.0.0`, a major release",
        "needs": [
          {
            "from": 68,
            "artifact": "io.github.spartanlaboratories:build-base",
            "version": "1.1.0",
            "out": true
          },
          {
            "from": 15,
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          },
          {
            "from": 20,
            "artifact": "io.github.spartanlaboratories:markers-core"
          }
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-26",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "GeneralTools' `3.0.0` is a multiplatform build on conventions of its own, written before the framework's release. It holds its own Kotlin floor and its own copy of the marker.",
        "evidence": [
          "GeneralTools `gradle/libs.versions.toml:17` at `56d93e9` — `kotlin-floor = \"2.2.0\"`, held by hand",
          "GeneralTools `build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts:69` — the Kotlin plugin's own ABI validation"
        ],
        "source": "architecture.md §7.5",
        "link": "architecture.md#75-generaltools-with-its-300-after-15-and-20"
      },
      "options": [
        {
          "id": "with-3-0-0",
          "name": "The move with `3.0.0`, after the multiplatform plugin and the markers' web targets",
          "verdict": "accepted",
          "source": "architecture.md §7.5",
          "link": "architecture.md#75-generaltools-with-its-300-after-15-and-20"
        },
        {
          "id": "master-first",
          "name": "GeneralTools' `master` first",
          "verdict": "declined",
          "why": "It spends the edits for explicit API mode and detekt on sources the branch for `3.0.0` moves.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "release-first",
          "name": "`3.0.0` on its own conventions first",
          "verdict": "declined",
          "why": "It builds by hand what #15 gives every multiplatform library.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The multiplatform build of `3.0.0` goes onto the framework, its marker replaced.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "`3.0.0` is released from that build, and not first on conventions of its own.",
            "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
            "excerpt": {
              "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
              "heading": "7.5 GeneralTools: with its 3.0.0, after #15 and #20",
              "paragraph": "Verdict. A candidate, in one move: the multiplatform build of `3.0.0`, which is then the first release through the multiplatform plugin. `master` does not move. Its issue is [GeneralTools#41][gt41], a part of `3.0.0` ([GeneralTools#7][gt7]): `3.0.0` is released from the build on the framework, and not first on conventions of its own. · State. `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the framework's release. · Needs first, …",
              "hash": "afa4aae6316a"
            }
          },
          {
            "text": "`master` does not move.",
            "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
            "excerpt": {
              "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
              "heading": "7.5 GeneralTools: with its 3.0.0, after #15 and #20",
              "paragraph": "Verdict. A candidate, in one move: the multiplatform build of `3.0.0`, which is then the first release through the multiplatform plugin. `master` does not move. Its issue is [GeneralTools#41][gt41], a part of `3.0.0` ([GeneralTools#7][gt7]): `3.0.0` is released from the build on the framework, and not first on conventions of its own. · State. `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the framework's release. · Needs first, …",
              "hash": "afa4aae6316a"
            }
          },
          {
            "text": "GeneralTools#21, the split into a core module and device-family modules, lands before the move.",
            "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
            "excerpt": {
              "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
              "heading": "7.5 GeneralTools: with its 3.0.0, after #15 and #20",
              "paragraph": "Verdict. A candidate, in one move: the multiplatform build of `3.0.0`, which is then the first release through the multiplatform plugin. `master` does not move. Its issue is [GeneralTools#41][gt41], a part of `3.0.0` ([GeneralTools#7][gt7]): `3.0.0` is released from the build on the framework, and not first on conventions of its own. · State. `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the framework's release. · Needs first, …",
              "hash": "afa4aae6316a"
            }
          },
          {
            "text": "With `markers-core` in its API, `3.0.0` is read by no compiler before 2.2.0, which a major release can carry.",
            "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
            "excerpt": {
              "ref": "architecture.md#75-generaltools-with-its-300-after-15-and-20",
              "heading": "7.5 GeneralTools: with its 3.0.0, after #15 and #20",
              "paragraph": "Verdict. A candidate, in one move: the multiplatform build of `3.0.0`, which is then the first release through the multiplatform plugin. `master` does not move. Its issue is [GeneralTools#41][gt41], a part of `3.0.0` ([GeneralTools#7][gt7]): `3.0.0` is released from the build on the framework, and not first on conventions of its own. · State. `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the framework's release. · Needs first, …",
              "hash": "afa4aae6316a"
            }
          }
        ],
        "defense": "One library, in the one build that lives on.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "Its `3.0.0` waits for #68, #15 and #20, each as a published version."
        ],
        "source": "architecture.md §10.1 unit 14",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/GeneralTools#41; its run has not started. It is held for a published version."
      }
    },
    {
      "id": "move-spartangraphics",
      "group": "Stage 5: multiplatform",
      "name": "SpartanGraphics onto the framework",
      "system": "another-repository",
      "where": "SpartanGraphics · graphics-core and graphics-desktop",
      "unit": {
        "n": 20,
        "slug": "move-spartangraphics",
        "title": "Move the build onto the build framework",
        "issue": "SpartanLaboratories/SpartanGraphics#20",
        "blockedBy": [
          15,
          70,
          68,
          "SpartanLaboratories/.github#36"
        ],
        "versions": "SpartanGraphics' own: `0.1.0-SNAPSHOT` today, nothing released",
        "needs": [
          {
            "from": 68,
            "artifact": "io.github.spartanlaboratories:build-base",
            "version": "1.1.0",
            "out": true
          },
          {
            "from": 15,
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          }
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "SpartanGraphics builds on conventions of its own, a multiplatform one among them, on a Gradle past the one the framework is tested on.",
        "evidence": [
          "SpartanGraphics `build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts:24` at `54c1f62` — its own ABI check, floor and toolchain",
          "SpartanGraphics `gradle/wrapper/gradle-wrapper.properties:4` — Gradle 9.9.4"
        ],
        "source": "architecture.md §7.6",
        "link": "architecture.md#76-spartangraphics-whole-after-15"
      },
      "options": [
        {
          "id": "whole-before-release",
          "name": "The whole build in one move, before its basic types",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-spartangraphics-whole-after-15"
        },
        {
          "id": "desktop-alone",
          "name": "`graphics-desktop` alone, now",
          "verdict": "declined",
          "why": "It takes the BOM, the floor and the ABI check from the same conventions as `graphics-core`, and would change its ABI tool twice.",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-spartangraphics-whole-after-15"
        },
        {
          "id": "platform-kind-now",
          "name": "The platform (BOM) kind in the publishing plugin now",
          "verdict": "declined",
          "why": "One library has one, and a convention drawn from one case is drawn again when the second arrives.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The whole build goes onto the framework in one move, before its basic types, SpartanGraphics#4.",
            "ref": "architecture.md#76-spartangraphics-whole-after-15",
            "excerpt": {
              "ref": "architecture.md#76-spartangraphics-whole-after-15",
              "heading": "7.6 SpartanGraphics: whole, after #15",
              "paragraph": "Verdict. A candidate, in one move of the whole build: [SpartanGraphics#20][sg20]. · State. Its `build-logic` is on `main`: SpartanGraphics#3, which built it, closed on 2026-12-23. It is unreleased, at `0.1.0-SNAPSHOT` (`gradle.properties`), and its first release is [SpartanGraphics#9][sg9]. · Needs first. [#15][i15], for `graphics-core`. `gradle-version`: its wrapper is 9.9.4, past the Gradle the framework is tested on and past the range the Kotlin plugin 2.5.0 documents. `kotlin-consumer-floor`. [#20][i20] once it marks a seam in shared code. · Before its basic types. The move lands before …",
              "hash": "afe5264a336c"
            }
          },
          {
            "text": "It needs #70 landed: its wrapper, 9.9.4, is past the Gradle the framework is tested on.",
            "ref": "architecture.md#76-spartangraphics-whole-after-15",
            "excerpt": {
              "ref": "architecture.md#76-spartangraphics-whole-after-15",
              "heading": "7.6 SpartanGraphics: whole, after #15",
              "paragraph": "Verdict. A candidate, in one move of the whole build: [SpartanGraphics#20][sg20]. · State. Its `build-logic` is on `main`: SpartanGraphics#3, which built it, closed on 2026-12-23. It is unreleased, at `0.1.0-SNAPSHOT` (`gradle.properties`), and its first release is [SpartanGraphics#9][sg9]. · Needs first. [#15][i15], for `graphics-core`. `gradle-version`: its wrapper is 9.9.4, past the Gradle the framework is tested on and past the range the Kotlin plugin 2.5.0 documents. `kotlin-consumer-floor`. [#20][i20] once it marks a seam in shared code. · Before its basic types. The move lands before …",
              "hash": "afe5264a336c"
            }
          },
          {
            "text": "`graphics-bom`, its coverage check and a publishing convention for that module stay its own, until a second library has a platform module.",
            "ref": "architecture.md#76-spartangraphics-whole-after-15",
            "excerpt": {
              "ref": "architecture.md#76-spartangraphics-whole-after-15",
              "heading": "7.6 SpartanGraphics: whole, after #15",
              "paragraph": "Verdict. A candidate, in one move of the whole build: [SpartanGraphics#20][sg20]. · State. Its `build-logic` is on `main`: SpartanGraphics#3, which built it, closed on 2026-12-23. It is unreleased, at `0.1.0-SNAPSHOT` (`gradle.properties`), and its first release is [SpartanGraphics#9][sg9]. · Needs first. [#15][i15], for `graphics-core`. `gradle-version`: its wrapper is 9.9.4, past the Gradle the framework is tested on and past the range the Kotlin plugin 2.5.0 documents. `kotlin-consumer-floor`. [#20][i20] once it marks a seam in shared code. · Before its basic types. The move lands before …",
              "hash": "afe5264a336c"
            }
          }
        ],
        "defense": "One library, whole, while nothing of it is published.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "Its floor is 2.2, which Kotlin 2.5.0 deprecates."
        ],
        "source": "architecture.md §10.1 unit 15",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/SpartanGraphics#20; its run has not started. It is held for a published version."
      }
    },
    {
      "id": "move-webtools-multiplatform",
      "group": "Stage 5: multiplatform",
      "name": "WebTools: the multiplatform modules",
      "system": "another-repository",
      "where": "WebTools · webtools-http, webtools-feeds and two compile checks",
      "unit": {
        "n": 21,
        "slug": "move-webtools-multiplatform",
        "title": "Move the multiplatform modules onto the build framework",
        "issue": "SpartanLaboratories/WebTools#129",
        "blockedBy": [
          15,
          "SpartanLaboratories/WebTools#128",
          69,
          "SpartanLaboratories/.github#36"
        ],
        "versions": "WebTools' own: each module at its own version",
        "needs": [
          {
            "from": 69,
            "artifact": "io.github.spartanlaboratories:build-publishing",
            "version": "1.2.0",
            "out": true
          },
          {
            "from": 15,
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          }
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "`webtools-http`, `webtools-feeds` and the two compile checks build on WebTools' multiplatform conventions, which nothing in the framework replaces before #15.",
        "evidence": [
          "WebTools `build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts:1` at `7a580e4` — the compile check's convention",
          "WebTools `webtools-http/build.gradle.kts:73` — the published test support the move has to keep"
        ],
        "source": "architecture.md §7.3",
        "link": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15"
      },
      "options": [
        {
          "id": "after-the-plugin",
          "name": "The second move, after the multiplatform plugin and the published test fixtures",
          "verdict": "accepted",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15"
        },
        {
          "id": "one-move",
          "name": "One move of the whole of WebTools",
          "verdict": "declined",
          "why": "It wins only if the split of its multiplatform modules, WebTools#107, lands before stage 4.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "`webtools-http`, `webtools-feeds` and the two compile checks go onto the framework, and WebTools' own conventions go.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It needs the published half of #69, for the test fixtures `webtools-http` publishes.",
            "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
            "excerpt": {
              "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
              "heading": "7.3 WebTools: its JVM modules second, its multiplatform modules after #15",
              "paragraph": "Verdict. A candidate, in two moves: its JVM modules in stage 4 ([WebTools#128][wt128]), and its multiplatform modules after [#15][i15] ([WebTools#129][wt129]).",
              "hash": "40b71ce424ba"
            }
          },
          {
            "text": "A split made on the framework's plugin, WebTools#107, shapes the modules once.",
            "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
            "excerpt": {
              "ref": "architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
              "heading": "7.3 WebTools: its JVM modules second, its multiplatform modules after #15",
              "paragraph": "Verdict. A candidate, in two moves: its JVM modules in stage 4 ([WebTools#128][wt128]), and its multiplatform modules after [#15][i15] ([WebTools#129][wt129]).",
              "hash": "40b71ce424ba"
            }
          }
        ],
        "defense": "The other half of one library; it ends the two sets of conventions in one build.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "Released modules change their build under a published API, and their dumps change tool."
        ],
        "source": "architecture.md §10.1 unit 16",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/WebTools#129; its run has not started. It is held for a published version."
      }
    },
    {
      "id": "organization-theme",
      "group": "Stage 6: the library level",
      "name": "The organization's Dokka theme",
      "system": "publishing-plugin",
      "where": "the publishing plugin's API reference",
      "unit": {
        "n": 22,
        "slug": "organization-theme",
        "title": "The organization's Dokka theme shipped with the framework",
        "issue": 22,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Each library keeps its own copy of the organization's Dokka theme. The framework reads the files from the library's folders and ships none.",
        "evidence": [
          "`README.md:342` — the style sheets and the assets default to the files in the library's own folders"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "shipped-on-request",
          "name": "The theme shipped, for a library to ask for",
          "verdict": "accepted",
          "source": "architecture.md §8",
          "link": "architecture.md#8-extension-and-stability"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The framework ships the organization's Dokka theme for a library to ask for.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "A library's own files still win.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "As a default it would be a changed default, so it waits for a major release.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "Only #17 and #18 wait for it in the order, so it may land long before its stage.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "One addition to the publishing plugin's settings.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 17",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #22; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "shared-values",
      "group": "Stage 6: the library level",
      "name": "Values a library's modules share",
      "system": "base-plugin",
      "where": "the settings of the three plugins",
      "unit": {
        "n": 23,
        "slug": "shared-values",
        "title": "Values shared by a library's modules",
        "issue": 21,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "after": [
          "SpartanLaboratories/KotlinBottools#89",
          79
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A value every module of a library repeats is written in each module's script. Each module has its own `spartanBuild`, and isolated projects forbid reading another project's.",
        "evidence": [
          "`README.md:302` — a convention of the library's own, in its build logic, is the one way to state a shared value"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "state-once",
          "name": "Values stated once for all of a library's modules",
          "verdict": "accepted",
          "source": "architecture.md §8",
          "link": "architecture.md#8-extension-and-stability"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "Values are stated once for all of a library's modules, open by parameter and added without a break.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          },
          {
            "text": "It follows KotlinBottools#89 in the order: what that library still repeats is the list it has to cover.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It follows #79 in the order: this repository's three plugin modules then repeat nine values.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "One addition to the settings; only #17 and #18 wait for it in the order.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 18",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #21; its run has not started. It starts once #79 has landed."
      }
    },
    {
      "id": "root-conventions",
      "group": "Stage 6: the library level",
      "name": "The root of a multi-module library",
      "system": "spartanlabsbuildframework",
      "where": "new conventions for a library's root project",
      "unit": {
        "n": 24,
        "slug": "root-conventions",
        "title": "The root of a multi-module library",
        "issue": 17,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "after": [
          "SpartanLaboratories/KotlinBottools#89",
          15,
          22,
          21
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Each library writes its root by hand. The three plugins configure a module and leave the API reference over the modules, its theme, the `apply false` lines and an umbrella module's folded jars to the library.",
        "evidence": [
          "`README.md:82` — the root script the README gives a library to copy",
          "KotlinBottools `build.gradle.kts:45` at `8224a77` — its own `verifyDocsAggregate`"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "one-design-two-landings",
          "name": "One design with the settings plugin, #18, in two landings",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "before-the-first-move",
          "name": "The library level before the first move",
          "verdict": "declined",
          "why": "The first moves are the evidence for those conventions, which have to fit at least two different roots, and they unblock nothing.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "One design covers what a library writes outside its modules: these root conventions and the settings plugin, #18, in two landings.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It follows KotlinBottools#89, #15, #22 and #21 in the order, so that it covers every plugin the framework has.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "This repository's own root, settings and repeated values move onto it with `roots-adopt`, as each library's do.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "With #18, one design: both name the `apply false` lines, and the toolchain resolver only a library's settings can apply.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the root of each moved library and of this repository, an issue in each once this is released"
        ],
        "risks": [],
        "source": "architecture.md §10.1 unit 19",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #17; its run has not started. It starts once #15, #22 and #21 have landed."
      }
    },
    {
      "id": "settings-plugin",
      "group": "Stage 6: the library level",
      "name": "A settings plugin",
      "system": "spartanlabsbuildframework",
      "where": "a new settings plugin",
      "unit": {
        "n": 25,
        "slug": "settings-plugin",
        "title": "A settings plugin",
        "issue": 18,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-07",
          "landed": null
        },
        "after": [
          "SpartanLaboratories/KotlinBottools#89",
          15,
          22,
          21
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework has no settings plugin. A library writes the catalog block of its settings and the `apply false` lines of its root by hand, from the README.",
        "evidence": [
          "`README.md:82` — the root script with its `apply false` lines",
          "`architecture.md:115` — the settings block is still written by hand"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "one-design-with-the-root",
          "name": "One design with the root conventions, #17, in two landings",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The settings plugin saves a library the catalog block and the `apply false` lines, in one design with #17.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Its design settles #16: that issue closes if the settings plugin gives a library every plugin from one line.",
            "ref": "architecture.md#103-what-waits-and-for-what",
            "excerpt": {
              "ref": "architecture.md#103-what-waits-and-for-what",
              "heading": "10.3 What waits, and for what",
              "paragraph": "Three recorded gaps have no issue and no unit here, since no move needs them: the workflows' action pins, which a later change to the Dependabot file of unit 2 can take over (`5-ci/consequences.md:148-150`); a CI job on Windows (`5-ci/consequences.md:153`); and the repository settings that are set by hand.",
              "hash": "3f6300bdd037"
            }
          }
        ],
        "defense": "With #17, one design of what a library states once for all its modules.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 unit 19",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #18; its run has not started. It starts once #15, #22 and #21 have landed."
      }
    },
    {
      "id": "application-conventions",
      "group": "Beside the stages",
      "name": "Conventions for a JVM application",
      "system": "base-plugin",
      "where": "a new plugin module beside build-jvm-library",
      "unit": {
        "n": 26,
        "slug": "application-conventions",
        "title": "Conventions for a JVM application",
        "issue": 67,
        "blockedBy": [],
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework builds no application. MyGameServer and MyGameClient each write their build by hand, and MagicBot's first code would write conventions of its own.",
        "evidence": [
          "MyGameServer `build.gradle.kts:4` at `ac3135e` — an `application` with no conventions",
          "`architecture.md:244` — nothing in the framework covers an application's build"
        ],
        "source": "architecture.md §7.7",
        "link": "architecture.md#77-the-applications"
      },
      "options": [
        {
          "id": "application-plugin",
          "name": "A plugin for a JVM application on the base plugin's target seam",
          "verdict": "accepted",
          "source": "architecture.md §7.7",
          "link": "architecture.md#77-the-applications"
        },
        {
          "id": "none-or-base-alone",
          "name": "No conventions for an application, or `build-base` beside an application's own Kotlin plugin",
          "verdict": "declined",
          "why": "The first leaves MagicBot to write its own and move later; the second gives an application the toolchain and detekt and no test sets.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "It adds a plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "Its plugin is released before MagicBot's first code, MagicBot#2, and the unit has no other place in the order.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "The target seam's shape is settled with #15 in view, whichever of the two lands first.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "An application takes the Java floor's check of #71 with this plugin.",
            "ref": "architecture.md#77-the-applications",
            "excerpt": {
              "ref": "architecture.md#77-the-applications",
              "heading": "7.7 The applications",
              "paragraph": "The framework builds no application at `1.0.0`. `application-conventions` ([#67][i67]) adds a plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump, which are a library's. It is a plugin module in this repository beside `build-jvm-library`, with a catalog alias of its own, and it lands before MagicBot's first code (section 6). Until it has landed, an application's build stays as it is. A module that is not published has the Java floor's compiler settings and no check of the result, since the publishing plugin …",
              "hash": "c769fd505c3a"
            }
          }
        ],
        "defense": "One plugin module, bound by an event outside the stages.",
        "steps": [],
        "tests": [],
        "leaves": [
          "an application's publication",
          "the moves of MyGameServer, MyGameClient and OrganizationPage's server, an issue in each once this has landed"
        ],
        "risks": [],
        "source": "architecture.md §10.1 `application-conventions`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #67; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "harness-invalid-path",
      "group": "Beside the stages",
      "name": "Harness: a directory that is not a path",
      "system": "test-harness",
      "where": "ProjectWorkspace.create and BuildLogicSource.copyInto",
      "unit": {
        "n": 27,
        "slug": "harness-invalid-path",
        "title": "test-harness: a directory value that is not a path throws instead of giving a failed Result",
        "issue": 26,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-13",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-13"
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "Two functions of the harness throw where they promise a failed result. A directory value the file system refuses as a path raises an exception instead.",
        "evidence": [
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt:155` — `Path.of` is called outside the result chain",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt:66` — the same"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "failure-returned",
          "name": "The harness returns the failure it promises",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The harness's workspace returns the failures it promises, in one unit of the order with #27.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "A bug fix to the unpublished harness, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `harness-workspace-failures`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #26; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "harness-close-error",
      "group": "Beside the stages",
      "name": "Harness: an Error hidden by close()",
      "system": "test-harness",
      "where": "ProjectWorkspace.close",
      "unit": {
        "n": 28,
        "slug": "harness-close-error",
        "title": "test-harness: ProjectWorkspace.close() hides an Error raised while it deletes",
        "issue": 27,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-13",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-13"
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "`ProjectWorkspace.close()` hides an `Error` raised while it deletes. It catches every `Throwable`, so an out-of-memory error reads as a file that could not be deleted.",
        "evidence": [
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt:81` — `runCatching` around the deletion"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "error-let-through",
          "name": "An `Error` reaches the caller",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The harness's workspace lets an `Error` through, in one unit of the order with #26.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "A bug fix to the unpublished harness, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `harness-workspace-failures`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #27; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "in-memory-helper-tests",
      "group": "Beside the stages",
      "name": "The in-memory project helper's tests",
      "system": "test-harness",
      "where": "test-harness, with its tests now in build-base",
      "unit": {
        "n": 29,
        "slug": "in-memory-helper-tests",
        "title": "test-harness's in-memory project helper is tested in build-base, because the harness's test JVMs bind logback",
        "issue": 38,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-15",
          "landed": null
        },
        "after": [
          23
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-15"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The in-memory project helper is tested in another module. The harness's own test JVMs bind logback, and Gradle's in-memory project cannot run there.",
        "evidence": [
          "`test-harness/build.gradle.kts:66` — logback on the harness's test classpath",
          "`build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt` — the helper's test, outside its module"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "tested-in-its-module",
          "name": "The helper tested in its own module",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The in-memory project helper is tested in its own module, in one unit of the order with #35.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It follows #23 in the order, which changes what builds the harness.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It asks the framework for no setting: what keeps these tests out of the harness is the harness's own binding of slf4j to logback.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          }
        ],
        "defense": "Tests only, on the in-memory project.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `in-memory-plugin-tests`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #38; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "behaviour-smoke-tests",
      "group": "Beside the stages",
      "name": "A smoke test of behaviour in the gating sets",
      "system": "base-plugin",
      "where": "build-base and build-jvm-library, their gating sets",
      "unit": {
        "n": 30,
        "slug": "behaviour-smoke-tests",
        "title": "The gating sets of build-base and build-jvm-library test no behaviour of their plugin",
        "issue": 35,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-15",
          "landed": null
        },
        "after": [
          23
        ],
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-15"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The gating sets of `build-base` and `build-jvm-library` test nothing their plugin does. They check build metadata, so they pass when a change breaks what the plugin does to a project.",
        "evidence": [
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt` — one of the module's three gating classes, all on build metadata (#35)"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "one-smoke-test-each",
          "name": "A smoke test of behaviour in each of the two gating sets",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "Each of the two plugins' gating sets gets a smoke test of its behaviour, in one unit of the order with #38.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It follows #23 in the order.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "Tests only, on the in-memory project.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `in-memory-plugin-tests`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #35; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "board-system-types",
      "group": "Beside the stages",
      "name": "System types on the state board",
      "system": "spartanlabsbuildframework",
      "where": "docs/dashboards, eleven entries of the registry",
      "unit": {
        "n": 31,
        "slug": "board-system-types",
        "title": "Record the system type and adoption state of each system",
        "issue": 29,
        "blockedBy": [],
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-13",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-13"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The state board names neither the system type nor the adoption state of its eleven systems. The organization's policy asks for both.",
        "evidence": [
          "`docs/dashboards/systems.json` — no entry records a system type (#29 lists the eleven)"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-open-issues-of-this-repository"
      },
      "options": [
        {
          "id": "record-both",
          "name": "The system type and the adoption state of each entry recorded",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The board's entries record their system type and adoption state.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "This repository's own build is recorded as declined until #23, with the units it waits for, and as augmented from then on.",
            "ref": "architecture.md#71-this-repositorys-own-build",
            "excerpt": {
              "ref": "architecture.md#71-this-repositorys-own-build",
              "heading": "7.1 This repository's own build",
              "paragraph": "The framework uses itself as far as a release can build it. A build uses only what is already published, so each step follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit 2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a); and this repository's part of unit 20. What was tried, with its measurements, is in the findings: [this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and [their index][f-index], which also says what stays …",
              "hash": "01b01ffbe24f"
            }
          }
        ],
        "defense": "Boards only, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `board-system-types`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #29; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "site-dependency-resolution",
      "group": "Beside the stages",
      "name": "The project site's dependency resolution",
      "system": "project-site",
      "where": "the workflow that builds the project site",
      "unit": {
        "n": 32,
        "slug": "site-dependency-resolution",
        "blockedBy": [],
        "issue": 74,
        "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
        "versions": "no version of the framework moves",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "Maven Central's answer 429 can fail a deploy of the project site. The workflow that builds the site resolves from Maven Central alone, from addresses that hosted runners share.",
        "evidence": [
          "`.github/workflows/pages.yml:42` — the workflow's Gradle command, with no step before it that names a mirror"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-framework-at-100"
      },
      "options": [
        {
          "id": "mirror-first",
          "name": "The workflow asks the mirror of Maven Central first",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "statements": [
          {
            "text": "The workflow that builds the project site asks the mirror of Maven Central first, as CI's jobs do.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "One step of one workflow, at any time.",
        "source": "architecture.md §10.1 `site-dependency-resolution`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #74; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "unpublished-java-floor",
      "group": "Beside the stages",
      "name": "The Java floor of an unpublished module",
      "system": "published-output-checks",
      "where": "the Java-floor check, for more kinds of module",
      "unit": {
        "n": 33,
        "slug": "unpublished-java-floor",
        "blockedBy": [],
        "issue": 71,
        "title": "Check the Java floor of a module that is not published",
        "versions": "a feature release of the framework",
        "dates": {
          "created": "2026-12-25",
          "landed": null
        },
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A module that is not published has no check of its Java floor. The publishing plugin alone registers the check, so such a module gets the floor's compiler settings and nothing looks at the result.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:87` — `verifyJavaFloor` is registered by the publishing plugin",
          "#71 — OrganizationPage publishes nothing and has three JVM modules, one of which holds only tests"
        ],
        "source": "architecture.md §7.7",
        "link": "architecture.md#77-the-applications"
      },
      "options": [
        {
          "id": "check-without-publishing",
          "name": "The Java floor's check for a module that does not publish",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "statements": [
          {
            "text": "A module that is not published gets the Java floor's check.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It says what a module that holds only tests takes, the kind `acceptance-tests` is here.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "It is designed with #67 and #15 in view: an application takes the check with the first, an unpublished multiplatform module with the second.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "Of this unit and each of those two, the one that lands later joins them.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A solid arrow reads \"has to land before\". A thick arrow reads \"has to be released before\": the later unit builds with a version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads \"lands before, for what it shows or saves\". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event `application-conventions` is released before. Unit 1 has landed and stands in no arrow.",
              "hash": "d4ac174278f3"
            }
          },
          {
            "text": "The check keeps its published name, which is Stable Core.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2, `self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's modules, and what those modules publish stays identical (section 7.1).",
              "hash": "372ad00dcf62"
            }
          }
        ],
        "defense": "One check of a published plugin, for more kinds of module, at any time.",
        "source": "architecture.md §10.1 `unpublished-java-floor`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #71; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "logging-rule",
      "group": "Beside the stages",
      "name": "How Gradle plugin code logs",
      "system": "another-repository",
      "where": "SpartanLaboratories/.github · rule R-30",
      "unit": {
        "n": 34,
        "slug": "logging-rule",
        "title": "R-30 says how Gradle plugin and task code logs",
        "issue": "SpartanLaboratories/.github#37",
        "blockedBy": [],
        "versions": "no artifact: the organization's documents",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-26",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The organization's logging rule, R-30, does not say how Gradle plugin and task code logs. It has been owed since the base plugin.",
        "evidence": [
          "`architecture.md:854` — the rule does not say so yet"
        ],
        "source": "architecture.md §7.10",
        "link": "architecture.md#710-organization-rules-and-documents"
      },
      "options": [
        {
          "id": "rule-says-so",
          "name": "R-30 says that such code logs through Gradle's logger",
          "verdict": "accepted",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-organization-rules-and-documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "R-30 says how Gradle plugin and task code logs: through Gradle's logger.",
            "ref": "architecture.md#710-organization-rules-and-documents",
            "excerpt": {
              "ref": "architecture.md#710-organization-rules-and-documents",
              "heading": "7.10 Organization rules and documents",
              "paragraph": "",
              "hash": "cb6e01f9954d"
            }
          }
        ],
        "defense": "One rule of the organization, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `logging-rule`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/.github#37; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "organization-page-card",
      "group": "Beside the stages",
      "name": "The framework's card on the organization's page",
      "system": "another-repository",
      "where": "OrganizationPage",
      "unit": {
        "n": 35,
        "slug": "organization-page-card",
        "title": "The build framework's card on the organization's page",
        "issue": "SpartanLaboratories/OrganizationPage#118",
        "blockedBy": [],
        "versions": "nothing published",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The organization's page has no card for the build framework, which is released at `1.0.0`.",
        "evidence": [
          "`architecture.md:834` — the page owes the framework its card"
        ],
        "source": "architecture.md §7.7",
        "link": "architecture.md#77-the-applications"
      },
      "options": [
        {
          "id": "the-card",
          "name": "The framework's card on the organization's page",
          "verdict": "accepted",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The organization's page gets the framework's card.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          }
        ],
        "defense": "One card of the organization's page, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10.1 `organization-page-card`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/OrganizationPage#118; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "compiler-mygameserver",
      "group": "Beside the stages",
      "name": "MyGameServer's compiler",
      "system": "another-repository",
      "where": "MyGameServer",
      "unit": {
        "n": 36,
        "slug": "compiler-mygameserver",
        "title": "Move to Kotlin 2 so the server can log through kotlin-logging",
        "issue": "SpartanLabsGaming/MyGameServer#15",
        "blockedBy": [],
        "versions": "not stated in the roadmap",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "MyGameServer compiles with Kotlin 1.9.24. Its compiler reads no library that Kotlin 2.5.0 compiles, so it can take no newer `gametools`.",
        "evidence": [
          "MyGameServer `build.gradle.kts:2` at `ac3135e` — Kotlin 1.9.24"
        ],
        "source": "architecture.md §2.4",
        "link": "architecture.md#24-who-compiles-against-whom"
      },
      "options": [
        {
          "id": "compiler-first",
          "name": "The compiler moves before the application takes a newer `gametools`",
          "verdict": "accepted",
          "source": "architecture.md §2.4",
          "link": "architecture.md#24-who-compiles-against-whom"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The application's compiler moves to a Kotlin that reads what `gametools` is next compiled at.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It lands before MyGameServer takes a newer `gametools`.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "It lands before the application's own move onto the framework.",
            "ref": "architecture.md#77-the-applications",
            "excerpt": {
              "ref": "architecture.md#77-the-applications",
              "heading": "7.7 The applications",
              "paragraph": "The framework builds no application at `1.0.0`. `application-conventions` ([#67][i67]) adds a plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump, which are a library's. It is a plugin module in this repository beside `build-jvm-library`, with a catalog alias of its own, and it lands before MagicBot's first code (section 6). Until it has landed, an application's build stays as it is. A module that is not published has the Java floor's compiler settings and no check of the result, since the publishing plugin …",
              "hash": "c769fd505c3a"
            }
          }
        ],
        "defense": "One application's compiler, at any time.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the application's move onto the framework, once #67 has landed"
        ],
        "risks": [],
        "source": "architecture.md §10.1 `consumer-compilers`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLabsGaming/MyGameServer#15; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "compiler-mygameclient",
      "group": "Beside the stages",
      "name": "MyGameClient's compiler",
      "system": "another-repository",
      "where": "MyGameClient",
      "unit": {
        "n": 37,
        "slug": "compiler-mygameclient",
        "title": "The compiler and the Gradle wrapper move to the build framework's",
        "issue": "SpartanLabsGaming/MyGameClient#9",
        "blockedBy": [
          70
        ],
        "versions": "nothing published",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "MyGameClient compiles with Kotlin 2.1.20. With the marker in its API, the next major release of `gametools` is read by no compiler before 2.2.0.",
        "evidence": [
          "MyGameClient `build.gradle.kts:2` at `02974ac` — Kotlin 2.1.20"
        ],
        "source": "architecture.md §2.4",
        "link": "architecture.md#24-who-compiles-against-whom"
      },
      "options": [
        {
          "id": "compiler-first",
          "name": "The compiler moves before the application takes a newer `gametools`",
          "verdict": "accepted",
          "source": "architecture.md §2.4",
          "link": "architecture.md#24-who-compiles-against-whom"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "bullets",
        "statements": [
          {
            "text": "The application's compiler moves to a Kotlin that reads what `gametools` is next compiled at.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on its default branch, P only by a published version of the artifact named, as Maven Central serves it. \"After\" is an order, for the reason section 6 gives, and no need. Section 10.4 says what \"amended\" changes in an issue's text. A landed unit is built and closed.",
              "hash": "38afa790cab5"
            }
          },
          {
            "text": "It lands before MyGameClient takes a newer `gametools`.",
            "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
            "excerpt": {
              "ref": "architecture.md#74-mygametools-third-all-jvm-the-largest-move",
              "heading": "7.4 MyGameTools: third; all JVM; the largest move",
              "paragraph": "Verdict. A candidate, in one move: [MyGameTools#162][mgt162]. · Needs first. `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move. Nothing else from the framework. · What arrives. Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23, is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails on a warning; seven test sets for five …",
              "hash": "bc7cf9c0bdb9"
            }
          },
          {
            "text": "Its wrapper moves to the Gradle the framework is tested on, once #70 has landed.",
            "ref": "architecture.md#77-the-applications",
            "excerpt": {
              "ref": "architecture.md#77-the-applications",
              "heading": "7.7 The applications",
              "paragraph": "The framework builds no application at `1.0.0`. `application-conventions` ([#67][i67]) adds a plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump, which are a library's. It is a plugin module in this repository beside `build-jvm-library`, with a catalog alias of its own, and it lands before MagicBot's first code (section 6). Until it has landed, an application's build stays as it is. A module that is not published has the Java floor's compiler settings and no check of the result, since the publishing plugin …",
              "hash": "c769fd505c3a"
            }
          }
        ],
        "defense": "One application's compiler and wrapper.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the application's move onto the framework, once #67 has landed"
        ],
        "risks": [],
        "source": "architecture.md §10.1 `consumer-compilers`",
        "link": "architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLabsGaming/MyGameClient#9; its run has not started. It starts once #70 has landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The roadmap changes nothing by being written: two documents, no module and no version. What follows from it is the order: each library's build is explained by the unit it waits for, a released library moves only once it can keep the Kotlin its consumers need, and two libraries raise that Kotlin in a major release of their own.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "documents alone; each unit's release belongs to the unit"
    },
    "downstream": [
      {
        "who": "The libraries' builds",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "KotlinBottools is the first library on the framework, since SpartanLaboratories/KotlinBottools#89 landed. No repository adopts anything by the roadmap itself. With the framework at `1.0.0`, a build that stays on conventions of its own needs a reason on its state board, and the roadmap names it for each: the unit it waits for.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Consumers of a released library",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "A move keeps the Kotlin a library's consumers need: the library states it with `kotlinFloor`, which #68 built. `1.1.0`, the release that holds the setting, had to come before a released library moves; it came out on 2026-12-29.",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "Consumers of MyGameTools and GeneralTools",
        "kind": "consumer",
        "system": null,
        "effect": "breaking",
        "summary": "With `markers-core` in its API, each is read by compilers from 2.2.0 only. That belongs to a major release: GeneralTools' `3.0.0` and MyGameTools' `6.0.0`.",
        "link": "consequences.md#4-downstream-consumers"
      }
    ],
    "adaptation": [
      {
        "who": "MyGameServer and MyGameClient",
        "system": null,
        "need": "required",
        "summary": "Each moves its compiler, from 1.9.24 and from 2.1.20, before it takes a newer `gametools`: MyGameServer#15 and MyGameClient#9. MyGameClient's wrapper moves after #70.",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "The organization's rules and release process",
        "system": null,
        "need": "required",
        "summary": "The release process recognises a module on the publishing plugin since SpartanLaboratories/.github#36 landed, as #79 needs and the first library's move needed. The organization's page on Dokka still has a library's own convention plugin apply Dokka and set the javadoc jar, which the publishing plugin does: its wording was to change with KotlinBottools' move and is still to be changed. The other rules a unit changes ride that unit.",
        "link": "consequences.md#5-the-organizations-rules-and-documents"
      }
    ],
    "api": [],
    "conversion": [],
    "units": [
      {
        "unit": "ci-dependency-resolution",
        "basis": "as-built",
        "summary": "Nothing published changed and no version moved. The builds of the CI workflow, the nested ones included, ask Google's mirror of Maven Central before Maven Central, so a 429 from Maven Central no longer fails a job for what the mirror holds; a 429, a 503 or a refused connection from the mirror does. The pull request's CI run, the first on hosted runners with the script installed, passed in every job. A new CI job that runs Gradle takes the same step, and a sample whose build scripts name Maven Central takes the mirror's address from a system property. The site's workflow still resolves from Maven Central alone, a follow-up under #74.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/final-implementation.md; ../1-jvm-build-framework/5-ci/consequences.md §7, §8",
        "link": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/final-implementation.md#as-built",
        "changes": [
          {
            "what": "The markers' sample build asks the mirror before Maven Central in the CI workflow, and `markers-core`'s gating set has a test of it. The plan as first accepted left `markers-core` as it was.",
            "why": "The sample names Maven Central in its build scripts, which the script leaves alone.",
            "when": "#46 landing",
            "system": "markers",
            "ref": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.md#3-fix"
          },
          {
            "what": "A sample whose build scripts name Maven Central has to take the mirror's address from the system property. The plan as first accepted asked nothing of a sample.",
            "why": "The script changes only the repositories a build's settings name.",
            "when": "#46 landing",
            "system": "continuous-integration",
            "ref": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.md#5-risks"
          },
          {
            "what": "What a failing mirror does is recorded by its answer: Gradle goes on to Maven Central on a 404 or a 403, and fails on a 429, a 503 or a refused connection. The plan names \"not found\" alone for going on.",
            "why": "Checked with Gradle 9.7.1 against a local server.",
            "when": "#46 landing",
            "system": "continuous-integration",
            "ref": "../1-jvm-build-framework/5-ci/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "own-release-guard",
        "basis": "as-built",
        "summary": "No published file changes and no version moves. In this repository, a build that releases one module and only uploads another at a release version now fails before any task runs, where it used to release both. Whoever releases from a computer names `publishAndReleaseToMavenCentral` for each module the build uploads at a release version.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "../1-jvm-build-framework/3-repository-build/57-own-release-guard/final-implementation.md; ../1-jvm-build-framework/3-repository-build/consequences.md §8",
        "link": "../1-jvm-build-framework/3-repository-build/57-own-release-guard/final-implementation.md#as-built",
        "changes": [
          {
            "what": "Two limits of the check are recorded as known gaps: with isolated projects it refuses an upload that nothing would release, and it does not run again on a hit of the configuration cache.",
            "why": "The plan named both among its risks and edge cases; the record of the repository's own build (#3) now holds them.",
            "when": "#57 landing",
            "system": "repository-build",
            "ref": "../1-jvm-build-framework/3-repository-build/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "release-process",
        "basis": "as-built",
        "summary": "Nothing is published and no version moves. Every library that calls the shared rehearsal meets two more demands since the merge: a plugin's missing marker, or a version catalog's missing file, stops a rehearsal and a publish that passed before. The framework's `1.0.0` files pass; no other library's build has run the check.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md §1, §4, §5; https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/final-implementation.md",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#1-what-the-change-reaches",
        "changes": [
          {
            "what": "`README.md` of the organization repository changed, where the planned impact left it as it was: it points at that repository's boards.",
            "why": "The repository's first boards came with this change.",
            "when": "SpartanLaboratories/.github#36 landing",
            "system": "another-repository",
            "ref": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#1-what-the-change-reaches"
          }
        ]
      },
      {
        "unit": "umbrella-check-missing-folder",
        "basis": "as-built",
        "summary": "From `1.0.1` on, a library whose umbrella setting names a folder that is not there fails `check`, where both umbrella checks passed; it corrects the name or takes it out. Every other library sees no difference. No setting, task name or API changes.",
        "release": {
          "bump": "fix",
          "version": "1.0.1",
          "note": "the framework line alone; the markers line stays at `1.0.0`"
        },
        "source": "../1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/final-implementation.md; ../1-jvm-build-framework/9-published-output-checks/consequences.md §7, §8",
        "link": "../1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/final-implementation.md#as-built",
        "changes": [
          {
            "what": "Two limits of the checks are recorded as known gaps: a wrong name that names a folder with no Kotlin source passes, and the names `\"\"`, `\".\"` and `\"..\"` get no finding for a missing folder.",
            "why": "The plan named the first among its risks and edge cases, and not the second: each of those names is a directory that exists. The record of the published-output checks (#9) now holds both.",
            "when": "#63 landing",
            "system": "published-output-checks",
            "ref": "../1-jvm-build-framework/9-published-output-checks/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "self-hosting",
        "basis": "as-built",
        "summary": "No published file changes and no version moves. This repository's own builds need the framework's latest release from now on, and fail at their start without it. A change to the framework reaches `test-harness` and `acceptance-tests` only with the release that holds it, and each later release is taken up here by a change of its own. The pull request's CI run, on hosted runners, passed in every job.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "../23-self-hosting/consequences.md §1 to §4, §8; ../23-self-hosting/final-implementation.md",
        "link": "../23-self-hosting/consequences.md#2-blast-radius-in-this-repository",
        "changes": [
          {
            "what": "A later release is taken up by hand where Dependabot does not offer the step: one that adds, changes or drops the letter at the end of the version.",
            "why": "The plan as first accepted had Dependabot offer every release.",
            "when": "#23 landing",
            "system": "repository-build",
            "ref": "../23-self-hosting/consequences.md#8-known-gaps"
          },
          {
            "what": "A Gradle that renames its slf4j provider needs an edit of `LoggingProviderGatingTest`.",
            "why": "The new test names two internal classes of Gradle.",
            "when": "#23 landing",
            "system": "repository-build",
            "ref": "../23-self-hosting/consequences.md#8-known-gaps"
          },
          {
            "what": "A set folder added to one of the two modules or taken away changes two things: `testSets` in the script and the list of sets in `TestSetsGatingTest`. The plan as first accepted named the script alone.",
            "why": "The test holds the folders to a list of its own as well.",
            "when": "#23 landing",
            "system": "test-harness",
            "ref": "../23-self-hosting/consequences.md#2-blast-radius-in-this-repository"
          }
        ]
      },
      {
        "unit": "java-floor-versioned-classes",
        "basis": "as-built",
        "summary": "From `1.0.1` on, a library fails `check` where its jar or its runtime classpath holds a versioned class too new for its Java floor, in a folder that is not a release above it. The check passed such a library before. No setting, task name or API changes. `1.0.1` was released on 2026-12-27.",
        "release": {
          "bump": "none",
          "rides": "1.0.1"
        },
        "source": "../1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/final-implementation.md; ../1-jvm-build-framework/9-published-output-checks/consequences.md §7, §8",
        "link": "../1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/final-implementation.md#as-built",
        "changes": [
          {
            "what": "Two limits of the check are recorded as known gaps: a class in a release folder above the floor is not held to that folder's own release (#86), and a run that refuses `javaFloor` leaves the report of an earlier pass (#87).",
            "why": "The plan had the first recorded and did not name the second, which was found when the task's KDoc was corrected and is older than this fix. The record of the published-output checks (#9) now holds both.",
            "when": "#73 landing",
            "system": "published-output-checks",
            "ref": "../1-jvm-build-framework/9-published-output-checks/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "plugin-and-catalog-modules",
        "basis": "as-built",
        "summary": "The publishing plugin publishes two more kinds of module, a Gradle plugin written in Kotlin and a version catalog, where the build failed before, and gains one setting. A library that publishes today publishes the same files and has nothing to set. A catalog that names a snapshot fails at a release version, unless the new setting is off. The change itself published nothing: it reaches a build with `1.1.0`, a release of its own, which has been on Maven Central since 2026-12-29, so #79 no longer waits for it.",
        "release": {
          "bump": "feat",
          "version": "1.1.0",
          "note": "the framework's four modules move together from `1.0.1`; the markers line stays at `1.0.0`"
        },
        "source": "../78-plugin-and-catalog-modules/consequences.md §1 to §4, §7, §8; ../78-plugin-and-catalog-modules/final-implementation.md",
        "link": "../78-plugin-and-catalog-modules/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The pages of nine of the publishing plugin's ten public types change in the API reference. The plan named five.",
            "why": "The KDoc says \"module\" wherever a contract holds for more than a library.",
            "when": "#78 landing",
            "system": "publishing-plugin",
            "ref": "../78-plugin-and-catalog-modules/consequences.md#1-published-artifacts"
          },
          {
            "what": "The sets that start nested builds take about as long as before, where the plan expected them to take longer.",
            "why": "Measured with the downloads in place; the time of a first run was not measured.",
            "when": "#78 landing",
            "system": "publishing-plugin",
            "ref": "../78-plugin-and-catalog-modules/final-implementation.md#verification"
          },
          {
            "what": "Two limits more are recorded as known gaps: a precompiled Groovy script plugin is not refused by name, and some messages say \"library\" whatever the module's kind (#92).",
            "why": "The plugin looks for `.gradle.kts` scripts alone, and the texts stayed as the plan has them while the KDoc was brought to \"module\".",
            "when": "#78 landing",
            "system": "publishing-plugin",
            "ref": "../78-plugin-and-catalog-modules/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "move-kotlinbottools",
        "basis": "as-built",
        "summary": "Nothing is published and no version moves: the six artifacts stay at `1.0.0-SNAPSHOT`, and none has ever been released. `bottools-core`, and the umbrella through it, brings `markers-core` `1.0.0` at compile and run time, and the organization's marker takes the place of the library's own. The move answers what the roadmap kept open until it: Maven Central serves `markers-core`, the test-fixtures skip works on top of the publishing plugin, the framework needed no change beyond `1.0.1`, and 12 test classes that start nested builds stay with the library.",
        "release": {
          "bump": "none",
          "unreleased": true,
          "note": "the six artifacts stay at `1.0.0-SNAPSHOT`; their first release is still to come"
        },
        "source": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/consequences.md §1, §2.3, §3, §5, §6; https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/final-implementation.md",
        "link": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The sources jars, the API pages and the line numbers of two classes differ in small places that the planned consequences did not name.",
            "why": "The plan's own changes to comments, the newer Dokka and a hash that changes from run to run cause them. None changes what the library does.",
            "when": "SpartanLaboratories/KotlinBottools#89 landing",
            "system": "another-repository",
            "ref": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/final-implementation.md#the-published-files-differ-in-more-places-than-the-plans-list"
          }
        ]
      },
      {
        "unit": "kotlin-consumer-floor",
        "basis": "as-built",
        "summary": "The change itself publishes nothing: it reaches a build with `1.1.0`, a release of its own, made on 2026-12-29. A library can then state the Kotlin it promises, and publishes classes and a `kotlin-stdlib` that a compiler of that release reads. A library that states none publishes the same files as before. The moves of WebTools, MyGameTools, GeneralTools and SpartanGraphics, and that of the markers here (#80), no longer wait for that release; each states a floor of its own, none below `\"2.3.0\"` once the marker of `markers-core` is in the library's API.",
        "release": {
          "bump": "none",
          "rides": "1.1.0",
          "note": "`1.1.0` was set before this change and was released on 2026-12-29 with it; the markers line stays at `1.0.0`"
        },
        "source": "../68-kotlin-consumer-floor/consequences.md §1 to §4, §7, §8; ../68-kotlin-consumer-floor/final-implementation.md",
        "link": "../68-kotlin-consumer-floor/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The change is released with `1.1.0`. The plan left `1.2.0` open, for the case that `1.1.0` was released first.",
            "why": "`1.1.0` was not released yet when the unit landed.",
            "when": "#68 landing",
            "ref": "../68-kotlin-consumer-floor/consequences.md#1-published-artifacts"
          },
          {
            "what": "The nonfunctional set of `acceptance-tests` runs the check too. The plan had only the integration set of `build-publishing` and the e2e set run more.",
            "why": "The check between two modules is now tested under the configuration cache and isolated projects.",
            "when": "#68 landing",
            "system": "published-output-checks",
            "ref": "../68-kotlin-consumer-floor/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "The runs do not show that the integration set of `build-publishing` takes longer, as the plan expected.",
            "why": "Each time is a single run with the downloads in place; the time of a first run was not measured.",
            "when": "#68 landing",
            "system": "published-output-checks",
            "ref": "../68-kotlin-consumer-floor/final-implementation.md#verification"
          },
          {
            "what": "Two more known gaps are recorded, both of tests: a module without a standard library that fails for its own classes, and a dependency that asks for a standard library by a strict version alone.",
            "why": "The first is tested in two halves, and no build script asks for a version in the second way.",
            "when": "#68 landing",
            "system": "published-output-checks",
            "ref": "../68-kotlin-consumer-floor/consequences.md#8-known-gaps"
          }
        ]
      },
      {
        "unit": "test-fixtures",
        "basis": "as-built",
        "summary": "The change itself publishes nothing: it reaches a build with `1.2.0`, a release of its own, made on 2026-12-29. A library or a Gradle plugin module can then say whether its publication leaves its test fixtures out or publishes them on purpose, held by a check. One that says nothing publishes the same files as before. A library that keeps out fixtures an earlier release of it had makes a breaking change of its own. KotlinBottools (KotlinBottools#17) and WebTools (WebTools#129, which needs #15 released as well) can each give up what they hold by hand.",
        "release": {
          "bump": "feat",
          "version": "1.2.0",
          "note": "released on 2026-12-29; `1.1.0` was released the same day without this change, and the markers line stays at `1.0.0`"
        },
        "source": "../69-test-fixtures/consequences.md §1 to §4, §7, §8; ../69-test-fixtures/final-implementation.md",
        "link": "../69-test-fixtures/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The change goes out with `1.2.0`, and not with `1.1.0`.",
            "why": "`1.1.0` was released on 2026-12-29 without it.",
            "when": "#69 landing",
            "ref": "../69-test-fixtures/plan.md#83-the-version"
          },
          {
            "what": "The setting is final later than planned: once the script and its `afterEvaluate` actions have run, or once one of them has read what the module publishes.",
            "why": "The compile task of the fixtures asks for the setting, which may be before the script has set it.",
            "when": "#69 landing",
            "system": "publishing-plugin",
            "ref": "../69-test-fixtures/plan.md#51-the-setting"
          },
          {
            "what": "Two limits of Gradle's own are named for published fixtures of a module whose coordinates are not the group and the name of its project.",
            "why": "Gradle refuses both cases, and the first plan did not say so.",
            "when": "#69 landing",
            "system": "published-output-checks",
            "ref": "../69-test-fixtures/plan.md#54-the-coordinates-a-consumer-asks-for"
          },
          {
            "what": "A script has to say `PUBLISHED` before anything reads the explicit API mode of the fixtures' compile task.",
            "why": "The reading makes the mode final and Gradle then fails the build, which the plan did not say.",
            "when": "#69 landing",
            "system": "published-output-checks",
            "ref": "../69-test-fixtures/plan.md#53-published-on-purpose"
          },
          {
            "what": "An explicit API mode that a script chose for the fixtures can give way to the module's own, only where the module publishes its fixtures on purpose.",
            "why": "The plugin writes the mode in such a module alone, and it cannot tell a mode that a script chose earlier from the Kotlin plugin's own value.",
            "when": "#69 landing",
            "system": "published-output-checks",
            "ref": "../69-test-fixtures/consequences.md#8-known-gaps"
          },
          {
            "what": "The check can take the main variant of a module whose project is called `…-test-fixtures` for test fixtures, where the module is published under another name and its script declares the project's name as a capability itself.",
            "why": "The check knows a module by its published name alone, which the plan did not say.",
            "when": "#69 landing",
            "system": "publishing-plugin",
            "ref": "../69-test-fixtures/plan.md#55-the-check"
          },
          {
            "what": "A module that keeps its fixtures out fails to build where something reads the artifacts of its publication before the plugin's turn.",
            "why": "Gradle takes no change of a publication after that, which the first plan did not say.",
            "when": "#69 landing",
            "system": "publishing-plugin",
            "ref": "../69-test-fixtures/plan.md#52-kept-out"
          },
          {
            "what": "Two more things are recorded for later units. A value that modules share has to reach a module while its `afterEvaluate` actions still run (#21), and a Gradle that words one of three refusals anew fails the tests here (#70).",
            "why": "The setting is final after those actions, and the tests now hold the words of Gradle's refusals.",
            "when": "#69 landing",
            "ref": "../69-test-fixtures/consequences.md#4-sibling-units"
          },
          {
            "what": "The runs do not show that the integration set of `build-publishing` takes longer, as the plan expected.",
            "why": "Each time is a single run with most of the downloads in place; the time of a first run was not measured.",
            "when": "#69 landing",
            "system": "published-output-checks",
            "ref": "../69-test-fixtures/final-implementation.md#verification"
          }
        ]
      },
      {
        "unit": "self-publication",
        "basis": "plan",
        "summary": "Nothing is published and no version moves, and no library's build sees the change. What changes is who makes the framework's files: from the next release of the framework line on, the release before it does, and holds them to its checks; `build-logic` goes on making those of `markers-core`. This repository's build needs the release's publishing plugin too, and `./gradlew check` runs 206 tasks in place of 166. A change to the framework reaches six modules, in place of two, only with the release that holds it. #56 closes with it.",
        "release": {
          "bump": "none",
          "nothingPublished": null,
          "version": null,
          "note": "neither version line moves: the published files change in a comment alone"
        },
        "source": "../79-self-publication/consequences.md §1 to §3, §5, §8",
        "link": "../79-self-publication/consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "changes": [
      {
        "unit": "ci-dependency-resolution",
        "when": "#46 landing",
        "none": true,
        "why": "It publishes nothing and changes only this repository's CI and its tests; no library's build, consumer or rule the roadmap's impact names is touched.",
        "ref": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/final-implementation.md#as-built"
      },
      {
        "unit": "own-release-guard",
        "when": "#57 landing",
        "none": true,
        "why": "It changes only this repository's own build; no library's build, consumer or rule the roadmap's impact names is touched.",
        "ref": "../1-jvm-build-framework/3-repository-build/57-own-release-guard/final-implementation.md#as-built"
      },
      {
        "unit": "release-process",
        "entry": "adaptation.1",
        "when": "SpartanLaboratories/.github#36 landing",
        "what": "The release process recognises a module on the publishing plugin. The roadmap had it still to come, before #79 and the first library's move.",
        "why": "The unit landed, so neither waits for it any more.",
        "ref": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#2-neighbouring-issues"
      },
      {
        "unit": "umbrella-check-missing-folder",
        "when": "#63 landing",
        "none": true,
        "why": "It corrects one published check; the libraries' moves, their consumers and the rules the roadmap's impact names stay as they were.",
        "ref": "../1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/final-implementation.md#as-built"
      },
      {
        "unit": "self-hosting",
        "when": "#23 landing",
        "none": true,
        "why": "It publishes nothing and changes only how this repository builds two of its own modules; no library's build, consumer or rule the roadmap's impact names is touched.",
        "ref": "../23-self-hosting/final-implementation.md#as-built"
      },
      {
        "unit": "java-floor-versioned-classes",
        "when": "#73 landing",
        "none": true,
        "why": "It corrects one published check; the libraries' moves, their consumers and the rules the roadmap's impact names stay as they were.",
        "ref": "../1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/final-implementation.md#as-built"
      },
      {
        "unit": "plugin-and-catalog-modules",
        "when": "#78 landing",
        "none": true,
        "why": "No library's move waits for it, and a library that publishes today sees no change; the consumers and the rules the roadmap's impact names stay as they were.",
        "ref": "../78-plugin-and-catalog-modules/consequences.md#3-adoption"
      },
      {
        "unit": "move-kotlinbottools",
        "entry": "downstream.0",
        "when": "SpartanLaboratories/KotlinBottools#89 landing",
        "what": "KotlinBottools builds on the framework, the first library to do so. The roadmap had every library still on conventions of its own.",
        "why": "The unit landed, so its build has no move left to wait for. What it still keeps of its own is what the roadmap left with it.",
        "ref": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/consequences.md#3-adoption"
      },
      {
        "unit": "move-kotlinbottools",
        "entry": "adaptation.1",
        "when": "SpartanLaboratories/KotlinBottools#89 landing",
        "what": "The wording of the organization's page on Dokka for a build on the framework is still to be changed. The roadmap had it change with this move.",
        "why": "The move changed its own repository alone and left the page as a follow-up in SpartanLaboratories/.github.",
        "ref": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/consequences.md#6-follow-ups"
      },
      {
        "unit": "kotlin-consumer-floor",
        "entry": "downstream.1",
        "when": "#68 landing",
        "what": "The setting by which a library keeps the Kotlin its consumers need is built. The roadmap had it still to come.",
        "why": "The unit landed. The release that holds it, `1.1.0`, came out on 2026-12-29, so the moves no longer wait for it.",
        "ref": "../68-kotlin-consumer-floor/consequences.md#3-adoption"
      },
      {
        "unit": "test-fixtures",
        "when": "#69 landing",
        "none": true,
        "why": "No library takes the setting with this landing: KotlinBottools and WebTools each take it in work of their own, from `1.2.0` on, which came out on 2026-12-29. The consumers and the rules the roadmap's impact names stay as they were.",
        "ref": "../69-test-fixtures/consequences.md#3-adoption"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#2-blast-radius-in-this-repository"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "issue": 19,
      "title": "The Kotlin Gradle plugin's own ABI validation",
      "note": "waits for a Kotlin release whose ABI validation needs no opt-in; it ends the rest of #37"
    },
    {
      "issue": 16,
      "title": "An umbrella module that bundles the plugins",
      "note": "closed or built by what the design of #17 and #18 settles"
    },
    {
      "issue": 39,
      "title": "The publication convention's Kotlin/JVM branch does not name its Javadoc jar",
      "note": "has nothing left to do: a plain Kotlin/JVM module this repository comes to publish takes the released publishing plugin; it closes with this roadmap"
    },
    {
      "issue": 56,
      "title": "The publication convention gives a Gradle plugin module without Kotlin a javadoc jar of a Dokka task it never registers",
      "note": "closes with #79, where the branch for a Gradle plugin module leaves the convention"
    },
    {
      "name": "A published test harness",
      "note": "a unit if WebTools too keeps tests that start nested builds after its first move; KotlinBottools keeps 12 classes of them after its own"
    },
    {
      "name": "A platform (BOM) module in the publishing plugin",
      "note": "a unit once a second library has one"
    },
    {
      "name": "The moves of MyGameServer, MyGameClient and OrganizationPage's server",
      "note": "an issue in each once #67 has landed, the first two after their compilers"
    },
    {
      "name": "The adoption state of SpartanGraphics' and GeneralTools' builds on their state boards",
      "note": "SpartanGraphics#21 and GeneralTools#42, both open"
    },
    {
      "name": "A state board for MyGameServer and for MyGameClient",
      "note": "MyGameServer#18 and MyGameClient#10, both open; each holds the record of its build's adoption state"
    },
    {
      "name": "The root of each moved library, and of this repository, on the framework's conventions",
      "note": "unit 20 of the roadmap, `roots-adopt`: an issue in each once #17 and #18 are released"
    },
    {
      "name": "The conventions #23 switches off in the two test modules",
      "note": "a unit beside the stages for each, `test-modules-conventions`; none where #23 meets them all"
    },
    {
      "name": "A plugin of the framework for Gradle plugin modules, with an id of its own",
      "note": "a unit once a second repository publishes a Gradle plugin"
    },
    {
      "name": "The organization's page on Dokka for a build on the framework",
      "note": "its lines on a library's own convention plugin were to change with KotlinBottools' move; a change of SpartanLaboratories/.github, still to be made"
    }
  ],
  "documents": [
    {
      "label": "Issue #65",
      "path": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65",
      "note": "what the roadmap was asked to order, and the issues it waits on"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "the order itself: the repositories, the units (§10.1), what waits (§10.3), the alternatives weighed (§9) and the risks (§11)"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "adoption, follow-ups, known gaps and the assumptions no build has tried"
    },
    {
      "label": "Findings",
      "path": "research/README.md",
      "note": "how far a release can build this repository, what publishing its own modules takes, and the way back from a faulty release"
    },
    {
      "label": "Architecture before the amendment",
      "path": "superseded/architecture-2026-12-25.md",
      "note": "the design this board was laid from, with two modules of this repository on a release"
    },
    {
      "label": "The framework's design",
      "path": "../1-jvm-build-framework/architecture.md",
      "note": "the design whose follow-ups this roadmap orders"
    }
  ],
  "notes": {
    "paths": "A path with no repository named is in this repository; one in another repository is given from that repository's root, after its name, with the commit it was read at. A Row's number is its place on this board; its Verdict's source gives the unit's number in the roadmap document.",
    "corrections": [
      {
        "what": "#46's start at 2026-12-25T16:52:29Z recorded on 2026-12-25, after the fact: this board was laid after the unit's run started.",
        "when": "2026-12-25",
        "backfill": {
          "event": "sized",
          "unit": 46,
          "at": "2026-12-25T16:52:29Z"
        }
      },
      {
        "what": "Columns 1 to 3 brought onto the design as PR #77 amended it, after this board was laid: the Verdict of every Row restated from `architecture.md`, six Rows added (#73, #78, #79, #80, #74 and #71), and what each unit needs published or comes after recorded. Evidence that named a line of the roadmap document names the same text where it stands now. The design the board was laid from is `superseded/architecture-2026-12-25.md`.",
        "when": "2026-12-26"
      },
      {
        "what": "#23's start at 2026-12-26T01:05:27Z recorded on 2026-12-26, after the fact: this board was laid after the unit's run started.",
        "when": "2026-12-26",
        "backfill": {
          "event": "sized",
          "unit": 23,
          "at": "2026-12-26T01:05:27Z"
        }
      }
    ]
  },
  "spans": "repositories",
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "continuous-integration": "../../dashboards/continuous-integration/index.html",
      "test-harness": "../../dashboards/test-harness/index.html",
      "repository-build": "../../dashboards/repository-build/index.html",
      "published-output-checks": "../../dashboards/published-output-checks/index.html",
      "jvm-library-plugin": "../../dashboards/jvm-library-plugin/index.html",
      "base-plugin": "../../dashboards/base-plugin/index.html",
      "publishing-plugin": "../../dashboards/publishing-plugin/index.html",
      "markers": "../../dashboards/markers/index.html",
      "spartanlabsbuildframework": "../../dashboards/index.html",
      "project-site": "../../dashboards/project-site/index.html"
    }
  },
  "issueBoards": {
    "3": "../1-jvm-build-framework/3-repository-build/dashboard.html",
    "9": "../1-jvm-build-framework/9-published-output-checks/dashboard.html",
    "23": "../23-self-hosting/dashboard.html",
    "37": "../1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/dashboard.html",
    "46": "../1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dashboard.html",
    "57": "../1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
    "63": "../1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
    "68": "../68-kotlin-consumer-floor/dashboard.html",
    "69": "../69-test-fixtures/dashboard.html",
    "73": "../1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/dashboard.html",
    "78": "../78-plugin-and-catalog-modules/dashboard.html",
    "79": "../79-self-publication/dashboard.html"
  }
}
);
