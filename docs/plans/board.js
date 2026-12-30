/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "generated": "2026-12-30T20:40:36Z",
  "asOf": "2026-12-30",
  "tree": {
    "ref": "main",
    "sha": "7825597"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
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
      "slug": "test-harness",
      "name": "Test harness",
      "slot": 8,
      "top": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html"
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html"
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
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "built",
      "board": "docs/dashboards/jvm-library-plugin/index.html"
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
      "slug": "published-output-checks",
      "name": "Published-output checks",
      "slot": 6,
      "top": "Published-output checks",
      "status": "built",
      "board": "docs/dashboards/published-output-checks/index.html"
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 2,
      "top": "Version catalog",
      "status": "built",
      "board": "docs/dashboards/version-catalog/index.html"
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
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "slot": 9,
      "top": "Acceptance tests",
      "status": "built",
      "board": "docs/dashboards/acceptance-tests/index.html"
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
  "groups": [
    {
      "key": "65",
      "issue": 65,
      "title": "Roadmap after 1.0.0",
      "board": "65-roadmap-after-1-0-0/dashboard.html"
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 65,
      "title": "Roadmap after 1.0.0",
      "state": "OPEN",
      "created": "2026-12-24",
      "parent": null,
      "spans": "repositories",
      "waitsOn": [
        {
          "issue": 82,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 74,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 73,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T00:55:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 71,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 80,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 79,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T15:02:26Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 78,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T22:21:10Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "repo": "SpartanLabsGaming/MyGameClient",
          "state": "OPEN",
          "build": "blocking",
          "locality": null,
          "why": "SpartanLabsGaming/MyGameClient is in SpartanLabsGaming, which is neither SpartanLaboratories's own organization nor its parent organization (a parent organization's repository depending on a child's): no locality rule fits"
        },
        {
          "issue": 15,
          "repo": "SpartanLabsGaming/MyGameServer",
          "state": "OPEN",
          "build": "blocking",
          "locality": null,
          "why": "SpartanLabsGaming/MyGameServer is in SpartanLabsGaming, which is neither SpartanLaboratories's own organization nor its parent organization (a parent organization's repository depending on a child's): no locality rule fits"
        },
        {
          "issue": 162,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": null,
          "why": "SpartanLabsGaming/MyGameTools is in SpartanLabsGaming, which is neither SpartanLaboratories's own organization nor its parent organization (a parent organization's repository depending on a child's): no locality rule fits"
        },
        {
          "issue": 118,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 129,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 128,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 89,
          "repo": "SpartanLaboratories/KotlinBottools",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T00:38:43Z",
          "build": "clear",
          "locality": "local-organization"
        },
        {
          "issue": 37,
          "repo": "SpartanLaboratories/.github",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T16:22:40Z",
          "build": "clear",
          "locality": "local-organization"
        },
        {
          "issue": 70,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 69,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T03:47:34Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T06:35:14Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 67,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 63,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T19:33:46Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 57,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T14:47:28Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 46,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T19:48:48Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 38,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 37,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 35,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 29,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 27,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 26,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T05:40:45Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 22,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 18,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 17,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": "65-roadmap-after-1-0-0/dashboard.html",
      "folder": "65-roadmap-after-1-0-0/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "10 of 37 units landed; SpartanLaboratories/WebTools#128 up next.",
      "since": "2026-12-25T16:52:29Z",
      "updated": "2026-12-29T04:37:24Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 10,
        "total": 37
      },
      "active": false,
      "chain": {
        "total": 37,
        "landed": 10,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [],
        "next": {
          "issue": 128,
          "repo": "SpartanLaboratories/WebTools",
          "slug": "move-webtools-jvm",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 46,
            "name": "CI's dependency resolution",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 23,
            "name": "The framework built by its own release",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 57,
            "name": "This build's release guard",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 36,
            "repo": "SpartanLaboratories/.github",
            "name": "The release process and the publishing plugin",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 63,
            "name": "Umbrella check: a folder that does not exist",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 73,
            "name": "Java-floor check: versioned classes",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 37,
            "name": "The JVM library plugin under isolated projects",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 78,
            "name": "Plugin modules and catalogs in the publishing plugin",
            "state": "done"
          },
          {
            "n": 9,
            "issue": 79,
            "name": "The framework's modules on a release",
            "state": "current"
          },
          {
            "n": 10,
            "issue": 89,
            "repo": "SpartanLaboratories/KotlinBottools",
            "name": "KotlinBottools onto the framework",
            "state": "done"
          },
          {
            "n": 11,
            "issue": 68,
            "name": "The Kotlin a library promises its consumers",
            "state": "done"
          },
          {
            "n": 12,
            "issue": 69,
            "name": "Test fixtures of a published module",
            "state": "done"
          },
          {
            "n": 13,
            "issue": 128,
            "repo": "SpartanLaboratories/WebTools",
            "name": "WebTools: the JVM modules",
            "state": "todo"
          },
          {
            "n": 14,
            "issue": 162,
            "repo": "SpartanLabsGaming/MyGameTools",
            "name": "MyGameTools onto the framework",
            "state": "todo"
          },
          {
            "n": 15,
            "issue": 70,
            "name": "The Gradle the framework is tested on",
            "state": "todo"
          },
          {
            "n": 16,
            "issue": 15,
            "name": "The multiplatform library plugin",
            "state": "todo"
          },
          {
            "n": 17,
            "issue": 20,
            "name": "The markers for JavaScript and Wasm",
            "state": "todo"
          },
          {
            "n": 18,
            "issue": 80,
            "name": "The markers on a release",
            "state": "todo"
          },
          {
            "n": 19,
            "issue": 41,
            "repo": "SpartanLaboratories/GeneralTools",
            "name": "GeneralTools 3.0.0 onto the framework",
            "state": "todo"
          },
          {
            "n": 20,
            "issue": 20,
            "repo": "SpartanLaboratories/SpartanGraphics",
            "name": "SpartanGraphics onto the framework",
            "state": "todo"
          },
          {
            "n": 21,
            "issue": 129,
            "repo": "SpartanLaboratories/WebTools",
            "name": "WebTools: the multiplatform modules",
            "state": "todo"
          },
          {
            "n": 22,
            "issue": 22,
            "name": "The organization's Dokka theme",
            "state": "todo"
          },
          {
            "n": 23,
            "issue": 21,
            "name": "Values a library's modules share",
            "state": "todo"
          },
          {
            "n": 24,
            "issue": 17,
            "name": "The root of a multi-module library",
            "state": "todo"
          },
          {
            "n": 25,
            "issue": 18,
            "name": "A settings plugin",
            "state": "todo"
          },
          {
            "n": 26,
            "issue": 67,
            "name": "Conventions for a JVM application",
            "state": "todo"
          },
          {
            "n": 27,
            "issue": 26,
            "name": "Harness: a directory that is not a path",
            "state": "todo"
          },
          {
            "n": 28,
            "issue": 27,
            "name": "Harness: an Error hidden by close()",
            "state": "todo"
          },
          {
            "n": 29,
            "issue": 38,
            "name": "The in-memory project helper's tests",
            "state": "todo"
          },
          {
            "n": 30,
            "issue": 35,
            "name": "A smoke test of behaviour in the gating sets",
            "state": "todo"
          },
          {
            "n": 31,
            "issue": 29,
            "name": "System types on the state board",
            "state": "todo"
          },
          {
            "n": 32,
            "issue": 74,
            "name": "The project site's dependency resolution",
            "state": "todo"
          },
          {
            "n": 33,
            "issue": 71,
            "name": "The Java floor of an unpublished module",
            "state": "todo"
          },
          {
            "n": 34,
            "issue": 37,
            "repo": "SpartanLaboratories/.github",
            "name": "How Gradle plugin code logs",
            "state": "todo"
          },
          {
            "n": 35,
            "issue": 118,
            "repo": "SpartanLaboratories/OrganizationPage",
            "name": "The framework's card on the organization's page",
            "state": "todo"
          },
          {
            "n": 36,
            "issue": 15,
            "repo": "SpartanLabsGaming/MyGameServer",
            "name": "MyGameServer's compiler",
            "state": "todo"
          },
          {
            "n": 37,
            "issue": 9,
            "repo": "SpartanLabsGaming/MyGameClient",
            "name": "MyGameClient's compiler",
            "state": "todo"
          }
        ]
      },
      "systemName": "Continuous integration, Test harness, Repository build, Published-output checks, JVM library plugin, Base plugin, Publishing plugin, Markers, SpartanLabsBuildFramework, Another repository, Project site",
      "run": null,
      "group": "65",
      "order": 0
    },
    {
      "issue": 1,
      "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-jvm-build-framework/dashboard.html",
      "folder": "1-jvm-build-framework/",
      "branch": null,
      "system": null,
      "step": "landed",
      "detail": "Landed: 12 of 12 units, the last #14 in PR #62.",
      "since": "2026-12-24T05:10:04Z",
      "updated": "2026-12-24T05:29:43Z",
      "qa": [],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 62,
        "merge": "5fc744224ed08e6628a91b07e572bf2cb39b1ee8",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": 12,
        "total": 12
      },
      "active": false,
      "chain": {
        "total": 12,
        "landed": 12,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": true,
        "current": [],
        "next": null,
        "units": [
          {
            "n": 1,
            "issue": 3,
            "name": "The repository's own build",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 4,
            "name": "The TestKit harness",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 5,
            "name": "Continuous integration",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 6,
            "name": "The base plugin",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 7,
            "name": "The JVM library plugin",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 8,
            "name": "The publishing plugin: publication and API documentation",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 9,
            "name": "The published-output checks",
            "state": "done"
          },
          {
            "n": 8,
            "issue": 10,
            "name": "The published version catalog",
            "state": "done"
          },
          {
            "n": 9,
            "issue": 11,
            "name": "The markers module",
            "state": "done"
          },
          {
            "n": 10,
            "issue": 12,
            "name": "The acceptance tests",
            "state": "done"
          },
          {
            "n": 11,
            "issue": 13,
            "name": "The project site",
            "state": "done"
          },
          {
            "n": 12,
            "issue": 14,
            "name": "The first release",
            "state": "done"
          }
        ]
      },
      "systemName": "Repository build, Test harness, Continuous integration, Acceptance tests, Project site, Base plugin, JVM library plugin, Publishing plugin, Published-output checks, Version catalog, Markers",
      "run": null,
      "group": "other",
      "order": 0
    },
    {
      "issue": 3,
      "title": "The repository's own build",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 11,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:58:44Z",
          "hold": "enables"
        },
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T15:53:46Z",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T12:34:50Z",
          "hold": "enables"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/3-repository-build/dashboard.html",
      "folder": "1-jvm-build-framework/3-repository-build/",
      "branch": null,
      "system": "repository-build",
      "step": "landed",
      "detail": "Landed in PR #24.",
      "since": "2026-12-07T18:32:30Z",
      "updated": "2026-12-07T18:32:30Z",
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
          "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 24,
        "merge": "bebeca74777aab6154a98a8f3538cf07c7affce2",
        "version": null,
        "date": "2026-12-07"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-06T23:41:43Z",
            "to": "2026-12-07T00:15:01Z",
            "ms": 1998000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-07T00:19:34Z",
            "to": "2026-12-07T00:25:29Z",
            "ms": 355000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-12-07T00:25:29Z",
            "to": "2026-12-07T01:12:15Z",
            "ms": 2806000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-07T01:12:15Z",
            "to": "2026-12-07T01:50:21Z",
            "ms": 2286000
          },
          {
            "step": "plan",
            "label": "Plan · visit 4",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-07T02:05:13Z",
            "to": "2026-12-07T02:05:13Z",
            "ms": 0
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-07T02:05:13Z",
            "to": "2026-12-07T02:07:38Z",
            "ms": 145000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-12-07T02:07:38Z",
            "to": "2026-12-07T02:38:27Z",
            "ms": 1849000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-12-07T02:41:26Z",
            "to": "2026-12-07T02:48:26Z",
            "ms": 420000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-07T02:48:26Z",
            "to": "2026-12-07T03:00:16Z",
            "ms": 710000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-07T03:00:16Z",
            "to": "2026-12-07T03:34:18Z",
            "ms": 2042000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-07T03:34:18Z",
            "to": "2026-12-07T03:46:38Z",
            "ms": 740000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-07T03:46:38Z",
            "to": "2026-12-07T03:50:42Z",
            "ms": 244000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-07T03:50:42Z",
            "to": "2026-12-07T18:30:58Z",
            "ms": 52816000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-07T18:30:58Z",
            "to": "2026-12-07T18:31:28Z",
            "ms": 30000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-07T18:31:28Z",
            "to": "2026-12-07T18:31:43Z",
            "ms": 15000
          }
        ],
        "activeMs": 66456000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 8,
          "amended": 4
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-07T03:00:16Z",
            "findings": {
              "test": 11,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-07T03:46:38Z",
            "findings": {
              "test": 7,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-06T23:41:43Z",
        "merged": "2026-12-07T18:31:43Z"
      },
      "group": "other",
      "order": 1
    },
    {
      "issue": 4,
      "title": "The TestKit harness",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T02:53:10Z",
          "hold": "enables"
        },
        {
          "issue": 11,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:58:44Z",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T12:34:50Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/4-test-harness/dashboard.html",
      "folder": "1-jvm-build-framework/4-test-harness/",
      "branch": null,
      "system": "test-harness",
      "step": "landed",
      "detail": "Landed in PR #25.",
      "since": "2026-12-13T06:53:38Z",
      "updated": "2026-12-13T06:53:38Z",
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
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 25,
        "merge": "753b9370250732a3316f1153dbadc8e8d2b3b354",
        "version": null,
        "date": "2026-12-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Test harness",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-08T00:13:43Z",
            "to": "2026-12-08T00:39:25Z",
            "ms": 1542000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-08T00:42:08Z",
            "to": "2026-12-08T00:44:17Z",
            "ms": 129000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-12-08T00:44:17Z",
            "to": "2026-12-08T01:23:15Z",
            "ms": 2338000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-08T01:23:15Z",
            "to": "2026-12-08T02:06:29Z",
            "ms": 2594000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-08T02:06:29Z",
            "to": "2026-12-08T02:08:00Z",
            "ms": 91000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-12-08T02:08:00Z",
            "to": "2026-12-08T02:49:32Z",
            "ms": 2492000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-12-08T02:50:47Z",
            "to": "2026-12-08T04:11:14Z",
            "ms": 4827000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-08T04:11:14Z",
            "to": "2026-12-08T05:18:13Z",
            "ms": 4019000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-08T05:18:13Z",
            "to": "2026-12-08T14:10:30Z",
            "ms": 31937000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-08T14:10:30Z",
            "to": "2026-12-08T14:55:32Z",
            "ms": 2702000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-08T14:55:32Z",
            "to": "2026-12-08T16:49:43Z",
            "ms": 6851000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-08T16:49:43Z",
            "to": "2026-12-08T22:43:54Z",
            "ms": 21251000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-08T22:43:54Z",
            "to": "2026-12-09T00:35:44Z",
            "ms": 6710000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-09T00:35:44Z",
            "to": "2026-12-09T00:45:08Z",
            "ms": 564000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-13T04:01:33Z",
            "to": "2026-12-13T04:54:25Z",
            "ms": 3172000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-13T04:54:25Z",
            "to": "2026-12-13T06:45:32Z",
            "ms": 6667000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-13T06:45:32Z",
            "to": "2026-12-13T06:46:14Z",
            "ms": 42000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-13T06:46:14Z",
            "to": "2026-12-13T06:46:31Z",
            "ms": 17000
          }
        ],
        "activeMs": 97945000,
        "untimed": 1,
        "rows": 14,
        "asBuilt": {
          "amended": 10,
          "as-planned": 4
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-08T05:18:13Z",
            "findings": {
              "test": 14,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-08T16:49:43Z",
            "findings": {
              "test": 8,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-09T00:35:44Z",
            "findings": {
              "test": 4,
              "code": 2
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-08T00:13:43Z",
        "merged": "2026-12-13T06:46:31Z"
      },
      "group": "other",
      "order": 2
    },
    {
      "issue": 5,
      "title": "Continuous integration",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T15:47:09Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/5-ci/dashboard.html",
      "folder": "1-jvm-build-framework/5-ci/",
      "branch": null,
      "system": "continuous-integration",
      "step": "landed",
      "detail": "Landed in PR #28.",
      "since": "2026-12-13T12:43:32Z",
      "updated": "2026-12-13T12:43:32Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-13",
          "at": "2026-12-13T11:36:35Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/5-ci/ca070e8d/tests/index.html",
          "note": "Two minor findings, both in the workflow's gating test, `WorkflowsGatingTest`: a Gradle command added to the workflow would go unnoticed, which bears on the agreement of the job names, and the concurrency group is not checked, which bears on the workflow's hardening. The workflow itself has no finding. Both are to be fixed on the spot, with no further Quality Review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 28,
        "merge": "0bc78d2ca01f9e273f40d3cafd58a18ebfd3a7ce",
        "version": null,
        "date": "2026-12-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Continuous integration",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-13T09:34:22Z",
            "to": "2026-12-13T09:51:20Z",
            "ms": 1018000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-13T09:51:20Z",
            "to": "2026-12-13T10:28:20Z",
            "ms": 2220000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-13T10:28:20Z",
            "to": "2026-12-13T11:21:58Z",
            "ms": 3218000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-13T11:21:58Z",
            "to": "2026-12-13T11:23:09Z",
            "ms": 71000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-13T11:23:09Z",
            "to": "2026-12-13T11:29:14Z",
            "ms": 365000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-13T11:29:14Z",
            "to": "2026-12-13T11:36:35Z",
            "ms": 441000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-13T11:36:35Z",
            "to": "2026-12-13T11:38:53Z",
            "ms": 138000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-13T11:38:53Z",
            "to": "2026-12-13T12:27:58Z",
            "ms": 2945000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-13T12:27:58Z",
            "to": "2026-12-13T12:28:40Z",
            "ms": 42000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-13T12:28:40Z",
            "to": "2026-12-13T12:34:49Z",
            "ms": 369000
          }
        ],
        "activeMs": 10827000,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "as-planned": 9,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-13T11:36:35Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-13T09:34:22Z",
        "merged": "2026-12-13T12:34:49Z"
      },
      "group": "other",
      "order": 3
    },
    {
      "issue": 6,
      "title": "The base plugin",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T15:47:09Z",
          "hold": "enables"
        },
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-15T12:30:54Z",
          "hold": "enables"
        },
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-14T06:37:15Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/6-base-plugin/dashboard.html",
      "folder": "1-jvm-build-framework/6-base-plugin/",
      "branch": null,
      "system": "base-plugin",
      "step": "landed",
      "detail": "Landed in PR #30.",
      "since": "2026-12-13T22:40:34Z",
      "updated": "2026-12-13T22:40:34Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-13",
          "at": "2026-12-13T20:01:39Z",
          "findings": {
            "test": 8,
            "code": 1
          },
          "severity": {
            "minor": 6,
            "other": 3
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/6-base-plugin/ca070e8d/tests/index.html",
          "note": "Changes requested on 9 findings, 8 on the tests and 1 on the code, 6 of them minor. They touch eight Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the settings root `spartanBuild`, the toolchain convention, the generated constants, `build-base` and its plugin in the build, the named test sets and their dependencies, and the module's tests by set. On the tests, eight promises are tested in only one of their shapes. In the code, detekt's own task that generates a library's configuration, `detektGenerateConfig`, writes to the framework's generated file instead of the library's; where it writes in a library with no configuration file of its own is left open for the plan. The test check ran every test of the three modules, and all 472 passed. The plan is re-passed on the configuration task, the submodule test and the catalog helpers' test, six small test gaps are closed beside it, then comes what the revised plan settles, then Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-13",
          "at": "2026-12-13T20:49:21Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/6-base-plugin/949b5d33/tests/index.html",
          "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch four Rows: detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The nine findings of Quality Review 1 are closed. Two assertions are still missing: that the analysis runs on `check` for a multiplatform module's JVM target with a name of its own, and that each set's task carries its own set's description. The test check ran every test of the three modules, freshly, and all 481 passed. Two component tests are sharpened, with no change to the production code, then comes Quality Review 3."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-13",
          "at": "2026-12-13T21:03:23Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 4,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/6-base-plugin/dda89436/tests/index.html",
          "note": "Changes requested on 4 findings, all on the tests, all 4 minor. They touch five Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The code has no finding. Four assertions are missing: that a compilation added late to a multiplatform target has its analysis on `check`, that JUnit's version list is added as a platform, that two detekt tasks carry their descriptions, and that a package name with a digit or an underscore is accepted. The test check ran every test of the three modules, freshly, and all 482 passed. The four assertions are added to existing tests on the spot, with no change to the production code, and no further Quality Review follows.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 30,
        "merge": "46303221491ab93b8e743a926ad48eae0091726d",
        "version": null,
        "date": "2026-12-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Base plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-13T16:31:08Z",
            "to": "2026-12-13T17:17:21Z",
            "ms": 2773000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-13T17:17:21Z",
            "to": "2026-12-13T17:17:21Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-13T17:17:21Z",
            "to": "2026-12-13T18:50:28Z",
            "ms": 5587000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-13T19:30:48Z",
            "to": "2026-12-13T19:30:48Z",
            "ms": 0
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-13T19:30:48Z",
            "to": "2026-12-13T19:32:21Z",
            "ms": 93000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-13T19:32:21Z",
            "to": "2026-12-13T19:48:23Z",
            "ms": 962000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-13T19:48:23Z",
            "to": "2026-12-13T20:01:39Z",
            "ms": 796000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-13T20:01:39Z",
            "to": "2026-12-13T20:39:10Z",
            "ms": 2251000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-13T20:39:10Z",
            "to": "2026-12-13T20:49:21Z",
            "ms": 611000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-13T20:49:21Z",
            "to": "2026-12-13T20:51:51Z",
            "ms": 150000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-13T20:51:51Z",
            "to": "2026-12-13T21:03:23Z",
            "ms": 692000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-13T21:03:23Z",
            "to": "2026-12-13T21:09:14Z",
            "ms": 351000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-13T21:09:14Z",
            "to": "2026-12-13T22:34:25Z",
            "ms": 5111000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-13T22:34:25Z",
            "to": "2026-12-13T22:35:00Z",
            "ms": 35000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-13T22:35:00Z",
            "to": "2026-12-13T22:40:34Z",
            "ms": 334000
          }
        ],
        "activeMs": 19746000,
        "untimed": 1,
        "rows": 13,
        "asBuilt": {
          "as-planned": 7,
          "amended": 6
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-13T20:01:39Z",
            "findings": {
              "test": 8,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-13T20:49:21Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-13T21:03:23Z",
            "findings": {
              "test": 4,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-13T16:31:08Z",
        "merged": "2026-12-13T22:40:34Z"
      },
      "group": "other",
      "order": 4
    },
    {
      "issue": 7,
      "title": "The JVM library plugin",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T02:53:10Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/7-jvm-library-plugin/dashboard.html",
      "folder": "1-jvm-build-framework/7-jvm-library-plugin/",
      "branch": null,
      "system": "jvm-library-plugin",
      "step": "landed",
      "detail": "Landed in PR #31.",
      "since": "2026-12-14T06:45:22Z",
      "updated": "2026-12-14T06:45:22Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-14",
          "at": "2026-12-14T01:56:03Z",
          "findings": {
            "test": 4,
            "code": 2
          },
          "severity": {
            "minor": 2,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/ca070e8d/tests/index.html",
          "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, 2 of them minor. They touch six Rows: the Kotlin language and API version, the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the failure on another framework version, the module's tests by set, and the README and CHANGELOG. In the code, a script that lowers only the language version in Kotlin's own block is left with an API version above it, and its build fails; and the name of a marker nested in a class is not documented. On the tests, four promises have no test: the version check coming first, an added compiler argument, Java's compatibility settings having no effect, and a marker's name with a segment that starts with a digit. The test check ran the change's 21 test classes, and all 121 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-14",
          "at": "2026-12-14T02:54:24Z",
          "findings": {
            "test": 4,
            "code": 1
          },
          "severity": {
            "minor": 0,
            "other": 5
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/949b5d33/tests/index.html",
          "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, none of them minor; the six findings of Quality Review 1 are fixed. They touch four Rows: the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the module's tests by set, and the README and CHANGELOG. In the code, a Java target set on Kotlin's target, and not on its extension, does not reach the Java release or the limit on the Java API, and the build fails. On the tests, four cases have no test: a marker set after its task is made, a Java target of 1.8, the Java release of a further source set, and the published Java version of a library with no Java source. The test check ran 32 test classes, and all 168 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 3."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-14",
          "at": "2026-12-14T05:02:09Z",
          "findings": {
            "test": 3,
            "code": 0
          },
          "severity": {
            "minor": 3,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/dda89436/tests/index.html",
          "note": "Changes requested on 3 findings, all on the tests and all minor; none in the code. They touch two Rows: the floor's compiler options and Java compatibility, and the module's tests by set. Every case of the plan's table on where a script can set a value came out as written in trial builds. Three cases get a test: a Java release set before the plugin is applied, the Kotlin side of a source set added later, and one more setting in the test that applying the plugin reads none. The test check ran 32 test classes, and all 176 tests passed. The three are made on the spot, with no further Quality Review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 31,
        "merge": "7e64a26901f97d883800f1724575483b3c1603d1",
        "version": null,
        "date": "2026-12-14"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "JVM library plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-13T23:18:46Z",
            "to": "2026-12-13T23:37:25Z",
            "ms": 1119000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-13T23:41:31Z",
            "to": "2026-12-13T23:57:30Z",
            "ms": 959000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-13T23:57:30Z",
            "to": "2026-12-13T23:57:30Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-13T23:57:30Z",
            "to": "2026-12-14T01:20:54Z",
            "ms": 5004000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-14T01:22:51Z",
            "to": "2026-12-14T01:29:39Z",
            "ms": 408000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-14T01:33:31Z",
            "to": "2026-12-14T01:33:31Z",
            "ms": 0
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-14T01:33:31Z",
            "to": "2026-12-14T01:34:54Z",
            "ms": 83000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-14T01:34:54Z",
            "to": "2026-12-14T01:48:11Z",
            "ms": 797000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T01:48:11Z",
            "to": "2026-12-14T01:56:03Z",
            "ms": 472000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T01:56:03Z",
            "to": "2026-12-14T02:44:10Z",
            "ms": 2887000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T02:44:10Z",
            "to": "2026-12-14T02:54:24Z",
            "ms": 614000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T02:54:24Z",
            "to": "2026-12-14T03:45:10Z",
            "ms": 3046000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T03:50:33Z",
            "to": "2026-12-14T04:22:46Z",
            "ms": 1933000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T04:22:46Z",
            "to": "2026-12-14T05:02:09Z",
            "ms": 2363000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T05:02:09Z",
            "to": "2026-12-14T05:14:30Z",
            "ms": 741000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-14T05:14:30Z",
            "to": "2026-12-14T06:30:39Z",
            "ms": 4569000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-14T06:30:39Z",
            "to": "2026-12-14T06:31:17Z",
            "ms": 38000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-14T06:31:17Z",
            "to": "2026-12-14T06:37:14Z",
            "ms": 357000
          }
        ],
        "activeMs": 25390000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 5,
          "deviated": 1,
          "amended": 6
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-14T01:56:03Z",
            "findings": {
              "test": 4,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-14T02:54:24Z",
            "findings": {
              "test": 4,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-14T05:02:09Z",
            "findings": {
              "test": 3,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-13T23:18:46Z",
        "merged": "2026-12-14T06:37:14Z"
      },
      "group": "other",
      "order": 5
    },
    {
      "issue": 8,
      "title": "The publishing plugin: publication and API documentation",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T01:12:48Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/8-publishing-plugin/dashboard.html",
      "folder": "1-jvm-build-framework/8-publishing-plugin/",
      "branch": null,
      "system": "publishing-plugin",
      "step": "landed",
      "detail": "Landed in PR #41.",
      "since": "2026-12-15T12:44:10Z",
      "updated": "2026-12-15T12:44:10Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-14",
          "at": "2026-12-14T21:47:25Z",
          "findings": {
            "documentation": 0,
            "test": 13,
            "code": 3
          },
          "severity": {
            "minor": 2,
            "other": 14
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 16 findings, 13 on the tests and 3 on the code, 2 of them minor. They touch six Rows: the module and its build, the publication to Maven Central, the POM from the settings, the API documentation, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Among the code findings, `build-base` is published in runtime scope, so a library's own convention plugin cannot compile the settings blocks; and a publication a script declares itself collides with the plugin's. On the tests, several values a script sets itself have no test. The test check ran 19 test classes, and all 83 tests passed (7 gating, 32 component, 14 integration, 30 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-14",
          "at": "2026-12-14T23:22:04Z",
          "findings": {
            "documentation": 0,
            "test": 6,
            "code": 2
          },
          "severity": {
            "minor": 2,
            "other": 6
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 8 findings, 6 on the tests and 2 on the code, 2 of them minor. They touch five Rows: the API documentation, the publication to Maven Central, the POM from the settings, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Dokka reads Java's classes from the JDK that runs Gradle, so a library that uses a newer Java type compiles and then fails `check`, with nothing saying why; and a source link to a name in decomposed Unicode form gets another name's address. On the tests, six regressions would still pass them, most of them about when a value is set. The test check ran 19 test classes, and all 103 tests passed (7 gating, 49 component, 16 integration, 31 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 3."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T00:17:26Z",
          "findings": {
            "documentation": 0,
            "test": 5,
            "code": 1
          },
          "severity": {
            "minor": 0,
            "other": 6
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 6 findings, 5 on the tests and 1 on the code, none of them minor. They touch three Rows: the API documentation, the POM from the settings, and the publishing plugin's tests. A source link's address is taken relative to the settings directory, so a module whose folder lies outside it makes the source link fail its configuration, or point to a wrong address. Among the test findings, no nested build shows a missing or invalid repository address, and the message of a required setting has no test of its own. The test check ran 19 test classes, and all 108 tests passed (7 gating, 52 component, 16 integration, 33 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
        },
        {
          "pass": 4,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T01:42:00Z",
          "findings": {
            "documentation": 0,
            "test": 3,
            "code": 1
          },
          "severity": {
            "minor": 0,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 4 findings, 3 on the tests and 1 on the code, none of them minor. They touch three Rows: the publication to Maven Central, the API documentation, and the publishing plugin's tests. An upload to Maven Central still reads the Maven publish plugin's Gradle property for an automatic release, so a property left in a library's settings would release it. Two cases of what a script sets itself have no test, and a repository address of '.' or '..' is accepted. The test check ran 22 test classes, and all 122 tests passed (8 gating, 54 component, 18 integration, 42 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
        },
        {
          "pass": 5,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T02:53:12Z",
          "findings": {
            "documentation": 0,
            "test": 4,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch three Rows: the publication to Maven Central, the publishing plugin's tests, and the README and the CHANGELOG. The Maven publish plugin uploads one deployment for the whole build, so another module that releases automatically releases this plugin's modules with it, and the claim that no Gradle property makes an upload a release holds for one module only. The shared in-memory project helper has no gating check, and the first real upload has no exploratory step. The test check ran 22 test classes, and all 131 tests passed (8 gating, 57 component, 18 integration, 48 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
        },
        {
          "pass": 6,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T04:37:16Z",
          "findings": {
            "documentation": 0,
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 1 finding, on the tests, not minor. It touches two Rows: the publication to Maven Central and the publishing plugin's tests. The code holds; two paths of the check that refuses an upload beside another module's release have no integration test: a root library with child projects under isolated projects, and which version decides that an upload is a snapshot. The test check ran 5 test classes, and all 65 tests passed (14 gating, 14 component, 6 integration, 31 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
        },
        {
          "pass": 7,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T05:36:47Z",
          "findings": {
            "documentation": 0,
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 2 findings, both on the tests, none of them minor. They touch one Row: the publishing plugin's tests. The code holds; the integration test of a publication at a snapshot version does not check that the two versions it rests on really differ, and an upload without the version input has no test. The test check ran 1 test class, and all 8 tests passed (8 integration). The plan is re-passed for the points it could change, and the fixes are made beside it."
        },
        {
          "pass": 8,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T06:30:19Z",
          "findings": {
            "documentation": 0,
            "test": 4,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch two Rows: the publication to Maven Central and the publishing plugin's tests. The Maven publish plugin chooses an upload's repository in its own `afterEvaluate`, before the script's, so a script that moves its version to a snapshot after that, and back to a release once the task graph is ready, gets a library's files into another module's release past the check. On the tests, the check's decision has no test that runs before a commit, and the refusal tests do not show that only the named module is refused. The test check ran 4 test classes, and all 16 tests passed (1 gating, 3 component, 12 integration). The plan is re-passed for the points it could change, and the other fixes are made beside it."
        },
        {
          "pass": 9,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T07:26:33Z",
          "findings": {
            "documentation": 0,
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 1 finding, on the code, not minor. It touches one Row: the publication to Maven Central. The tests hold; the check that refuses an upload beside another module's release creates the Maven publish plugin's upload task in every build, also in one that will not run it, so it is to look the tasks up in the task graph by path first. The test check ran 3 test classes, and all 24 tests passed (1 gating, 10 integration, 13 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
        },
        {
          "pass": 10,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T08:15:01Z",
          "findings": {
            "documentation": 0,
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot"
        },
        {
          "pass": 11,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T09:07:36Z",
          "findings": {
            "documentation": 0,
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 1
          },
          "route": "remediation",
          "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch one Row: the publishing plugin's tests. The code holds, and the settings' marker on the receiver of `customize` holds in Gradle's script compiler and in plain Kotlin; only the integration tests notice the marker's loss, so a gating test is to check it, and the component test of the upload's task names is to assert the names the plugin looks the tasks up by. The test check ran 2 test classes, and all 17 tests passed (15 component, 2 integration). The fixes are made, then Quality Review 12."
        },
        {
          "pass": 12,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T10:09:49Z",
          "findings": {
            "documentation": 0,
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "remediation",
          "note": "Changes requested on 1 finding, on the tests, not minor. It touches one Row: the publishing plugin's tests. The code holds and every test passes; but the gating tests reach each part of the plugin on its passing path alone, so a gating test is to check that a library of another kind, or one without a required setting, is refused. The test check ran 3 test classes, and all 22 tests passed (1 gating, 21 component). The fix is made, then Quality Review 13."
        },
        {
          "pass": 13,
          "verdict": "changes-requested",
          "date": "2026-12-15",
          "at": "2026-12-15T10:30:37Z",
          "findings": {
            "documentation": 0,
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 41,
        "merge": "007976ccfb86a6c3effb5449ce22853572623de4",
        "version": null,
        "date": "2026-12-15"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Publishing plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-14T17:43:48Z",
            "to": "2026-12-14T18:38:57Z",
            "ms": 3309000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-14T18:41:53Z",
            "to": "2026-12-14T18:42:30Z",
            "ms": 37000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-14T18:42:30Z",
            "to": "2026-12-14T19:10:32Z",
            "ms": 1682000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-14T19:10:32Z",
            "to": "2026-12-14T21:09:26Z",
            "ms": 7134000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-14T21:09:26Z",
            "to": "2026-12-14T21:10:45Z",
            "ms": 79000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-14T21:10:45Z",
            "to": "2026-12-14T21:28:03Z",
            "ms": 1038000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T21:28:03Z",
            "to": "2026-12-14T21:47:25Z",
            "ms": 1162000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T21:47:25Z",
            "to": "2026-12-14T22:58:15Z",
            "ms": 4250000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T22:58:15Z",
            "to": "2026-12-14T23:22:04Z",
            "ms": 1429000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-14T23:22:04Z",
            "to": "2026-12-14T23:56:55Z",
            "ms": 2091000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-14T23:56:55Z",
            "to": "2026-12-15T00:17:26Z",
            "ms": 1231000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T00:17:26Z",
            "to": "2026-12-15T01:22:09Z",
            "ms": 3883000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T01:22:09Z",
            "to": "2026-12-15T01:42:00Z",
            "ms": 1191000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T01:42:00Z",
            "to": "2026-12-15T02:33:38Z",
            "ms": 3098000
          },
          {
            "step": "qa",
            "label": "Quality Review 5",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T02:33:38Z",
            "to": "2026-12-15T02:53:12Z",
            "ms": 1174000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 5",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T02:53:12Z",
            "to": "2026-12-15T04:16:27Z",
            "ms": 4995000
          },
          {
            "step": "qa",
            "label": "Quality Review 6",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T04:16:27Z",
            "to": "2026-12-15T04:37:16Z",
            "ms": 1249000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 6",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T04:37:16Z",
            "to": "2026-12-15T05:15:41Z",
            "ms": 2305000
          },
          {
            "step": "qa",
            "label": "Quality Review 7",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T05:15:41Z",
            "to": "2026-12-15T05:36:47Z",
            "ms": 1266000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 7",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T05:36:47Z",
            "to": "2026-12-15T06:05:16Z",
            "ms": 1709000
          },
          {
            "step": "qa",
            "label": "Quality Review 8",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T06:05:16Z",
            "to": "2026-12-15T06:30:19Z",
            "ms": 1503000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 8",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T06:30:19Z",
            "to": "2026-12-15T07:11:22Z",
            "ms": 2463000
          },
          {
            "step": "qa",
            "label": "Quality Review 9",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T07:11:22Z",
            "to": "2026-12-15T07:26:33Z",
            "ms": 911000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 9",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T07:26:33Z",
            "to": "2026-12-15T07:56:17Z",
            "ms": 1784000
          },
          {
            "step": "qa",
            "label": "Quality Review 10",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T07:56:17Z",
            "to": "2026-12-15T08:15:01Z",
            "ms": 1124000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 10",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T08:15:01Z",
            "to": "2026-12-15T08:50:42Z",
            "ms": 2141000
          },
          {
            "step": "qa",
            "label": "Quality Review 11",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T08:50:42Z",
            "to": "2026-12-15T09:07:36Z",
            "ms": 1014000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 11",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T09:07:36Z",
            "to": "2026-12-15T09:52:33Z",
            "ms": 2697000
          },
          {
            "step": "qa",
            "label": "Quality Review 12",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T09:52:33Z",
            "to": "2026-12-15T10:09:49Z",
            "ms": 1036000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 12",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T10:09:49Z",
            "to": "2026-12-15T10:14:52Z",
            "ms": 303000
          },
          {
            "step": "qa",
            "label": "Quality Review 13",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-15T10:14:52Z",
            "to": "2026-12-15T10:30:37Z",
            "ms": 945000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 13",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-15T10:30:37Z",
            "to": "2026-12-15T10:32:45Z",
            "ms": 128000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-15T10:32:45Z",
            "to": "2026-12-15T12:18:22Z",
            "ms": 6337000
          },
          {
            "step": "landing",
            "label": "Landing · visit 1",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-15T12:18:22Z",
            "to": "2026-12-15T12:18:46Z",
            "ms": 24000
          },
          {
            "step": "merge",
            "label": "Merge · visit 1",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-15T12:18:46Z",
            "to": "2026-12-15T12:28:03Z",
            "ms": 557000
          },
          {
            "step": "landing",
            "label": "Landing · visit 2",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-15T12:28:03Z",
            "to": "2026-12-15T12:30:44Z",
            "ms": 161000
          },
          {
            "step": "merge",
            "label": "Merge · visit 2",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-15T12:30:44Z",
            "to": "2026-12-15T12:30:53Z",
            "ms": 9000
          }
        ],
        "activeMs": 67449000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "amended": 7,
          "as-planned": 5
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-14T21:47:25Z",
            "findings": {
              "documentation": 0,
              "test": 13,
              "code": 3
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-14T23:22:04Z",
            "findings": {
              "documentation": 0,
              "test": 6,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-15T00:17:26Z",
            "findings": {
              "documentation": 0,
              "test": 5,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-12-15T01:42:00Z",
            "findings": {
              "documentation": 0,
              "test": 3,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 5,
            "verdict": "changes-requested",
            "at": "2026-12-15T02:53:12Z",
            "findings": {
              "documentation": 0,
              "test": 4,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 6,
            "verdict": "changes-requested",
            "at": "2026-12-15T04:37:16Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 7,
            "verdict": "changes-requested",
            "at": "2026-12-15T05:36:47Z",
            "findings": {
              "documentation": 0,
              "test": 2,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 8,
            "verdict": "changes-requested",
            "at": "2026-12-15T06:30:19Z",
            "findings": {
              "documentation": 0,
              "test": 4,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 9,
            "verdict": "changes-requested",
            "at": "2026-12-15T07:26:33Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 10,
            "verdict": "changes-requested",
            "at": "2026-12-15T08:15:01Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          },
          {
            "pass": 11,
            "verdict": "changes-requested",
            "at": "2026-12-15T09:07:36Z",
            "findings": {
              "documentation": 0,
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 12,
            "verdict": "changes-requested",
            "at": "2026-12-15T10:09:49Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 13,
            "verdict": "changes-requested",
            "at": "2026-12-15T10:30:37Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-14T17:43:48Z",
        "merged": "2026-12-15T12:30:53Z"
      },
      "group": "other",
      "order": 6
    },
    {
      "issue": 9,
      "title": "The published-output checks",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 42,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-20T18:16:30Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 40,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-20T20:44:15Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-15T12:30:54Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T02:53:10Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/9-published-output-checks/dashboard.html",
      "folder": "1-jvm-build-framework/9-published-output-checks/",
      "branch": null,
      "system": "published-output-checks",
      "step": "landed",
      "detail": "Landed in PR #47.",
      "since": "2026-12-21T01:23:34Z",
      "updated": "2026-12-21T01:23:34Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 47,
        "merge": "96a55d3c9665e9188c9a54f8d6405c0860ad66c0",
        "version": null,
        "date": "2026-12-21"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Published-output checks",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T21:08:58Z",
            "to": "2026-12-20T21:29:17Z",
            "ms": 1219000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T21:30:08Z",
            "to": "2026-12-20T22:26:00Z",
            "ms": 3352000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-20T22:26:00Z",
            "to": "2026-12-20T22:26:30Z",
            "ms": 30000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-20T22:26:30Z",
            "to": "2026-12-20T23:20:53Z",
            "ms": 3263000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T23:20:53Z",
            "to": "2026-12-20T23:30:08Z",
            "ms": 555000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T23:30:08Z",
            "to": "2026-12-20T23:45:22Z",
            "ms": 914000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T23:30:08Z",
            "to": "2026-12-20T23:45:22Z",
            "ms": 914000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T23:45:22Z",
            "to": "2026-12-21T01:02:55Z",
            "ms": 4653000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-21T01:02:55Z",
            "to": "2026-12-21T01:03:32Z",
            "ms": 37000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-21T01:03:32Z",
            "to": "2026-12-21T01:12:47Z",
            "ms": 555000
          }
        ],
        "activeMs": 15492000,
        "untimed": 2,
        "rows": 8,
        "asBuilt": {
          "amended": 7,
          "as-planned": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-20T23:30:08Z",
            "findings": {
              "test": 2,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-20T23:45:22Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-20T21:08:58Z",
        "merged": "2026-12-21T01:12:47Z"
      },
      "group": "other",
      "order": 7
    },
    {
      "issue": 10,
      "title": "The published version catalog",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T02:53:10Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/10-published-version-catalog/dashboard.html",
      "folder": "1-jvm-build-framework/10-published-version-catalog/",
      "branch": null,
      "system": "version-catalog",
      "step": "landed",
      "detail": "Landed in PR #49.",
      "since": "2026-12-21T15:59:16Z",
      "updated": "2026-12-21T15:59:16Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-21",
          "at": "2026-12-21T14:42:52Z",
          "findings": {
            "documentation": 0,
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 1
          },
          "route": "remediation",
          "note": "The code review found nothing, and all 165 tests that ran pass. Two test findings, one minor: three refusals of the catalog reader had no test, and five gating tests of the catalog had names that state no outcome. Both touch the catalog's tests and go to the Correction."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-21",
          "at": "2026-12-21T14:53:42Z",
          "findings": {
            "documentation": 0,
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "The code check found nothing, and all 205 tests that ran pass. Two test findings, both minor: two refusal tests of the catalog reader did not pin the check they are named for, and one component test of the publication convention had a name the change made untrue. They touch the catalog's tests and the module's row, and go to the Correction, on the spot.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 49,
        "merge": "3571fa9982ef0487e03462c95b307f92a817abed",
        "version": null,
        "date": "2026-12-21"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Version catalog",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T03:06:19Z",
            "to": "2026-12-21T03:19:03Z",
            "ms": 764000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-12-21T03:19:03Z",
            "to": "2026-12-21T03:41:13Z",
            "ms": 1330000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T03:41:13Z",
            "to": "2026-12-21T04:12:16Z",
            "ms": 1863000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-21T04:12:16Z",
            "to": "2026-12-21T04:12:30Z",
            "ms": 14000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-21T04:12:30Z",
            "to": "2026-12-21T04:29:30Z",
            "ms": 1020000
          },
          {
            "step": "qa",
            "label": "Quality Review 1 · visit 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T04:29:30Z",
            "to": "2026-12-21T04:33:59Z",
            "ms": 269000
          },
          {
            "step": "qa",
            "label": "Quality Review 1 · visit 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T14:32:12Z",
            "to": "2026-12-21T14:42:52Z",
            "ms": 640000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-21T14:42:52Z",
            "to": "2026-12-21T14:43:46Z",
            "ms": 54000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T14:43:46Z",
            "to": "2026-12-21T14:53:42Z",
            "ms": 596000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-21T14:53:42Z",
            "to": "2026-12-21T14:55:34Z",
            "ms": 112000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-21T14:55:34Z",
            "to": "2026-12-21T15:43:43Z",
            "ms": 2889000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-21T15:43:43Z",
            "to": "2026-12-21T15:44:21Z",
            "ms": 38000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-21T15:44:21Z",
            "to": "2026-12-21T15:53:45Z",
            "ms": 564000
          }
        ],
        "activeMs": 10153000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 2,
          "as-planned": 4
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-21T14:42:52Z",
            "findings": {
              "documentation": 0,
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-21T14:53:42Z",
            "findings": {
              "documentation": 0,
              "test": 2,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-21T03:06:19Z",
        "merged": "2026-12-21T15:53:45Z"
      },
      "group": "other",
      "order": 8
    },
    {
      "issue": 11,
      "title": "The markers module",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/11-markers/dashboard.html",
      "folder": "1-jvm-build-framework/11-markers/",
      "branch": null,
      "system": "markers",
      "step": "landed",
      "detail": "Landed in PR #50.",
      "since": "2026-12-22T19:04:16Z",
      "updated": "2026-12-22T19:04:16Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T00:59:00Z",
          "findings": {
            "test": 8,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 7
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/ca070e8d/tests/index.html",
          "note": "Changes requested: 8 findings, all on the tests (1 minor, 7 other), none on the code. They touch four Rows: test publications left unsigned, the markers' conventions, the JavaScript compile check and the annotation's and conventions' own tests. Every test the review ran passed, 490 of 490 in 68 classes, before the Correction."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T01:55:26Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 4
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/949b5d33/tests/index.html",
          "note": "Changes requested: 4 findings, all on the tests (4 other), none on the code. They touch three Rows: test publications left unsigned, the root POM's dependency on `markers-core-jvm` and the JavaScript compile check. Every test the review ran passed, 506 of 506 in 70 classes, before the Correction."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T03:29:57Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 3
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/dda89436/tests/index.html",
          "note": "Changes requested: 4 findings, all on the tests (1 minor, 3 other), none on the code. They touch three Rows: the module `markers-core` and `@SupportedExtension`, the JavaScript compile check and the annotation's and the conventions' own tests. Every test the review ran passed, 523 of 523 in 72 classes, before the Correction; the integration tests ran a second time after a JVM crash in one nested build stopped the first run."
        },
        {
          "pass": 4,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T04:17:32Z",
          "findings": {
            "test": 6,
            "code": 1
          },
          "severity": {
            "minor": 5,
            "other": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/f2745465/tests/index.html",
          "note": "Changes requested: 7 findings, 6 on the tests and 1 on the code (5 minor, 2 other). They touch three Rows: the annotation's and the conventions' own tests, test publications left unsigned and the root POM's dependency on `markers-core-jvm`. Every test the review ran passed, 528 of 528 in 72 classes, before the Correction."
        },
        {
          "pass": 5,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T06:21:04Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 3,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/1279cb9b/tests/index.html",
          "note": "Changes requested: 4 findings, all on the tests (3 minor, 1 other), none on the code. They touch two Rows: the annotation's and the conventions' own tests and the JavaScript compile check. Every test the review ran passed, 534 of 534 in 73 classes, before the Correction."
        },
        {
          "pass": 6,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T15:17:36Z",
          "findings": {
            "test": 2,
            "code": 2
          },
          "severity": {
            "minor": 4,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/11-markers/800cefaa/tests/index.html",
          "note": "Changes requested: 4 findings, 2 on the tests and 2 on the code (4 minor). They touch three Rows: the annotation's and the conventions' own tests, the JavaScript compile check and the markers' CHANGELOG, the README and CONTRIBUTING. Every test the review ran passed, 537 of 537 in 73 classes, before the Correction, whose minor fixes are made on the spot with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 50,
        "merge": "aa4fb16d2b85e2536aa51ff72bb2a10949e93a42",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "landedWith": {
        "pr": 50,
        "issues": [
          32
        ]
      },
      "systemName": "Markers",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T17:24:44Z",
            "to": "2026-12-21T18:16:31Z",
            "ms": 3107000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T21:47:31Z",
            "to": "2026-12-21T23:18:12Z",
            "ms": 5441000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T23:36:09Z",
            "to": "2026-12-21T23:36:20Z",
            "ms": 11000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-21T23:36:20Z",
            "to": "2026-12-21T23:37:35Z",
            "ms": 75000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-21T23:37:35Z",
            "to": "2026-12-22T00:42:10Z",
            "ms": 3875000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T00:42:10Z",
            "to": "2026-12-22T00:59:00Z",
            "ms": 1010000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T00:59:00Z",
            "to": "2026-12-22T01:38:35Z",
            "ms": 2375000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T01:38:35Z",
            "to": "2026-12-22T01:55:26Z",
            "ms": 1011000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T01:55:26Z",
            "to": "2026-12-22T02:16:08Z",
            "ms": 1242000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T02:22:05Z",
            "to": "2026-12-22T02:54:36Z",
            "ms": 1951000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T02:54:36Z",
            "to": "2026-12-22T03:29:57Z",
            "ms": 2121000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T03:29:57Z",
            "to": "2026-12-22T03:45:15Z",
            "ms": 918000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T03:45:15Z",
            "to": "2026-12-22T04:17:32Z",
            "ms": 1937000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T04:17:32Z",
            "to": "2026-12-22T05:30:54Z",
            "ms": 4402000
          },
          {
            "step": "qa",
            "label": "Quality Review 5",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T05:30:54Z",
            "to": "2026-12-22T06:21:04Z",
            "ms": 3010000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 5 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T06:21:04Z",
            "to": "2026-12-22T06:25:32Z",
            "ms": 268000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 5 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T14:36:03Z",
            "to": "2026-12-22T14:56:29Z",
            "ms": 1226000
          },
          {
            "step": "qa",
            "label": "Quality Review 6",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T14:56:29Z",
            "to": "2026-12-22T15:17:36Z",
            "ms": 1267000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 6",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T15:17:36Z",
            "to": "2026-12-22T15:31:13Z",
            "ms": 817000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T15:31:13Z",
            "to": "2026-12-22T18:06:58Z",
            "ms": 9345000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-22T18:55:31Z",
            "to": "2026-12-22T18:58:46Z",
            "ms": 195000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-22T18:58:46Z",
            "to": "2026-12-22T19:04:16Z",
            "ms": 330000
          }
        ],
        "activeMs": 45934000,
        "untimed": 2,
        "rows": 12,
        "asBuilt": {
          "amended": 6,
          "as-planned": 6
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-22T00:59:00Z",
            "findings": {
              "test": 8,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-22T01:55:26Z",
            "findings": {
              "test": 4,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-22T03:29:57Z",
            "findings": {
              "test": 4,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-12-22T04:17:32Z",
            "findings": {
              "test": 6,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 5,
            "verdict": "changes-requested",
            "at": "2026-12-22T06:21:04Z",
            "findings": {
              "test": 4,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 6,
            "verdict": "changes-requested",
            "at": "2026-12-22T15:17:36Z",
            "findings": {
              "test": 2,
              "code": 2
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-21T17:24:44Z",
        "merged": "2026-12-22T18:58:42Z"
      },
      "group": "other",
      "order": 9
    },
    {
      "issue": 12,
      "title": "The acceptance tests",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T15:53:46Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T01:12:48Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-14T06:37:15Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/12-acceptance-tests/dashboard.html",
      "folder": "1-jvm-build-framework/12-acceptance-tests/",
      "branch": null,
      "system": "acceptance-tests",
      "step": "landed",
      "detail": "Landed in PR #52.",
      "since": "2026-12-23T02:57:34Z",
      "updated": "2026-12-23T02:57:34Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T22:43:30Z",
          "findings": {
            "test": 12,
            "code": 2
          },
          "severity": {
            "minor": 4,
            "other": 10
          },
          "route": "remediation",
          "note": "Changes requested: 14 findings, 12 on the tests and 2 on the code (4 minor, 10 other). They touch six Rows: the module `acceptance-tests`, the harness's readers and its settings parameter, a JVM library with both plugins, the catalog imported by its coordinates, a library of several modules and the framework's own published files. Every test the review ran passed in the end, 1110 of 1110 in 176 classes, before the Correction; three classes each failed once when a JVM crashed in the first run, and passed when run again."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T23:22:40Z",
          "findings": {
            "test": 0,
            "code": 4
          },
          "severity": {
            "minor": 1,
            "other": 3
          },
          "route": "remediation",
          "note": "Changes requested: 4 findings, all on the code (1 minor, 3 other), and none on the tests. They touch three Rows: the module `acceptance-tests`, a JVM library with both plugins, and the harness's readers and its settings parameter. Every test the review ran passed, 1125 of 1125 in 176 classes, in one run."
        },
        {
          "pass": 3,
          "verdict": "approved",
          "date": "2026-12-23",
          "at": "2026-12-23T00:23:30Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "note": "Approved with no findings. Every test the review ran passed, 1127 of 1127 in 176 classes, in one run."
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 52,
        "merge": "07b46808d2ce695a83cfb13ab1562cac5f0e38b8",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Acceptance tests",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-22T19:23:08Z",
            "to": "2026-12-22T19:23:20Z",
            "ms": 12000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-22T19:25:00Z",
            "to": "2026-12-22T19:48:36Z",
            "ms": 1416000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-22T19:48:36Z",
            "to": "2026-12-22T19:48:36Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-22T19:48:36Z",
            "to": "2026-12-22T21:09:00Z",
            "ms": 4824000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-22T21:09:00Z",
            "to": "2026-12-22T21:09:30Z",
            "ms": 30000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-12-22T21:09:30Z",
            "to": "2026-12-22T22:07:06Z",
            "ms": 3456000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-12-22T22:09:00Z",
            "to": "2026-12-22T22:19:00Z",
            "ms": 600000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T22:19:00Z",
            "to": "2026-12-22T22:43:30Z",
            "ms": 1470000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T22:43:30Z",
            "to": "2026-12-22T22:57:46Z",
            "ms": 856000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T22:57:46Z",
            "to": "2026-12-22T23:22:40Z",
            "ms": 1494000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T23:22:40Z",
            "to": "2026-12-22T23:42:30Z",
            "ms": 1190000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T23:42:30Z",
            "to": "2026-12-23T00:23:30Z",
            "ms": 2460000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T00:23:30Z",
            "to": "2026-12-23T02:43:49Z",
            "ms": 8419000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T02:43:49Z",
            "to": "2026-12-23T02:54:02Z",
            "ms": 613000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T02:54:02Z",
            "to": "2026-12-23T02:57:34Z",
            "ms": 212000
          }
        ],
        "activeMs": 27052000,
        "untimed": 1,
        "rows": 13,
        "asBuilt": {
          "amended": 7,
          "as-planned": 6
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-22T22:43:30Z",
            "findings": {
              "test": 12,
              "code": 2
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-22T23:22:40Z",
            "findings": {
              "test": 0,
              "code": 4
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-23T00:23:30Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-22T19:23:08Z",
        "merged": "2026-12-23T02:53:08Z"
      },
      "group": "other",
      "order": 10
    },
    {
      "issue": 13,
      "title": "The project site",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T12:34:50Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/13-project-site/dashboard.html",
      "folder": "1-jvm-build-framework/13-project-site/",
      "branch": null,
      "system": "project-site",
      "step": "landed",
      "detail": "Landed in PR #53.",
      "since": "2026-12-23T15:54:20Z",
      "updated": "2026-12-23T15:54:20Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-23",
          "at": "2026-12-23T05:04:27Z",
          "findings": {
            "documentation": 0,
            "test": 10,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 8
          },
          "route": "re-plan-then-remediation",
          "note": "Changes requested: 10 findings, all on the tests (2 minor, 8 other), none on the code or the documentation. They touch one Row, the site's checks: several of them would let a broken page or workflow through. The 58 tests of the six classes that cover this change passed before the Correction, which closes the gaps and decides three further tests in the plan."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-23",
          "at": "2026-12-23T13:24:22Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/13-project-site/949b5d33/tests/index.html",
          "note": "Changes requested: 2 minor findings, both on the tests, none on the code. They touch one Row, the site's checks: small gaps in the site's accessibility and security tests. The review ran 229 tests of `build-logic`: 225 passed, none failed, and the four of `PagesAssemblyIntegrationTest`, which run on Linux alone, were skipped. The Correction closes the two gaps, and Quality Review 3 follows."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-23",
          "at": "2026-12-23T13:32:56Z",
          "findings": {
            "test": 1,
            "code": 1
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/13-project-site/dda89436/tests/index.html",
          "note": "Changes requested: 2 minor findings, one on the tests and one on the code. They touch one Row, the site's checks. The gap the run names is in the security test: a style import written with no space after `@import` passed its origin check. The review ran the two nonfunctional classes, and all 11 tests passed. The Correction closes the gap, and Quality Review 4 follows."
        },
        {
          "pass": 4,
          "verdict": "changes-requested",
          "date": "2026-12-23",
          "at": "2026-12-23T13:36:47Z",
          "findings": {
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/13-project-site/f2745465/tests/index.html",
          "note": "Changes requested: 1 minor finding, on the code. It touches one Row, the site's checks: the security test's origin check did not read a style import whose quoted address starts with a space. The review's test report holds 231 tests of `build-logic`: 227 passed, none failed, and the four of `PagesAssemblyIntegrationTest`, which run on Linux alone, were skipped. The Correction closes the case and records the forms the check does not read, and Quality Review 5 follows."
        },
        {
          "pass": 5,
          "verdict": "approved",
          "date": "2026-12-23",
          "at": "2026-12-23T13:40:48Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/13-project-site/1279cb9b/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 53,
        "merge": "fe0c1e2985430c55d510eed66e459789cec75e05",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Project site",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-23T03:14:15Z",
            "to": "2026-12-23T03:38:45Z",
            "ms": 1470000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-23T03:41:18Z",
            "to": "2026-12-23T03:42:20Z",
            "ms": 62000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-23T03:42:20Z",
            "to": "2026-12-23T03:42:20Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T03:42:20Z",
            "to": "2026-12-23T04:27:10Z",
            "ms": 2690000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-23T04:27:10Z",
            "to": "2026-12-23T04:28:01Z",
            "ms": 51000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-23T04:28:01Z",
            "to": "2026-12-23T04:57:27Z",
            "ms": 1766000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-23T04:57:27Z",
            "to": "2026-12-23T05:04:27Z",
            "ms": 420000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-23T05:04:27Z",
            "to": "2026-12-23T06:21:24Z",
            "ms": 4617000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-23T12:54:43Z",
            "to": "2026-12-23T13:17:47Z",
            "ms": 1384000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-23T13:17:47Z",
            "to": "2026-12-23T13:24:22Z",
            "ms": 395000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-23T13:24:22Z",
            "to": "2026-12-23T13:28:59Z",
            "ms": 277000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-23T13:28:59Z",
            "to": "2026-12-23T13:32:56Z",
            "ms": 237000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-23T13:32:56Z",
            "to": "2026-12-23T13:33:53Z",
            "ms": 57000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-23T13:33:53Z",
            "to": "2026-12-23T13:36:47Z",
            "ms": 174000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-23T13:36:47Z",
            "to": "2026-12-23T13:37:49Z",
            "ms": 62000
          },
          {
            "step": "qa",
            "label": "Quality Review 5",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-23T13:37:49Z",
            "to": "2026-12-23T13:40:48Z",
            "ms": 179000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T13:40:48Z",
            "to": "2026-12-23T15:31:31Z",
            "ms": 6643000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T15:31:31Z",
            "to": "2026-12-23T15:32:11Z",
            "ms": 40000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T15:32:11Z",
            "to": "2026-12-23T15:47:08Z",
            "ms": 897000
          }
        ],
        "activeMs": 21421000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 4,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-23T05:04:27Z",
            "findings": {
              "documentation": 0,
              "test": 10,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-23T13:24:22Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-23T13:32:56Z",
            "findings": {
              "test": 1,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-12-23T13:36:47Z",
            "findings": {
              "test": 0,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 5,
            "verdict": "approved",
            "at": "2026-12-23T13:40:48Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-23T03:14:15Z",
        "merged": "2026-12-23T15:47:08Z"
      },
      "group": "other",
      "order": 11
    },
    {
      "issue": 14,
      "title": "The first release",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 33,
          "repo": "SpartanLaboratories/.github",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T22:04:52Z",
          "build": "clear",
          "locality": "local-organization"
        },
        {
          "issue": 13,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T15:47:09Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T02:53:10Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:58:44Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T15:53:46Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T01:12:48Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-15T12:30:54Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-14T06:37:15Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T22:40:35Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T12:34:50Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-07T18:31:44Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T05:40:45Z",
          "hold": "enables"
        },
        {
          "issue": 22,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 19,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 18,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 17,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/14-first-release/dashboard.html",
      "folder": "1-jvm-build-framework/14-first-release/",
      "branch": null,
      "system": "repository-build",
      "step": "landed",
      "detail": "Landed in PR #62.",
      "since": "2026-12-24T05:29:43Z",
      "updated": "2026-12-24T05:29:43Z",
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
          "note": "Changes requested on 7 findings, all minor, 4 on the tests and 3 on the texts, and none in a published file. The README's snippet for a module with the Kotlin plugin alone needs its precondition stated, `CONTRIBUTING.md` lacks one exception, `consequences.md` is behind the build, and four tests can be tighter. They touch four Rows: how a library applies the framework, the test of the README's snippets, the site's pre-release status, and the settings surface. The test check ran the five test classes the fixes for Quality Review 1 added or changed, and all 57 tests passed (21 gating, 15 deterministic, 13 end-to-end, 8 non-functional). The findings are fixed in place, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 62,
        "merge": "5fc744224ed08e6628a91b07e572bf2cb39b1ee8",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "landedWith": {
        "pr": 62,
        "issues": [
          60,
          61
        ]
      },
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T21:46:19Z",
            "to": "2026-12-23T22:19:20Z",
            "ms": 1981000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T22:23:02Z",
            "to": "2026-12-23T22:24:22Z",
            "ms": 80000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-12-23T22:24:22Z",
            "to": "2026-12-23T22:50:30Z",
            "ms": 1568000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T22:50:30Z",
            "to": "2026-12-24T00:09:44Z",
            "ms": 4754000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-24T00:09:44Z",
            "to": "2026-12-24T00:11:09Z",
            "ms": 85000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-24T00:11:09Z",
            "to": "2026-12-24T00:45:56Z",
            "ms": 2087000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T00:45:56Z",
            "to": "2026-12-24T01:07:04Z",
            "ms": 1268000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T01:07:04Z",
            "to": "2026-12-24T01:51:27Z",
            "ms": 2663000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T01:51:27Z",
            "to": "2026-12-24T02:11:20Z",
            "ms": 1193000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T02:11:20Z",
            "to": "2026-12-24T02:59:19Z",
            "ms": 2879000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-24T02:59:19Z",
            "to": "2026-12-24T05:00:26Z",
            "ms": 7267000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-24T05:00:26Z",
            "to": "2026-12-24T05:01:16Z",
            "ms": 50000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-24T05:01:16Z",
            "to": "2026-12-24T05:10:04Z",
            "ms": 528000
          }
        ],
        "activeMs": 26403000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "as-planned": 2,
          "amended": 5,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-24T01:07:04Z",
            "findings": {
              "test": 8,
              "code": 6
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-24T02:11:20Z",
            "findings": {
              "test": 4,
              "code": 3
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-23T21:46:19Z",
        "merged": "2026-12-24T05:10:04Z"
      },
      "group": "other",
      "order": 12
    },
    {
      "issue": 15,
      "title": "The multiplatform library plugin",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 80,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 7,
          "repo": "SpartanLaboratories/SpartanUI",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 129,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 14,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 13
    },
    {
      "issue": 17,
      "title": "The root of a multi-module library",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 14
    },
    {
      "issue": 18,
      "title": "A settings plugin",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 15
    },
    {
      "issue": 20,
      "title": "JavaScript and Wasm targets for the markers",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 80,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "markers",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Markers",
      "run": null,
      "group": "other",
      "order": 16
    },
    {
      "issue": 21,
      "title": "Values shared by a library's modules",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 17
    },
    {
      "issue": 22,
      "title": "The organization's Dokka theme shipped with the framework",
      "state": "OPEN",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "publishing-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Publishing plugin",
      "run": null,
      "group": "other",
      "order": 18
    },
    {
      "issue": 23,
      "title": "test-harness and acceptance-tests built by the latest release",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-07",
      "parent": null,
      "waitsOn": [
        {
          "issue": 14,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T05:10:06Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 79,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T15:02:26Z",
          "hold": "enables"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "23-self-hosting/dashboard.html",
      "folder": "23-self-hosting/",
      "branch": null,
      "system": "test-harness",
      "step": "landed",
      "detail": "Landed in PR #81.",
      "since": "2026-12-26T19:43:16Z",
      "updated": "2026-12-26T19:43:16Z",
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
          "reportCopy": "23-self-hosting/949b5d33/tests/index.html",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 81,
        "merge": "c9b3b6aebef5d44871065e3739eae297e5d45912",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Test harness",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-26T01:04:40Z",
            "to": "2026-12-26T01:12:12Z",
            "ms": 452000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-26T01:12:12Z",
            "to": "2026-12-26T01:12:12Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T01:12:12Z",
            "to": "2026-12-26T02:33:53Z",
            "ms": 4901000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T02:33:53Z",
            "to": "2026-12-26T02:33:53Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T02:33:53Z",
            "to": "2026-12-26T02:58:51Z",
            "ms": 1498000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T02:58:51Z",
            "to": "2026-12-26T03:36:47Z",
            "ms": 2276000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T03:36:47Z",
            "to": "2026-12-26T04:01:27Z",
            "ms": 1480000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T04:01:27Z",
            "to": "2026-12-26T04:13:16Z",
            "ms": 709000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T04:13:16Z",
            "to": "2026-12-26T04:15:42Z",
            "ms": 146000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-26T04:15:42Z",
            "to": "2026-12-26T05:27:33Z",
            "ms": 4311000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T05:27:33Z",
            "to": "2026-12-26T05:27:33Z",
            "ms": 0
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T05:27:33Z",
            "to": "2026-12-26T05:40:44Z",
            "ms": 791000
          }
        ],
        "activeMs": 16564000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 9,
          "amended": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T03:36:47Z",
            "findings": {
              "test": 6,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-26T04:13:16Z",
            "findings": {
              "test": 0,
              "code": 3
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-26T01:04:40Z",
        "merged": "2026-12-26T05:40:44Z"
      },
      "group": "other",
      "order": 19
    },
    {
      "issue": 26,
      "title": "test-harness: a directory value that is not a path throws instead of giving a failed Result",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-harness",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Test harness",
      "run": null,
      "group": "other",
      "order": 20
    },
    {
      "issue": 27,
      "title": "test-harness: ProjectWorkspace.close() hides an Error raised while it deletes",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-harness",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Test harness",
      "run": null,
      "group": "other",
      "order": 21
    },
    {
      "issue": 29,
      "title": "Record the system type and adoption state of each system",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 22
    },
    {
      "issue": 33,
      "title": "The framework's own POMs state a git:// address that GitHub no longer serves",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-14",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/dashboard.html",
      "folder": "1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/",
      "branch": null,
      "system": "repository-build",
      "step": "landed",
      "detail": "Landed in PR #54.",
      "since": "2026-12-23T18:09:21Z",
      "updated": "2026-12-23T18:09:21Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-23",
          "at": "2026-12-23T17:17:32Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/ca070e8d/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": 3,
      "landed": {
        "pr": 54,
        "merge": "f2e141085277e855d212492a627995d07359c678",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T16:48:18Z",
            "to": "2026-12-23T17:10:59Z",
            "ms": 1361000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-23T17:10:59Z",
            "to": "2026-12-23T17:12:07Z",
            "ms": 68000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-23T17:12:07Z",
            "to": "2026-12-23T17:13:12Z",
            "ms": 65000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-23T17:13:12Z",
            "to": "2026-12-23T17:17:32Z",
            "ms": 260000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T17:17:32Z",
            "to": "2026-12-23T17:53:27Z",
            "ms": 2155000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T17:53:27Z",
            "to": "2026-12-23T17:54:01Z",
            "ms": 34000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T17:54:01Z",
            "to": "2026-12-23T18:06:13Z",
            "ms": 732000
          }
        ],
        "activeMs": 4675000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 3,
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-23T17:17:32Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-23T16:48:18Z",
        "merged": "2026-12-23T18:06:13Z"
      },
      "group": "other",
      "order": 23
    },
    {
      "issue": 34,
      "title": "A library's own convention plugin cannot compile spartanBuild with the JVM library plugin alone",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-14",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/dashboard.html",
      "folder": "1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/",
      "branch": null,
      "system": "jvm-library-plugin",
      "step": "landed",
      "detail": "Landed in PR #55.",
      "since": "2026-12-23T19:52:06Z",
      "updated": "2026-12-23T19:52:06Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-23",
          "at": "2026-12-23T18:47:00Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/ca070e8d/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": 7,
      "landed": {
        "pr": 55,
        "merge": "9f108577f487159b7a8ff0530017f2c6815b8614",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "JVM library plugin",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T18:23:03Z",
            "to": "2026-12-23T18:36:25Z",
            "ms": 802000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-23T18:36:25Z",
            "to": "2026-12-23T18:36:25Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-23T18:36:25Z",
            "to": "2026-12-23T18:44:30Z",
            "ms": 485000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-23T18:44:30Z",
            "to": "2026-12-23T18:47:00Z",
            "ms": 150000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T18:47:00Z",
            "to": "2026-12-23T19:19:12Z",
            "ms": 1932000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T19:19:12Z",
            "to": "2026-12-23T19:19:51Z",
            "ms": 39000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T19:19:51Z",
            "to": "2026-12-23T19:51:22Z",
            "ms": 1891000
          }
        ],
        "activeMs": 5299000,
        "untimed": 1,
        "rows": 7,
        "asBuilt": {
          "as-planned": 5,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-23T18:47:00Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-23T18:23:03Z",
        "merged": "2026-12-23T19:51:22Z"
      },
      "group": "other",
      "order": 24
    },
    {
      "issue": 35,
      "title": "The gating sets of build-base and build-jvm-library test no behaviour of their plugin",
      "state": "OPEN",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 25
    },
    {
      "issue": 36,
      "title": "The framework's own publication can release on upload through a Gradle property",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-jvm-build-framework/3-repository-build/36-publication-auto-release/dashboard.html",
      "folder": "1-jvm-build-framework/3-repository-build/36-publication-auto-release/",
      "branch": null,
      "system": "repository-build",
      "step": "landed",
      "detail": "Landed in PR #58.",
      "since": "2026-12-23T21:41:36Z",
      "updated": "2026-12-23T21:41:36Z",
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
      "status": "landed",
      "fixOf": 3,
      "landed": {
        "pr": 58,
        "merge": "c52685fd29fd5b9b512c3f2d9253ab9e242e9b18",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-23T20:29:49Z",
            "to": "2026-12-23T20:36:58Z",
            "ms": 429000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-23T20:36:58Z",
            "to": "2026-12-23T20:37:54Z",
            "ms": 56000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-23T20:37:54Z",
            "to": "2026-12-23T20:40:30Z",
            "ms": 156000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-23T20:40:30Z",
            "to": "2026-12-23T20:44:01Z",
            "ms": 211000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T20:44:01Z",
            "to": "2026-12-23T21:20:13Z",
            "ms": 2172000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T21:20:13Z",
            "to": "2026-12-23T21:20:41Z",
            "ms": 28000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T21:20:41Z",
            "to": "2026-12-23T21:30:05Z",
            "ms": 564000
          }
        ],
        "activeMs": 3616000,
        "untimed": 1,
        "rows": 5,
        "asBuilt": {
          "amended": 3,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-23T20:44:01Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-23T20:29:49Z",
        "merged": "2026-12-23T21:30:05Z"
      },
      "group": "other",
      "order": 26
    },
    {
      "issue": 37,
      "title": "With isolated projects, the JVM library plugin fails in a root project with any project below it",
      "state": "OPEN",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/dashboard.html",
      "folder": "1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/",
      "branch": null,
      "system": "jvm-library-plugin",
      "step": "landed",
      "detail": "Landed in PR #89: the interim part of the issue. The issue stays open, and its rest waits for #19.",
      "since": "2026-12-27T07:22:44Z",
      "updated": "2026-12-27T07:22:44Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T06:18:08Z",
          "findings": {
            "test": 3,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 3
          },
          "route": "remediation",
          "note": "All 485 tests that exercise the change pass, and the code review found nothing. The three findings are gaps in the tests: there is no gating test, no fast test of the plugin's own failure path, and the causes of a failure are tested at one depth alone. Closing them changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T06:22:58Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "remediation",
          "note": "The three gaps of Quality Review 1 are closed and all 490 tests pass, with no finding in the code. The one finding is a gap in the tests: no test applies the plugin with isolated projects off and the same violation thrown. Closing it changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
        },
        {
          "pass": 3,
          "verdict": "approved",
          "date": "2026-12-27",
          "at": "2026-12-27T06:25:43Z",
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
      "status": "landed",
      "fixOf": 7,
      "landed": {
        "pr": 89,
        "merge": "e2f198c1e4cb5940e23ef3bd3553536debf6b497",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "JVM library plugin",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T05:20:49Z",
            "to": "2026-12-27T05:32:12Z",
            "ms": 683000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T05:42:29Z",
            "to": "2026-12-27T05:48:58Z",
            "ms": 389000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T05:48:58Z",
            "to": "2026-12-27T05:50:29Z",
            "ms": 91000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T05:50:29Z",
            "to": "2026-12-27T06:02:42Z",
            "ms": 733000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T06:02:42Z",
            "to": "2026-12-27T06:18:08Z",
            "ms": 926000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T06:18:08Z",
            "to": "2026-12-27T06:21:14Z",
            "ms": 186000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T06:21:14Z",
            "to": "2026-12-27T06:22:58Z",
            "ms": 104000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T06:22:58Z",
            "to": "2026-12-27T06:24:19Z",
            "ms": 81000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T06:24:19Z",
            "to": "2026-12-27T06:25:43Z",
            "ms": 84000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T06:25:43Z",
            "to": "2026-12-27T06:55:30Z",
            "ms": 1787000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T06:55:30Z",
            "to": "2026-12-27T06:56:14Z",
            "ms": 44000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T06:56:14Z",
            "to": "2026-12-27T07:06:05Z",
            "ms": 591000
          }
        ],
        "activeMs": 5699000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 2,
          "as-planned": 4
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-27T06:18:08Z",
            "findings": {
              "test": 3,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-27T06:22:58Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-27T06:25:43Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-27T05:20:49Z",
        "merged": "2026-12-27T07:06:05Z"
      },
      "group": "other",
      "order": 27
    },
    {
      "issue": 38,
      "title": "test-harness's in-memory project helper is tested in build-base, because the harness's test JVMs bind logback",
      "state": "OPEN",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-harness",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Test harness",
      "run": null,
      "group": "other",
      "order": 28
    },
    {
      "issue": 40,
      "title": "BuildFeaturesIntegrationTest's first build at times prints none of its scripts' lines",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T01:12:48Z",
          "hold": "enables"
        }
      ],
      "board": "40-build-features-test-first-build-output/dashboard.html",
      "folder": "40-build-features-test-first-build-output/",
      "branch": null,
      "system": "publishing-plugin",
      "step": "landed",
      "detail": "Landed in PR #44.",
      "since": "2026-12-20T20:52:59Z",
      "updated": "2026-12-20T20:52:59Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "running",
          "date": "2026-12-20",
          "at": "2026-12-20T19:42:40Z",
          "findings": {}
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 44,
        "merge": "87bc02887245ee62b37dff845c1598757165a072",
        "version": null,
        "date": "2026-12-20"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Publishing plugin",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T18:48:36Z",
            "to": "2026-12-20T19:40:35Z",
            "ms": 3119000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-20T19:40:35Z",
            "to": "2026-12-20T19:40:35Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-20T19:40:35Z",
            "to": "2026-12-20T19:42:40Z",
            "ms": 125000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-20T19:42:40Z",
            "to": "2026-12-20T19:50:10Z",
            "ms": 450000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T19:50:10Z",
            "to": "2026-12-20T20:34:25Z",
            "ms": 2655000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-20T20:34:25Z",
            "to": "2026-12-20T20:34:55Z",
            "ms": 30000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-20T20:34:55Z",
            "to": "2026-12-20T20:44:14Z",
            "ms": 559000
          }
        ],
        "activeMs": 6938000,
        "untimed": 1,
        "rows": 4,
        "asBuilt": {
          "as-planned": 4
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "running",
            "at": "2026-12-20T19:42:40Z",
            "findings": {},
            "route": null
          }
        ],
        "sized": "2026-12-20T18:48:36Z",
        "merged": "2026-12-20T20:44:14Z"
      },
      "group": "other",
      "order": 29
    },
    {
      "issue": 42,
      "title": "CI's API docs job fails to resolve the Dokka 2.3.1 plugin from Maven Central",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-21T01:12:48Z",
          "hold": "enables"
        }
      ],
      "board": "42-ci-api-docs-dokka-plugin-resolution/dashboard.html",
      "folder": "42-ci-api-docs-dokka-plugin-resolution/",
      "branch": null,
      "system": "continuous-integration",
      "step": "landed",
      "detail": "Landed in PR #43.",
      "since": "2026-12-20T18:43:22Z",
      "updated": "2026-12-20T18:43:22Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-20",
          "at": "2026-12-20T16:48:30Z",
          "findings": {
            "documentation": 0,
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "One minor code finding: the class KDoc of `RootBuildFilesGatingTest`, which gained Gradle's retries of a failing repository among the subjects of `gradle.properties`, was re-wrapped. Fixed on the spot; the gating test ran again green, 16 of 16.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 43,
        "merge": "47d90bfd337eb1e34dcf0c88f0bc7da303ed9c6b",
        "version": null,
        "date": "2026-12-20"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Continuous integration",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T16:12:30Z",
            "to": "2026-12-20T16:43:00Z",
            "ms": 1830000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 50,
            "from": "2026-12-20T16:43:00Z",
            "to": "2026-12-20T16:47:00Z",
            "ms": 240000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T16:47:00Z",
            "to": "2026-12-20T16:48:30Z",
            "ms": 90000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T16:48:30Z",
            "to": "2026-12-20T16:50:00Z",
            "ms": 90000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T16:50:00Z",
            "to": "2026-12-20T18:09:24Z",
            "ms": 4764000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-20T18:09:24Z",
            "to": "2026-12-20T18:09:54Z",
            "ms": 30000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-20T18:09:54Z",
            "to": "2026-12-20T18:16:29Z",
            "ms": 395000
          }
        ],
        "activeMs": 7439000,
        "untimed": 2,
        "rows": 7,
        "asBuilt": {
          "as-planned": 7
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-20T16:48:30Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-20T16:12:30Z",
        "merged": "2026-12-20T18:16:29Z"
      },
      "group": "other",
      "order": 30
    },
    {
      "issue": 46,
      "title": "CI on main fails at a66ec8b: Plugin tests (TestKit) nested builds get HTTP 429 from Maven Central",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dashboard.html",
      "folder": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/",
      "branch": null,
      "system": "continuous-integration",
      "step": "landed",
      "detail": "Landed in PR #75.",
      "since": "2026-12-25T19:53:10Z",
      "updated": "2026-12-25T19:53:10Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-25",
          "at": "2026-12-25T17:40:55Z",
          "findings": {
            "test": 1,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 1
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/ca070e8d/tests/index.html",
          "note": "Changes requested on 2 findings, 1 on the code and 1 on the tests, 1 of them minor. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The nested build of the markers' end-to-end test names Maven Central in its build script, which the mirror script leaves alone as planned, so it still asks Maven Central for its dependencies. On the tests, only the integration test reads the mirror script, and that set does not run before a commit. The test check ran 32 test classes of `build-logic`: 238 tests passed (84 gating, 114 component, 2 integration, 26 deterministic, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The plan is re-passed to settle how that sample build asks the mirror, and the fixes are made beside it, then Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-25",
          "at": "2026-12-25T18:26:22Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/949b5d33/tests/index.html",
          "note": "Changes requested on 2 findings, both on the tests, 1 of them minor; the code check passed. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The gating tests, which run before a commit, hold too little of what puts the mirror first. `WorkflowsGatingTest` reads only the mirror's address in the script, so the script could stop using the mirror and the test would still pass. `MarkersConsumersGatingTest` looks only for the place where the markers' sample reads that address, so the sample could stop taking the mirror and the test would still pass. The test check ran 18 test classes of `build-logic` and `markers-core`: 116 tests passed (95 gating, 9 component, 3 integration, 9 end-to-end), none failed, and 4 integration tests were skipped, as they run on Linux only. The fixes follow, then Quality Review 3, the last one the run allows."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-25",
          "at": "2026-12-25T18:34:24Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dda89436/tests/index.html",
          "note": "Changes requested on 1 finding, on the tests; the code check passed. It touches one Row, the workflow's gating test. `WorkflowsGatingTest`, which runs before a commit, holds the mirror's address, the system property and the block that runs on the settings, but not the body of the function that puts the mirror first. That body could stop doing so and the test would still pass. The test check ran 38 test classes of `build-logic` and `markers-core`: 268 tests passed (95 gating, 123 component, 3 integration, 26 deterministic, 9 end-to-end, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The fix follows, then Quality Review 4: the user has allowed more than three review passes in this repository."
        },
        {
          "pass": 4,
          "verdict": "changes-requested",
          "date": "2026-12-25",
          "at": "2026-12-25T18:42:41Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/f2745465/tests/index.html",
          "note": "Changes requested on 1 finding, a minor one on the tests; the code check passed. It touches one Row, the workflow's gating test. The mirror script is in the list of files whose changes rerun the tests that read them, but no test held that entry. Had it been dropped, a change to the script would not have rerun them. The test check ran 31 test classes of `build-logic` and `markers-core`: 235 tests passed (95 gating, 114 component, 26 deterministic), none failed and none were skipped. The integration, end-to-end and nonfunctional tests were not run again. The fix, one more test in `WorkflowsGatingTest`, is made on the spot with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": 5,
      "landed": {
        "pr": 75,
        "merge": "988ddeaff5c4b809a74939cb2aabf71f2b34bcc3",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Continuous integration",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-25T16:52:29Z",
            "to": "2026-12-25T17:12:00Z",
            "ms": 1171000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-25T17:22:39Z",
            "to": "2026-12-25T17:23:43Z",
            "ms": 64000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-25T17:23:43Z",
            "to": "2026-12-25T17:28:00Z",
            "ms": 257000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-25T17:28:00Z",
            "to": "2026-12-25T17:35:30Z",
            "ms": 450000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T17:35:30Z",
            "to": "2026-12-25T17:40:55Z",
            "ms": 325000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T17:40:55Z",
            "to": "2026-12-25T17:54:30Z",
            "ms": 815000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T17:54:30Z",
            "to": "2026-12-25T18:26:22Z",
            "ms": 1912000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T18:26:22Z",
            "to": "2026-12-25T18:28:50Z",
            "ms": 148000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T18:28:50Z",
            "to": "2026-12-25T18:34:24Z",
            "ms": 334000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T18:34:24Z",
            "to": "2026-12-25T18:36:20Z",
            "ms": 116000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T18:36:20Z",
            "to": "2026-12-25T18:42:41Z",
            "ms": 381000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T18:42:41Z",
            "to": "2026-12-25T18:44:33Z",
            "ms": 112000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-25T18:44:33Z",
            "to": "2026-12-25T19:36:53Z",
            "ms": 3140000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-25T19:36:53Z",
            "to": "2026-12-25T19:37:40Z",
            "ms": 47000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-25T19:37:40Z",
            "to": "2026-12-25T19:48:46Z",
            "ms": 666000
          }
        ],
        "activeMs": 9938000,
        "untimed": 1,
        "rows": 5,
        "asBuilt": {
          "amended": 3,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-25T17:40:55Z",
            "findings": {
              "test": 1,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-25T18:26:22Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-25T18:34:24Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-12-25T18:42:41Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-25T16:52:29Z",
        "merged": "2026-12-25T19:48:46Z"
      },
      "group": "other",
      "order": 31
    },
    {
      "issue": 57,
      "title": "The framework's own build does not refuse a release of one module beside an upload of another",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-23",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
      "folder": "1-jvm-build-framework/3-repository-build/57-own-release-guard/",
      "branch": null,
      "system": "repository-build",
      "step": "landed",
      "detail": "Landed in PR #83.",
      "since": "2026-12-26T14:51:20Z",
      "updated": "2026-12-26T14:51:20Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-26",
          "at": "2026-12-26T13:48:48Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "Changes requested on 2 findings, both on the tests; the code has no finding. They touch one Row, the tests of the convention's refusal. The check finds the Maven publish plugin's upload and release tasks by name and reads the upload's version input, and a component test is asked for that holds those names and that input. A gating test, which runs before a commit, is asked for of the upload decision. The pass ran 41 test classes of `build-logic` and `test-harness`: all 311 tests passed (91 gating, 114 component, 45 integration, 38 deterministic, 23 nonfunctional)."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-26",
          "at": "2026-12-26T13:56:22Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": 3,
      "landed": {
        "pr": 83,
        "merge": "cb54f18e6139cb17a8c1e67da046069df6049493",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T12:58:23Z",
            "to": "2026-12-26T13:18:30Z",
            "ms": 1207000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T13:18:30Z",
            "to": "2026-12-26T13:19:49Z",
            "ms": 79000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T13:19:49Z",
            "to": "2026-12-26T13:37:17Z",
            "ms": 1048000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T13:37:17Z",
            "to": "2026-12-26T13:48:48Z",
            "ms": 691000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T13:48:48Z",
            "to": "2026-12-26T13:50:06Z",
            "ms": 78000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T13:50:06Z",
            "to": "2026-12-26T13:56:22Z",
            "ms": 376000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-26T13:56:22Z",
            "to": "2026-12-26T14:35:43Z",
            "ms": 2361000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T14:35:43Z",
            "to": "2026-12-26T14:36:23Z",
            "ms": 40000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T14:36:23Z",
            "to": "2026-12-26T14:47:27Z",
            "ms": 664000
          }
        ],
        "activeMs": 6544000,
        "untimed": 1,
        "rows": 5,
        "asBuilt": {
          "as-planned": 4,
          "amended": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T13:48:48Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-26T13:56:22Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-26T12:58:23Z",
        "merged": "2026-12-26T14:47:27Z"
      },
      "group": "other",
      "order": 32
    },
    {
      "issue": 63,
      "title": "The umbrella-jar check does not notice a module folder that does not exist",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
      "folder": "1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/",
      "branch": null,
      "system": "published-output-checks",
      "step": "landed",
      "detail": "Landed in PR #85.",
      "since": "2026-12-26T19:37:39Z",
      "updated": "2026-12-26T19:37:39Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-26",
          "at": "2026-12-26T18:49:51Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "remediation",
          "note": "Changes requested on 2 findings, both on the tests, neither of them minor; none in the code. They touch two Rows: the finding for a module folder that does not exist, and the tests of a module name that matches no folder. Two tests are missing: a gating test that a listed module with no folder is refused, and a component test of the order in which two missing folders are reported. All 43 tests of the six test classes named for this review passed. The two tests are added, then comes Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-26",
          "at": "2026-12-26T18:52:32Z",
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
      "status": "landed",
      "fixOf": 9,
      "landed": {
        "pr": 85,
        "merge": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Published-output checks",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T16:30:34Z",
            "to": "2026-12-26T16:46:38Z",
            "ms": 964000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T16:46:38Z",
            "to": "2026-12-26T16:47:39Z",
            "ms": 61000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T16:47:39Z",
            "to": "2026-12-26T18:43:58Z",
            "ms": 6979000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T18:43:58Z",
            "to": "2026-12-26T18:49:51Z",
            "ms": 353000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T18:49:51Z",
            "to": "2026-12-26T18:51:30Z",
            "ms": 99000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T18:51:30Z",
            "to": "2026-12-26T18:52:32Z",
            "ms": 62000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-26T18:52:32Z",
            "to": "2026-12-26T19:22:46Z",
            "ms": 1814000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T19:22:46Z",
            "to": "2026-12-26T19:23:30Z",
            "ms": 44000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T19:23:30Z",
            "to": "2026-12-26T19:33:45Z",
            "ms": 615000
          }
        ],
        "activeMs": 10991000,
        "untimed": 1,
        "rows": 9,
        "asBuilt": {
          "as-planned": 6,
          "amended": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T18:49:51Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-26T18:52:32Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-26T16:30:34Z",
        "merged": "2026-12-26T19:33:45Z"
      },
      "group": "other",
      "order": 33
    },
    {
      "issue": 67,
      "title": "Conventions for a JVM application",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 33,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 28,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 94,
          "repo": "SpartanLaboratories/KotlinBottools",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 34
    },
    {
      "issue": 68,
      "title": "The Kotlin a library promises its consumers",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 80,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 162,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 128,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "68-kotlin-consumer-floor/dashboard.html",
      "folder": "68-kotlin-consumer-floor/",
      "branch": null,
      "system": "base-plugin",
      "step": "landed",
      "detail": "Landed in PR #97.",
      "since": "2026-12-28T06:40:55Z",
      "updated": "2026-12-28T06:40:55Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-28",
          "at": "2026-12-28T03:51:41Z",
          "findings": {
            "test": 9,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 9
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "Changes requested on 10 findings, 1 of them minor. The code is correct against the plan in everything the review traced. Nine findings are missing tests, most of them where the check meets Gradle's dependency graph or a newer Kotlin plugin. The tenth, counted with the code, is a README sentence that contradicts the new text. They touch four Rows: the standard library a library publishes, the check, the tests and the documents. The run reports that all 820 tests of the four changed modules pass. The fixes are made, then comes Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-28",
          "at": "2026-12-28T04:24:26Z",
          "findings": {
            "test": 1,
            "code": 1
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "note": "Changes requested on 2 findings, both minor. The gaps of Quality Review 1 are closed, and no defect was found in the code or the tests. One test case is missing: a dependency that the script constrains and another module brings in. It touches two Rows: the check and the tests. The other finding, counted with the code, is on a document: two counts of test classes in the consequences are stale. The run reports that all 839 tests of the four changed modules pass. The test case is written on the spot and the Document step corrects the counts, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 97,
        "merge": "52c27b7578a42215368c74d25e75f6a48434932c",
        "version": null,
        "date": "2026-12-28"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Base plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-27T22:47:45Z",
            "to": "2026-12-27T23:06:01Z",
            "ms": 1096000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-27T23:16:17Z",
            "to": "2026-12-28T01:49:38Z",
            "ms": 9201000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-28T01:49:38Z",
            "to": "2026-12-28T02:39:25Z",
            "ms": 2987000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-28T02:39:25Z",
            "to": "2026-12-28T02:41:30Z",
            "ms": 125000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-28T02:41:30Z",
            "to": "2026-12-28T03:39:08Z",
            "ms": 3458000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-28T03:39:08Z",
            "to": "2026-12-28T03:51:41Z",
            "ms": 753000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-28T03:51:41Z",
            "to": "2026-12-28T04:12:36Z",
            "ms": 1255000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-28T04:12:36Z",
            "to": "2026-12-28T04:24:26Z",
            "ms": 710000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-28T04:24:26Z",
            "to": "2026-12-28T04:37:38Z",
            "ms": 792000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-28T04:37:38Z",
            "to": "2026-12-28T06:21:13Z",
            "ms": 6215000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-28T06:21:13Z",
            "to": "2026-12-28T06:22:14Z",
            "ms": 61000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-28T06:22:14Z",
            "to": "2026-12-28T06:35:13Z",
            "ms": 779000
          }
        ],
        "activeMs": 27432000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "as-planned": 5,
          "amended": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-28T03:51:41Z",
            "findings": {
              "test": 9,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-28T04:24:26Z",
            "findings": {
              "test": 1,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-27T22:47:45Z",
        "merged": "2026-12-28T06:35:13Z"
      },
      "group": "other",
      "order": 35
    },
    {
      "issue": 69,
      "title": "Test fixtures of a published module",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 129,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "69-test-fixtures/dashboard.html",
      "folder": "69-test-fixtures/",
      "branch": null,
      "system": "publishing-plugin",
      "step": "landed",
      "detail": "Landed in PR #99.",
      "since": "2026-12-29T04:37:09Z",
      "updated": "2026-12-29T04:37:09Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-28",
          "at": "2026-12-28T22:17:06Z",
          "findings": {},
          "route": "re-plan-then-remediation",
          "note": "Changes requested on 12 findings, none of them minor: six gaps in the design, counted with the code, and six in the tests. The code does what the plan says. While the setting is unset, an explicit API mode set on the fixtures before the publishing plugin is applied is overwritten, and a build that reads the publication's artifacts early can fail. Two modules of the same group and project name, published under other names, cannot both have their fixtures used by one consumer. Two checks read Gradle's own API as if the fixtures brought it to a consumer. The new check mistakes a module whose own name ends in `-test-fixtures`. The added capability comes too late for a test class path resolved during configuration. The findings touch five Rows: the setting that keeps fixtures out, the way to publish them, the new check, the other checks and the tests. The run reports that all 822 tests of the three changed modules pass. The plan is revised and the fixes are made, then comes Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T01:28:53Z",
          "findings": {
            "test": 4,
            "code": 2
          },
          "severity": {
            "minor": 6,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "note": "Changes requested on six findings, all of them minor: four in the tests and two in the code. All twelve findings of Quality Review 1 are closed. Four test cases are to be added or sharpened, all in one class: two outcomes of the explicit API mode, Gradle's refusal of the second coordinates after an early reading, coordinates that differ in the group alone, and the messages of two refusals. Two narrow limits are to be named where the code and the plan describe them. A build fails where its script reads the explicit API mode of the fixtures' compile task before it says that the fixtures are published. And a module published under another name than its project's is taken for test fixtures where its script declares the project's own name, ending in `-test-fixtures`, as a capability. The findings touch four Rows: the setting that keeps fixtures out, the way to publish them, the new check and the tests. The run reports that all 831 tests of the three changed modules pass. The fixes are made on the spot, the change's own tests are run again, and no further review follows.",
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 99,
        "merge": "d630027f2321777993868cf422b4df7992ac7037",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Publishing plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-28T06:52:18Z",
            "to": "2026-12-28T07:21:59Z",
            "ms": 1781000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-28T17:18:27Z",
            "to": "2026-12-28T17:23:13Z",
            "ms": 286000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-28T17:23:13Z",
            "to": "2026-12-28T17:23:13Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-28T17:23:13Z",
            "to": "2026-12-28T20:58:53Z",
            "ms": 12940000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-28T20:58:53Z",
            "to": "2026-12-28T21:00:28Z",
            "ms": 95000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-28T21:00:28Z",
            "to": "2026-12-28T21:51:44Z",
            "ms": 3076000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-28T21:51:44Z",
            "to": "2026-12-28T22:17:06Z",
            "ms": 1522000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-28T22:17:06Z",
            "to": "2026-12-29T01:03:02Z",
            "ms": 9956000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T01:03:02Z",
            "to": "2026-12-29T01:28:53Z",
            "ms": 1551000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T01:28:53Z",
            "to": "2026-12-29T01:47:25Z",
            "ms": 1112000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-29T01:47:25Z",
            "to": "2026-12-29T03:34:03Z",
            "ms": 6398000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-29T03:34:03Z",
            "to": "2026-12-29T03:34:37Z",
            "ms": 34000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-29T03:34:37Z",
            "to": "2026-12-29T03:47:33Z",
            "ms": 776000
          }
        ],
        "activeMs": 39527000,
        "untimed": 1,
        "rows": 9,
        "asBuilt": {
          "amended": 7,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-28T22:17:06Z",
            "findings": {},
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T01:28:53Z",
            "findings": {
              "test": 4,
              "code": 2
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-28T06:52:18Z",
        "merged": "2026-12-29T03:47:33Z"
      },
      "group": "other",
      "order": 36
    },
    {
      "issue": 70,
      "title": "The Gradle the framework is built and tested on",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 9,
          "repo": "SpartanLabsGaming/MyGameClient",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "repository-build",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Repository build",
      "run": null,
      "group": "other",
      "order": 37
    },
    {
      "issue": 71,
      "title": "Check the Java floor of a module that is not published",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 82,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "published-output-checks",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Published-output checks",
      "run": null,
      "group": "other",
      "order": 38
    },
    {
      "issue": 73,
      "title": "verifyJavaFloor skips versioned classes that the floor's own Java release loads",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/dashboard.html",
      "folder": "1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/",
      "branch": null,
      "system": "published-output-checks",
      "step": "landed",
      "detail": "Landed in PR #88.",
      "since": "2026-12-27T01:00:04Z",
      "updated": "2026-12-27T01:00:04Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T00:07:00Z",
          "findings": {
            "documentation": 0,
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "remediation",
          "note": "Changes requested on 1 finding, on the tests, not a minor one; none on the code. It touches one Row, the tests of versioned classes around the floor. No test had a versioned folder whose number is the largest an `Int` holds, 2147483647, the case for which the plan compares releases and not class-file versions. A scan that compared the class-file versions would get that folder wrong, and every test would still pass. The run reports that all 389 tests of the two modules the change touches passed, the 53 of the six test classes it names among them. The Correction adds the case, then comes Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-27",
          "at": "2026-12-27T00:08:48Z",
          "findings": {
            "documentation": 0,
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
      "status": "landed",
      "fixOf": 9,
      "landed": {
        "pr": 88,
        "merge": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Published-output checks",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T19:49:12Z",
            "to": "2026-12-26T20:00:58Z",
            "ms": 706000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T20:00:58Z",
            "to": "2026-12-26T20:01:05Z",
            "ms": 7000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T20:01:05Z",
            "to": "2026-12-26T22:55:10Z",
            "ms": 10445000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T22:55:10Z",
            "to": "2026-12-27T00:07:00Z",
            "ms": 4310000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T00:07:00Z",
            "to": "2026-12-27T00:07:36Z",
            "ms": 36000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T00:07:36Z",
            "to": "2026-12-27T00:08:48Z",
            "ms": 72000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T00:08:48Z",
            "to": "2026-12-27T00:44:29Z",
            "ms": 2141000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T00:44:29Z",
            "to": "2026-12-27T00:45:12Z",
            "ms": 43000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T00:45:12Z",
            "to": "2026-12-27T00:55:30Z",
            "ms": 618000
          }
        ],
        "activeMs": 18378000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "as-planned": 5,
          "amended": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-27T00:07:00Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-27T00:08:48Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-26T19:49:12Z",
        "merged": "2026-12-27T00:55:30Z"
      },
      "group": "other",
      "order": 39
    },
    {
      "issue": 74,
      "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "project-site",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Project site",
      "run": null,
      "group": "other",
      "order": 40
    },
    {
      "issue": 78,
      "title": "A Gradle plugin module and a version catalog in the publishing plugin",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-26",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 79,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T15:02:26Z",
          "hold": "enables"
        }
      ],
      "board": "78-plugin-and-catalog-modules/dashboard.html",
      "folder": "78-plugin-and-catalog-modules/",
      "branch": null,
      "system": "publishing-plugin",
      "step": "landed",
      "detail": "Landed in PR #93.",
      "since": "2026-12-27T22:37:30Z",
      "updated": "2026-12-27T22:37:30Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T20:12:30Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 3,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "Changes requested on 4 findings, all on the tests, 3 of them minor; none on the code. They touch two Rows: the release-metadata check of each kind, and the tests of the two kinds. Three small tests are missing. The fourth finding is not minor: the patterns with which the catalog reader matches a list can overflow the stack on a list of about two thousand entries. The run reports that 746 tests ran in all, with none failed and none skipped. The fixes are made, then comes Quality Review 2."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T20:24:30Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 1
          },
          "route": "on-the-spot",
          "note": "Changes requested on 1 finding, minor and on the tests; none on the code. The four findings of Quality Review 1 are closed. One small test is missing: that a Gradle plugin module with a `.gradle.kts` file in its main sources, but without `kotlin-dsl`, is accepted. It touches one Row: the kinds of module the plugin takes. The run reports that 763 tests ran in all, with none failed and none skipped. The test is written on the spot, with no further review.",
          "report": "build/reports/tests/index.html",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 93,
        "merge": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Publishing plugin",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-27T07:26:13Z",
            "to": "2026-12-27T07:29:43Z",
            "ms": 210000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-27T14:47:07Z",
            "to": "2026-12-27T15:08:03Z",
            "ms": 1256000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-27T15:08:03Z",
            "to": "2026-12-27T17:57:37Z",
            "ms": 10174000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T17:57:37Z",
            "to": "2026-12-27T18:59:52Z",
            "ms": 3735000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T18:59:52Z",
            "to": "2026-12-27T19:02:52Z",
            "ms": 180000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T19:02:52Z",
            "to": "2026-12-27T20:00:28Z",
            "ms": 3456000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T20:00:28Z",
            "to": "2026-12-27T20:12:30Z",
            "ms": 722000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T20:12:30Z",
            "to": "2026-12-27T20:16:30Z",
            "ms": 240000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T20:16:30Z",
            "to": "2026-12-27T20:24:30Z",
            "ms": 480000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T20:24:30Z",
            "to": "2026-12-27T20:34:00Z",
            "ms": 570000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T20:34:00Z",
            "to": "2026-12-27T22:08:39Z",
            "ms": 5679000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T22:08:39Z",
            "to": "2026-12-27T22:09:17Z",
            "ms": 38000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T22:09:17Z",
            "to": "2026-12-27T22:21:09Z",
            "ms": 712000
          }
        ],
        "activeMs": 27452000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 9,
          "amended": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-27T20:12:30Z",
            "findings": {
              "test": 4,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-27T20:24:30Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-27T07:26:13Z",
        "merged": "2026-12-27T22:21:09Z"
      },
      "group": "other",
      "order": 41
    },
    {
      "issue": 79,
      "title": "The framework's own modules built and published by its latest release",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-26",
      "parent": null,
      "waitsOn": [
        {
          "issue": 78,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T22:21:10Z",
          "build": "pre-built",
          "locality": "local-repository"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T16:22:40Z",
          "build": "pre-built",
          "locality": "local-organization"
        },
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T05:40:45Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "79-self-publication/dashboard.html",
      "folder": "79-self-publication/",
      "branch": "feat/issue-79-self-publication",
      "system": "repository-build",
      "step": "document",
      "detail": "Document: 7 of 7 stages done; every stage done.",
      "since": "2026-12-29T12:38:22Z",
      "updated": "2026-12-29T14:46:50Z",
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
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": null,
        "total": null
      },
      "active": true,
      "systemName": "Repository build",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T05:14:10Z",
            "to": "2026-12-29T07:09:54Z",
            "ms": 6944000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-29T07:09:54Z",
            "to": "2026-12-29T07:09:54Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-29T07:09:54Z",
            "to": "2026-12-29T08:07:52Z",
            "ms": 3478000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-29T08:07:52Z",
            "to": "2026-12-29T08:10:22Z",
            "ms": 150000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-29T08:10:22Z",
            "to": "2026-12-29T10:13:06Z",
            "ms": 7364000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T10:13:06Z",
            "to": "2026-12-29T10:37:12Z",
            "ms": 1446000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T10:37:12Z",
            "to": "2026-12-29T12:06:18Z",
            "ms": 5346000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T12:06:18Z",
            "to": "2026-12-29T12:26:23Z",
            "ms": 1205000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T12:26:23Z",
            "to": "2026-12-29T12:35:57Z",
            "ms": 574000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T12:35:57Z",
            "to": "2026-12-29T12:38:22Z",
            "ms": 145000
          }
        ],
        "activeMs": 26652000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 10,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-29T10:37:12Z",
            "findings": {
              "test": 6,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T12:26:23Z",
            "findings": {
              "test": 0,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-29T12:38:22Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-29T05:14:10Z",
        "merged": null
      },
      "group": "other",
      "order": 42
    },
    {
      "issue": 80,
      "title": "The markers built and published by the framework's latest release",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": null,
      "waitsOn": [
        {
          "issue": 20,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T06:35:14Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "markers",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Markers",
      "run": null,
      "group": "other",
      "order": 43
    },
    {
      "issue": 82,
      "title": "test-harness and acceptance-tests meet the conventions of the plugin that builds them",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": null,
      "waitsOn": [
        {
          "issue": 71,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 65,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-harness",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Test harness",
      "run": null,
      "group": "other",
      "order": 44
    },
    {
      "issue": 107,
      "title": "Conventions for a program that runs in a browser",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 24,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 101,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 45
    },
    {
      "issue": 108,
      "title": "Conventions for a Compose Multiplatform module",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 24,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Base plugin",
      "run": null,
      "group": "other",
      "order": 46
    }
  ],
  "roadmap": [
    {
      "issue": 65,
      "title": "Roadmap after 1.0.0",
      "state": "OPEN",
      "spans": "repositories",
      "board": "65-roadmap-after-1-0-0/dashboard.html",
      "items": [
        {
          "issue": 82,
          "title": "test-harness and acceptance-tests meet the conventions of the plugin that builds them",
          "state": "OPEN"
        },
        {
          "issue": 74,
          "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
          "state": "OPEN"
        },
        {
          "issue": 73,
          "title": "verifyJavaFloor skips versioned classes that the floor's own Java release loads",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 71,
          "title": "Check the Java floor of a module that is not published",
          "state": "OPEN"
        },
        {
          "issue": 80,
          "title": "The markers built and published by the framework's latest release",
          "state": "OPEN"
        },
        {
          "issue": 79,
          "title": "The framework's own modules built and published by its latest release",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 78,
          "title": "A Gradle plugin module and a version catalog in the publishing plugin",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 9,
          "repo": "SpartanLabsGaming/MyGameClient",
          "title": "The compiler and the Gradle wrapper move to the build framework's",
          "state": "OPEN"
        },
        {
          "issue": 15,
          "repo": "SpartanLabsGaming/MyGameServer",
          "title": "Move to Kotlin 2 so the server can log through kotlin-logging",
          "state": "OPEN"
        },
        {
          "issue": 162,
          "repo": "SpartanLabsGaming/MyGameTools",
          "title": "Move the build onto the build framework",
          "state": "OPEN"
        },
        {
          "issue": 118,
          "repo": "SpartanLaboratories/OrganizationPage",
          "title": "The build framework's card on the organization's page",
          "state": "OPEN"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "title": "Move the build onto the build framework",
          "state": "OPEN"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "title": "Move the build of 3.0.0 onto the build framework",
          "state": "OPEN"
        },
        {
          "issue": 129,
          "repo": "SpartanLaboratories/WebTools",
          "title": "Move the multiplatform modules onto the build framework",
          "state": "OPEN"
        },
        {
          "issue": 128,
          "repo": "SpartanLaboratories/WebTools",
          "title": "Move the JVM modules onto the build framework",
          "state": "OPEN"
        },
        {
          "issue": 89,
          "repo": "SpartanLaboratories/KotlinBottools",
          "title": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 37,
          "repo": "SpartanLaboratories/.github",
          "title": "R-30 says how Gradle plugin and task code logs",
          "state": "OPEN"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "title": "The release process recognises a module the publishing plugin publishes",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 70,
          "title": "The Gradle the framework is built and tested on",
          "state": "OPEN"
        },
        {
          "issue": 69,
          "title": "Test fixtures of a published module",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 68,
          "title": "The Kotlin a library promises its consumers",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 67,
          "title": "Conventions for a JVM application",
          "state": "OPEN"
        },
        {
          "issue": 63,
          "title": "The umbrella-jar check does not notice a module folder that does not exist",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 57,
          "title": "The framework's own build does not refuse a release of one module beside an upload of another",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 46,
          "title": "CI on main fails at a66ec8b: Plugin tests (TestKit) nested builds get HTTP 429 from Maven Central",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 38,
          "title": "test-harness's in-memory project helper is tested in build-base, because the harness's test JVMs bind logback",
          "state": "OPEN"
        },
        {
          "issue": 37,
          "title": "With isolated projects, the JVM library plugin fails in a root project with any project below it",
          "state": "OPEN"
        },
        {
          "issue": 35,
          "title": "The gating sets of build-base and build-jvm-library test no behaviour of their plugin",
          "state": "OPEN"
        },
        {
          "issue": 29,
          "title": "Record the system type and adoption state of each system",
          "state": "OPEN"
        },
        {
          "issue": 27,
          "title": "test-harness: ProjectWorkspace.close() hides an Error raised while it deletes",
          "state": "OPEN"
        },
        {
          "issue": 26,
          "title": "test-harness: a directory value that is not a path throws instead of giving a failed Result",
          "state": "OPEN"
        },
        {
          "issue": 23,
          "title": "test-harness and acceptance-tests built by the latest release",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 22,
          "title": "The organization's Dokka theme shipped with the framework",
          "state": "OPEN"
        },
        {
          "issue": 21,
          "title": "Values shared by a library's modules",
          "state": "OPEN"
        },
        {
          "issue": 20,
          "title": "JavaScript and Wasm targets for the markers",
          "state": "OPEN"
        },
        {
          "issue": 18,
          "title": "A settings plugin",
          "state": "OPEN"
        },
        {
          "issue": 17,
          "title": "The root of a multi-module library",
          "state": "OPEN"
        },
        {
          "issue": 15,
          "title": "The multiplatform library plugin",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": [
    {
      "issue": 110,
      "title": "`apiDocs { }`: a setting for the visibilities the API reference documents",
      "labels": [],
      "created": "2026-12-30",
      "system": "publishing-plugin"
    },
    {
      "issue": 108,
      "title": "Conventions for a Compose Multiplatform module",
      "labels": [],
      "created": "2026-12-29",
      "system": "base-plugin"
    },
    {
      "issue": 107,
      "title": "Conventions for a program that runs in a browser",
      "labels": [],
      "created": "2026-12-29",
      "system": "base-plugin"
    },
    {
      "issue": 106,
      "title": "The API reference links Java's own types to the toolchain's documentation, not the Java floor's",
      "labels": [],
      "created": "2026-12-29",
      "system": "publishing-plugin"
    },
    {
      "issue": 104,
      "title": "Four dependency alerts on the default branch come from the Kotlin plugin and from Gradle's Kotlin DSL",
      "labels": [],
      "created": "2026-12-29",
      "system": "repository-build"
    },
    {
      "issue": 101,
      "title": "test-harness: most component test classes work on real files",
      "labels": [],
      "created": "2026-12-29",
      "system": "test-harness"
    },
    {
      "issue": 98,
      "title": "`verifyJavaFloor` and `verifyNoLoggingBackend` fail a Gradle plugin module over files no consumer gets, such as `gradleTestKit()`",
      "labels": [],
      "created": "2026-12-29",
      "system": "published-output-checks"
    },
    {
      "issue": 96,
      "title": "Record what KotlinBottools' move answers in the roadmap's consequences",
      "labels": [],
      "created": "2026-12-28",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 95,
      "title": "`verifyNoLoggingBackend` passes a barred module when another module's jar has the same file name",
      "labels": [],
      "created": "2026-12-28",
      "system": "published-output-checks"
    },
    {
      "issue": 92,
      "title": "The publishing plugin's messages say \"library\" in a Gradle plugin module and in a version catalog",
      "labels": [],
      "created": "2026-12-27",
      "system": "publishing-plugin"
    },
    {
      "issue": 91,
      "title": "`check` leaves out the logging-backend and umbrella-jar checks when their setting comes from an environment variable, a system property or a value source",
      "labels": [],
      "created": "2026-12-27",
      "system": "published-output-checks"
    },
    {
      "issue": 90,
      "title": "detekt's type-resolving analysis does not know a module's compiler plugins",
      "labels": [],
      "created": "2026-12-27",
      "system": "base-plugin"
    },
    {
      "issue": 87,
      "title": "verifyJavaFloor leaves an earlier passing report when javaFloor is missing or below 11",
      "labels": [],
      "created": "2026-12-27",
      "system": "published-output-checks"
    },
    {
      "issue": 86,
      "title": "No check finds a versioned class built for a newer release than its META-INF/versions folder",
      "labels": [],
      "created": "2026-12-26",
      "system": "published-output-checks"
    },
    {
      "issue": 84,
      "title": "The umbrella-jar checks do not run again when a source of a module listed as ./x changes",
      "labels": [],
      "created": "2026-12-26",
      "system": "published-output-checks"
    },
    {
      "issue": 19,
      "title": "The Kotlin Gradle plugin's own ABI validation",
      "labels": [],
      "created": "2026-12-07",
      "system": "jvm-library-plugin"
    },
    {
      "issue": 16,
      "title": "An umbrella module that bundles the plugins",
      "labels": [],
      "created": "2026-12-07",
      "system": null,
      "unassigned": true
    }
  ],
  "issues": [
    {
      "issue": 1,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-24"
    },
    {
      "issue": 3,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-07"
    },
    {
      "issue": 4,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-13"
    },
    {
      "issue": 5,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-13"
    },
    {
      "issue": 6,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-13"
    },
    {
      "issue": 7,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-14"
    },
    {
      "issue": 8,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-15"
    },
    {
      "issue": 9,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-21"
    },
    {
      "issue": 10,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-21"
    },
    {
      "issue": 11,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 12,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 13,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 14,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-24"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 20,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 21,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 22,
      "state": "OPEN",
      "created": "2026-12-07"
    },
    {
      "issue": 23,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-07",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 26,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 27,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 29,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 32,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-14",
      "closedAt": "2026-12-22",
      "title": "A test publication is signed with the machine's own signing key"
    },
    {
      "issue": 33,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-14",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 34,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-14",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 35,
      "state": "OPEN",
      "created": "2026-12-15"
    },
    {
      "issue": 36,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 37,
      "state": "OPEN",
      "created": "2026-12-15"
    },
    {
      "issue": 38,
      "state": "OPEN",
      "created": "2026-12-15"
    },
    {
      "issue": 39,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "closedAt": "2026-12-26",
      "title": "The publication convention's Kotlin/JVM branch does not name its Javadoc jar"
    },
    {
      "issue": 40,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "closedAt": "2026-12-20"
    },
    {
      "issue": 42,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-15",
      "closedAt": "2026-12-20"
    },
    {
      "issue": 46,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 56,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-23",
      "closedAt": "2026-12-29",
      "title": "The publication convention gives a Gradle plugin module without Kotlin a javadoc jar of a Dokka task it never registers"
    },
    {
      "issue": 57,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-23",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 60,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-24",
      "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers"
    },
    {
      "issue": 61,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-24",
      "title": "The Dokka theme leaves the version row black in the API reference's header on narrow screens"
    },
    {
      "issue": 63,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 65,
      "state": "OPEN",
      "created": "2026-12-24"
    },
    {
      "issue": 67,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 68,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "closedAt": "2026-12-28"
    },
    {
      "issue": 69,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 70,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 71,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 73,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "closedAt": "2026-12-27"
    },
    {
      "issue": 74,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 78,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-26",
      "closedAt": "2026-12-27"
    },
    {
      "issue": 79,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-26",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 80,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 82,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 84,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 86,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 87,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 90,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 91,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 92,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 95,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 96,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 98,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 101,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 104,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 106,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 107,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 108,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 110,
      "state": "OPEN",
      "created": "2026-12-30"
    }
  ]
}
);
