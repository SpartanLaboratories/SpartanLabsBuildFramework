/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "generated": "2026-12-13T12:20:49Z",
  "asOf": "2026-12-13",
  "tree": {
    "ref": "feat/issue-5-ci",
    "sha": "c3257a1"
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
      "status": "built",
      "board": null
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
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
      "detail": "2 of 12 units landed; #5 in progress; #6 up next.",
      "since": "2026-12-06T23:41:43Z",
      "updated": "2026-12-13T09:34:22Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 2,
        "total": 12
      },
      "active": false,
      "chain": {
        "total": 12,
        "landed": 2,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 5,
            "slug": "ci",
            "step": "document"
          }
        ],
        "next": {
          "issue": 6,
          "slug": "base-plugin",
          "blockedBy": []
        },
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
            "state": "current"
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
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "OPEN",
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
      "group": "1",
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
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "OPEN",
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
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "1-jvm-build-framework/5-ci/dashboard.html",
      "folder": "1-jvm-build-framework/5-ci/",
      "branch": "feat/issue-5-ci",
      "system": "continuous-integration",
      "step": "document",
      "detail": "Document: 5 of 7 tasks done; State boards current.",
      "since": "2026-12-13T11:38:53Z",
      "updated": "2026-12-13T12:16:06Z",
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
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": null,
        "total": null
      },
      "active": true,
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
          }
        ],
        "activeMs": 7471000,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "as-planned": 6,
          "amended": 2,
          "pending": 3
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
        "merged": null
      },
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
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [],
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
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T06:46:32Z",
          "build": "clear",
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
      "issue": 27,
      "title": "test-harness: ProjectWorkspace.close() hides an Error raised while it deletes",
      "labels": [],
      "created": "2026-12-13",
      "system": "test-harness"
    },
    {
      "issue": 26,
      "title": "test-harness: a directory value that is not a path throws instead of giving a failed Result",
      "labels": [],
      "created": "2026-12-13",
      "system": "test-harness"
    },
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
