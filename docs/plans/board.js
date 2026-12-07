/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "generated": "2026-12-07T18:22:13Z",
  "asOf": "2026-12-07",
  "tree": {
    "ref": "feat/issue-3-repository-build",
    "sha": "ba4c852"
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
      "board": null
    },
    {
      "slug": "test-harness",
      "name": "Test harness",
      "slot": 8,
      "top": "Test harness",
      "status": "planned",
      "board": null
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "planned",
      "board": null
    },
    {
      "slug": "base-plugin",
      "name": "Base plugin",
      "slot": 3,
      "top": "Base plugin",
      "status": "planned",
      "board": null
    },
    {
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "planned",
      "board": null
    },
    {
      "slug": "publishing-plugin",
      "name": "Publishing plugin",
      "slot": 5,
      "top": "Publishing plugin",
      "status": "planned",
      "board": null
    },
    {
      "slug": "published-output-checks",
      "name": "Published-output checks",
      "slot": 6,
      "top": "Published-output checks",
      "status": "planned",
      "board": null
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 2,
      "top": "Version catalog",
      "status": "built",
      "board": null
    },
    {
      "slug": "markers",
      "name": "Markers",
      "slot": 7,
      "top": "Markers",
      "status": "planned",
      "board": null
    },
    {
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "slot": 9,
      "top": "Acceptance tests",
      "status": "planned",
      "board": null
    },
    {
      "slug": "project-site",
      "name": "Project site",
      "slot": 11,
      "top": "Project site",
      "status": "planned",
      "board": null
    }
  ],
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
      "board": "1-jvm-build-framework/dashboard.html"
    }
  ],
  "rows": [
    {
      "issue": 1,
      "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-jvm-build-framework/dashboard.html",
      "folder": "1-jvm-build-framework/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "0 of 12 units landed; #3 in progress; #4 up next.",
      "since": "2026-12-06T23:41:43Z",
      "updated": "2026-12-06T23:41:43Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": 0,
        "total": 12
      },
      "active": false,
      "chain": {
        "total": 12,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 3,
            "slug": "repository-build",
            "step": "document"
          }
        ],
        "next": {
          "issue": 4,
          "slug": "test-harness",
          "blockedBy": [
            {
              "issue": 3
            }
          ]
        },
        "units": [
          {
            "n": 1,
            "issue": 3,
            "name": "The repository's own build",
            "state": "current"
          },
          {
            "n": 2,
            "issue": 4,
            "name": "The TestKit harness",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": 5,
            "name": "Continuous integration",
            "state": "todo"
          },
          {
            "n": 4,
            "issue": 6,
            "name": "The base plugin",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": 7,
            "name": "The JVM library plugin",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": 8,
            "name": "The publishing plugin: publication and API documentation",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 9,
            "name": "The published-output checks",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 10,
            "name": "The published version catalog",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": 11,
            "name": "The markers module",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": 12,
            "name": "The acceptance tests",
            "state": "todo"
          },
          {
            "n": 11,
            "issue": 13,
            "name": "The project site",
            "state": "todo"
          },
          {
            "n": 12,
            "issue": 14,
            "name": "The first release",
            "state": "todo"
          }
        ]
      },
      "systemName": "Repository build, Test harness, Continuous integration, Acceptance tests, Project site, Base plugin, JVM library plugin, Publishing plugin, Published-output checks, Version catalog, Markers",
      "run": null,
      "group": "1",
      "order": 0
    },
    {
      "issue": 3,
      "title": "The repository's own build",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "1-jvm-build-framework/3-repository-build/dashboard.html",
      "folder": "1-jvm-build-framework/3-repository-build/",
      "branch": "feat/issue-3-repository-build",
      "system": "repository-build",
      "step": "document",
      "detail": "Document: 5 of 7 tasks done; State boards current.",
      "since": "2026-12-07T03:50:42Z",
      "updated": "2026-12-07T05:05:40Z",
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
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": null,
        "total": null
      },
      "active": true,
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
          }
        ],
        "activeMs": 13595000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "as-planned": 6,
          "amended": 4,
          "pending": 2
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
        "merged": null
      },
      "group": "1",
      "order": 1
    },
    {
      "issue": 4,
      "title": "The TestKit harness",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-harness",
      "step": null,
      "detail": "Filed as #4; its run has not started. It starts once #3 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 3
        }
      ],
      "systemName": "Test harness",
      "run": null,
      "group": "1",
      "order": 2
    },
    {
      "issue": 5,
      "title": "Continuous integration",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "continuous-integration",
      "step": null,
      "detail": "Filed as #5; its run has not started. It starts once #3 and #4 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Continuous integration",
      "run": null,
      "group": "1",
      "order": 3
    },
    {
      "issue": 6,
      "title": "The base plugin",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "base-plugin",
      "step": null,
      "detail": "Filed as #6; its run has not started. It starts once #3 and #4 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Base plugin",
      "run": null,
      "group": "1",
      "order": 4
    },
    {
      "issue": 7,
      "title": "The JVM library plugin",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "jvm-library-plugin",
      "step": null,
      "detail": "Filed as #7; its run has not started. It starts once #6 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "JVM library plugin",
      "run": null,
      "group": "1",
      "order": 5
    },
    {
      "issue": 8,
      "title": "The publishing plugin: publication and API documentation",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "publishing-plugin",
      "step": null,
      "detail": "Filed as #8; its run has not started. It starts once #6 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Publishing plugin",
      "run": null,
      "group": "1",
      "order": 6
    },
    {
      "issue": 9,
      "title": "The published-output checks",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "published-output-checks",
      "step": null,
      "detail": "Filed as #9; its run has not started. It starts once #8 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Published-output checks",
      "run": null,
      "group": "1",
      "order": 7
    },
    {
      "issue": 10,
      "title": "The published version catalog",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "version-catalog",
      "step": null,
      "detail": "Filed as #10; its run has not started. It starts once #3 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Version catalog",
      "run": null,
      "group": "1",
      "order": 8
    },
    {
      "issue": 11,
      "title": "The markers module",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "markers",
      "step": null,
      "detail": "Filed as #11; its run has not started. It starts once #3 and #4 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Markers",
      "run": null,
      "group": "1",
      "order": 9
    },
    {
      "issue": 12,
      "title": "The acceptance tests",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "acceptance-tests",
      "step": null,
      "detail": "Filed as #12; its run has not started. It starts once #7, #9, #10 and #4 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Acceptance tests",
      "run": null,
      "group": "1",
      "order": 10
    },
    {
      "issue": 13,
      "title": "The project site",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "project-site",
      "step": null,
      "detail": "Filed as #13; its run has not started. It starts once #5 and #6 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Project site",
      "run": null,
      "group": "1",
      "order": 11
    },
    {
      "issue": 14,
      "title": "The first release",
      "state": "OPEN",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 13,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 23,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 22,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 19,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 18,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 17,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "repository-build",
      "step": null,
      "detail": "Filed as #14; its run has not started. It starts once #3, #4, #5, #6, #7, #8, #9, #10, #11, #12 and #13 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Repository build",
      "run": null,
      "group": "1",
      "order": 12
    }
  ],
  "roadmap": [
    {
      "issue": 1,
      "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
      "state": "OPEN",
      "board": "1-jvm-build-framework/dashboard.html",
      "items": [
        {
          "issue": 3,
          "title": "The repository's own build",
          "state": "OPEN"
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
    }
  ],
  "unscheduled": [
    {
      "issue": 23,
      "title": "test-harness and acceptance-tests built by the latest release",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 22,
      "title": "The organization's Dokka theme shipped with the framework",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 21,
      "title": "Values shared by a library's modules",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 20,
      "title": "JavaScript and Wasm targets for the markers",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 19,
      "title": "The Kotlin Gradle plugin's own ABI validation",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 18,
      "title": "A settings plugin",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 17,
      "title": "The root of a multi-module library",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 16,
      "title": "An umbrella module that bundles the plugins",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    },
    {
      "issue": 15,
      "title": "The multiplatform library plugin",
      "labels": [],
      "created": "2026-12-07",
      "system": null
    }
  ]
}
);
