/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "generated": "2026-12-06T22:55:54Z",
  "asOf": "2026-12-06",
  "tree": {
    "ref": "main",
    "sha": "3cc91df"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
  "systems": [],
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
      "branch": "docs/issue-1-jvm-build-framework",
      "system": null,
      "step": "document",
      "detail": "Document: 2 of 3 tasks done; Document commit current.",
      "since": "2026-12-06T22:28:23Z",
      "updated": "2026-12-06T22:55:45Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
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
        "planned": true,
        "done": false,
        "current": [],
        "next": {
          "issue": null,
          "slug": "repository-build",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": null,
            "name": "The repository's own build",
            "state": "todo"
          },
          {
            "n": 2,
            "issue": null,
            "name": "The TestKit harness",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": null,
            "name": "Continuous integration",
            "state": "todo"
          },
          {
            "n": 4,
            "issue": null,
            "name": "The base plugin",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": null,
            "name": "The JVM library plugin",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": null,
            "name": "The publishing plugin: publication and API documentation",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": null,
            "name": "The published-output checks",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": null,
            "name": "The published version catalog",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": null,
            "name": "The markers module",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": null,
            "name": "The acceptance tests",
            "state": "todo"
          },
          {
            "n": 11,
            "issue": null,
            "name": "The project site",
            "state": "todo"
          },
          {
            "n": 12,
            "issue": null,
            "name": "The first release",
            "state": "todo"
          }
        ]
      },
      "systemName": "Repository build, Test harness, Continuous integration, Acceptance tests, Project site, Base plugin, JVM library plugin, Publishing plugin, Published-output checks, Version catalog, Markers",
      "run": null,
      "group": "1",
      "order": 0
    }
  ],
  "roadmap": [
    {
      "issue": 1,
      "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
      "state": "OPEN",
      "board": "1-jvm-build-framework/dashboard.html",
      "items": []
    }
  ],
  "unscheduled": []
}
);
