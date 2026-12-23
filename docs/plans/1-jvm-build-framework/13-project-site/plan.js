/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 13,
  "slug": "13-project-site",
  "folder": "docs/plans/1-jvm-build-framework/13-project-site",
  "kind": "issue",
  "title": "The project site",
  "issueTitle": "The project site",
  "function": "Gives the repository its project site: a hand-written landing page in `website/`, and a workflow, `pages.yml`, that publishes it on GitHub Pages with the aggregated API reference at `/api/`. The reference is already rendered and checked on every push, but the pages are served nowhere. Only the job that deploys holds the permission to deploy, and the site's checks fail when the rendered reference is missing. The repository's Pages source is set by hand, outside the tree. The README and the CHANGELOG get the unit's part, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-23T03:14:15Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-13-project-site",
  "baseline": {
    "ref": "main",
    "sha": "07b46808d2ce695a83cfb13ab1562cac5f0e38b8",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "fe0c1e2985430c55d510eed66e459789cec75e05",
    "merge": "fe0c1e2985430c55d510eed66e459789cec75e05",
    "pr": 53,
    "date": "2026-12-23",
    "at": "2026-12-23T15:47:08Z",
    "footprint": {
      "computed": {
        "base": "07b4680",
        "merge": "fe0c1e2",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 56,
        "add": 44421,
        "del": 10909,
        "byKind": {
          "tests": {
            "files": 10,
            "add": 1202,
            "del": 13
          },
          "build": {
            "files": 3,
            "add": 152,
            "del": 18
          },
          "documents": {
            "files": 18,
            "add": 5836,
            "del": 15
          },
          "boards": {
            "files": 25,
            "add": 37231,
            "del": 10863
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 32,
          "add": 42025,
          "del": 10866,
          "kinds": {
            "documents": 4797,
            "boards": 48094
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 39358,
              "del": 10747,
              "kinds": {
                "documents": 4797,
                "boards": 45308
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 16,
                  "add": 38137,
                  "del": 10594,
                  "kinds": {
                    "documents": 4797,
                    "boards": 43934
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/13-project-site/",
                      "files": 7,
                      "add": 21789,
                      "del": 0,
                      "kinds": {
                        "documents": 4764,
                        "boards": 17025
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/",
                      "files": 4,
                      "add": 5168,
                      "del": 1499,
                      "kinds": {
                        "documents": 2,
                        "boards": 6665
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 13,
              "add": 2667,
              "del": 119,
              "kinds": {
                "boards": 2786
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/project-site/",
                  "files": 3,
                  "add": 2516,
                  "del": 0,
                  "kinds": {
                    "boards": 2516
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 3,
                  "add": 37,
                  "del": 27,
                  "kinds": {
                    "boards": 64
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 3,
                  "add": 31,
                  "del": 22,
                  "kinds": {
                    "boards": 53
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 11,
          "add": 1236,
          "del": 27,
          "kinds": {
            "tests": 1215,
            "build": 48
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 10,
              "add": 1202,
              "del": 13,
              "kinds": {
                "tests": 1215
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 10,
                  "add": 1202,
                  "del": 13,
                  "kinds": {
                    "tests": 1215
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 10,
                      "add": 1202,
                      "del": 13,
                      "kinds": {
                        "tests": 1215
                      },
                      "system": "repository-build"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "website/",
          "files": 8,
          "add": 931,
          "del": 0,
          "kinds": {
            "documents": 931
          },
          "system": "project-site",
          "children": [
            {
              "path": "website/assets/",
              "files": 3,
              "add": 690,
              "del": 0,
              "kinds": {
                "documents": 690
              },
              "system": "project-site"
            }
          ]
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 98,
          "del": 0,
          "kinds": {
            "build": 98
          },
          "system": "project-site",
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 98,
              "del": 0,
              "kinds": {
                "build": 98
              },
              "system": "project-site"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/dashboard.html",
          "add": 9444,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 3717,
          "del": 3031,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 3717,
          "del": 3031,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 3717,
          "del": 3031,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/plan.js",
          "add": 3792,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/plan.json",
          "add": 3789,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/plan.md",
          "add": 2468,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/index.html",
          "add": 2413,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/dashboard.html",
          "add": 1723,
          "del": 500,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/plan.js",
          "add": 1722,
          "del": 499,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/plan.json",
          "add": 1722,
          "del": 499,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/superseded/plan-2026-12-23.md",
          "add": 1832,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 407,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 407,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 407,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/assets/styles.css",
          "add": 414,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "website/assets/site.js",
          "add": 265,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/consequences.md",
          "add": 261,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt",
          "add": 236,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/final-implementation.md",
          "add": 203,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PagesAssemblyIntegrationTest.kt",
          "add": 173,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt",
          "add": 170,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt",
          "add": 169,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ProjectSitePages.kt",
          "add": 155,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ProjectSitePagesDeterministicTest.kt",
          "add": 145,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "website/index.html",
          "add": 129,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteSecurityNonFunctionalTest.kt",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 57,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": ".github/workflows/pages.yml",
          "add": 98,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "project-site"
        },
        {
          "path": "docs/dashboards/project-site/workspace.dsl",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 64,
          "del": 9,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "website/README.md",
          "add": 64,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 28,
          "del": 21,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 34,
          "del": 14,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "README.md",
          "add": 35,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 22,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 29,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "website/404.html",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "build.gradle.kts",
          "add": 20,
          "del": 4,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/architecture.md",
          "add": 23,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 12,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
          "add": 11,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 8,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/sitemap.xml",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "CHANGELOG.md",
          "add": 12,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/assets/favicon.svg",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "project-site"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt",
          "add": 6,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/continuous-integration/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/state.json",
          "add": 8,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 6,
        "add": 25,
        "del": 11
      }
    }
  },
  "systems": [
    {
      "slug": "project-site",
      "name": "Project site",
      "slot": 11,
      "top": "Project site",
      "status": "built",
      "board": "docs/dashboards/project-site/index.html"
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
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-23T15:54:20Z",
    "updated": "2026-12-23T15:54:20Z",
    "detail": "Landed in PR #53.",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "How far should the site's automated checks go?",
        "options": [
          "The workflow's existence check and the existing pin tests",
          "Add a gating test of the Pages workflow",
          "Also a gating test of the site's links",
          "Also a nonfunctional accessibility test"
        ],
        "answer": "Gating tests of the Pages workflow and of the site's links, and a nonfunctional accessibility test.",
        "asked": "2026-12-23T03:38:45Z",
        "answered": "2026-12-23T03:41:18Z"
      },
      {
        "text": "How much of the organization's site template should website/ carry?",
        "options": [
          "The full shared template",
          "The index page with the shared stylesheet, script and favicon",
          "One index page with inline styles"
        ],
        "answer": "The full shared template.",
        "asked": "2026-12-23T03:38:45Z",
        "answered": "2026-12-23T03:41:18Z"
      },
      {
        "text": "When should the Pages workflow run?",
        "options": [
          "On push to main and by hand",
          "Also on pull requests, building only",
          "On push to main alone"
        ],
        "answer": "On a push to main and by hand.",
        "asked": "2026-12-23T03:38:45Z",
        "answered": "2026-12-23T03:41:18Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-23T05:04:27Z"
    },
    "stages": [
      {
        "id": "site",
        "name": "The site's files",
        "state": "done",
        "rows": [
          "landing-page"
        ],
        "brief": "`website/` holds the landing page, the not-found page, the crawler files, the three assets and the maintainers' README.",
        "kind": "work",
        "steps": [
          {
            "id": "site-assets",
            "name": "Copy the stylesheet, script and favicon",
            "state": "done",
            "finished": "2026-12-23T04:29:03Z"
          },
          {
            "id": "site-pages",
            "name": "Write the landing page and the not-found page",
            "state": "done",
            "finished": "2026-12-23T04:29:42Z"
          },
          {
            "id": "site-crawlers",
            "name": "Write robots.txt and sitemap.xml",
            "state": "done",
            "finished": "2026-12-23T04:29:42Z"
          },
          {
            "id": "site-readme",
            "name": "Write website/README.md",
            "state": "done",
            "finished": "2026-12-23T04:29:42Z"
          }
        ],
        "started": "2026-12-23T04:28:01Z",
        "finished": "2026-12-23T04:29:59Z",
        "report": "website/ holds the landing page, the not-found page, robots.txt and sitemap.xml, the stylesheet, script and favicon copied from the organization's shared site template with this project's name on their first line, and the maintainers' README. Nothing runs at this stage."
      },
      {
        "id": "workflow",
        "name": "The Pages workflow",
        "state": "done",
        "rows": [
          "pages-workflow",
          "api-reference",
          "site-checks"
        ],
        "brief": "`pages.yml` builds the site and deploys it, failing when the reference or a module's pages are missing, and a gating test holds its permissions, concurrency, command, assembly script line for line and deploy job.",
        "kind": "work",
        "steps": [
          {
            "id": "workflow-yml",
            "name": "Write pages.yml",
            "state": "done",
            "finished": "2026-12-23T04:30:31Z"
          },
          {
            "id": "workflow-guard",
            "name": "Check each module's pages in the assembly",
            "state": "done",
            "finished": "2026-12-23T13:22:32Z"
          },
          {
            "id": "workflow-test",
            "name": "Write PagesWorkflowGatingTest",
            "state": "done",
            "finished": "2026-12-23T04:30:48Z"
          },
          {
            "id": "workflow-pin",
            "name": "Hold the assembly script line for line",
            "state": "done",
            "finished": "2026-12-23T13:22:32Z"
          }
        ],
        "started": "2026-12-23T04:29:59Z",
        "finished": "2026-12-23T04:31:05Z",
        "report": ".github/workflows/pages.yml builds the aggregated API reference, assembles the site with the reference at /api/ and fails when the rendered reference is missing, and deploys it from a second job that alone holds the Pages permissions. PagesWorkflowGatingTest (9 tests) and WorkflowsGatingTest (13 tests) pass."
      },
      {
        "id": "checks",
        "name": "The site's checks and their wiring",
        "state": "done",
        "rows": [
          "site-checks"
        ],
        "brief": "`build-logic` has an integration and a nonfunctional set off `check`, the root's tasks of those names reach them, the pages' links and accessibility are tested, the assembly script is run with bash, and the shared readers and link rules have their tables.",
        "kind": "work",
        "steps": [
          {
            "id": "checks-support",
            "name": "Write the support file",
            "state": "done",
            "finished": "2026-12-23T04:31:16Z"
          },
          {
            "id": "checks-wiring",
            "name": "Register the set, declare the inputs, add the root dependency",
            "state": "done",
            "finished": "2026-12-23T04:31:49Z"
          },
          {
            "id": "checks-links",
            "name": "Write ProjectSiteGatingTest",
            "state": "done",
            "finished": "2026-12-23T04:31:59Z"
          },
          {
            "id": "checks-accessibility",
            "name": "Write ProjectSiteAccessibilityNonFunctionalTest",
            "state": "done",
            "finished": "2026-12-23T04:32:00Z"
          },
          {
            "id": "checks-existing",
            "name": "Change the two existing tests and the support KDoc",
            "state": "done",
            "finished": "2026-12-23T04:32:42Z"
          },
          {
            "id": "checks-tables",
            "name": "Move the link rules into the support file and write ProjectSitePagesDeterministicTest",
            "state": "done",
            "finished": "2026-12-23T13:22:32Z"
          },
          {
            "id": "checks-assembly",
            "name": "Register the integration set, add its root dependency and write PagesAssemblyIntegrationTest",
            "state": "done",
            "finished": "2026-12-23T13:22:32Z"
          }
        ],
        "started": "2026-12-23T04:31:05Z",
        "finished": "2026-12-23T04:34:16Z",
        "report": "build-logic has a nonfunctional test set, off check and not selected by test, that the root nonfunctionalTest reaches by a dependency; its inputs now include website/ and the four aggregate members' API dumps. The pages' links and accessibility are tested. build-logic's gating set (72 tests) and nonfunctional set (5 tests) pass."
      },
      {
        "id": "prose",
        "name": "The prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, CONTRIBUTING and the CHANGELOG describe the site and its checks, and the one-word correction is made.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-23T04:34:54Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-23T04:35:49Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-23T04:36:17Z"
          },
          {
            "id": "correction",
            "name": "Correct the word in the acceptance-tests records",
            "state": "done",
            "finished": "2026-12-23T04:36:32Z"
          }
        ],
        "started": "2026-12-23T04:34:16Z",
        "finished": "2026-12-23T04:36:42Z",
        "report": "The README has a section on the project site and notes in Building, Testing and Continuous integration; CONTRIBUTING names the Pages source with its command, accounts for build-logic's nonfunctional set and has a section on what a change to the site keeps; the root CHANGELOG has the entry under Unreleased, Added; the acceptance-tests records drop one stray word. Nothing runs at this stage."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "api-reference",
          "site-checks"
        ],
        "brief": "The checks pass, the assembly makes the site from the rendered reference, its failure cases fail and a blank dump passes in a scratch copy, the integration set runs on Linux in the pull request, and no setting was touched.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-gating",
            "name": "Run the gating and nonfunctional tests of build-logic",
            "state": "done",
            "finished": "2026-12-23T04:37:22Z"
          },
          {
            "id": "verify-check",
            "name": "Run build-logic's check",
            "state": "done",
            "finished": "2026-12-23T04:37:59Z"
          },
          {
            "id": "verify-dry-run",
            "name": "Show the root nonfunctionalTest reaching build-logic's",
            "state": "done",
            "finished": "2026-12-23T04:38:13Z"
          },
          {
            "id": "verify-assembly",
            "name": "Render the reference and run the assembly in a scratch copy",
            "state": "done",
            "finished": "2026-12-23T04:38:36Z"
          },
          {
            "id": "verify-failure",
            "name": "Run the missing-output case in a scratch copy",
            "state": "done",
            "finished": "2026-12-23T04:38:47Z"
          },
          {
            "id": "verify-guard",
            "name": "Run the module-pages and blank-dump cases in a scratch copy",
            "state": "done",
            "finished": "2026-12-23T13:22:32Z"
          },
          {
            "id": "verify-integration",
            "name": "Run the integration set, skipped off Linux, and see it pass in the pull request"
          },
          {
            "id": "verify-harness",
            "name": "Run the harness's tests that copy the build script",
            "state": "done",
            "finished": "2026-12-23T04:54:33Z"
          },
          {
            "id": "verify-unchanged",
            "name": "Show the unchanged files and both version lines",
            "state": "done",
            "finished": "2026-12-23T04:54:43Z"
          }
        ],
        "started": "2026-12-23T04:36:42Z",
        "finished": "2026-12-23T04:54:54Z",
        "report": "build-logic's gating and nonfunctional sets pass (77 tests) and its check passes (204 tests); a dry run of the root nonfunctionalTest selects build-logic's beside the modules'; the aggregated reference renders and the workflow's assembly step, run in a scratch copy, builds the site with the reference under api/, and fails with its error and exit 1 when the rendered index is missing; test-harness's tests of the conventions that copy build-logic's script pass (31 integration, 11 nonfunctional); ci.yml, docs/brand, docs/dokka/styles and gradle.properties are unchanged and both version lines stay at 1.0.0-SNAPSHOT.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-23T15:54:20Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T03:14:15Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-23T03:14:15Z",
          "ended": "2026-12-23T03:38:45Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-23T03:14:15Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "How far should the site's automated checks go?",
              "options": [
                "The workflow's existence check and the existing pin tests",
                "Add a gating test of the Pages workflow",
                "Also a gating test of the site's links",
                "Also a nonfunctional accessibility test"
              ],
              "answer": "Gating tests of the Pages workflow and of the site's links, and a nonfunctional accessibility test.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            },
            {
              "text": "How much of the organization's site template should website/ carry?",
              "options": [
                "The full shared template",
                "The index page with the shared stylesheet, script and favicon",
                "One index page with inline styles"
              ],
              "answer": "The full shared template.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            },
            {
              "text": "When should the Pages workflow run?",
              "options": [
                "On push to main and by hand",
                "Also on pull requests, building only",
                "On push to main alone"
              ],
              "answer": "On a push to main and by hand.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-23T03:41:18Z",
          "ended": "2026-12-23T03:42:20Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-23T03:41:18Z"
          },
          "detail": "Checks: gating tests of the Pages workflow and the site's links, and a nonfunctional accessibility test. The site carries the full shared template. The workflow runs on a push to main and by hand.",
          "interview": [
            {
              "text": "How far should the site's automated checks go?",
              "options": [
                "The workflow's existence check and the existing pin tests",
                "Add a gating test of the Pages workflow",
                "Also a gating test of the site's links",
                "Also a nonfunctional accessibility test"
              ],
              "answer": "Gating tests of the Pages workflow and of the site's links, and a nonfunctional accessibility test.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            },
            {
              "text": "How much of the organization's site template should website/ carry?",
              "options": [
                "The full shared template",
                "The index page with the shared stylesheet, script and favicon",
                "One index page with inline styles"
              ],
              "answer": "The full shared template.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            },
            {
              "text": "When should the Pages workflow run?",
              "options": [
                "On push to main and by hand",
                "Also on pull requests, building only",
                "On push to main alone"
              ],
              "answer": "On a push to main and by hand.",
              "asked": "2026-12-23T03:38:45Z",
              "answered": "2026-12-23T03:41:18Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T03:42:20Z",
          "ended": "2026-12-23T04:27:10Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-23T04:25:25Z"
          },
          "detail": "consequences.md records the site as the unit's one publication, its reach into build-logic, the root script and the documents, the five status elements the first release replaces, the neighbouring issues, the Pages source and the look at the live site as follow-ups, and the gaps the build leaves, the deployment tested only by deploying among them.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T03:42:20Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-23T03:42:20Z",
                "finished": "2026-12-23T03:45:50Z",
                "report": "The design's part for the project site holds against the main branch as it is now: no part of the site exists yet, the API reference renders pages for three of its four modules, and the workflow tests already hold every new workflow's actions to pinned releases."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-23T03:45:50Z",
                "finished": "2026-12-23T04:03:36Z",
                "report": "The draft plans the landing page from the organization's site template, a two-job Pages workflow with the deploy permissions on its deploy job, the API reference at /api/, two gating tests and one accessibility test of the site, and the README, CHANGELOG and CONTRIBUTING text."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-23T04:03:36Z",
                    "finished": "2026-12-23T04:17:23Z",
                    "report": "The check held the plan against the code and accepted it once its account of the other project sites, the README's wording on the Pages source and the contributing note on the root test tasks were corrected, and the risk of reading the API dumps across two builds was added.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-23T04:19:48Z",
                "reopened": "The root nonfunctionalTest's description would not name the build-logic set it comes to run, so the plan's root script change is corrected before the consequences are written.",
                "finished": "2026-12-23T04:20:20Z",
                "report": "The check accepted the plan once the root nonfunctionalTest's description was made to name the build-logic set it runs, on top of the earlier corrections to the account of the other project sites, the README's Pages-source wording and the contributing note on the root test tasks.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-23T04:17:23Z",
                    "finished": "2026-12-23T04:19:48Z"
                  }
                ],
                "started": "2026-12-23T04:20:20Z",
                "finished": "2026-12-23T04:25:25Z",
                "report": "consequences.md records the site as the unit's one publication, its reach into build-logic, the root script and the documents, the five status elements the first release replaces, the neighbouring issues, the Pages source and the look at the live site as follow-ups, and the gaps the build leaves, the deployment tested only by deploying among them."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-23T04:25:25Z",
                "finished": "2026-12-23T04:27:10Z",
                "report": "The plan was accepted and the consequences for the first release are written down."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T04:27:10Z",
          "ended": "2026-12-23T04:28:01Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T04:27:10Z"
          },
          "detail": "The plan was accepted and the consequences for the first release are written down.",
          "branch": "feat/issue-13-project-site"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T04:28:01Z",
          "ended": "2026-12-23T04:57:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T04:54:54Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "build-logic's gating and nonfunctional sets pass (77 tests) and its check passes (204 tests); a dry run of the root nonfunctionalTest selects build-logic's beside the modules'; the aggregated reference renders and the workflow's assembly step, run in a scratch copy, builds the site with the reference under api/, and fails with its error and exit 1 when the rendered index is missing; test-harness's tests of the conventions that copy build-logic's script pass (31 integration, 11 nonfunctional); ci.yml, docs/brand, docs/dokka/styles and gradle.properties are unchanged and both version lines stay at 1.0.0-SNAPSHOT.",
          "stages": [
            {
              "id": "site",
              "name": "The site's files",
              "state": "done",
              "rows": [
                "landing-page"
              ],
              "brief": "`website/` holds the landing page, the not-found page, the crawler files, the three assets and the maintainers' README.",
              "kind": "work",
              "steps": [
                {
                  "id": "site-assets",
                  "name": "Copy the stylesheet, script and favicon",
                  "state": "done",
                  "finished": "2026-12-23T04:29:03Z"
                },
                {
                  "id": "site-pages",
                  "name": "Write the landing page and the not-found page",
                  "state": "done",
                  "finished": "2026-12-23T04:29:42Z"
                },
                {
                  "id": "site-crawlers",
                  "name": "Write robots.txt and sitemap.xml",
                  "state": "done",
                  "finished": "2026-12-23T04:29:42Z"
                },
                {
                  "id": "site-readme",
                  "name": "Write website/README.md",
                  "state": "done",
                  "finished": "2026-12-23T04:29:42Z"
                }
              ],
              "started": "2026-12-23T04:28:01Z",
              "finished": "2026-12-23T04:29:59Z",
              "report": "website/ holds the landing page, the not-found page, robots.txt and sitemap.xml, the stylesheet, script and favicon copied from the organization's shared site template with this project's name on their first line, and the maintainers' README. Nothing runs at this stage."
            },
            {
              "id": "workflow",
              "name": "The Pages workflow",
              "state": "done",
              "rows": [
                "pages-workflow",
                "api-reference",
                "site-checks"
              ],
              "brief": "`pages.yml` builds the site and deploys it, and a gating test holds its permissions, concurrency, command, assembly and deploy job.",
              "kind": "work",
              "steps": [
                {
                  "id": "workflow-yml",
                  "name": "Write pages.yml",
                  "state": "done",
                  "finished": "2026-12-23T04:30:31Z"
                },
                {
                  "id": "workflow-test",
                  "name": "Write PagesWorkflowGatingTest",
                  "state": "done",
                  "finished": "2026-12-23T04:30:48Z"
                }
              ],
              "started": "2026-12-23T04:29:59Z",
              "finished": "2026-12-23T04:31:05Z",
              "report": ".github/workflows/pages.yml builds the aggregated API reference, assembles the site with the reference at /api/ and fails when the rendered reference is missing, and deploys it from a second job that alone holds the Pages permissions. PagesWorkflowGatingTest (9 tests) and WorkflowsGatingTest (13 tests) pass."
            },
            {
              "id": "checks",
              "name": "The site's checks and their wiring",
              "state": "done",
              "rows": [
                "site-checks"
              ],
              "brief": "`build-logic` has a nonfunctional set off `check`, the root's `nonfunctionalTest` reaches it, and the pages' links and accessibility are tested.",
              "kind": "work",
              "steps": [
                {
                  "id": "checks-support",
                  "name": "Write the support file",
                  "state": "done",
                  "finished": "2026-12-23T04:31:16Z"
                },
                {
                  "id": "checks-wiring",
                  "name": "Register the set, declare the inputs, add the root dependency",
                  "state": "done",
                  "finished": "2026-12-23T04:31:49Z"
                },
                {
                  "id": "checks-links",
                  "name": "Write ProjectSiteGatingTest",
                  "state": "done",
                  "finished": "2026-12-23T04:31:59Z"
                },
                {
                  "id": "checks-accessibility",
                  "name": "Write ProjectSiteAccessibilityNonFunctionalTest",
                  "state": "done",
                  "finished": "2026-12-23T04:32:00Z"
                },
                {
                  "id": "checks-existing",
                  "name": "Change the two existing tests and the support KDoc",
                  "state": "done",
                  "finished": "2026-12-23T04:32:42Z"
                }
              ],
              "started": "2026-12-23T04:31:05Z",
              "finished": "2026-12-23T04:34:16Z",
              "report": "build-logic has a nonfunctional test set, off check and not selected by test, that the root nonfunctionalTest reaches by a dependency; its inputs now include website/ and the four aggregate members' API dumps. The pages' links and accessibility are tested. build-logic's gating set (72 tests) and nonfunctional set (5 tests) pass."
            },
            {
              "id": "prose",
              "name": "The prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING and the CHANGELOG describe the site and its checks, and the one-word correction is made.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-23T04:34:54Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-23T04:35:49Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-23T04:36:17Z"
                },
                {
                  "id": "correction",
                  "name": "Correct the word in the acceptance-tests records",
                  "state": "done",
                  "finished": "2026-12-23T04:36:32Z"
                }
              ],
              "started": "2026-12-23T04:34:16Z",
              "finished": "2026-12-23T04:36:42Z",
              "report": "The README has a section on the project site and notes in Building, Testing and Continuous integration; CONTRIBUTING names the Pages source with its command, accounts for build-logic's nonfunctional set and has a section on what a change to the site keeps; the root CHANGELOG has the entry under Unreleased, Added; the acceptance-tests records drop one stray word. Nothing runs at this stage."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "api-reference",
                "site-checks"
              ],
              "brief": "The checks pass, the assembly makes the site from the rendered reference, the missing-output case fails in a scratch copy, and no setting was touched.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-gating",
                  "name": "Run the gating and nonfunctional tests of build-logic",
                  "state": "done",
                  "finished": "2026-12-23T04:37:22Z"
                },
                {
                  "id": "verify-check",
                  "name": "Run build-logic's check",
                  "state": "done",
                  "finished": "2026-12-23T04:37:59Z"
                },
                {
                  "id": "verify-dry-run",
                  "name": "Show the root nonfunctionalTest reaching build-logic's",
                  "state": "done",
                  "finished": "2026-12-23T04:38:13Z"
                },
                {
                  "id": "verify-assembly",
                  "name": "Render the reference and run the assembly in a scratch copy",
                  "state": "done",
                  "finished": "2026-12-23T04:38:36Z"
                },
                {
                  "id": "verify-failure",
                  "name": "Run the missing-output case in a scratch copy",
                  "state": "done",
                  "finished": "2026-12-23T04:38:47Z"
                },
                {
                  "id": "verify-harness",
                  "name": "Run the harness's tests that copy the build script",
                  "state": "done",
                  "finished": "2026-12-23T04:54:33Z"
                },
                {
                  "id": "verify-unchanged",
                  "name": "Show the unchanged files and both version lines",
                  "state": "done",
                  "finished": "2026-12-23T04:54:43Z"
                }
              ],
              "started": "2026-12-23T04:36:42Z",
              "finished": "2026-12-23T04:54:54Z",
              "report": "build-logic's gating and nonfunctional sets pass (77 tests) and its check passes (204 tests); a dry run of the root nonfunctionalTest selects build-logic's beside the modules'; the aggregated reference renders and the workflow's assembly step, run in a scratch copy, builds the site with the reference under api/, and fails with its error and exit 1 when the rendered index is missing; test-harness's tests of the conventions that copy build-logic's script pass (31 integration, 11 nonfunctional); ci.yml, docs/brand, docs/dokka/styles and gradle.properties are unchanged and both version lines stay at 1.0.0-SNAPSHOT.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T04:57:27Z",
          "ended": "2026-12-23T05:04:27Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T04:57:27Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:17:47Z",
          "ended": "2026-12-23T13:24:22Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "step-complete",
            "at": "2026-12-23T13:22:32Z"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:28:59Z",
          "ended": "2026-12-23T13:32:56Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T13:28:59Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:33:53Z",
          "ended": "2026-12-23T13:36:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T13:33:53Z",
            "note": "Quality Review 4: running"
          },
          "detail": "Quality Review 4 running.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:37:49Z",
          "ended": "2026-12-23T13:40:48Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T13:37:49Z",
            "note": "Quality Review 5: running"
          },
          "detail": "Quality Review 5 running.",
          "qa": [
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
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-23T05:04:27Z",
          "ended": "2026-12-23T06:21:24Z",
          "endedBy": "run-restarted",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T06:15:45Z",
            "note": "1 of 3 stages done; the next current"
          },
          "detail": "The plan now adds a test that runs the assembly script, table tests for the site's readers and a check in the assembly that every module with a public API has its pages. A test of the page script and a crawl of the reference are left out, with the reasons recorded.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Decide the further tests",
                "state": "done",
                "started": "2026-12-23T05:04:27Z",
                "finished": "2026-12-23T06:15:45Z",
                "report": "The plan now adds a test that runs the assembly script, table tests for the site's readers and a check in the assembly that every module with a public API has its pages. A test of the page script and a crawl of the reference are left out, with the reasons recorded."
              },
              {
                "id": "fixes",
                "name": "Close the gaps in the checks",
                "state": "current",
                "started": "2026-12-23T06:15:45Z",
                "rounds": [
                  {
                    "started": "2026-12-23T05:04:27Z",
                    "finished": "2026-12-23T05:15:53Z",
                    "report": "The gaps in the link, workflow, accessibility and security checks are closed, and each new assertion was shown to fail on the breakage it targets. The build logic's tests pass."
                  }
                ],
                "reopened": "The plan now adds further tests of the site."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "todo"
              }
            ]
          },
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
            }
          ],
          "outage": "The session was closed while the added tests were being built."
        },
        {
          "since": "2026-12-23T12:54:43Z",
          "ended": "2026-12-23T13:17:47Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T13:17:47Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The further tests and the assembly's per-module check are built, and the build logic's checks pass. The test that runs the assembly script is skipped on Windows and first runs on the Linux CI job.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Decide the further tests",
                "state": "done",
                "started": "2026-12-23T05:04:27Z",
                "finished": "2026-12-23T06:15:45Z",
                "report": "The plan now adds a test that runs the assembly script, table tests for the site's readers and a check in the assembly that every module with a public API has its pages. A test of the page script and a crawl of the reference are left out, with the reasons recorded."
              },
              {
                "id": "fixes",
                "name": "Close the gaps in the checks",
                "state": "done",
                "started": "2026-12-23T06:15:45Z",
                "rounds": [
                  {
                    "started": "2026-12-23T05:04:27Z",
                    "finished": "2026-12-23T05:15:53Z",
                    "report": "The gaps in the link, workflow, accessibility and security checks are closed, and each new assertion was shown to fail on the breakage it targets. The build logic's tests pass."
                  }
                ],
                "reopened": "The plan now adds further tests of the site.",
                "finished": "2026-12-23T13:17:47Z",
                "report": "The further tests and the assembly's per-module check are built, and the build logic's checks pass. The test that runs the assembly script is skipped on Windows and first runs on the Linux CI job."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-23T13:17:47Z"
              }
            ]
          },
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:24:22Z",
          "ended": "2026-12-23T13:28:59Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T13:28:59Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The language check now matches the lang attribute alone, and the origin check also covers frames, embedded objects, a base address and addresses in styles. The build logic's checks pass.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Tighten the two site checks",
                "state": "done",
                "started": "2026-12-23T13:24:22Z",
                "finished": "2026-12-23T13:28:59Z",
                "report": "The language check now matches the lang attribute alone, and the origin check also covers frames, embedded objects, a base address and addresses in styles. The build logic's checks pass."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-23T13:28:59Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:32:56Z",
          "ended": "2026-12-23T13:33:53Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T13:33:53Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "A style import written with no space is now caught by the origin check.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Close the import gap",
                "state": "done",
                "started": "2026-12-23T13:32:56Z",
                "finished": "2026-12-23T13:33:53Z",
                "report": "A style import written with no space is now caught by the origin check."
              },
              {
                "id": "review",
                "name": "Quality Review 4",
                "state": "current",
                "started": "2026-12-23T13:33:53Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-23T13:36:47Z",
          "ended": "2026-12-23T13:37:49Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T13:37:49Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "An import address starting with a space is now caught, and the forms the check does not read are recorded as a known limit.",
          "remediation": {
            "pass": 4,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Close the last import case",
                "state": "done",
                "started": "2026-12-23T13:36:47Z",
                "finished": "2026-12-23T13:37:49Z",
                "report": "An import address starting with a space is now caught, and the forms the check does not read are recorded as a known limit."
              },
              {
                "id": "review",
                "name": "Quality Review 5",
                "state": "current",
                "started": "2026-12-23T13:37:49Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-23T13:40:48Z",
          "ended": "2026-12-23T15:31:31Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T15:26:12Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T13:42:37Z",
                "finished": "2026-12-23T13:59:27Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T13:59:27Z",
                "finished": "2026-12-23T14:19:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-23T14:19:30Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-23T14:19:30Z",
                "finished": "2026-12-23T14:41:16Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-23T14:41:16Z",
                "finished": "2026-12-23T14:42:19Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T14:42:19Z",
                "finished": "2026-12-23T15:01:14Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T15:01:14Z",
                "finished": "2026-12-23T15:26:12Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T15:31:31Z",
          "ended": "2026-12-23T15:32:11Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T15:31:31Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T15:32:11Z",
          "ended": "2026-12-23T15:54:20Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-23T15:48:03Z"
          },
          "detail": "Landed in PR #53."
        }
      ]
    },
    "next": null,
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
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-23T03:38:45Z",
        "ended": "2026-12-23T03:41:18Z",
        "by": "halted"
      }
    ],
    "outages": [
      {
        "step": "remediation",
        "since": "2026-12-23T06:21:24Z",
        "ended": "2026-12-23T12:54:43Z",
        "reason": "The session was closed while the added tests were being built."
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-23T13:42:37Z",
          "finished": "2026-12-23T13:59:27Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T13:59:27Z",
          "finished": "2026-12-23T14:19:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-23T14:19:30Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-23T14:19:30Z",
          "finished": "2026-12-23T14:41:16Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-23T14:41:16Z",
          "finished": "2026-12-23T14:42:19Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T14:42:19Z",
          "finished": "2026-12-23T15:01:14Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T15:01:14Z",
          "finished": "2026-12-23T15:26:12Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-23",
      "ref": "../research/README.md",
      "note": "The parent's research on the sibling libraries' sites and workflows and its design of the site, checked against the code at the baseline: there is no `website/` and no `pages.yml`, the CI job that renders the API reference keeps nothing of it, and GitHub has no Pages site for the repository."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit eleventh in the landing order, free to land any time after continuous integration and the base plugin, with the site of its section 6.11. It weighed no other shape for the site. The alternative on the workflow's permissions comes from how two sibling libraries grant theirs, and the other declined options from this unit's own plan."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "A plan in four stages and a verification: the site's files, the Pages workflow with its test, the site's checks and their wiring, and the documents. Before it was accepted, its account of the other project sites and the README's wording on the Pages source were corrected, and so was the text on the root's test tasks; the risk of reading the API dumps across two builds was added. No version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #53",
      "note": "merged as fe0c1e2"
    }
  ],
  "trail": [
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (three choices about the site)"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design's part for the project site holds against the main branch as it is now: no part of the site exists yet, the API reference renders pages for three of its four modules, and the workflow tests already hold every new workflow's actions to pinned releases."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plans the landing page from the organization's site template, a two-job Pages workflow with the deploy permissions on its deploy job, the API reference at /api/, two gating tests and one accessibility test of the site, and the README, CHANGELOG and CONTRIBUTING text."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check held the plan against the code and accepted it once its account of the other project sites, the README's wording on the Pages source and the contributing note on the root test tasks were corrected, and the risk of reading the API dumps across two builds was added."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 2 · write consequences: done"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 2 · check/accept: accepted — The check accepted the plan once the root nonfunctionalTest's description was made to name the build-logic set it runs, on top of the earlier corrections to the account of the other project sites, the README's Pages-source wording and the contributing note on the root test tasks."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records the site as the unit's one publication, its reach into build-logic, the root script and the documents, the five status elements the first release replaces, the neighbouring issues, the Pages source and the look at the live site as follow-ups, and the gaps the build leaves, the deployment tested only by deploying among them."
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
      "label": "Branch `feat/issue-13-project-site` cut; implementation starts at site"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "site done; workflow current: The Pages workflow"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "workflow done; checks current: The site's checks and their wiring"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "checks done; prose current: The prose"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: changes requested, 10 findings (2 minor, 8 other; 10 test)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Decide the further tests | Close the gaps in the checks"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resolution: 1 stage done; Decide the further tests current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resolution stage reopened: Close the gaps in the checks, round 2"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resolution: 1 stage done; Close the gaps in the checks current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 minor; 2 test)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 2: Tighten the two site checks current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 3: changes requested, 2 findings (2 minor; 1 test, 1 code)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 3: Close the import gap current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; Quality Review 4 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 4: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 4: Close the last import case current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 4: 1 stage done; Quality Review 5 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 5: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 5: approved"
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
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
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
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landed in PR #53, merge fe0c1e2",
      "ref": "PR #53"
    }
  ],
  "rows": [
    {
      "id": "landing-page",
      "group": "Code",
      "name": "The landing page",
      "system": "project-site",
      "where": "website/",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no landing page. There is no `website/` folder, so a reader who looks for the framework finds the README on GitHub and nothing else.",
        "evidence": [
          "`website/` — not in the tree at the baseline",
          "#1's `architecture.md:290` — the layout gives the project site its place in `website/`",
          "`docs/brand/spartan-laboratories-logo.png` — the organization's logo, in the tree since the repository build and ready for the page",
          "`README.md:6-9` — nothing is published yet, which a landing page has to say as well"
        ],
        "source": "../architecture.md §6.11",
        "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
      },
      "options": [
        {
          "id": "website-folder",
          "name": "A hand-written landing page in `website/`",
          "verdict": "accepted",
          "summary": "The page is this unit's own; the branding files it can use came with the repository build.",
          "why": "The organization's rule on project sites asks every repository for a landing page in that folder.",
          "source": "../architecture.md §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        },
        {
          "id": "trimmed-template",
          "name": "A trimmed copy of the organization's site template",
          "verdict": "declined",
          "summary": "The script and the stylesheet without the tabs, the copy buttons and the highlighter, which this page does not use.",
          "why": "The organization's sites would stop being comparable file by file.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "version-on-page",
          "name": "A version number and install instructions on the page",
          "verdict": "declined",
          "why": "Nothing is published yet, and a page that names no version has nothing to go stale when one moves.",
          "source": "plan.md §4, §5.1",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "page-per-module",
          "name": "A page for each module, or a documentation section",
          "verdict": "declined",
          "why": "The site is the landing page and the aggregated API reference; what each module holds is in the README.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`website/index.html` is a hand-written page on the organization's site template, stating the framework's purpose and its pre-release status.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The page names no version number and gives no install instructions.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The page shows the CI badge of `ci.yml`, linked to the workflow's runs.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "A table lists the five modules, each with its planned plugin id or coordinates and what it holds.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The page links the API reference of `build-base`, `build-publishing` and `markers-core`, and of no other module.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The page links the whole API reference, the repository and its README.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The footer reads \"© 2026 Spartan Laboratories\" and links the Apache 2.0 licence.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "The pre-release status sits in five elements of the page, which the first release replaces.",
            "ref": "plan.md#51-the-landing-page",
            "excerpt": {
              "ref": "plan.md#51-the-landing-page",
              "heading": "5.1 The landing page",
              "paragraph": "`website/index.html` is hand-written HTML on the shared template, with the pages' own text.",
              "hash": "00b5584d9102"
            }
          },
          {
            "text": "`website/` also holds a not-found page with absolute paths, `robots.txt`, `sitemap.xml`, the stylesheet, the script, the favicon and an unpublished `README.md` of maintainer notes.",
            "ref": "plan.md#61-website",
            "excerpt": {
              "ref": "plan.md#61-website",
              "heading": "6.1 `website/`",
              "paragraph": "`.gitattributes` has `* text=auto`, so the line endings of the copies are normalized on commit; the tests remove `\\r`.",
              "hash": "dbc2b6f6bbe8"
            }
          },
          {
            "text": "The logo is copied from `docs/brand/` to `assets/brand/` at publish time and is not committed under `website/`.",
            "ref": "plan.md#61-website",
            "excerpt": {
              "ref": "plan.md#61-website",
              "heading": "6.1 `website/`",
              "paragraph": "`.gitattributes` has `* text=auto`, so the line endings of the copies are normalized on commit; the tests remove `\\r`.",
              "hash": "dbc2b6f6bbe8"
            }
          }
        ],
        "defense": "The page is a front door: what the framework is, that nothing is published yet, and where the API reference and the README are. It takes the file set the organization's other project sites share, so the sites look alike and can be compared. Its pre-release status is kept to five elements, so the first release changes those and nothing else.",
        "steps": [
          {
            "id": "site-assets",
            "what": "Copy the stylesheet, the script and the favicon from KotlinBottools' site, with this repository's name on the first line of the first two.",
            "files": [
              "website/assets/styles.css",
              "website/assets/site.js",
              "website/assets/favicon.svg"
            ],
            "check": "no file under `website/` keeps the other project's name",
            "link": "plan.md#61-website"
          },
          {
            "id": "site-pages",
            "what": "Write the landing page, and the not-found page with absolute paths.",
            "files": [
              "website/index.html",
              "website/404.html"
            ],
            "check": "the landing page looks right in a browser, from a copy outside the tree",
            "link": "plan.md#61-website"
          },
          {
            "id": "site-crawlers",
            "what": "Write the crawler files with this site's address.",
            "files": [
              "website/robots.txt",
              "website/sitemap.xml"
            ],
            "check": "`ProjectSiteGatingTest` reads this repository's address in both",
            "link": "plan.md#61-website"
          },
          {
            "id": "site-readme",
            "what": "Write the maintainers' notes, which are not published.",
            "files": [
              "website/README.md"
            ],
            "check": "it names the five elements the first release replaces",
            "link": "plan.md#61-website"
          }
        ],
        "tests": [
          "gating — `ProjectSiteGatingTest`, new: the pages' links, the absence of a version, the site's address",
          "nonfunctional — `ProjectSiteAccessibilityNonFunctionalTest`, new: the accessibility basics of both pages"
        ],
        "risks": [
          "The layout in both themes, the logo and the badge are seen by eye only, on the live site.",
          "A row of the table says what a README section says today; when the section changes, the row changes with it.",
          "That GitHub serves the not-found page for an unknown path is an assumption the first deployment settles."
        ],
        "source": "plan.md §5.1, §6.1",
        "link": "plan.md#51-the-landing-page"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "website/index.html",
          "website/404.html",
          "website/robots.txt",
          "website/sitemap.xml",
          "website/assets/styles.css",
          "website/assets/site.js",
          "website/assets/favicon.svg",
          "website/README.md"
        ],
        "statements": [
          {
            "text": "Wrote `website/index.html` by hand on the organization's site template, with the framework's purpose and the sentence that nothing is published yet.",
            "state": "as-planned"
          },
          {
            "text": "Named no version number on the page and gave no install instructions.",
            "state": "as-planned"
          },
          {
            "text": "Put the CI badge of `ci.yml` in a strip of its own, linked to the workflow's runs.",
            "state": "as-planned"
          },
          {
            "text": "Listed the five modules in a table, each with its planned plugin id or coordinates and a sentence on what it holds.",
            "state": "as-planned"
          },
          {
            "text": "Linked the API reference of `build-base`, `build-publishing` and `markers-core`. The other two rows hold a dash, and a line under the table says why.",
            "state": "as-planned"
          },
          {
            "text": "Linked the whole API reference from the navigation, the hero, a section of its own and the footer, and the repository and its README beside it.",
            "state": "as-planned"
          },
          {
            "text": "Closed the page with \"© 2026 Spartan Laboratories\" and a link to the Apache 2.0 licence.",
            "state": "as-planned"
          },
          {
            "text": "Kept the pre-release status to the five elements the plan names; `website/README.md` lists the same five for the first release.",
            "state": "as-planned"
          },
          {
            "text": "Added the not-found page with absolute paths, the two crawler files, and the unpublished notes. The stylesheet and the script are KotlinBottools' with this repository's name on their first line, and the favicon is an exact copy. The stylesheet also has one rule for narrow screens, which keeps the menu button on screen.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Left the logo out of `website/`: the page names it under `assets/brand/`, the folder the workflow fills from `docs/brand/`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`website/assets/styles.css` has a rule of its own for screens up to 520px wide: the project's name wraps beside a smaller logo, and the menu button does not shrink.",
            "why": "This repository's name is longer than the sibling sites'. Without the rule the page lays out 411px wide on a 375px screen, and the menu button is pushed off it.",
            "when": "After the verification, before Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#61-website"
          }
        ]
      }
    },
    {
      "id": "pages-workflow",
      "group": "Code",
      "name": "The Pages workflow",
      "system": "project-site",
      "where": ".github/workflows/pages.yml",
      "gap": {
        "kind": "missing",
        "summary": "Nothing deploys a site. `ci.yml` is the only workflow, and its token may only read the repository.",
        "evidence": [
          "`.github/workflows/` — holds `ci.yml` alone",
          "`.github/workflows/ci.yml:21-22` — `contents: read` is the workflow's only permission",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt:167-175` — every workflow file's actions are pinned to a commit with the release on the same line, so `pages.yml` is held to it from its first day",
          "#1's `research/codebase-blast-radius.md:503` — the sibling libraries' Pages workflows compared, one of them with the deploy permissions on the deploy job only"
        ],
        "source": "../architecture.md §6.11",
        "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
      },
      "options": [
        {
          "id": "deploy-job-only",
          "name": "The deploy permissions on the deploy job only",
          "verdict": "accepted",
          "summary": "One job builds the site and may only read; a second job deploys it and holds `pages: write` and `id-token: write`.",
          "why": "The job that runs Gradle then holds no token that can deploy.",
          "source": "../architecture.md §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        },
        {
          "id": "workflow-level",
          "name": "The deploy permissions on the whole workflow",
          "verdict": "declined",
          "summary": "The form two sibling libraries' workflows have today, each with an open issue to correct it.",
          "why": "The job that runs Gradle would inherit the permission to deploy, which it does not need.",
          "source": "../consequences.md §7",
          "link": "../consequences.md#7-neighbouring-issues"
        },
        {
          "id": "pull-request-runs",
          "name": "A run on every pull request too, building only",
          "verdict": "declined",
          "why": "The interview settled on a push to `main` and a run on demand. The price is that the build job first runs on a hosted runner after the merge.",
          "source": "plan.md §5.2, §10",
          "link": "plan.md#10-risks-and-edge-cases"
        },
        {
          "id": "path-filter",
          "name": "A path filter on the push",
          "verdict": "declined",
          "why": "A change to the Kotlin sources changes the API reference too, so the site is built again after every merge.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-pages-workflow"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`.github/workflows/pages.yml` runs on each push to `main` and on demand.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "The workflow holds `contents: read`, and its deploy job alone holds `pages: write` and `id-token: write`.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "Deployments queue in the group `pages` and never cancel one another.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "The build job renders the aggregate with `./gradlew dokkaGeneratePublicationHtml` on JDK 21 and keeps no checkout credentials.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "The assembly copies `website/` without its README to the site's root, `docs/brand/` to `assets/brand/` and `build/dokka/html` to `api/`, and adds `.nojekyll`.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "The site is uploaded with its hidden files, so `.nojekyll` ships.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "Its five actions are pinned to release commits: the three of `ci.yml` and the two Pages actions at their newest release.",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          }
        ],
        "defense": "Two jobs keep the permission to deploy away from Gradle: one builds the site and may only read, the other deploys it and runs nothing else. The model is KotlinBottools' workflow, which already runs this way. Its two extra actions are held to a pinned release from the first day, by the test that reads every workflow.",
        "steps": [
          {
            "id": "workflow-yml",
            "what": "Write the workflow: its triggers, permissions and queue, the build job with its assembly step, and the deploy job.",
            "files": [
              ".github/workflows/pages.yml"
            ],
            "check": "the assembly step, run in a scratch copy, makes the whole site",
            "link": "plan.md#62-githubworkflowspagesyml"
          },
          {
            "id": "workflow-test",
            "what": "Write the test that holds the workflow to its contract.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt"
            ],
            "check": "`PagesWorkflowGatingTest` and `WorkflowsGatingTest` pass",
            "link": "plan.md#64-the-pages-workflow-test"
          }
        ],
        "tests": [
          "gating — `PagesWorkflowGatingTest`, new: nine tests of the workflow's text",
          "gating — `WorkflowsGatingTest`, unchanged: its two rules on every workflow's actions now read `pages.yml` too"
        ],
        "risks": [
          "The first hosted run comes after the merge, since no pull request runs the workflow; a fault it shows takes a change of its own.",
          "The workflow is tested as text, so a mistake only GitHub finds shows on that first run.",
          "Nothing moves or watches the pinned actions; they are moved by hand."
        ],
        "source": "plan.md §5.2, §6.2, §6.4",
        "link": "plan.md#52-the-pages-workflow"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          ".github/workflows/pages.yml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt"
        ],
        "statements": [
          {
            "text": "Set `pages.yml` to run on each push to `main` and on demand, and on nothing else.",
            "state": "as-planned"
          },
          {
            "text": "Gave the workflow `contents: read`, and its deploy job alone `pages: write` and `id-token: write`.",
            "state": "as-planned"
          },
          {
            "text": "Put the deployments in the group `pages`, where a later one waits for the one in flight and cancels nothing.",
            "state": "as-planned"
          },
          {
            "text": "Rendered the aggregate in the build job with `./gradlew dokkaGeneratePublicationHtml` on JDK 21, from a checkout that keeps no credentials.",
            "state": "as-planned"
          },
          {
            "text": "Wrote the assembly as one step: `website/` without its README at the root, `docs/brand/` under `assets/brand/`, `build/dokka/html` as `api/`, and `.nojekyll`. Before it copies the reference, the step also checks that each module with public API has its pages there.",
            "state": "amended",
            "ref": "plan.md#52-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#52-the-pages-workflow",
              "heading": "5.2 The Pages workflow",
              "paragraph": "`pages.yml` is the whole workflow, in R-104's shape. Two jobs:",
              "hash": "6f382b0ff9af"
            }
          },
          {
            "text": "Uploaded the site with its hidden files included, so `.nojekyll` is part of it.",
            "state": "as-planned"
          },
          {
            "text": "Pinned the five actions to release commits: the three `ci.yml` uses, and the upload and deploy actions at v5.0.1. The test that reads every workflow's pins passes with the new file.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The assembly step has a second check: it also fails, naming the module, when a module of the API reference whose API dump lists a declaration has no pages in the rendered output.",
            "why": "The step looked for the reference's index page alone, so a reference without a module's pages would have been published, and the landing page's link to that module would have been dead.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#52-the-pages-workflow"
          }
        ]
      }
    },
    {
      "id": "api-reference",
      "group": "Code",
      "name": "The API reference at `/api/`",
      "system": "project-site",
      "where": ".github/workflows/pages.yml",
      "gap": {
        "kind": "missing",
        "summary": "The aggregated API reference is rendered and then thrown away. A CI job runs Dokka on every push to prove that it passes, and nothing serves or keeps the pages.",
        "evidence": [
          "`.github/workflows/ci.yml:52-65` — the job `API docs (Dokka)` ends with the Gradle command and uploads nothing",
          "`build.gradle.kts:16-21` — the four modules of the aggregate, ready to be served",
          "`README.md:381-385` — the pages are written into `build/dokka/html` on the reader's own machine, with pages for three of the four modules",
          "#1's `consequences.md:173` — the first release takes the site with the API reference at `/api/` from this unit"
        ],
        "source": "../architecture.md §6.11",
        "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
      },
      "options": [
        {
          "id": "root-aggregate",
          "name": "The root project's Dokka aggregate, published at `/api/`",
          "verdict": "accepted",
          "summary": "The site takes the aggregate as the root project renders it and changes nothing in it.",
          "why": "The aggregate already has each published module with an API reference and the organization's theme; it stays the root project's.",
          "source": "../architecture.md §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The site serves the root Dokka aggregate, unchanged, at `/api/`.",
            "ref": "plan.md#53-the-api-reference-at-api",
            "excerpt": {
              "ref": "plan.md#53-the-api-reference-at-api",
              "heading": "5.3 The API reference at `/api/`",
              "paragraph": "The site serves the root aggregate, unchanged, at `/api/`. `build/dokka/html` is copied whole to `_site/api`, so:",
              "hash": "6dda9eacafc9"
            }
          },
          {
            "text": "`/api/build-base/`, `/api/build-publishing/` and `/api/markers-core/` hold each module's own pages.",
            "ref": "plan.md#53-the-api-reference-at-api",
            "excerpt": {
              "ref": "plan.md#53-the-api-reference-at-api",
              "heading": "5.3 The API reference at `/api/`",
              "paragraph": "The site serves the root aggregate, unchanged, at `/api/`. `build/dokka/html` is copied whole to `_site/api`, so:",
              "hash": "6dda9eacafc9"
            }
          },
          {
            "text": "`/api/build-jvm-library/` is an empty folder that nothing links.",
            "ref": "plan.md#53-the-api-reference-at-api",
            "excerpt": {
              "ref": "plan.md#53-the-api-reference-at-api",
              "heading": "5.3 The API reference at `/api/`",
              "paragraph": "The site serves the root aggregate, unchanged, at `/api/`. `build/dokka/html` is copied whole to `_site/api`, so:",
              "hash": "6dda9eacafc9"
            }
          },
          {
            "text": "No Dokka configuration changes.",
            "ref": "plan.md#53-the-api-reference-at-api",
            "excerpt": {
              "ref": "plan.md#53-the-api-reference-at-api",
              "heading": "5.3 The API reference at `/api/`",
              "paragraph": "The site serves the root aggregate, unchanged, at `/api/`. `build/dokka/html` is copied whole to `_site/api`, so:",
              "hash": "6dda9eacafc9"
            }
          }
        ],
        "defense": "The root project already renders the reference with the organization's theme, and CI already checks that it renders. The site copies that output whole, so there is one reference and nothing about it to keep in two places. Three of its four modules have pages; the fourth has no public API.",
        "steps": [
          {
            "id": "workflow-yml",
            "what": "Render the aggregate in the build job, and copy it to `api/` in the assembly step.",
            "files": [
              ".github/workflows/pages.yml"
            ],
            "check": "the assembled copy holds the index and the pages of the three modules",
            "link": "plan.md#53-the-api-reference-at-api"
          }
        ],
        "tests": [
          "gating — `PagesWorkflowGatingTest`, new: the one Gradle command, and the copy to `api/` after the check that the output exists",
          "gating — `ProjectSiteGatingTest`, new: the landing page links the three modules with pages and no other"
        ],
        "risks": [
          "`/` and `/api/` become addresses that other sites link, so moving either later breaks those links.",
          "The empty folder of `build-jvm-library` answers with a not-found page; nothing links it."
        ],
        "source": "plan.md §5.3",
        "link": "plan.md#53-the-api-reference-at-api"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          ".github/workflows/pages.yml"
        ],
        "statements": [
          {
            "text": "Copied `build/dokka/html` whole to `api/` in the assembly step. The step, run in a scratch copy on the rendered reference, made the site with the reference in place.",
            "state": "as-planned"
          },
          {
            "text": "Rendered pages for `build-base`, `build-publishing` and `markers-core`, each in its own folder with an index.",
            "state": "as-planned"
          },
          {
            "text": "Left the folder of `build-jvm-library` empty, as Dokka writes it; no page links it, and the links test refuses such a link.",
            "state": "as-planned"
          },
          {
            "text": "Changed nothing in the root script's Dokka block, in `docs/dokka/styles/` or in `docs/brand/`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "site-checks",
      "group": "Tests",
      "name": "The site's checks",
      "system": "project-site",
      "where": ".github/workflows/pages.yml",
      "gap": {
        "kind": "risk",
        "summary": "Nothing would notice a site published without its API reference. No check looks for the rendered pages, and the workflow tests read `ci.yml` alone, but for two rules on every workflow's actions.",
        "evidence": [
          "#13, its acceptance criteria — the site's checks pass, among them the check that the aggregated Dokka output exists",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt:39` — the triggers, commands and permissions are read from `ci.yml`",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt:47-49` — only the pinned actions and the `setup-gradle` release are read from every workflow file",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt:21` — the branding files have a test, and no page has one"
        ],
        "source": "../architecture.md §6.11, §11 unit 11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "output-exists",
          "name": "A check that the aggregated Dokka output exists",
          "verdict": "accepted",
          "summary": "The site's build fails when the rendered reference is missing. The parent's design names this check alone; which others the site gets is this unit's to plan.",
          "why": "Without it, a site with no API reference would deploy and look like a success.",
          "source": "../architecture.md §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        },
        {
          "id": "fallback-search",
          "name": "A search for the reference when it is not at its one path",
          "verdict": "declined",
          "why": "A moved output has to fail the build of the site, not publish a site with no API reference.",
          "source": "plan.md §5.2, §6.2",
          "link": "plan.md#52-the-pages-workflow"
        },
        {
          "id": "listed-modules",
          "name": "A list, in the test, of the modules that have API pages",
          "verdict": "declined",
          "why": "It would be a second list to keep. The test reads the aggregate's members from the root script and their public API from the dumps.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-sites-checks"
        },
        {
          "id": "accessibility-on-check",
          "name": "The accessibility test among the tests `./gradlew build` runs",
          "verdict": "declined",
          "why": "Accessibility belongs to the nonfunctional set, which is off `check` in every module.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-sites-checks"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The assembly step fails with an error annotation when `build/dokka/html/index.html` is missing, with no fallback search.",
            "ref": "plan.md#54-the-sites-checks",
            "excerpt": {
              "ref": "plan.md#54-the-sites-checks",
              "heading": "5.4 The site's checks",
              "paragraph": "The site has six checks. The first is the workflow's own; the other five are tests of `build-logic`, none of which starts a build. Four read the repository's files through `readRepositoryFile`, and the integration test also runs the workflow's assembly script; the deterministic test reads nothing.",
              "hash": "7c7a75a229e2"
            }
          },
          {
            "text": "`PagesWorkflowGatingTest` holds the workflow's triggers, permissions, concurrency, command, JDK, assembly, upload and deploy job.",
            "ref": "plan.md#64-the-pages-workflow-test",
            "excerpt": {
              "ref": "plan.md#64-the-pages-workflow-test",
              "heading": "6.4 The Pages workflow test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt` (new), a class of its own: `WorkflowsGatingTest` reads `ci.yml` as its `ci` and its KDoc is about that file; its pin and `setup-gradle` tests already read `pages.yml`, so its KDoc stays true (\"in every workflow file\").",
              "hash": "4f3cb6b427a3"
            }
          },
          {
            "text": "`ProjectSiteGatingTest` holds that every link and source of the pages names something the published site holds.",
            "ref": "plan.md#67-the-links-test",
            "excerpt": {
              "ref": "plan.md#67-the-links-test",
              "heading": "6.7 The links test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt` (new).",
              "hash": "5523cd1a51d4"
            }
          },
          {
            "text": "`ProjectSiteGatingTest` holds that the landing page links the API reference of exactly the modules that render pages.",
            "ref": "plan.md#67-the-links-test",
            "excerpt": {
              "ref": "plan.md#67-the-links-test",
              "heading": "6.7 The links test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt` (new).",
              "hash": "5523cd1a51d4"
            }
          },
          {
            "text": "`ProjectSiteGatingTest` holds that the landing page names no version.",
            "ref": "plan.md#67-the-links-test",
            "excerpt": {
              "ref": "plan.md#67-the-links-test",
              "heading": "6.7 The links test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt` (new).",
              "hash": "5523cd1a51d4"
            }
          },
          {
            "text": "`website/` and the four API dumps are inputs of `build-logic`'s test tasks.",
            "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
            "excerpt": {
              "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
              "heading": "6.5 `build-logic/build.gradle.kts` and the root script",
              "paragraph": "One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.",
              "hash": "30a014012388"
            }
          },
          {
            "text": "`ProjectSiteAccessibilityNonFunctionalTest` holds each page's language, one `<main>`, a heading, image `alt` texts, button names and `aria-controls` targets.",
            "ref": "plan.md#68-the-accessibility-test",
            "excerpt": {
              "ref": "plan.md#68-the-accessibility-test",
              "heading": "6.8 The accessibility test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt` (new), modelled on KotlinBottools' test of that name without its link checks, which are the gating test above.",
              "hash": "507e3b1bec35"
            }
          },
          {
            "text": "`build-logic` gains a nonfunctional set with its `nonfunctionalTest` task, off `check` and not selected by `test`.",
            "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
            "excerpt": {
              "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
              "heading": "6.5 `build-logic/build.gradle.kts` and the root script",
              "paragraph": "One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.",
              "hash": "30a014012388"
            }
          },
          {
            "text": "The root `nonfunctionalTest` depends on `build-logic`'s, so the CI job of that set runs the accessibility test.",
            "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
            "excerpt": {
              "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
              "heading": "6.5 `build-logic/build.gradle.kts` and the root script",
              "paragraph": "One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.",
              "hash": "30a014012388"
            }
          },
          {
            "text": "`ci.yml` is not changed.",
            "ref": "plan.md#54-the-sites-checks",
            "excerpt": {
              "ref": "plan.md#54-the-sites-checks",
              "heading": "5.4 The site's checks",
              "paragraph": "The site has six checks. The first is the workflow's own; the other five are tests of `build-logic`, none of which starts a build. Four read the repository's files through `readRepositoryFile`, and the integration test also runs the workflow's assembly script; the deterministic test reads nothing.",
              "hash": "7c7a75a229e2"
            }
          }
        ],
        "defense": "The parent's design names one check, that the rendered reference exists. Three tests join it, because a wrong permission, a dead link or an unnamed button would otherwise be found only on the live site. All three read files and start no build, so they cost seconds. The accessibility test runs in the CI job that already exists for its set, so `ci.yml` stays as it is.",
        "steps": [
          {
            "id": "checks-support",
            "what": "Write the support file through which both page tests read the pages.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ProjectSitePages.kt"
            ],
            "check": "both page tests compile against it",
            "link": "plan.md#63-build-logic-test-support"
          },
          {
            "id": "checks-wiring",
            "what": "Register the nonfunctional set, declare the site and the API dumps as inputs, and add the root's dependency.",
            "files": [
              "build-logic/build.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "a dry run of the root `nonfunctionalTest` lists `build-logic`'s",
            "link": "plan.md#65-build-logicbuildgradlekts-and-the-root-script"
          },
          {
            "id": "checks-links",
            "what": "Write the test of the pages' links, version and address.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest` passes",
            "link": "plan.md#67-the-links-test"
          },
          {
            "id": "checks-accessibility",
            "what": "Write the test of the pages' accessibility basics.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :build-logic:nonfunctionalTest` passes",
            "link": "plan.md#68-the-accessibility-test"
          },
          {
            "id": "checks-existing",
            "what": "Change the two tests that read the set folders and the root script, and the support file's text on which tasks set its property.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt"
            ],
            "check": "`./gradlew :build-logic:check` passes",
            "link": "plan.md#66-the-two-existing-tests-that-change"
          },
          {
            "id": "verify-failure",
            "what": "Run the assembly without the rendered reference, in a scratch copy.",
            "files": [
              ".github/workflows/pages.yml"
            ],
            "check": "it stops with the error line and exit code 1, and writes no `api/`",
            "link": "plan.md#92-runs-r-1025"
          }
        ],
        "tests": [
          "gating — `PagesWorkflowGatingTest`, new: nine tests",
          "gating — `ProjectSiteGatingTest`, new: seven tests",
          "gating — `ConventionIdsGatingTest`, changed: a fourth set folder, which `test` leaves out",
          "gating — `RootBuildFilesGatingTest`, changed: the root `nonfunctionalTest` depends on `build-logic`'s",
          "nonfunctional — `ProjectSiteAccessibilityNonFunctionalTest`, new: five tests"
        ],
        "risks": [
          "The links test takes a module to have API pages exactly when its API dump lists something; a module that breaks that rule would pass with a dead link.",
          "`apiDump` and these tests in one run read the dumps in no set order. Gradle 9.8 reports such a run, and Gradle 10 fails it.",
          "`test-harness`'s samples copy the edited script to a place with no site and no dumps; the verification shows whether they still build.",
          "The accessibility test holds the basics only: not contrast, focus order or what a screen reader reads."
        ],
        "source": "plan.md §5.4, §6.3–§6.8",
        "link": "plan.md#54-the-sites-checks"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          ".github/workflows/pages.yml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteSecurityNonFunctionalTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ProjectSitePages.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "build-logic/build.gradle.kts",
          "build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PagesAssemblyIntegrationTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ProjectSitePagesDeterministicTest.kt"
        ],
        "changes": [
          {
            "what": "The KDoc of `projectSitePages()`, `ProjectSiteGatingTest` and `ProjectSiteAccessibilityNonFunctionalTest` names the pages as the `.html` files of `website/`, where the plan writes them as a glob.",
            "why": "Kotlin nests block comments, so the `/*` inside the glob opens a comment that the KDoc's end does not close, and the three files would not compile. The meaning is the same.",
            "when": "Stage 3, the site's checks and their wiring",
            "ref": "plan.md#63-build-logic-test-support",
            "link": null
          },
          {
            "what": "The page tests read an attribute in every form HTML allows: its name in any case and whole, white space around the `=`, and its value in either kind of quotes or in none.",
            "why": "The plan's reading knew double quotes alone, so a broken link written in another form passed the links test.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#63-build-logic-test-support",
            "link": null
          },
          {
            "what": "`ProjectSiteGatingTest` checks more targets and has four more tests: the addresses in meta tags are the site's own, each page loads the stylesheet and the landing page the script, the elements the script looks up are on the page, and the canonical link and `og:url` are the site's address.",
            "why": "The planned tests let such a broken page through.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#67-the-links-test"
          },
          {
            "what": "`PagesWorkflowGatingTest` reads the `on:` block to the next top-level key, and looks for `persist-credentials: false` in the checkout step itself.",
            "why": "The planned test missed a trigger written after a blank line, and accepted the setting anywhere in the build job.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#64-the-pages-workflow-test"
          },
          {
            "what": "`ProjectSiteAccessibilityNonFunctionalTest` reads names more strictly and has two more tests: a viewport that leaves zoom on, and the stylesheet's rule that keeps the menu button on a phone's screen.",
            "why": "The planned test accepted a button named only by hidden text, by an entity such as `&nbsp;` or by an element that is not on the page, and an image with no `alt` of its own.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#68-the-accessibility-test"
          },
          {
            "what": "`ProjectSiteSecurityNonFunctionalTest` is new: no page loads a script, a stylesheet or a preloaded module from another origin, and no style imports one.",
            "why": "The plan has no check of where the pages load their code and styles from.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "The plan leaves out a test that runs the page's script, `site.js`: its menu and theme buttons are checked by hand.",
            "why": "Such a test needs a JavaScript engine and a DOM, which the tests of `build-logic` do not have, for a script copied from the organization's shared template.",
            "when": "Resolution of Quality Review 1, the plan's further tests",
            "ref": "plan.md#4-non-goals",
            "link": "plan.md#93-what-cannot-be-automated"
          },
          {
            "what": "The plan leaves out a crawl of the API reference's own pages and links.",
            "why": "They are Dokka's output, copied as it is.",
            "when": "Resolution of Quality Review 1, the plan's further tests",
            "ref": "plan.md#93-what-cannot-be-automated"
          },
          {
            "what": "`PagesAssemblyIntegrationTest` is new: four tests run the assembly script with bash, as the build job does, on copies of the repository's files and a stand-in for the reference. It stands in a new integration set of `build-logic`, off `check`, which the root `integrationTest` reaches. Its tests run on Linux alone and are skipped elsewhere.",
            "why": "The script was only read by a test, for chosen lines and their order, and no test ran it.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#610-the-assembly-test",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "`PagesWorkflowGatingTest` holds the assembly script line for line, where it held chosen lines and their order.",
            "why": "A line added to the script could pass unseen, even by a test that runs it.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#64-the-pages-workflow-test",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "`ProjectSitePagesDeterministicTest` is new: seven tables of inputs and outputs for the readers of attributes and tags and for the link rules, which moved from the links test into the shared support file.",
            "why": "A reader that misses a form, or a rule that accepts too much, would let a broken page through while the tests still pass on today's pages.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#611-the-tables-of-the-sites-helpers",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "In `ProjectSitePagesDeterministicTest`, the stand-in for the site's files also holds the two paths with a `..` segment that the table expects to stay out of the site.",
            "why": "Without them the two lines would pass because the file is absent, and not through the rule that refuses a `..` segment.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#611-the-tables-of-the-sites-helpers"
          },
          {
            "what": "`ProjectSiteAccessibilityNonFunctionalTest` reads a page's language from the `lang` attribute alone; `xml:lang` or `data-lang` no longer counts.",
            "why": "A page that declared its language only by one of those names passed the test.",
            "when": "Quality Review 2 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#68-the-accessibility-test"
          },
          {
            "what": "`ProjectSiteSecurityNonFunctionalTest` has four tests, up from two: it also refuses a frame, an embedded object or a base address from another origin, and any `url(...)` in the site's styles that names one, a `data:` URL aside.",
            "why": "The first version read scripts, linked styles and style imports alone, so a page could still embed something, or be styled by something, from another origin.",
            "when": "Quality Review 2 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "`ProjectSiteSecurityNonFunctionalTest` also reads a style import whose quoted address follows `@import` with no space.",
            "why": "CSS allows that form, and an import from another origin written so passed the test.",
            "when": "Quality Review 3 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#54-the-sites-checks"
          },
          {
            "what": "`ProjectSiteSecurityNonFunctionalTest` also reads a style import whose quoted address starts with a space. The forms it does not read are recorded as a known limit: a comment between `@import` and its address, quotes written as character references, and CSS escapes.",
            "why": "An import from another origin written with that space passed the test. The test reads by pattern, to find a load added by mistake and not one written to get past it.",
            "when": "Quality Review 4 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#54-the-sites-checks"
          }
        ],
        "statements": [
          {
            "text": "Made the assembly step stop with an error annotation and exit code 1 when `build/dokka/html/index.html` is missing, and also when a module with public API has no pages. Both were seen in a scratch copy on the rendered reference. `PagesAssemblyIntegrationTest` holds both on Linux; its four tests are skipped on Windows and first run in the pull request's CI.",
            "state": "amended",
            "ref": "plan.md#610-the-assembly-test",
            "excerpt": {
              "ref": "plan.md#610-the-assembly-test",
              "heading": "6.10 The assembly test",
              "paragraph": "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PagesAssemblyIntegrationTest.kt` (new), the first class of `build-logic`'s integration set. It reads the script out of `pages.yml` as the runner receives it, the step's literal block without its ten spaces of indentation, and runs it as the runner runs a step that names no shell on Linux, `bash -e <file>` (2.3), in a temporary copy of the files the script reads. The stand-in reference has the shape of the real render: an index page, a navigation page and a stylesheet, a folder of pages for each module that renders …",
              "hash": "609205fa38cb"
            }
          },
          {
            "text": "Wrote `PagesWorkflowGatingTest` with nine tests, which read `pages.yml` for each of these and for the comment that names the Pages source. It holds the assembly script line for line, reads the whole `on:` block, and has the build job's one checkout step be the step that keeps no credentials.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Wrote `ProjectSiteGatingTest` with eleven tests, four more than planned. One holds every relative link and source, each `srcset` entry, each link to the site's own address and each address in a meta tag to a file of the published site, in the exact case of its name. The readers and link rules it uses have tables of their own in `ProjectSitePagesDeterministicTest`, seven tests.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Took the modules from the root script and their pages from their API dumps, so the test keeps no list of its own; the landing page links those three and no other.",
            "state": "as-planned"
          },
          {
            "text": "Refused a version number and the word `SNAPSHOT` on the landing page, its inline icons left out of the reading.",
            "state": "as-planned"
          },
          {
            "text": "Declared `website/` and the four dumps as inputs of `gatingTest`, `integrationTest`, `nonfunctionalTest` and `test`. The sample builds of `test-harness`, which copy the script to a place with neither, still pass.",
            "state": "amended",
            "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
            "excerpt": {
              "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
              "heading": "6.5 `build-logic/build.gradle.kts` and the root script",
              "paragraph": "One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.",
              "hash": "30a014012388"
            }
          },
          {
            "text": "Wrote `ProjectSiteAccessibilityNonFunctionalTest` with seven tests: five for these basics, the language and the one `<main>` together, and two for a viewport that leaves zoom on and a menu button that stays on a phone's screen. The language has to stand in the `lang` attribute itself, and a button's name has to be text a screen reader reads.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Registered `nonfunctionalTest` in `build-logic`, off `check`, and an `integrationTest` beside it for the assembly test; `ConventionIdsGatingTest` holds that `test` selects neither set. The nonfunctional set also has `ProjectSiteSecurityNonFunctionalTest`: its four tests refuse a script, a stylesheet, a frame, an embedded object or a base address from another origin, and any such address in the site's styles.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Made the root `nonfunctionalTest` depend on `build-logic`'s, and the root `integrationTest` on `build-logic`'s too. A dry run lists both beside the modules' own, and `RootBuildFilesGatingTest` holds the two dependencies.",
            "state": "amended",
            "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
            "excerpt": {
              "ref": "plan.md#65-build-logicbuildgradlekts-and-the-root-script",
              "heading": "6.5 `build-logic/build.gradle.kts` and the root script",
              "paragraph": "One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.",
              "hash": "30a014012388"
            }
          },
          {
            "text": "Left `ci.yml` as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README, the CHANGELOG and CONTRIBUTING",
      "system": "project-site",
      "where": "README.md, CHANGELOG.md, CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "The documents know no site. The README sends a reader to a local build for the API reference, the framework line's CHANGELOG has no entry for the site, and `CONTRIBUTING.md` describes `ci.yml` as the one workflow.",
        "evidence": [
          "`README.md:381-385` — the API reference, as a command to run",
          "`CHANGELOG.md:9` — the `Unreleased` section of the framework line",
          "`CONTRIBUTING.md:44-54` — the workflow and its jobs",
          "#1's `architecture.md:1000-1002` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "The unit's part in the README and its entry in the CHANGELOG",
          "verdict": "accepted",
          "summary": "Where the site and its API reference are, and an entry under `## [Unreleased]` in the root CHANGELOG.",
          "why": "What lands on the default branch is described where a reader looks first.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the project site, between Continuous integration and Documentation.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "The README's Building, Testing and Continuous integration sections each gain a sentence on the site or its checks.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "CONTRIBUTING's commands table gains `./gradlew :build-logic:nonfunctionalTest`.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "CONTRIBUTING's account of the root's set tasks names the root `nonfunctionalTest`'s dependency on `build-logic`'s.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "CONTRIBUTING's Continuous integration section names the Pages source beside the ruleset.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "CONTRIBUTING gains a section on what a change to the site has to keep.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "The root CHANGELOG gains one entry under Unreleased, Added.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "Section 9 of the acceptance tests' consequences reads \"Assumption 13 is false\", one word removed.",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          }
        ],
        "defense": "The README says where the site is and why it may not be live yet. `CONTRIBUTING.md` says what a change to the site or to a module has to keep, and corrects its account of the root's test tasks, which the new dependency would make untrue.",
        "steps": [
          {
            "id": "readme",
            "what": "Write the README's section on the site, and its sentences in the three sections before it.",
            "files": [
              "README.md"
            ],
            "check": "the section names the Pages source, its command and what happens until it is set",
            "link": "plan.md#69-prose"
          },
          {
            "id": "contributing",
            "what": "Write the command row, the paragraph on the root's tasks, the Pages source and the section on the site.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the section says that `apiDump` runs on its own, before the build",
            "link": "plan.md#69-prose"
          },
          {
            "id": "changelog",
            "what": "Write the one entry under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "it is the last entry under `### Added`",
            "link": "plan.md#69-prose"
          },
          {
            "id": "correction",
            "what": "Remove the one word from the acceptance tests' consequences.",
            "files": [
              "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md"
            ],
            "check": "nothing else in that file changes",
            "link": "plan.md#69-prose"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §5.5, §6.9, §8",
        "link": "plan.md#69-prose"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "README.md",
          "CONTRIBUTING.md",
          "CHANGELOG.md",
          "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md"
        ],
        "statements": [
          {
            "text": "Added \"The project site\" to the README, between Continuous integration and Documentation: what `website/` holds, how `pages.yml` publishes it, and the command that sets the Pages source.",
            "state": "as-planned"
          },
          {
            "text": "Added to the README's Building section that the site serves the API reference at `/api/`, to Testing that `./gradlew integrationTest` and `./gradlew nonfunctionalTest` also run `build-logic`'s sets of those names, and to Continuous integration the second workflow.",
            "state": "amended",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "Added `./gradlew :build-logic:integrationTest` and `./gradlew :build-logic:nonfunctionalTest` to CONTRIBUTING's commands table, after `:build-logic:check`.",
            "state": "amended",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "Rewrote CONTRIBUTING's paragraph on the root's set tasks: they run no test of their own, and the root `integrationTest` and `nonfunctionalTest` depend on `build-logic`'s.",
            "state": "amended",
            "ref": "plan.md#69-prose",
            "excerpt": {
              "ref": "plan.md#69-prose",
              "heading": "6.9 Prose",
              "paragraph": "`README.md`.",
              "hash": "6e4f29871728"
            }
          },
          {
            "text": "Added the Pages source, with its command, to CONTRIBUTING's Continuous integration section, after the contract names the ruleset requires.",
            "state": "as-planned"
          },
          {
            "text": "Added \"The project site\" to CONTRIBUTING: the assets, the page without a version number, a module that joins the API reference, the workflow's contract, the site's tests, the page script that is checked by hand, a local assembly and the Pages source.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Added one entry on the project site to the root CHANGELOG, last under Unreleased, Added. It names `build-logic`'s two new test sets and the security test.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The stylesheet has a rule for narrow screens (section 6.1, where `website/assets/styles.css` differs from KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule: the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and at 320px. …",
              "hash": "d4dc0ba8f96f"
            }
          },
          {
            "text": "Removed the stray \"a\" from section 9 of the acceptance tests' `consequences.md`, and changed nothing else there.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The README, CONTRIBUTING and the CHANGELOG also describe `build-logic`'s integration set, the test that runs the assembly script and the tables of the site's helpers.",
            "why": "The plan's further tests added them after the documents were written.",
            "when": "Quality Review 1 fixes",
            "ref": "plan.md#69-prose"
          },
          {
            "what": "CONTRIBUTING, the CHANGELOG and `website/README.md` name `ProjectSiteSecurityNonFunctionalTest` beside the other tests of the site.",
            "why": "The plan's text for these documents leaves it out.",
            "when": "Quality Review 1 fixes",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#69-prose"
          }
        ]
      }
    },
    {
      "id": "pages-source",
      "group": "Left for later",
      "name": "The repository's Pages source",
      "system": "project-site",
      "gap": {
        "kind": "missing",
        "summary": "GitHub Pages is not switched on for the repository. The source of a Pages site is a repository setting that no file in the tree can set, and until it is set the site is not deployed.",
        "evidence": [
          "The repository's settings on GitHub, read on 2026-12-22 — GitHub Pages is not enabled",
          "#1's `consequences.md:64-66` — the Pages source is set by hand, and this unit names it",
          "#1's `architecture.md:1064-1065` — among the settings outside the tree"
        ],
        "source": "../architecture.md §12",
        "link": "../architecture.md#12-risks-at-the-systems-level"
      },
      "options": [
        {
          "id": "named-setting",
          "name": "Named here as a setting to apply, and set by hand",
          "verdict": "accepted",
          "summary": "The unit says which setting the site needs, GitHub Actions as the Pages source; applying it is a step outside the change.",
          "why": "It belongs to the repository on GitHub and not to its files.",
          "source": "../architecture.md §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        },
        {
          "id": "set-by-the-change",
          "name": "The change applies the setting itself",
          "verdict": "declined",
          "why": "It is a setting of the repository on GitHub, which its owner sets; the change runs no command that writes one.",
          "source": "plan.md §4, §5.6",
          "link": "plan.md#56-the-pages-source"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The change sets no repository setting: the Pages source is set to GitHub Actions by hand, outside the tree.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Applying the Pages source, or any other repository setting, and any `gh api -X POST`. The change names the setting; the repository's owner sets it (5.6). · `ci.yml`, the root Dokka aggregate and its theme, `docs/brand/`, `docs/dokka/styles/`, `gradle.properties`. F3 (the root block of a multi-module library) and F9 (the organization's theme shipped with the framework) stay as the architecture has them: the theme files stay at R-104's paths and nothing here moves them. · A release workflow, install instructions, a version number on the page. The page is the pre-release page; the first release …",
              "hash": "9ecc171e265e"
            }
          },
          {
            "text": "The setting's command and its read-back are named in the workflow's header and in the repository's documents.",
            "ref": "plan.md#56-the-pages-source",
            "excerpt": {
              "ref": "plan.md#56-the-pages-source",
              "heading": "5.6 The Pages source",
              "paragraph": "The Pages source is a repository setting, set by hand, outside the tree, and not by this change. This change runs no `gh api -X POST` and edits no repository setting. It names the setting:",
              "hash": "8dfc6d20395d"
            }
          }
        ],
        "defense": "No file in the tree can switch GitHub Pages on. The setting can be applied before the merge or after it: before, the merge's own run deploys the site; after, the next push or a run on demand does. Until then nothing waits on it, because the workflow is not a required check.",
        "steps": [],
        "tests": [
          "gating — `PagesWorkflowGatingTest`, new: the workflow's header names the setting and its command"
        ],
        "risks": [
          "Until the setting is applied, every push to `main` shows a failed deploy job and publishes nothing.",
          "No test reads the setting; a read-only command shows it."
        ],
        "source": "plan.md §4, §5.6",
        "link": "plan.md#56-the-pages-source"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The change set no repository setting. The Pages source was not set at the merge, so the merge's own run built the site and its deploy job failed: nothing is published until the setting is applied by hand.",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, but the action pins, which stay a known gap (section 8).",
              "hash": "07a9adb04eaf"
            }
          },
          {
            "state": "as-planned",
            "text": "Named the setting with its command in the header of `pages.yml`, which `PagesWorkflowGatingTest` holds, and in the README, CONTRIBUTING and `website/README.md`; the read-back command is in CONTRIBUTING.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The acceptance criteria of [#13][i13], in their order.",
              "hash": "71a17977faa5"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The repository gets a public website and publishes no artifact: a landing page at `/` and the API reference at `/api/`, live from the first deployment after the Pages source is set by hand. A library that uses the framework sees no difference. In the repository, `build-logic` gains an integration and a nonfunctional test set and each push to `main` runs a second workflow. The first release replaces the page's pre-release status, in five elements.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the site is a website, not a published module"
    },
    "downstream": [
      {
        "who": "Readers of the project site",
        "kind": "consumer",
        "system": "project-site",
        "effect": "additive",
        "summary": "The landing page says what the framework is, that it is pre-release, and what its five modules hold. `/api/` serves the API reference, with pages for `build-base`, `build-publishing` and `markers-core`. Both are live once the Pages source is set and the site is deployed.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone pushing to `main`",
        "kind": "operator",
        "system": "project-site",
        "effect": "additive",
        "summary": "A push also runs `pages.yml`, which builds and deploys the site. Until the Pages source is set, its deploy job fails and nothing is published. It is not a required check, and no pull request runs it.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "Anyone building the repository",
        "kind": "operator",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`./gradlew build` also runs the two new gating tests and the tables of the site's helpers. `./gradlew integrationTest` and `./gradlew nonfunctionalTest`, and the CI jobs of those sets, also run `build-logic`'s sets of those names, which start no nested build and take seconds. The assembly test needs Linux and is skipped elsewhere. `./gradlew :build-logic:integrationTest` and `./gradlew :build-logic:nonfunctionalTest` are new.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-logic`",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Its build script registers two more set tasks, `integrationTest` and `nonfunctionalTest`, both off `check`, and its tests also read `website/` and four API dumps. No convention, helper or task type changes. `test-harness`'s nested-build tests take the script as an input, so they run again once.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "project-site",
        "effect": "additive",
        "summary": "It takes a site that is already in place. The page names no version, so the move to `1.0.0` leaves only its pre-release status to replace, and the workflow, the address and the links stay as they are.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A library that uses the framework",
        "system": null,
        "need": "none",
        "summary": "Nothing to change: no published artifact differs.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The repository's owner",
        "system": "project-site",
        "need": "required",
        "summary": "The Pages source has to be set to GitHub Actions once, by hand. It was not set at the merge, so the merge's own deployment failed and the site is not published; once it is set, the next push to `main` or a run on demand deploys the site.",
        "link": "consequences.md#7-follow-ups-this-unit-leaves"
      },
      {
        "who": "#14, the first release",
        "system": "project-site",
        "need": "required",
        "summary": "It replaces the pre-release status in the page's five elements, and in the maintainers' notes that name them.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A change that gives a module public API, or adds one to the API reference (#15, #16, #18)",
        "system": "project-site",
        "need": "required",
        "summary": "It adds the module's link to the page and its API dump to the inputs of `build-logic`'s tests. The links test fails until both are there.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "A change that moves the organization's Dokka theme (#22)",
        "system": "project-site",
        "need": "required",
        "summary": "The workflow copies `docs/brand/`, and the tests read it, so a move of those files moves both.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "A Gradle upgrade past 9.7.1",
        "system": "repository-build",
        "need": "required",
        "summary": "`apiDump` and `build-logic`'s tests have to stay in separate runs, or the links test has to learn in another way which modules have pages: Gradle 9.8 reports one run of both, and Gradle 10 fails it.",
        "link": "consequences.md#7-follow-ups-this-unit-leaves"
      },
      {
        "who": "A change to the organization's shared site template",
        "system": "project-site",
        "need": "required",
        "summary": "It reaches this site's copy of the assets by hand, and keeps the stylesheet's rule for narrow screens and the script's comments, which are this copy's own.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "The addresses `/` and `/api/` of the project site",
        "system": "project-site",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "Other sites link them from the first deployment on, so a later move breaks those links. The plan states no stability tier for them.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "what": "`./gradlew integrationTest`, and the CI job of that set, also run `build-logic`'s new integration set, and `./gradlew build` the tables of the site's helpers. The plan had `build-logic`'s nonfunctional set alone join the root's set tasks.",
        "why": "The plan's further tests, decided after Quality Review 1, added a test that runs the workflow's assembly script.",
        "when": "Quality Review 1 fixes",
        "ref": "consequences.md#2-blast-radius-in-this-repository",
        "entry": "downstream.2",
        "system": "repository-build"
      },
      {
        "what": "`build-logic`'s build script registers two more set tasks, where the plan had one.",
        "why": "The plan's further tests, decided after Quality Review 1, added a test that runs the workflow's assembly script.",
        "when": "Quality Review 1 fixes",
        "ref": "consequences.md#2-blast-radius-in-this-repository",
        "entry": "downstream.3",
        "system": "repository-build"
      },
      {
        "entry": "adaptation.6",
        "system": "project-site",
        "what": "The site's copy of the shared assets has a rule and comments of its own, which a later change to the template has to keep.",
        "why": "The plan had the copies differ from the template in their first line alone. The repository's long name pushed the menu button off a phone's screen, and the script's comments document it.",
        "when": "#13 landing",
        "ref": "final-implementation.md#deviations"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "07b4680",
        "merge": "fe0c1e2",
        "from": "git"
      },
      "dumps": [
        {
          "path": "build-base/api/build-base.api",
          "module": "build-base",
          "changed": false,
          "before": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "after": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "build-jvm-library/api/build-jvm-library.api",
          "module": "build-jvm-library",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "build-publishing/api/build-publishing.api",
          "module": "build-publishing",
          "changed": false,
          "before": {
            "lines": 62,
            "classes": 10,
            "members": 32
          },
          "after": {
            "lines": 62,
            "classes": 10,
            "members": 32
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "markers-core/api/markers-core.api",
          "module": "markers-core",
          "changed": false,
          "before": {
            "lines": 3,
            "classes": 1,
            "members": 0
          },
          "after": {
            "lines": 3,
            "classes": 1,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-23T13:40:48Z",
    "added": [
      {
        "class": "PagesWorkflowGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt",
        "tests": 9,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "pages-workflow",
          "api-reference",
          "site-checks",
          "pages-source"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "ProjectSiteGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt",
        "tests": 11,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "site-checks",
          "landing-page"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt",
        "tests": 7,
        "stage": "Quality Review 2 fixes",
        "rows": [
          "site-checks",
          "landing-page"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-23T13:40:48Z"
        }
      },
      {
        "class": "ProjectSiteSecurityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteSecurityNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "site-checks"
        ],
        "stage": "Quality Review 4 fixes",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-23T13:40:48Z"
        }
      },
      {
        "class": "PagesAssemblyIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PagesAssemblyIntegrationTest.kt",
        "tests": 4,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "site-checks",
          "pages-workflow",
          "api-reference"
        ],
        "result": {
          "state": "skipped",
          "passed": 0,
          "failed": 0,
          "skipped": 4,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "ProjectSitePagesDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ProjectSitePagesDeterministicTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "site-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      }
    ],
    "amended": [
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
        "tests": 5,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "site-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 20,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "site-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-logic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "CommonCheckConventionComponentTest",
        "module": "build-logic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "MarkersLineConventionComponentTest",
        "module": "build-logic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "tests": 27,
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestEnvironmentComponentTest",
        "module": "build-logic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "SigningDecisionDeterministicTest",
        "module": "build-logic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-logic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      },
      {
        "class": "TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-23T13:24:22Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "acceptance-tests": {
          "gating": 2,
          "e2e": 9,
          "nonfunctional": 1
        },
        "build-base": {
          "gating": 5,
          "component": 6,
          "integration": 7,
          "deterministic": 1
        },
        "build-catalog": {
          "gating": 5
        },
        "build-jvm-library": {
          "gating": 3,
          "component": 4,
          "integration": 5,
          "deterministic": 2
        },
        "build-publishing": {
          "gating": 9,
          "component": 16,
          "integration": 16,
          "deterministic": 11
        },
        "markers-core": {
          "gating": 2,
          "component": 1,
          "e2e": 1
        },
        "test-harness": {
          "gating": 3,
          "component": 14,
          "integration": 6,
          "deterministic": 13,
          "nonfunctional": 10
        }
      }
    }
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-23",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 6,
        "title": "The base plugin",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 7,
        "title": "The JVM library plugin",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 8,
        "title": "The publishing plugin: publication and API documentation",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 9,
        "title": "The published-output checks",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 10,
        "title": "The published version catalog",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 11,
        "title": "The markers module",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 12,
        "title": "The acceptance tests",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
  },
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html",
    "8": "../8-publishing-plugin/dashboard.html",
    "9": "../9-published-output-checks/dashboard.html",
    "10": "../10-published-version-catalog/dashboard.html",
    "11": "../11-markers/dashboard.html",
    "12": "../12-acceptance-tests/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "project-site": "../../../dashboards/project-site/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html",
      "continuous-integration": "../../../dashboards/continuous-integration/index.html"
    }
  }
}
);
