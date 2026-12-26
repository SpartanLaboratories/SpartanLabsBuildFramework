/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 23,
  "slug": "23-self-hosting",
  "folder": "docs/plans/23-self-hosting",
  "kind": "issue",
  "title": "Self hosting",
  "issueTitle": "test-harness and acceptance-tests built by the latest release",
  "function": "Follow-up F10 of the design of the JVM build framework, #1. It is not part of #1. What this run does is being written from the documents.",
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
  "systems": [],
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
  "milestones": [],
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
  "rows": [],
  "impact": null,
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "foundation": {
    "at": "2026-12-26T01:04:40Z",
    "function": "Follow-up F10 of the design of the JVM build framework, #1. It is not part of #1. What this run does is being written from the documents."
  },
  "issueBoards": {
    "1": "../1-jvm-build-framework/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
