/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 1,
  "slug": "1-jvm-build-framework",
  "folder": "docs/plans/1-jvm-build-framework",
  "kind": "tracking",
  "title": "JVM build framework",
  "issueTitle": "JVM build framework: convention plugins, version catalog and the organization's markers",
  "function": "Every library in the organization builds its own Gradle build-logic: KotlinBottools, WebTools and MyGameTools each carry their own library and publishing convention plugins, and KotlinBottools and WebTools each carry their own Java-floor scan, so the organization's build policy is implemented again in each repository. This work makes this repository the organization's build framework for JVM libraries, published on Maven Central under `io.github.spartanlaboratories` and applied by a library at a pinned version: a base convention plugin (the Java floor, the toolchain, detekt and the named test sets), a JVM library plugin on it (Kotlin/JVM, explicit API mode, the binary-compatibility check), a publishing plugin (Dokka and its javadoc jar, the sources jar, signing, the POM and the Maven Central publication), a published version catalog, and a module of the organization's markers such as `@SupportedExtension`, made generic from KotlinBottools' `build-logic`. A tracking issue: its architecture decides its units; the multiplatform plugin and moving each library onto the framework follow in issues of their own.",
  "status": "building",
  "sized": "2026-12-06T17:42:56Z",
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-1-jvm-build-framework",
  "baseline": {
    "ref": "main",
    "sha": "5227d773615548941deb432a02527befcbfd74a7",
    "date": "2026-12-06"
  },
  "asBuilt": null,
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
    },
    {
      "slug": "base-plugin",
      "name": "Base plugin",
      "slot": 3,
      "top": "Base plugin",
      "status": "built",
      "board": null
    },
    {
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "built",
      "board": null
    },
    {
      "slug": "publishing-plugin",
      "name": "Publishing plugin",
      "slot": 5,
      "top": "Publishing plugin",
      "status": "built",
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
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-06T23:41:43Z",
    "updated": "2026-12-14T17:43:48Z",
    "detail": "5 of 12 units landed; #8 in progress; #9 up next.",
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
    "current": [
      "publishing-plugin.built"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "First release: when does it go out, at what version, and in which stability tier are the plugin ids, settings and task names?",
        "options": [
          "Nothing released until every unit has landed; the last unit releases the plugins with the catalog, and the markers, at 1.0.0 together; ids, settings and task names Stable Core from 1.0.0",
          "Each unit released as it lands, on a 0.N.0 line; 1.0.0 once a first library has adopted the framework",
          "As the first, but the first release is 0.1.0, promoted to 1.0.0 after the first library adopts it",
          "The markers released at 1.0.0 as soon as their unit lands; the plugin line as in the first"
        ],
        "answer": "Nothing is released until every unit has landed; then 1.0.0 on both version lines, the plugin ids, settings and task names Stable Core.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "Does the framework fix the Kotlin Gradle plugin version a library builds with?",
        "options": [
          "The plugins carry Kotlin Gradle plugin 2.5.0; a library's Kotlin moves only with the framework",
          "The plugins compile against it without carrying it; each library picks a version within a stated, tested range"
        ],
        "answer": "The plugins carry Kotlin Gradle plugin 2.5.0.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What Kotlin language and API version do the plugins set by default?",
        "options": [
          "2.5, which a library may override",
          "The oldest language version the compiler supports",
          "No default; each library states it"
        ],
        "answer": "2.5 by default.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "Does an umbrella module bundle the plugins?",
        "options": [
          "No umbrella; the catalog lists the plugins at the release version",
          "An umbrella plugin that applies the JVM library and publishing plugins, as a fourth plugin module"
        ],
        "answer": "No umbrella for now; one later, once there is more for it to cover.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "Are this repository's own CI and project site units of this issue?",
        "options": [
          "Both are units of this issue",
          "The CI is a unit here; the site gets an issue of its own",
          "Both get issues of their own"
        ],
        "answer": "Both are units of this issue.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What is the code package of the plugins?",
        "options": [
          "com.spartanlabs.build",
          "io.github.spartanlaboratories.build"
        ],
        "answer": "com.spartanlabs.build",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What is the code package of the markers?",
        "options": [
          "com.spartanlabs.annotation",
          "io.github.spartanlaboratories.annotation",
          "Another name"
        ],
        "answer": "com.spartanlabs.annotation",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What are the plugin ids and artifact names?",
        "options": [
          "Ids io.github.spartanlaboratories.build.base, io.github.spartanlaboratories.build.jvm-library and io.github.spartanlaboratories.build.publishing; artifacts build-base, build-jvm-library, build-publishing, build-catalog and markers-core with markers-core-jvm",
          "Other names"
        ],
        "answer": "Ids io.github.spartanlaboratories.build.base, .build.jvm-library and .build.publishing.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What Java floor and toolchain does a library get when it sets none?",
        "options": [
          "Floor 21, toolchain 21",
          "Floor 11, toolchain 21",
          "No default; configuration fails until the library states its floor"
        ],
        "answer": "Floor 11, toolchain 21.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "What detekt rules does a library get by default?",
        "options": [
          "detekt's defaults, plus the library's own detekt.yml when it has one",
          "detekt's defaults with SuspendFunSwallowedCancellation active as every library's baseline, the library's own file layered on top"
        ],
        "answer": "detekt's defaults with SuspendFunSwallowedCancellation active, as every library's baseline.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "Where do KotlinBottools' own checks go: the logging-backend check and the umbrella-jar checks?",
        "options": [
          "The logging-backend check becomes a framework check, on by default; the umbrella-jar checks stay in KotlinBottools",
          "Both stay in KotlinBottools",
          "Both become framework checks, off by default",
          "The logging-backend check moves to the framework, off by default; the umbrella-jar checks stay"
        ],
        "answer": "Both move into the framework: the logging-backend check on by default, the umbrella-jar checks off.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      },
      {
        "text": "Do the working assumptions stand: Maven Central only; Gradle 9.7.1 and later 9.x; the catalog holding only the versions the conventions use; the markers' first release holding @SupportedExtension alone; a library's own values as settings; the release-metadata check in the publishing plugin; the framework built with its own plugins from source?",
        "options": [
          "They stand",
          "Some change"
        ],
        "answer": "They stand.",
        "asked": "2026-12-06T18:04:04Z",
        "answered": "2026-12-06T18:19:13Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [
      {
        "text": "The release-metadata check named its release-tag property per library instead of one generic name for every library",
        "raised": "check/accept",
        "ref": "architecture.md#66-the-published-output-checks-build-publishing",
        "shownOpen": "2026-12-06T19:58:17Z",
        "resolved": "2026-12-06T19:58:25Z"
      },
      {
        "text": "The adoption verdicts left out SpartanGraphics' build logic and MyGameServer's publication",
        "raised": "check/accept",
        "ref": "architecture.md#85-spartangraphics-its-build-logic-in-progress",
        "shownOpen": "2026-12-06T19:58:17Z",
        "resolved": "2026-12-06T19:58:25Z"
      },
      {
        "text": "No unit owned the failure on a build that mixes framework versions",
        "raised": "check/accept",
        "ref": "architecture.md#71-in-this-repository",
        "shownOpen": "2026-12-06T19:58:17Z",
        "resolved": "2026-12-06T19:58:25Z"
      },
      {
        "text": "This repository's published modules declared no coordinates for the organization's release process to recognise them",
        "raised": "check/accept",
        "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
        "shownOpen": "2026-12-06T19:58:17Z",
        "resolved": "2026-12-06T19:58:25Z"
      }
    ],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-06T23:13:46Z",
      "note": "final: filing done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-06T17:42:56Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-06T17:42:56Z",
          "ended": "2026-12-06T18:04:04Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-06T17:42:56Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "First release: when does it go out, at what version, and in which stability tier are the plugin ids, settings and task names?",
              "options": [
                "Nothing released until every unit has landed; the last unit releases the plugins with the catalog, and the markers, at 1.0.0 together; ids, settings and task names Stable Core from 1.0.0",
                "Each unit released as it lands, on a 0.N.0 line; 1.0.0 once a first library has adopted the framework",
                "As the first, but the first release is 0.1.0, promoted to 1.0.0 after the first library adopts it",
                "The markers released at 1.0.0 as soon as their unit lands; the plugin line as in the first"
              ],
              "answer": "Nothing is released until every unit has landed; then 1.0.0 on both version lines, the plugin ids, settings and task names Stable Core.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Does the framework fix the Kotlin Gradle plugin version a library builds with?",
              "options": [
                "The plugins carry Kotlin Gradle plugin 2.5.0; a library's Kotlin moves only with the framework",
                "The plugins compile against it without carrying it; each library picks a version within a stated, tested range"
              ],
              "answer": "The plugins carry Kotlin Gradle plugin 2.5.0.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What Kotlin language and API version do the plugins set by default?",
              "options": [
                "2.5, which a library may override",
                "The oldest language version the compiler supports",
                "No default; each library states it"
              ],
              "answer": "2.5 by default.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Does an umbrella module bundle the plugins?",
              "options": [
                "No umbrella; the catalog lists the plugins at the release version",
                "An umbrella plugin that applies the JVM library and publishing plugins, as a fourth plugin module"
              ],
              "answer": "No umbrella for now; one later, once there is more for it to cover.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Are this repository's own CI and project site units of this issue?",
              "options": [
                "Both are units of this issue",
                "The CI is a unit here; the site gets an issue of its own",
                "Both get issues of their own"
              ],
              "answer": "Both are units of this issue.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What is the code package of the plugins?",
              "options": [
                "com.spartanlabs.build",
                "io.github.spartanlaboratories.build"
              ],
              "answer": "com.spartanlabs.build",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What is the code package of the markers?",
              "options": [
                "com.spartanlabs.annotation",
                "io.github.spartanlaboratories.annotation",
                "Another name"
              ],
              "answer": "com.spartanlabs.annotation",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What are the plugin ids and artifact names?",
              "options": [
                "Ids io.github.spartanlaboratories.build.base, io.github.spartanlaboratories.build.jvm-library and io.github.spartanlaboratories.build.publishing; artifacts build-base, build-jvm-library, build-publishing, build-catalog and markers-core with markers-core-jvm",
                "Other names"
              ],
              "answer": "Ids io.github.spartanlaboratories.build.base, .build.jvm-library and .build.publishing.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What Java floor and toolchain does a library get when it sets none?",
              "options": [
                "Floor 21, toolchain 21",
                "Floor 11, toolchain 21",
                "No default; configuration fails until the library states its floor"
              ],
              "answer": "Floor 11, toolchain 21.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What detekt rules does a library get by default?",
              "options": [
                "detekt's defaults, plus the library's own detekt.yml when it has one",
                "detekt's defaults with SuspendFunSwallowedCancellation active as every library's baseline, the library's own file layered on top"
              ],
              "answer": "detekt's defaults with SuspendFunSwallowedCancellation active, as every library's baseline.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Where do KotlinBottools' own checks go: the logging-backend check and the umbrella-jar checks?",
              "options": [
                "The logging-backend check becomes a framework check, on by default; the umbrella-jar checks stay in KotlinBottools",
                "Both stay in KotlinBottools",
                "Both become framework checks, off by default",
                "The logging-backend check moves to the framework, off by default; the umbrella-jar checks stay"
              ],
              "answer": "Both move into the framework: the logging-backend check on by default, the umbrella-jar checks off.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Do the working assumptions stand: Maven Central only; Gradle 9.7.1 and later 9.x; the catalog holding only the versions the conventions use; the markers' first release holding @SupportedExtension alone; a library's own values as settings; the release-metadata check in the publishing plugin; the framework built with its own plugins from source?",
              "options": [
                "They stand",
                "Some change"
              ],
              "answer": "They stand.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-06T18:19:13Z",
          "ended": "2026-12-06T18:22:08Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-06T18:19:13Z"
          },
          "detail": "Answered: nothing is released until every unit has landed, then 1.0.0 on both version lines, with the plugin ids, settings and task names Stable Core; the plugins carry Kotlin Gradle plugin 2.5.0, with language and API version 2.5 by default; no umbrella for now, one later once there is more for it to cover; this repository's CI and project site are units of this issue; the plugins' package is com.spartanlabs.build and the markers' com.spartanlabs.annotation, with plugin ids io.github.spartanlaboratories.build.base, .build.jvm-library and .build.publishing; a library that sets none gets Java floor 11 on toolchain 21, and detekt's defaults with SuspendFunSwallowedCancellation active as its baseline; the logging-backend and umbrella-jar checks both move into the framework, the logging-backend check on by default and the umbrella-jar checks off; the working assumptions stand.",
          "interview": [
            {
              "text": "First release: when does it go out, at what version, and in which stability tier are the plugin ids, settings and task names?",
              "options": [
                "Nothing released until every unit has landed; the last unit releases the plugins with the catalog, and the markers, at 1.0.0 together; ids, settings and task names Stable Core from 1.0.0",
                "Each unit released as it lands, on a 0.N.0 line; 1.0.0 once a first library has adopted the framework",
                "As the first, but the first release is 0.1.0, promoted to 1.0.0 after the first library adopts it",
                "The markers released at 1.0.0 as soon as their unit lands; the plugin line as in the first"
              ],
              "answer": "Nothing is released until every unit has landed; then 1.0.0 on both version lines, the plugin ids, settings and task names Stable Core.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Does the framework fix the Kotlin Gradle plugin version a library builds with?",
              "options": [
                "The plugins carry Kotlin Gradle plugin 2.5.0; a library's Kotlin moves only with the framework",
                "The plugins compile against it without carrying it; each library picks a version within a stated, tested range"
              ],
              "answer": "The plugins carry Kotlin Gradle plugin 2.5.0.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What Kotlin language and API version do the plugins set by default?",
              "options": [
                "2.5, which a library may override",
                "The oldest language version the compiler supports",
                "No default; each library states it"
              ],
              "answer": "2.5 by default.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Does an umbrella module bundle the plugins?",
              "options": [
                "No umbrella; the catalog lists the plugins at the release version",
                "An umbrella plugin that applies the JVM library and publishing plugins, as a fourth plugin module"
              ],
              "answer": "No umbrella for now; one later, once there is more for it to cover.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Are this repository's own CI and project site units of this issue?",
              "options": [
                "Both are units of this issue",
                "The CI is a unit here; the site gets an issue of its own",
                "Both get issues of their own"
              ],
              "answer": "Both are units of this issue.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What is the code package of the plugins?",
              "options": [
                "com.spartanlabs.build",
                "io.github.spartanlaboratories.build"
              ],
              "answer": "com.spartanlabs.build",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What is the code package of the markers?",
              "options": [
                "com.spartanlabs.annotation",
                "io.github.spartanlaboratories.annotation",
                "Another name"
              ],
              "answer": "com.spartanlabs.annotation",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What are the plugin ids and artifact names?",
              "options": [
                "Ids io.github.spartanlaboratories.build.base, io.github.spartanlaboratories.build.jvm-library and io.github.spartanlaboratories.build.publishing; artifacts build-base, build-jvm-library, build-publishing, build-catalog and markers-core with markers-core-jvm",
                "Other names"
              ],
              "answer": "Ids io.github.spartanlaboratories.build.base, .build.jvm-library and .build.publishing.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What Java floor and toolchain does a library get when it sets none?",
              "options": [
                "Floor 21, toolchain 21",
                "Floor 11, toolchain 21",
                "No default; configuration fails until the library states its floor"
              ],
              "answer": "Floor 11, toolchain 21.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "What detekt rules does a library get by default?",
              "options": [
                "detekt's defaults, plus the library's own detekt.yml when it has one",
                "detekt's defaults with SuspendFunSwallowedCancellation active as every library's baseline, the library's own file layered on top"
              ],
              "answer": "detekt's defaults with SuspendFunSwallowedCancellation active, as every library's baseline.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Where do KotlinBottools' own checks go: the logging-backend check and the umbrella-jar checks?",
              "options": [
                "The logging-backend check becomes a framework check, on by default; the umbrella-jar checks stay in KotlinBottools",
                "Both stay in KotlinBottools",
                "Both become framework checks, off by default",
                "The logging-backend check moves to the framework, off by default; the umbrella-jar checks stay"
              ],
              "answer": "Both move into the framework: the logging-backend check on by default, the umbrella-jar checks off.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            },
            {
              "text": "Do the working assumptions stand: Maven Central only; Gradle 9.7.1 and later 9.x; the catalog holding only the versions the conventions use; the markers' first release holding @SupportedExtension alone; a library's own values as settings; the release-metadata check in the publishing plugin; the framework built with its own plugins from source?",
              "options": [
                "They stand",
                "Some change"
              ],
              "answer": "They stand.",
              "asked": "2026-12-06T18:04:04Z",
              "answered": "2026-12-06T18:19:13Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-06T18:22:08Z",
          "ended": "2026-12-06T19:21:42Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-06T18:52:41Z"
          },
          "detail": "Research: verifying 10 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-06T18:22:08Z",
              "research": "2026-12-06T18:31:02Z",
              "verification": "2026-12-06T18:52:41Z",
              "complete": "2026-12-06T19:21:42Z"
            }
          },
          "questions": [
            {
              "question": "publishing-plugin-shape",
              "rows": [],
              "findings": "research/publishing-plugin-shape.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:38:16Z"
            },
            {
              "question": "plugin-implementation-and-compatibility",
              "rows": [],
              "findings": "research/plugin-implementation-and-compatibility.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:46:13Z"
            },
            {
              "question": "plugin-distribution-and-consumer-setup",
              "rows": [],
              "findings": "research/plugin-distribution-and-consumer-setup.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:33Z"
            },
            {
              "question": "settings-dsl-shape",
              "rows": [],
              "findings": "research/settings-dsl-shape.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:45Z"
            },
            {
              "question": "abi-validation-tool",
              "rows": [],
              "findings": "research/abi-validation-tool.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:39:13Z"
            },
            {
              "question": "detekt-version-and-baseline",
              "rows": [],
              "findings": "research/detekt-version-and-baseline.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:43:42Z"
            },
            {
              "question": "version-catalog-publication",
              "rows": [],
              "findings": "research/version-catalog-publication.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:38:29Z"
            },
            {
              "question": "markers-multiplatform-publication",
              "rows": [],
              "findings": "research/markers-multiplatform-publication.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:41:13Z"
            },
            {
              "question": "plugin-testing-harness",
              "rows": [],
              "findings": "research/plugin-testing-harness.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:11Z"
            },
            {
              "question": "codebase-blast-radius",
              "rows": [],
              "findings": "research/codebase-blast-radius.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:40:10Z"
            }
          ]
        },
        {
          "since": "2026-12-06T20:40:11Z",
          "ended": "2026-12-06T21:14:59Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-06T21:01:36Z"
          },
          "detail": "The load-bearing claims of the two follow-up findings, on Gradle's handling of a build's own released plugins and on how published plugin projects build themselves, are re-checked against their sources.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-06T18:22:08Z",
              "research": "2026-12-06T20:40:11Z",
              "verification": "2026-12-06T21:01:36Z",
              "complete": "2026-12-06T21:14:59Z"
            }
          },
          "questions": [
            {
              "question": "publishing-plugin-shape",
              "rows": [],
              "findings": "research/publishing-plugin-shape.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:38:16Z"
            },
            {
              "question": "plugin-implementation-and-compatibility",
              "rows": [],
              "findings": "research/plugin-implementation-and-compatibility.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:46:13Z"
            },
            {
              "question": "plugin-distribution-and-consumer-setup",
              "rows": [],
              "findings": "research/plugin-distribution-and-consumer-setup.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:33Z"
            },
            {
              "question": "settings-dsl-shape",
              "rows": [],
              "findings": "research/settings-dsl-shape.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:45Z"
            },
            {
              "question": "abi-validation-tool",
              "rows": [],
              "findings": "research/abi-validation-tool.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:39:13Z"
            },
            {
              "question": "detekt-version-and-baseline",
              "rows": [],
              "findings": "research/detekt-version-and-baseline.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:43:42Z"
            },
            {
              "question": "version-catalog-publication",
              "rows": [],
              "findings": "research/version-catalog-publication.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:38:29Z"
            },
            {
              "question": "markers-multiplatform-publication",
              "rows": [],
              "findings": "research/markers-multiplatform-publication.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:41:13Z"
            },
            {
              "question": "plugin-testing-harness",
              "rows": [],
              "findings": "research/plugin-testing-harness.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:44:11Z"
            },
            {
              "question": "codebase-blast-radius",
              "rows": [],
              "findings": "research/codebase-blast-radius.md",
              "state": "complete",
              "started": "2026-12-06T18:31:02Z",
              "returned": "2026-12-06T18:40:10Z"
            },
            {
              "question": "self-hosting-gradle-mechanics",
              "rows": [],
              "findings": "research/self-hosting-gradle-mechanics.md",
              "state": "complete",
              "started": "2026-12-06T20:40:11Z",
              "returned": "2026-12-06T20:57:38Z"
            },
            {
              "question": "self-hosting-prior-art",
              "rows": [],
              "findings": "research/self-hosting-prior-art.md",
              "state": "complete",
              "started": "2026-12-06T20:40:11Z",
              "returned": "2026-12-06T20:57:38Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-12-06T19:21:42Z",
          "ended": "2026-12-06T20:09:43Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-06T19:58:17Z"
          },
          "detail": "The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T19:21:42Z",
                "finished": "2026-12-06T19:40:38Z",
                "report": "The architecture is drafted: five published modules on two version lines, built by the repository's own included build logic, with the base plugin owning the settings root, detekt and the test sets, and the work cut into twelve units from the repository's own build to the first release."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-06T19:40:38Z",
                "finished": "2026-12-06T19:58:17Z",
                "report": "The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-06T19:58:17Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Which of the published version catalog's aliases and version entries are Stable Core?",
              "options": [
                "Every alias name, none renamed or removed before 2.0.0; the values are not promised and move with releases",
                "Only the three plugin aliases and the Kotlin and Dokka version entries; any other entry may be renamed or removed in a feature release",
                "No promise on any entry but the three plugin aliases"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "How is a framework release versioned when it moves a carried tool (detekt, Kotlin, Dokka or the binary-compatibility tool)?",
              "options": [
                "A feature release with a Changed entry naming the tool, both versions and what a library may see; a major release only for a change to the framework's own surface, a changed default included",
                "A major release whenever a library's check can fail after the move",
                "A feature release for detekt and Dokka; a major release for a Kotlin minor or a move of the binary-compatibility tool"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "What shape does the CHANGELOG take for the two version lines?",
              "options": [
                "Two files: the root CHANGELOG.md for the framework line and markers-core/CHANGELOG.md for the markers, the release process reading a module's own file",
                "One file with one section per release, the entries grouped by line",
                "One file, the markers' sections headed by their tag"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "Which modules does the publishing plugin accept at 1.0.0?",
              "options": [
                "A Kotlin/JVM module only, with one clear error on the others; support for the others arrives later, as an addition",
                "All three now: a Kotlin/JVM module, a Kotlin Multiplatform module and a Kotlin module with java-gradle-plugin"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "How do the plugins log?",
              "options": [
                "Through Gradle's logger, with R-30 gaining a sentence that build logic does",
                "Through kotlin-logging, on the slf4j binding Gradle supplies"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "What Kotlin language version do the markers compile at, staying readable by a Kotlin 2.2.0 compiler?",
              "options": [
                "Language and API version 2.3, standard library pinned at 2.3.0",
                "Language and API version 2.2, standard library pinned at 2.2.0, with a deprecation warning in the build"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "Are this repository's own modules built with the framework's plugins?",
              "options": [
                "No: the repository's own build-logic builds every module, and the plugins reach a build only in the tests",
                "The plugin modules move into an included build, and the markers apply the base and publishing plugins from it"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "Do the design's calls on the earlier answers stand: Stable Core task names limited to the framework's own tasks plus apiDump, apiCheck and dokkaGeneratePublicationHtml, with no promise on detekt's per-compilation task names; group and version kept as Gradle's own, every other library value a member of spartanBuild; the default language version kept at 2.5 through 1.x; the base plugin's target seam Experimental behind an opt-in marker; no Supported Extension surface at 1.0.0; report paths, failure texts and classes not promised; no collection setting with a default a library extends?",
              "options": [
                "They stand",
                "Some change"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "Is the design approved, with its twelve units as the sub-issues?",
              "options": [
                "Approved as proposed",
                "Approved with changes",
                "Reconsidered"
              ],
              "answer": null,
              "asked": "2026-12-06T20:09:43Z",
              "answered": "2026-12-06T20:33:22Z"
            },
            {
              "text": "A carried-tool move is versioned by its effect on the public surface: which surface, and what does a move with no effect on it get?",
              "options": [
                "The framework's own surface, as for any other change: major if it breaks any of it, feature if it adds to it, fix if it leaves it as it was",
                "The framework's own surface, but a move that leaves it as it was is still a feature release, never a fix, with a Changed entry naming the tool",
                "What a library publishes (its API and ABI, the standard-library version in its POM): major when that changes, feature otherwise"
              ],
              "answer": null,
              "asked": "2026-12-06T20:23:11Z",
              "answered": "2026-12-06T20:33:22Z"
            }
          ]
        },
        {
          "since": "2026-12-06T20:33:22Z",
          "ended": "2026-12-06T20:40:11Z",
          "endedBy": "research-started",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-06T20:33:22Z"
          },
          "detail": "Ruled: every alias of the catalog is Stable Core; a release that moves a carried tool is versioned as any other change, by its effect on the framework's own surface (a major release if it breaks it, a feature release if it adds to it, a fix release if it leaves it as it was); the CHANGELOG is two files, the root one for the framework line and markers-core/CHANGELOG.md for the markers; the publishing plugin accepts a Kotlin/JVM module only at 1.0.0; the plugins log through Gradle's logger; the markers compile at language and API version 2.3 with the standard library pinned at 2.3.0; the design's calls on the earlier answers stand. Still open: whether, once a stable release is on Maven Central, this repository's own build can use the latest release's plugins; that question goes back to the design, and the decision on the design and its units follows its answer.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T19:21:42Z",
                "finished": "2026-12-06T19:40:38Z",
                "report": "The architecture is drafted: five published modules on two version lines, built by the repository's own included build logic, with the base plugin owning the settings root, detekt and the test sets, and the work cut into twelve units from the repository's own build to the first release."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-06T19:40:38Z",
                "finished": "2026-12-06T19:58:17Z",
                "report": "The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-06T19:58:17Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-06T21:14:59Z",
          "ended": "2026-12-06T21:44:07Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-06T21:26:30Z"
          },
          "detail": "The design reads consistently with the six settled points folded in, and the wording of how a release is versioned and of the one open question, how this repository's own modules are built once a release is on Maven Central, was made plainer.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T19:21:42Z",
                "finished": "2026-12-06T19:40:38Z",
                "report": "The architecture is drafted: five published modules on two version lines, built by the repository's own included build logic, with the base plugin owning the settings root, detekt and the test sets, and the work cut into twelve units from the repository's own build to the first release."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-06T19:40:38Z",
                    "finished": "2026-12-06T19:58:17Z",
                    "report": "The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-06T21:21:17Z",
                "finished": "2026-12-06T21:26:30Z",
                "report": "The design reads consistently with the six settled points folded in, and the wording of how a release is versioned and of the one open question, how this repository's own modules are built once a release is on Maven Central, was made plainer.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "rounds": [
                  {
                    "started": "2026-12-06T19:58:17Z",
                    "finished": "2026-12-06T21:21:17Z",
                    "report": "Six of the design's considerations are now part of the design, among them how a release is versioned and the two CHANGELOG files, and the remaining one, how this repository's own modules are built once a release is on Maven Central, sets out five options."
                  }
                ],
                "started": "2026-12-06T21:26:30Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Once a release is on Maven Central, which of this repository's own modules does the latest release build? The first release is built by the repository's own build-logic either way.",
              "options": [
                "None: build-logic builds every module before and after the first release, and the framework's conventions run only on sample libraries in the tests",
                "The two unpublished Kotlin/JVM modules, test-harness and acceptance-tests, through the JVM library plugin; build-logic builds the rest",
                "Those two, and the three plugin modules' compile, analysis and test conventions; build-logic keeps the plugin modules' publication, java-gradle-plugin wiring and nested-build test support",
                "Every module, each kind once the framework supports it; build-logic shrinks to this repository's own pieces and the way back"
              ],
              "answer": null,
              "asked": "2026-12-06T21:44:07Z",
              "answered": "2026-12-06T21:56:20Z"
            },
            {
              "text": "If a release builds any of them, how is the latest release named?",
              "options": [
                "A static pin in the second catalog file, moved in a pull request after each release",
                "A dynamic version (latest.release or 1.+), so nothing moves after a release"
              ],
              "answer": null,
              "asked": "2026-12-06T21:44:07Z",
              "answered": "2026-12-06T21:56:20Z"
            },
            {
              "text": "Is the design approved, with its twelve units as the sub-issues?",
              "options": [
                "Approved as proposed",
                "Approved with changes",
                "Reconsidered"
              ],
              "answer": null,
              "asked": "2026-12-06T21:44:07Z",
              "answered": "2026-12-06T21:56:20Z"
            }
          ]
        },
        {
          "since": "2026-12-06T21:56:20Z",
          "ended": "2026-12-06T22:28:23Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-06T21:56:20Z"
          },
          "detail": "The design is approved as proposed, with its twelve units in landing order: the repository's own build, the TestKit harness, continuous integration, the base plugin, the JVM library plugin, the publishing plugin, the published-output checks, the published version catalog, the markers module, the acceptance tests, the project site and the first release.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T19:21:42Z",
                "finished": "2026-12-06T19:40:38Z",
                "report": "The architecture is drafted: five published modules on two version lines, built by the repository's own included build logic, with the base plugin owning the settings root, detekt and the test sets, and the work cut into twelve units from the repository's own build to the first release."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-06T19:40:38Z",
                    "finished": "2026-12-06T19:58:17Z",
                    "report": "The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-06T21:21:17Z",
                "finished": "2026-12-06T21:26:30Z",
                "report": "The design reads consistently with the six settled points folded in, and the wording of how a release is versioned and of the one open question, how this repository's own modules are built once a release is on Maven Central, was made plainer.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-06T19:58:17Z",
                    "finished": "2026-12-06T21:21:17Z",
                    "report": "Six of the design's considerations are now part of the design, among them how a release is versioned and the two CHANGELOG files, and the remaining one, how this repository's own modules are built once a release is on Maven Central, sets out five options."
                  }
                ],
                "started": "2026-12-06T21:26:30Z",
                "finished": "2026-12-06T21:56:20Z",
                "report": "The design is approved as proposed, with its twelve units in landing order: the repository's own build, the TestKit harness, continuous integration, the base plugin, the JVM library plugin, the publishing plugin, the published-output checks, the published version catalog, the markers module, the acceptance tests, the project site and the first release."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-06T21:56:20Z",
                "finished": "2026-12-06T22:28:23Z",
                "report": "The consequences of the design are written in consequences.md: the artifacts the first release publishes, what the twelve units add to this repository, each library's move onto the framework, what its consumers see, the changes to the organization's rules, what each unit gives the units after it, and the ten follow-ups it leaves."
              }
            ]
          }
        }
      ],
      "document": [
        {
          "since": "2026-12-06T22:28:23Z",
          "ended": "2026-12-06T23:04:08Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-06T23:01:54Z",
            "note": "3 of 3 tasks done"
          },
          "detail": "Document: 3 of 3 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-06T22:34:49Z",
                "finished": "2026-12-06T22:46:29Z",
                "report": "The design and its consequences document are confirmed final, with three statements of fact corrected (which libraries build with Gradle 9.7.1, and what the baseline holds) and two neighbouring KotlinBottools issues added to the consequences."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-06T22:46:29Z",
                "finished": "2026-12-06T22:59:24Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-06T22:59:24Z",
                "finished": "2026-12-06T23:01:54Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-06T23:04:08Z",
          "ended": "2026-12-06T23:04:27Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-06T23:04:08Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-06T23:04:27Z",
          "ended": "2026-12-06T23:13:41Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "landed",
            "at": "2026-12-06T23:05:06Z"
          },
          "detail": "The plan landed in PR #2; its units are filed next."
        }
      ],
      "sub-issues": [
        {
          "since": "2026-12-06T23:13:41Z",
          "ended": "2026-12-06T23:41:43Z",
          "endedBy": "sized",
          "to": "implementation",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-12-06T23:13:46Z",
            "note": "final: filing done"
          },
          "detail": "12 of 12 units filed as sub-issues; each unit's board appears when its run starts.",
          "units": {
            "done": 12,
            "total": 12
          }
        }
      ]
    },
    "next": "publication-checks",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 2,
      "merge": "94b440201a78ed71b0b494a1e8b4c3f5ac1b8d73"
    },
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-06T18:04:04Z",
        "ended": "2026-12-06T18:19:13Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-06T20:09:43Z",
        "ended": "2026-12-06T20:33:22Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-06T21:44:07Z",
        "ended": "2026-12-06T21:56:20Z",
        "by": "halted"
      }
    ],
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "Which of the published version catalog's aliases and version entries are Stable Core?",
        "options": [
          "Every alias name, none renamed or removed before 2.0.0; the values are not promised and move with releases",
          "Only the three plugin aliases and the Kotlin and Dokka version entries; any other entry may be renamed or removed in a feature release",
          "No promise on any entry but the three plugin aliases"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "How is a framework release versioned when it moves a carried tool (detekt, Kotlin, Dokka or the binary-compatibility tool)?",
        "options": [
          "A feature release with a Changed entry naming the tool, both versions and what a library may see; a major release only for a change to the framework's own surface, a changed default included",
          "A major release whenever a library's check can fail after the move",
          "A feature release for detekt and Dokka; a major release for a Kotlin minor or a move of the binary-compatibility tool"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "What shape does the CHANGELOG take for the two version lines?",
        "options": [
          "Two files: the root CHANGELOG.md for the framework line and markers-core/CHANGELOG.md for the markers, the release process reading a module's own file",
          "One file with one section per release, the entries grouped by line",
          "One file, the markers' sections headed by their tag"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "Which modules does the publishing plugin accept at 1.0.0?",
        "options": [
          "A Kotlin/JVM module only, with one clear error on the others; support for the others arrives later, as an addition",
          "All three now: a Kotlin/JVM module, a Kotlin Multiplatform module and a Kotlin module with java-gradle-plugin"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "How do the plugins log?",
        "options": [
          "Through Gradle's logger, with R-30 gaining a sentence that build logic does",
          "Through kotlin-logging, on the slf4j binding Gradle supplies"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "What Kotlin language version do the markers compile at, staying readable by a Kotlin 2.2.0 compiler?",
        "options": [
          "Language and API version 2.3, standard library pinned at 2.3.0",
          "Language and API version 2.2, standard library pinned at 2.2.0, with a deprecation warning in the build"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "Are this repository's own modules built with the framework's plugins?",
        "options": [
          "No: the repository's own build-logic builds every module, and the plugins reach a build only in the tests",
          "The plugin modules move into an included build, and the markers apply the base and publishing plugins from it"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "Do the design's calls on the earlier answers stand: Stable Core task names limited to the framework's own tasks plus apiDump, apiCheck and dokkaGeneratePublicationHtml, with no promise on detekt's per-compilation task names; group and version kept as Gradle's own, every other library value a member of spartanBuild; the default language version kept at 2.5 through 1.x; the base plugin's target seam Experimental behind an opt-in marker; no Supported Extension surface at 1.0.0; report paths, failure texts and classes not promised; no collection setting with a default a library extends?",
        "options": [
          "They stand",
          "Some change"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "Is the design approved, with its twelve units as the sub-issues?",
        "options": [
          "Approved as proposed",
          "Approved with changes",
          "Reconsidered"
        ],
        "answer": null,
        "asked": "2026-12-06T20:09:43Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "A carried-tool move is versioned by its effect on the public surface: which surface, and what does a move with no effect on it get?",
        "options": [
          "The framework's own surface, as for any other change: major if it breaks any of it, feature if it adds to it, fix if it leaves it as it was",
          "The framework's own surface, but a move that leaves it as it was is still a feature release, never a fix, with a Changed entry naming the tool",
          "What a library publishes (its API and ABI, the standard-library version in its POM): major when that changes, feature otherwise"
        ],
        "answer": null,
        "asked": "2026-12-06T20:23:11Z",
        "answered": "2026-12-06T20:33:22Z"
      },
      {
        "step": "architecture",
        "text": "Once a release is on Maven Central, which of this repository's own modules does the latest release build? The first release is built by the repository's own build-logic either way.",
        "options": [
          "None: build-logic builds every module before and after the first release, and the framework's conventions run only on sample libraries in the tests",
          "The two unpublished Kotlin/JVM modules, test-harness and acceptance-tests, through the JVM library plugin; build-logic builds the rest",
          "Those two, and the three plugin modules' compile, analysis and test conventions; build-logic keeps the plugin modules' publication, java-gradle-plugin wiring and nested-build test support",
          "Every module, each kind once the framework supports it; build-logic shrinks to this repository's own pieces and the way back"
        ],
        "answer": null,
        "asked": "2026-12-06T21:44:07Z",
        "answered": "2026-12-06T21:56:20Z"
      },
      {
        "step": "architecture",
        "text": "If a release builds any of them, how is the latest release named?",
        "options": [
          "A static pin in the second catalog file, moved in a pull request after each release",
          "A dynamic version (latest.release or 1.+), so nothing moves after a release"
        ],
        "answer": null,
        "asked": "2026-12-06T21:44:07Z",
        "answered": "2026-12-06T21:56:20Z"
      },
      {
        "step": "architecture",
        "text": "Is the design approved, with its twelve units as the sub-issues?",
        "options": [
          "Approved as proposed",
          "Approved with changes",
          "Reconsidered"
        ],
        "answer": null,
        "asked": "2026-12-06T21:44:07Z",
        "answered": "2026-12-06T21:56:20Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-06T22:34:49Z",
          "finished": "2026-12-06T22:46:29Z",
          "report": "The design and its consequences document are confirmed final, with three statements of fact corrected (which libraries build with Gradle 9.7.1, and what the baseline holds) and two neighbouring KotlinBottools issues added to the consequences."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-06T22:46:29Z",
          "finished": "2026-12-06T22:59:24Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-06T22:59:24Z",
          "finished": "2026-12-06T23:01:54Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-06",
      "ref": "research/README.md#verification-results",
      "note": "Twelve questions, verified in two rounds. The first ten's load-bearing claims (about 218) were re-checked at their sources: one does not hold (on Gradle 9.7.1, `add` on a collection property that holds only a convention drops the convention), and nine hold with a correction that matters, among them detekt 2.0.0-alpha.7's class-file version. Questions 11 and 12, asked during the architecture, ask whether this repository can be built with its own released plugins; their 48 claims hold, five with a correction or a qualifier. Their answer: the repository's own build logic builds the first release and every module kind the releases do not support, and after it the latest release can build the modules of the kinds it supports, at a static pin moved after each release. The summary ends with nine gaps the architecture has to close. The units, with their gaps, come with the architecture."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "architecture.md#11-decomposition",
      "note": "The design of the framework's five published modules on two version lines, the alternatives weighed (§10) and its twelve units in landing order (§11), each a sub-issue filed after the plan lands."
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-06",
      "ref": "architecture.md",
      "note": "The architecture final: twelve units in landing order, each with its scope and blockers (§11), every open point of the research settled, and how this repository's own modules are built after the first release ruled (§5, follow-up F10). Its consequences are in consequences.md."
    }
  ],
  "trail": [
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Answers to the planning questions on the framework's first release, Kotlin version, scope, names, defaults and the checks it takes over.)"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research started: `publishing-plugin-shape`, `plugin-implementation-and-compatibility`, `plugin-distribution-and-consumer-setup`, `settings-dsl-shape`, `abi-validation-tool`, `detekt-version-and-baseline`, `version-catalog-publication`, `markers-multiplatform-publication`, `plugin-testing-harness`, `codebase-blast-radius`"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `publishing-plugin-shape`",
      "ref": "research/publishing-plugin-shape.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `version-catalog-publication`",
      "ref": "research/version-catalog-publication.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `abi-validation-tool`",
      "ref": "research/abi-validation-tool.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `codebase-blast-radius`",
      "ref": "research/codebase-blast-radius.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `markers-multiplatform-publication`",
      "ref": "research/markers-multiplatform-publication.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `detekt-version-and-baseline`",
      "ref": "research/detekt-version-and-baseline.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `plugin-testing-harness`",
      "ref": "research/plugin-testing-harness.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `plugin-distribution-and-consumer-setup`",
      "ref": "research/plugin-distribution-and-consumer-setup.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `settings-dsl-shape`",
      "ref": "research/settings-dsl-shape.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `plugin-implementation-and-compatibility`",
      "ref": "research/plugin-implementation-and-compatibility.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Verification started: 10 findings"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The architecture is drafted: five published modules on two version lines, built by the repository's own included build logic, with the base plugin owning the settings root, detekt and the test sets, and the work cut into twelve units from the repository's own build to the first release."
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design passed its check once amended in place: the release tag is read from one generic property, SpartanGraphics and MyGameServer have adoption verdicts, the one-version failure, this repository's own coordinates and the README snippet test have owning units, and a seventh consideration asks whether this repository's own modules are built with the framework's plugins."
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Open point resolved: The release-metadata check named its release-tag property per library instead of one generic name for every library",
      "ref": "architecture.md#66-the-published-output-checks-build-publishing"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Open point resolved: The adoption verdicts left out SpartanGraphics' build logic and MyGameServer's publication",
      "ref": "architecture.md#85-spartangraphics-its-build-logic-in-progress"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Open point resolved: No unit owned the failure on a build that mixes framework versions",
      "ref": "architecture.md#71-in-this-repository"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Open point resolved: This repository's published modules declared no coordinates for the organization's release process to recognise them",
      "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Rulings on the design's seven considerations, a confirmation of the calls it makes on the earlier answers, and a decision on the design and its twelve units.)"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research started: `self-hosting-gradle-mechanics`, `self-hosting-prior-art`"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `self-hosting-prior-art`",
      "ref": "research/self-hosting-prior-art.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `self-hosting-gradle-mechanics`",
      "ref": "research/self-hosting-gradle-mechanics.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Verification started: 2 findings"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research verified again, questions 11 and 12; the architecture continues",
      "ref": "research/README.md#questions-11-and-12"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: check/accept, round 2 · report: done — Six of the design's considerations are now part of the design, among them how a release is versioned and the two CHANGELOG files, and the remaining one, how this repository's own modules are built once a release is on Maven Central, sets out five options."
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: report, round 2 · check/accept: accepted — The design reads consistently with the six settled points folded in, and the wording of how a release is versioned and of the one open question, how this repository's own modules are built once a release is on Maven Central, was made plainer."
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (A ruling on how this repository's own modules are built once a release is on Maven Central, and a decision on the design and its twelve units.)"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Planning branch `docs/issue-1-jvm-build-framework` confirmed"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "The plan landed in PR #2, merge 94b4402",
      "ref": "PR #2"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "12 of 12 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "12 of 12 units filed as sub-issues; filing done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "#3 started"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "#3 landed"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "#4 started"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#4 landed"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#5 started"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#5 landed"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#6 started"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#6 landed"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#7 started"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "#7 landed"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "#8 started"
    }
  ],
  "rows": [
    {
      "id": "repository-build",
      "group": "Foundation",
      "name": "The repository's own build",
      "system": "repository-build",
      "where": "build-logic/, root scripts",
      "unit": {
        "n": 1,
        "slug": "repository-build",
        "blockedBy": [],
        "issue": 3,
        "board": "3-repository-build/dashboard.html",
        "folder": "3-repository-build/",
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-07"
        },
        "tests": {
          "updated": "2026-12-07T03:49:12Z",
          "added": [
            {
              "class": "CatalogsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
              "tests": 7,
              "stage": "helpers",
              "rows": [
                "catalogs",
                "build-logic"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "ConventionIdsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
              "tests": 5,
              "stage": "conventions",
              "rows": [
                "build-logic",
                "test-conventions"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 12,
              "stage": "helpers",
              "rows": [
                "wrapper",
                "settings-and-root",
                "version-lines",
                "dokka-aggregate",
                "build-logic"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "BrandingGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
              "tests": 4,
              "stage": "helpers",
              "rows": [
                "dokka-aggregate"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "KotlinJvmConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
              "tests": 4,
              "stage": "conventions",
              "rows": [
                "build-logic"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "PublicationConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
              "tests": 22,
              "stage": "conventions",
              "rows": [
                "published-module-convention"
              ],
              "result": {
                "state": "passed",
                "passed": 20,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "PluginModuleConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
              "tests": 10,
              "stage": "conventions",
              "rows": [
                "plugin-module-convention"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "TestSetsConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
              "tests": 14,
              "stage": "conventions",
              "rows": [
                "test-conventions"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "NestedBuildTestsConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
              "tests": 5,
              "stage": "conventions",
              "rows": [
                "test-conventions"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "TestSetDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
              "tests": 6,
              "stage": "helpers",
              "rows": [
                "test-conventions"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "TestSetSelectionDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
              "tests": 4,
              "stage": "helpers",
              "rows": [
                "test-conventions"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "ConventionsApplyGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
              "tests": 3,
              "rows": [
                "build-logic",
                "plugin-module-convention",
                "published-module-convention",
                "test-conventions"
              ],
              "stage": "conventions",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "TestEnvironmentGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/TestEnvironmentGatingTest.kt",
              "tests": 2,
              "rows": [
                "build-logic"
              ],
              "stage": "helpers",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-07T03:46:38Z"
              }
            },
            {
              "class": "TestEnvironmentComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt",
              "tests": 2,
              "rows": [
                "build-logic"
              ],
              "stage": "helpers"
            }
          ],
          "amended": [],
          "relevant": [],
          "rowNames": {
            "wrapper": "The Gradle wrapper",
            "settings-and-root": "The settings and root scripts",
            "catalogs": "The two catalog files",
            "build-logic": "The included build logic, laid out by concern",
            "plugin-module-convention": "The convention for a plugin module",
            "published-module-convention": "The convention for a published module",
            "test-conventions": "The conventions for tests",
            "dokka-aggregate": "The root Dokka aggregate and the branding files",
            "version-lines": "The two version lines"
          }
        },
        "dump": {
          "merge": "bebeca7",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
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
        "landing": {
          "pr": 24,
          "merge": "bebeca74777aab6154a98a8f3538cf07c7affce2"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing is built at the baseline. The repository holds only a one-line `README.md`: no Gradle wrapper, settings, root script, version catalog, build logic, licence, `CONTRIBUTING.md` or `CHANGELOG.md`, and a build cannot apply the plugins it produces to its own modules, so the framework's modules need conventions of their own.",
        "evidence": [
          "`architecture.md` §2 — the baseline, `main` at `5227d77`, holds only a one-line `README.md`; nothing is built",
          "`architecture.md` §2 — a build cannot apply a plugin it produces to its own modules (`research/version-catalog-publication.md`, `research/plugin-testing-harness.md`)",
          "`architecture.md` §2 — published convention plugins are binary plugins; a precompiled script plugin's id is tied to its package and file name (`research/plugin-implementation-and-compatibility.md`)"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "own-build-logic",
          "name": "An included, unpublished `build-logic` builds every module of the first release, with the plugin modules as binary plugins (`java-gradle-plugin`, not `kotlin-dsl`)",
          "verdict": "accepted",
          "summary": "Precompiled script plugins in an included build, laid out by concern, configure the plugin modules, the catalog, the markers and the two test modules from one catalog file; the framework's plugins built from source reach a build only inside the tests.",
          "source": "architecture.md §5, §6.1",
          "link": "architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "plugins-in-included-build",
          "name": "The plugin modules in an included build, so the catalog and the markers apply the framework's plugins",
          "verdict": "declined",
          "why": "The plugin modules would still need conventions of their own, the catalog and the multiplatform markers are the two kinds of module the plugins do not support, a markers release would be built by unreleased plugin code, and a release could not name the plugin modules from the root build.",
          "wins": "If the plugins supported a Gradle plugin module, a catalog and a multiplatform module, and releases were cut per build.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "precompiled-script-plugins",
          "name": "Precompiled script plugins for the published plugins",
          "verdict": "declined",
          "why": "Gradle advises against publishing them, a script's id is tied to its package and file name, so the ids could not sit under `io.github.spartanlaboratories.build` with the code in `com.spartanlabs.build`, and every script would become a public plugin id. They stay the form of the unpublished `build-logic`.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An included, unpublished `build-logic` build of precompiled script plugins configures the plugin modules, the catalog, the markers and the two test modules.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "Its conventions are laid out by concern, as separate plugins for Kotlin/JVM, the test sets, nested-build tests and publication.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "The plugin modules build with the Kotlin Gradle plugin 2.5.0 and `java-gradle-plugin`, at language and API version 2.4, to Java 17 bytecode.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "Every published module declares its `coordinates(...)` at its version line's version and publishes to a file repository inside the build directory that the tests resolve from.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "The framework line and the markers line each have one version declaration, at `1.0.0-SNAPSHOT` until the first release.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "The root project holds the Dokka aggregate over the published Kotlin modules, with the organization's theme.",
            "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
            "excerpt": {
              "ref": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
              "heading": "6.1 The repository build (`build-logic/`, root scripts, the two catalog files)",
              "paragraph": "Responsibility: configure this repository's own modules, from one source of versions, without the framework's plugins.",
              "hash": "b71f3fd83281"
            }
          },
          {
            "text": "No included build carries the framework's coordinates, so no project takes the place of a released version.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs `build-logic`'s tests. See `3-repository-build/final-implementation.md`.",
              "hash": "49e35748024a"
            }
          }
        ],
        "defense": "One system, this repository's own build, and nothing published: it gives every later unit the wrapper, one source of versions and conventions to build on. The framework's plugins cannot build the modules that produce them, and the catalog and the markers are kinds no plugin supports, so the repository keeps conventions of its own; laid out by concern, they let the two test modules take theirs from a release later without a convention applied twice.",
        "steps": [],
        "tests": [],
        "leaves": [
          "The markers' conventions (unit 9)",
          "The workflows: CI (unit 3) and the site (unit 11); the branding files come here, since every module's Dokka configuration reads them",
          "Building the two test modules with a release (follow-up F10)"
        ],
        "risks": [
          "Two copies of the conventions: `build-logic` configures the framework's modules by hand and can drift from what the plugins give a library; the acceptance tests assert the published files, and the baseline file and the catalog are shared, not copied"
        ],
        "source": "architecture.md §5, §6.1, §11 unit 1",
        "link": "architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #24 as `bebeca7`: the repository's own build, with the Gradle 9.7.1 wrapper, the two catalog files, `build-logic` with its five conventions and 100 tests, both version lines at `1.0.0-SNAPSHOT` and the root Dokka aggregate. Nothing is published. The markers' conventions are left to #11, and building the two test modules with a release to #23."
      }
    },
    {
      "id": "test-harness",
      "group": "Foundation",
      "name": "The TestKit harness",
      "system": "test-harness",
      "where": "test-harness/",
      "unit": {
        "n": 2,
        "slug": "test-harness",
        "blockedBy": [
          3
        ],
        "issue": 4,
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-13"
        },
        "board": "4-test-harness/dashboard.html",
        "folder": "4-test-harness/",
        "tests": {
          "base": "main",
          "updated": "2026-12-09T00:35:44Z",
          "added": [
            {
              "class": "ProjectWorkspaceComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
              "tests": 22,
              "stage": "Quality Review 3 fixes",
              "rows": [
                "workspace-nested-build",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "NestedBuildComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
              "tests": 9,
              "stage": "coverage",
              "rows": [
                "workspace-nested-build",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestReportsComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
              "tests": 11,
              "stage": "coverage",
              "rows": [
                "report-readers",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ModuleMetadataComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
              "tests": 23,
              "stage": "coverage",
              "rows": [
                "report-readers",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 23,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "JarClassesComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
              "tests": 7,
              "stage": "coverage",
              "rows": [
                "report-readers",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PomFileComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
              "tests": 12,
              "stage": "coverage",
              "rows": [
                "report-readers",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ResolutionReportComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
              "tests": 10,
              "stage": "coverage",
              "rows": [
                "report-readers",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ThrowawayPgpKeyComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
              "tests": 9,
              "stage": "coverage",
              "rows": [
                "throwaway-key",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "NestedBuildSmokeIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt",
              "tests": 19,
              "stage": "coverage",
              "rows": [
                "smoke-test",
                "nested-jdk"
              ],
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "BuildLogicSourceComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
              "tests": 7,
              "stage": "coverage",
              "rows": [
                "convention-samples",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "KotlinModuleConventionsIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
              "tests": 5,
              "stage": "coverage",
              "rows": [
                "convention-samples"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PluginModuleConventionsIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
              "tests": 7,
              "stage": "coverage",
              "rows": [
                "convention-samples"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ConfigurationCacheNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
              "tests": 4,
              "stage": "conventions",
              "rows": [
                "convention-samples"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "LogbackProviderSessionListenerComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt",
              "tests": 6,
              "stage": "coverage",
              "rows": [
                "module",
                "component-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "BuildSupportGatingTest",
              "module": "test-harness",
              "testSet": "gating",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
              "tests": 12,
              "rows": [
                "component-tests",
                "module"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "LogbackProviderSessionListenerGatingTest",
              "module": "test-harness",
              "testSet": "gating",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt",
              "tests": 3,
              "rows": [
                "module",
                "component-tests"
              ],
              "stage": "sets",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestSetsGatingTest",
              "module": "test-harness",
              "testSet": "gating",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "component-tests",
                "module"
              ],
              "stage": "sets",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "KotlinTextDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinTextDeterministicTest.kt",
              "tests": 8,
              "rows": [
                "component-tests",
                "sample-project-plugin-source"
              ],
              "stage": "sets",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "FileRepositoryDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/FileRepositoryDeterministicTest.kt",
              "tests": 5,
              "rows": [
                "component-tests",
                "sample-project-plugin-source"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PluginSourceDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
              "tests": 14,
              "rows": [
                "component-tests",
                "sample-project-plugin-source"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "SampleProjectDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
              "tests": 42,
              "rows": [
                "component-tests",
                "sample-project-plugin-source"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 41,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "NestedBuildDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/NestedBuildDeterministicTest.kt",
              "tests": 3,
              "rows": [
                "component-tests",
                "workspace-nested-build"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ThrowawayPgpKeyDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ThrowawayPgpKeyDeterministicTest.kt",
              "tests": 2,
              "rows": [
                "component-tests",
                "throwaway-key"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ResolutionReportDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ResolutionReportDeterministicTest.kt",
              "tests": 5,
              "rows": [
                "component-tests",
                "report-readers"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ModuleMetadataDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ModuleMetadataDeterministicTest.kt",
              "tests": 4,
              "rows": [
                "component-tests",
                "report-readers"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PomFileDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PomFileDeterministicTest.kt",
              "tests": 1,
              "rows": [
                "component-tests",
                "report-readers"
              ],
              "stage": "sets",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "NestedBuildNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/NestedBuildNonFunctionalTest.kt",
              "tests": 6,
              "rows": [
                "workspace-nested-build",
                "module"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ThrowawayPgpKeyNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt",
              "tests": 3,
              "rows": [
                "throwaway-key"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PomFileNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PomFileNonFunctionalTest.kt",
              "tests": 1,
              "rows": [
                "report-readers"
              ],
              "stage": "sets",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestReportsNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/TestReportsNonFunctionalTest.kt",
              "tests": 2,
              "rows": [
                "report-readers"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "SampleProjectNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/SampleProjectNonFunctionalTest.kt",
              "tests": 4,
              "rows": [
                "sample-project-plugin-source"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "FileRepositoryComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/FileRepositoryComponentTest.kt",
              "tests": 3,
              "rows": [
                "sample-project-plugin-source",
                "component-tests"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PublishedFilesComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/PublishedFilesComponentTest.kt",
              "tests": 2,
              "rows": [
                "smoke-test",
                "component-tests",
                "convention-samples"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ConventionSamplesDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
              "tests": 5,
              "rows": [
                "component-tests",
                "convention-samples"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PublishedFilesDeterministicTest",
              "module": "test-harness",
              "testSet": "deterministic",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/harness/PublishedFilesDeterministicTest.kt",
              "tests": 2,
              "rows": [
                "component-tests",
                "smoke-test",
                "convention-samples"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PluginSourceNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PluginSourceNonFunctionalTest.kt",
              "tests": 2,
              "rows": [
                "sample-project-plugin-source"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ProjectWorkspaceNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt",
              "tests": 1,
              "rows": [
                "workspace-nested-build"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ResolutionReportNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ResolutionReportNonFunctionalTest.kt",
              "tests": 4,
              "rows": [
                "report-readers"
              ],
              "stage": "coverage",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "HarnessLogsComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/HarnessLogsComponentTest.kt",
              "tests": 6,
              "stage": "Quality Review 3 fixes",
              "rows": [
                "component-tests"
              ]
            }
          ],
          "amended": [
            {
              "class": "CatalogsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
              "tests": 7,
              "stage": "module",
              "rows": [
                "module"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PublicationConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
              "tests": 22,
              "stage": "wording",
              "rows": [
                "build-logic-wording"
              ],
              "result": {
                "state": "passed",
                "passed": 22,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 13,
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              },
              "rows": [
                "module"
              ],
              "stage": "Quality Review 1 fixes"
            }
          ],
          "relevant": [
            {
              "class": "KotlinJvmConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "NestedBuildTestsConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "PluginModuleConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestEnvironmentComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestSetsConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
              "tests": 14,
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestSetDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestSetSelectionDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "BrandingGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ConventionIdsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "ConventionsApplyGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            },
            {
              "class": "TestEnvironmentGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/TestEnvironmentGatingTest.kt",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-09T00:35:44Z"
              }
            }
          ],
          "rowNames": {
            "module": "The `test-harness` module",
            "workspace-nested-build": "The workspace and nested builds",
            "sample-project-plugin-source": "Sample projects and the plugin source",
            "nested-jdk": "The nested build's JDK 21",
            "report-readers": "The report readers",
            "throwaway-key": "The throwaway signing key",
            "build-logic-wording": "`build-logic`'s two wording fixes",
            "component-tests": "The harness's component tests",
            "smoke-test": "The nested-build smoke test",
            "convention-samples": "`build-logic`'s conventions under nested-build test"
          }
        },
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
        "dump": {
          "merge": "753b937",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 25,
          "merge": "753b9370250732a3316f1153dbadc8e8d2b3b354"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository has no way to run a plugin in a nested build. The harness that does it is split between two libraries' build logic tests, tied to each library, and TestKit's injected classpath alone cannot test how a library resolves the plugins.",
        "evidence": [
          "`KotlinBottools/build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/` — `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `TestReports`, `ModuleMetadata`, `JarClasses`",
          "`WebTools/build-logic/src/test/kotlin/com/spartanlabs/testing/support/webtools/buildlogic/` — `PomFile`, `ResolutionReport`, `ThrowawayPgpKey`",
          "`research/README.md` Summary, Testing the plugins — the injected classpath puts every plugin in one build-wide classloader scope"
        ],
        "source": "research/README.md",
        "link": "research/README.md#testing-the-plugins"
      },
      "options": [
        {
          "id": "generic-harness-two-sources",
          "name": "One unpublished module ports both libraries' harness classes, made generic, with a closed choice of two plugin sources",
          "verdict": "accepted",
          "summary": "The plugin source is either a module's injected classpath or a file repository at a version, and decides the sample's generated settings; one TestKit home behind one single-permit lock; tests write expected values out.",
          "source": "architecture.md §6.8, §7.3",
          "link": "architecture.md#68-the-test-harness-test-harness"
        },
        {
          "id": "injected-classpath-only",
          "name": "The injected classpath as the only plugin source",
          "verdict": "declined",
          "why": "It puts every plugin in one build-wide classloader scope, so the root `apply false` rule, a library's own Kotlin plugin version, the catalog import by coordinates and resolution from Central alone can be tested only against published artifacts.",
          "source": "research/README.md, Testing the plugins",
          "link": "research/README.md#testing-the-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An unpublished `test-harness` module holds KotlinBottools' and WebTools' TestKit helpers made generic: the workspace, nested builds, sample projects and the report readers.",
            "ref": "architecture.md#68-the-test-harness-test-harness",
            "excerpt": {
              "ref": "architecture.md#68-the-test-harness-test-harness",
              "heading": "6.8 The test harness (`test-harness`)",
              "paragraph": "Responsibility: let a test describe a sample build, run it as a nested build, and read what it produced.",
              "hash": "2ad588055114"
            }
          },
          {
            "text": "A sample build takes the framework's plugins from one of two sources: a module's injected classpath, or a file repository at a version.",
            "ref": "architecture.md#68-the-test-harness-test-harness",
            "excerpt": {
              "ref": "architecture.md#68-the-test-harness-test-harness",
              "heading": "6.8 The test harness (`test-harness`)",
              "paragraph": "Responsibility: let a test describe a sample build, run it as a nested build, and read what it produced.",
              "hash": "2ad588055114"
            }
          },
          {
            "text": "A test publication at a release version is signed with a throwaway key the harness supplies.",
            "ref": "architecture.md#68-the-test-harness-test-harness",
            "excerpt": {
              "ref": "architecture.md#68-the-test-harness-test-harness",
              "heading": "6.8 The test harness (`test-harness`)",
              "paragraph": "Responsibility: let a test describe a sample build, run it as a nested build, and read what it produced.",
              "hash": "2ad588055114"
            }
          },
          {
            "text": "A test writes its expected ids, task names and versions out and never imports them from production code.",
            "ref": "architecture.md#68-the-test-harness-test-harness",
            "excerpt": {
              "ref": "architecture.md#68-the-test-harness-test-harness",
              "heading": "6.8 The test harness (`test-harness`)",
              "paragraph": "Responsibility: let a test describe a sample build, run it as a nested build, and read what it produced.",
              "hash": "2ad588055114"
            }
          }
        ],
        "defense": "One unpublished module, KotlinBottools' and WebTools' TestKit helpers ported and made generic, so every later unit's nested-build tests share one way to describe a sample build, run it and read what it produced. The closed choice of two plugin sources gives a test a module's injected classpath, or a file repository at a version where a behaviour shows only against published artifacts.",
        "steps": [],
        "tests": [
          "component — the ported workspace, nested-build, sample-project and report readers, the plugin source and the throwaway signing key",
          "A smoke test: a nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository"
        ],
        "leaves": [],
        "risks": [
          "Every nested-build test shares one TestKit home behind one single-permit lock, and their time is unmeasured until CI runs them (assumption A9)"
        ],
        "source": "architecture.md §6.8, §7.3, §11 unit 2",
        "link": "architecture.md#68-the-test-harness-test-harness"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #25 as `753b937`: the unpublished TestKit harness `test-harness`, with the workspace, nested builds, sample projects with a plugin source of two cases, five report readers and a throwaway signing key, and its tests in five sets: gating, component and deterministic on `./gradlew build`, and the nested-build sets, integration and nonfunctional, which put `build-logic`'s conventions under nested-build test and hold the tests of the harness's security controls. Nothing is published. The consumer tests are left to #12, and building the harness with a release to #23."
      }
    },
    {
      "id": "ci",
      "group": "Foundation",
      "name": "Continuous integration",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "unit": {
        "n": 3,
        "slug": "ci",
        "blockedBy": [
          3,
          4
        ],
        "issue": 5,
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-13"
        },
        "board": "5-ci/dashboard.html",
        "folder": "5-ci/",
        "tests": {
          "updated": "2026-12-13T11:38:28Z",
          "added": [
            {
              "class": "WorkflowsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
              "tests": 11,
              "stage": "workflow",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              },
              "rows": [
                "job-names-agreement",
                "workflow-hardening"
              ]
            }
          ],
          "amended": [
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 14,
              "stage": "set-tasks",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "BrandingGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "CatalogsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ConventionIdsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ConventionsApplyGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "TestEnvironmentGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "NestedBuildSmokeIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "tests": 19,
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "KotlinModuleConventionsIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "PluginModuleConventionsIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "NestedBuildNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "PluginSourceNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "PomFileNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ProjectWorkspaceNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ResolutionReportNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "SampleProjectNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "TestReportsNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ThrowawayPgpKeyNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            },
            {
              "class": "ConfigurationCacheNonFunctionalTest",
              "module": "test-harness",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T11:36:35Z"
              }
            }
          ],
          "rowNames": {
            "workflow-hardening": "Pinned actions and the workflow's permissions",
            "job-names-agreement": "The agreement test of the job names"
          }
        },
        "dump": {
          "merge": "0bc78d2",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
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
        "landing": {
          "pr": 28,
          "merge": "0bc78d2ca01f9e273f40d3cafd58a18ebfd3a7ce"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository has no continuous integration. Nothing runs the build, the API documentation job the documentation rule requires, or the tests that start nested builds on a push or a pull request to `main`.",
        "evidence": [
          "`architecture.md` §2 — the baseline holds only a one-line `README.md`",
          "`architecture.md` §6.10 — three jobs, modelled on `KotlinBottools/.github/workflows/ci.yml`",
          "`research/README.md` Summary, Testing the plugins — `setup-gradle` caches only `caches` and `notifications`, so the TestKit home is cold on every run, and the nested builds have never been timed"
        ],
        "source": "architecture.md",
        "link": "architecture.md#610-continuous-integration-githubworkflowsciyml"
      },
      "options": [
        {
          "id": "three-jobs",
          "name": "One workflow with three jobs (the build, the API docs, the plugin tests) that name set-level tasks",
          "verdict": "accepted",
          "summary": "Actions pinned by commit, `setup-gradle` on its v5 line, `contents: read` only; the job names become the required checks of `main`, a repository setting applied outside the tree.",
          "source": "architecture.md §6.10",
          "link": "architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "split-by-test-set",
          "name": "The plugin-tests job split by test set",
          "verdict": "deferred",
          "why": "Only if one job cannot run every nested-build test set in acceptable time on a hosted runner (assumption A9); the CI unit and the acceptance tests measure it.",
          "source": "architecture.md §3, A9",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ci.yml` runs three jobs on every push and pull request to `main`: the build, the API documentation and the plugin tests.",
            "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
            "excerpt": {
              "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
              "heading": "6.10 Continuous integration (`.github/workflows/ci.yml`)",
              "paragraph": "Responsibility: run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.",
              "hash": "00593fdde738"
            }
          },
          {
            "text": "The jobs' commands name set-level tasks, never modules.",
            "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
            "excerpt": {
              "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
              "heading": "6.10 Continuous integration (`.github/workflows/ci.yml`)",
              "paragraph": "Responsibility: run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.",
              "hash": "00593fdde738"
            }
          },
          {
            "text": "Every action is pinned by commit.",
            "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
            "excerpt": {
              "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
              "heading": "6.10 Continuous integration (`.github/workflows/ci.yml`)",
              "paragraph": "Responsibility: run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.",
              "hash": "00593fdde738"
            }
          },
          {
            "text": "The workflow holds the `contents: read` permission only.",
            "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
            "excerpt": {
              "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
              "heading": "6.10 Continuous integration (`.github/workflows/ci.yml`)",
              "paragraph": "Responsibility: run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.",
              "hash": "00593fdde738"
            }
          },
          {
            "text": "The three jobs are the required checks of `main`, through a ruleset set by hand as a repository setting.",
            "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
            "excerpt": {
              "ref": "architecture.md#610-continuous-integration-githubworkflowsciyml",
              "heading": "6.10 Continuous integration (`.github/workflows/ci.yml`)",
              "paragraph": "Responsibility: run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.",
              "hash": "00593fdde738"
            }
          }
        ],
        "defense": "One workflow whose three jobs become the required checks of `main`. Its commands name set-level tasks, never modules, so each later unit's module joins the jobs with no workflow edit, and the API documentation job is the one the organization's documentation rule asks of every library.",
        "steps": [],
        "tests": [
          "An agreement test of the job names"
        ],
        "leaves": [],
        "risks": [
          "The ruleset on `main` that requires the jobs is a repository setting, set by hand: until it is, the jobs run but gate nothing",
          "If one job cannot run every nested-build set in acceptable time on a hosted runner, the job is split by test set (assumption A9)",
          "If the root Dokka aggregate cannot run with no member module, this unit lands after the base plugin instead (assumption A10)"
        ],
        "source": "architecture.md §6.10, §11 unit 3",
        "link": "architecture.md#610-continuous-integration-githubworkflowsciyml"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #28 as `0bc78d2`: the repository's first workflow, `.github/workflows/ci.yml`, whose three jobs (the build, the API documentation and the nested-build sets) run on every push and pull request to `main` on a Linux runner with a JDK 21, its actions pinned by commit and its token read-only; a root task for each nested-build set; and `WorkflowsGatingTest`, eleven gating tests that keep the workflow in agreement with the build. Nothing is published. The pull request's first hosted run passed every job, the plugin tests in 5 minutes 44 seconds, so that job is not split. The ruleset on `main` that requires the three jobs is left to apply by hand."
      }
    },
    {
      "id": "base-plugin",
      "group": "Plugins",
      "name": "The base plugin",
      "system": "base-plugin",
      "where": "build-base/",
      "unit": {
        "n": 4,
        "slug": "base-plugin",
        "blockedBy": [
          3,
          4
        ],
        "issue": 6,
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-13"
        },
        "board": "6-base-plugin/dashboard.html",
        "folder": "6-base-plugin/",
        "tests": {
          "base": "main",
          "updated": "2026-12-13T21:09:14Z",
          "added": [
            {
              "class": "GenerateBuildVersionsComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt",
              "tests": 1,
              "stage": "build-logic",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "generated-constants"
              ]
            },
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
              "tests": 2,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "generated-constants"
              ]
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
              "tests": 4,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "logging"
              ]
            },
            {
              "class": "DetektBaselineGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/DetektBaselineGatingTest.kt",
              "tests": 1,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "detekt-baseline"
              ]
            },
            {
              "class": "SpartanBuildExtensionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
              "tests": 9,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "settings-root",
                "toolchain"
              ]
            },
            {
              "class": "SpartanBuildFrameworkComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildFrameworkComponentTest.kt",
              "tests": 1,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "generated-constants"
              ]
            },
            {
              "class": "DetektConventionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
              "tests": 13,
              "stage": "detekt",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-13T21:09:14Z"
              },
              "rows": [
                "detekt-baseline",
                "detekt-check"
              ]
            },
            {
              "class": "WriteDetektBaselineConfigComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
              "tests": 1,
              "stage": "detekt",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-13T21:09:14Z"
              },
              "rows": [
                "detekt-baseline"
              ]
            },
            {
              "class": "StaticAnalysisIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt",
              "tests": 3,
              "stage": "detekt",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "detekt-check"
              ]
            },
            {
              "class": "DetektLayeringIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt",
              "tests": 5,
              "stage": "detekt",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "detekt-baseline"
              ]
            },
            {
              "class": "ModuleWithoutKotlinIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/ModuleWithoutKotlinIntegrationTest.kt",
              "tests": 3,
              "stage": "detekt",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "detekt-baseline"
              ]
            },
            {
              "class": "TestSetDeterministicTest",
              "module": "build-base",
              "testSet": "deterministic",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt",
              "tests": 11,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-13T21:09:14Z"
              },
              "rows": [
                "test-sets"
              ]
            },
            {
              "class": "TargetSeamComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
              "tests": 9,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-13T21:09:14Z"
              },
              "rows": [
                "target-seam"
              ]
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
              "tests": 1,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "test-sets"
              ]
            },
            {
              "class": "MultiplatformIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt",
              "tests": 2,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "detekt-check",
                "multiplatform-target"
              ]
            },
            {
              "class": "TestSetSelectionIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/TestSetSelectionIntegrationTest.kt",
              "tests": 3,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "test-sets"
              ]
            },
            {
              "class": "BuildScriptIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
              "tests": 4,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "settings-root",
                "target-seam",
                "logging"
              ]
            },
            {
              "class": "BuildFeaturesIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildFeaturesIntegrationTest.kt",
              "tests": 1,
              "stage": "test-sets",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "module-wiring"
              ]
            },
            {
              "class": "CatalogNotationsDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt",
              "tests": 3,
              "stage": "detekt-defaults",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "generated-constants"
              ]
            }
          ],
          "amended": [
            {
              "class": "PluginModuleConventionComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
              "tests": 11,
              "stage": "build-logic",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "target-seam"
              ]
            },
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 15,
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "module-wiring"
              ]
            },
            {
              "class": "PluginModuleConventionsIntegrationTest",
              "module": "test-harness",
              "testSet": "integration",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
              "tests": 7,
              "stage": "prose",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T21:03:23Z"
              },
              "rows": [
                "prose"
              ]
            }
          ],
          "relevant": [],
          "rowNames": {
            "settings-root": "The settings root `spartanBuild`",
            "toolchain": "The toolchain convention",
            "detekt-baseline": "detekt with the framework's baseline",
            "detekt-check": "detekt's type-resolving tasks on `check`",
            "test-sets": "The named test sets and their dependencies",
            "target-seam": "The target seam and its opt-in marker",
            "generated-constants": "The generated constants",
            "logging": "The logging rule",
            "module-wiring": "`build-base` and its plugin in the build",
            "prose": "README and CHANGELOG",
            "multiplatform-target": "A second target plugin on the seam"
          }
        },
        "dump": {
          "merge": "4630322",
          "dumps": 1,
          "changed": true,
          "lines": [
            0,
            27
          ],
          "classes": [
            0,
            5
          ],
          "members": [
            0,
            12
          ],
          "added": {
            "classes": 5,
            "members": 12
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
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
        "landing": {
          "pr": 30,
          "merge": "46303221491ab93b8e743a926ad48eae0091726d"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The organization's target-independent conventions exist only as per-library copies. KotlinBottools sets the toolchain, detekt and the seven test sets in a precompiled script with its own values as constants, and the other libraries carry drifted copies.",
        "evidence": [
          "`KotlinBottools/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:21-37` — the toolchain, the language version and the floor; `:46-57` detekt with a required root file; `:72` the seven test-set tasks",
          "`KotlinBottools/build-logic/src/main/kotlin/BotToolsBuild.kt:42-106` — the group, version, toolchain, floor, test package root and marker name as constants",
          "`research/codebase-blast-radius.md` §1 — the libraries differ in floor, toolchain, Kotlin version, test package pattern, theme, default branch and organization"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-settings-root",
          "name": "One `spartanBuild` extension of typed, lazily wired settings, with detekt and its per-compilation wiring in the base plugin",
          "verdict": "accepted",
          "summary": "Abstract settings types with Gradle-managed members, every default a convention, nothing read at apply time; detekt's type-resolving tasks joined to `check` by reacting to the Kotlin plugin ids; the test sets reached by a target plugin through the target seam.",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "extension-per-plugin",
          "name": "One settings extension per plugin",
          "verdict": "declined",
          "why": "Three top-level names that share nothing, for one product a library configures as one thing.",
          "wins": "It is the fallback if assumption A4 fails (a block attached to `spartanBuild` gets no type-safe accessor).",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "gradle-properties",
          "name": "Gradle properties as the settings",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a Stable Core string.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "detekt-in-jvm-plugin",
          "name": "The per-compilation detekt wiring in the JVM library plugin, over its compilations",
          "verdict": "declined",
          "why": "The multiplatform library plugin would then repeat it; the base plugin carries detekt and can react to the Kotlin plugin ids as detekt does.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One extension, `spartanBuild`, registered by the base plugin, holds the settings that describe a library.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "Every default is a convention wired lazily, so a library's own value or the native DSL overrides it.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "The base plugin applies detekt with the framework's baseline first and a library's `config/detekt/detekt.yml` last, when the file exists.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "The base plugin owns the seven named test sets, their task names and the test dependencies.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "A target plugin hands its test classes and runtime classpath to the base plugin through the target seam.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "The target seam is Experimental, behind an opt-in marker that `build-base` owns, until the multiplatform library plugin is built on it.",
            "ref": "architecture.md#9-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#9-extension-and-stability",
              "heading": "9. Extension and stability",
              "paragraph": "The framework is a library of build logic, so R-132 applies to it in this form: the conventions are the mechanism, and every value a library might reasonably disagree with is a setting whose default is the organization's.",
              "hash": "7097049213da"
            }
          },
          {
            "text": "Every plugin and task of the framework logs through Gradle's own logger and carries no logging library.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          },
          {
            "text": "The base plugin declares no repository.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          }
        ],
        "defense": "The base of every target plugin: the settings that describe a library and the conventions that do not depend on the Kotlin target, so the later multiplatform plugin reads the same settings and needs no detekt code of its own. Typed settings, every default a lazily wired convention, keep a library's own value or the native DSL in charge, and the target seam stays Experimental until a second plugin is built on it.",
        "steps": [],
        "tests": [
          "gating, component and deterministic — the settings types, their defaults and the generated constants, which equal the catalog file",
          "integration — one class per behaviour, ported from KotlinBottools, the plugin from the module's injected classpath; among them the seeded-violation test of `SuspendFunSwallowedCancellation`"
        ],
        "leaves": [
          "The Kotlin plugin, the compiler options and the binary-compatibility check (unit 5)",
          "Everything about publication (units 6 and 7)"
        ],
        "risks": [
          "detekt 2.0.0-alpha.7 must run `SuspendFunSwallowedCancellation` on Kotlin 2.5 sources; if it cannot, the work stops at this unit for a new requirement (assumption A2)",
          "The Kotlin Gradle plugin 2.5.0 must run under TestKit on Gradle 9.7.1, which Gradle's own tested range does not yet name; if it cannot, a pin moves before the first release (assumption A7)",
          "detekt's task names carry no promise: its 2.0 milestone may still rename them"
        ],
        "source": "architecture.md §6.3, §9, §11 unit 4",
        "link": "architecture.md#63-the-base-plugin-build-base"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #30 as `4630322`: `build-base`, the framework's first published module, with nothing published, holding the base plugin `io.github.spartanlaboratories.build.base`: the settings `spartanBuild`, the toolchain convention, detekt with the framework's configuration under a library's own in a module that applies a Kotlin plugin, and the named test sets, their dependencies and the framework's version behind the opt-in marker `ExperimentalSpartanBuildApi`. `build-logic` gains the shared generator and helpers, and `test-harness` is compiled for Java 17. `check` runs 52 of the module's tests and `integrationTest` 21 more in nested builds. The pull request's first hosted run passed every job, the plugin tests in 4 minutes 45 seconds, so that job is not split.",
        "changes": [
          {
            "what": "detekt is applied when a module applies the Kotlin JVM or Multiplatform plugin, and not to every module.",
            "why": "detekt's plugin names types of the Kotlin Gradle plugin in its own signatures and its POM does not declare that plugin, so it cannot be applied where the class path has none, and `build-base` carries none.",
            "when": "#6 landing",
            "link": "architecture.md#63-the-base-plugin-build-base"
          },
          {
            "what": "A settings type's constructor is `internal`, not protected.",
            "why": "Gradle cannot create an abstract settings type whose only constructor is protected, with `@Inject` or without it; the `internal` one is absent from the API dump and out of reach of Kotlin code outside the module.",
            "when": "#6 landing",
            "link": "architecture.md#3-assumptions"
          }
        ]
      }
    },
    {
      "id": "jvm-library-plugin",
      "group": "Plugins",
      "name": "The JVM library plugin",
      "system": "jvm-library-plugin",
      "where": "build-jvm-library/",
      "unit": {
        "n": 5,
        "slug": "jvm-library-plugin",
        "blockedBy": [
          6
        ],
        "issue": 7,
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-14"
        },
        "board": "7-jvm-library-plugin/dashboard.html",
        "folder": "7-jvm-library-plugin/",
        "tests": {
          "base": "main",
          "updated": "2026-12-14T05:10:46Z",
          "added": [
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
              "tests": 1,
              "rows": [
                "version-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
              "tests": 4,
              "rows": [
                "module-wiring",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "AppliedPluginsComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
              "tests": 3,
              "rows": [
                "kotlin-jvm",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "FrameworkVersionDeterministicTest",
              "module": "build-jvm-library",
              "testSet": "deterministic",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt",
              "tests": 6,
              "rows": [
                "version-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "FrameworkVersionIntegrationTest",
              "module": "build-jvm-library",
              "testSet": "integration",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt",
              "tests": 1,
              "rows": [
                "version-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "SettingValuesDeterministicTest",
              "module": "build-jvm-library",
              "testSet": "deterministic",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
              "tests": 28,
              "rows": [
                "language-version",
                "floor-options",
                "abi-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 28,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "CompilerSettingsComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
              "tests": 17,
              "rows": [
                "language-version",
                "floor-options",
                "explicit-api",
                "jvm-library-plugin-tests"
              ],
              "stage": "compilers",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "CompilationIntegrationTest",
              "module": "build-jvm-library",
              "testSet": "integration",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
              "tests": 9,
              "rows": [
                "language-version",
                "floor-options",
                "explicit-api",
                "jvm-library-plugin-tests"
              ],
              "stage": "compilers",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "ApiValidationComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
              "tests": 6,
              "rows": [
                "abi-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TestSourceSetComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
              "tests": 2,
              "rows": [
                "target-seam-call",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "ApiValidationIntegrationTest",
              "module": "build-jvm-library",
              "testSet": "integration",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt",
              "tests": 6,
              "rows": [
                "abi-check",
                "target-seam-call",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "BuildFeaturesIntegrationTest",
              "module": "build-jvm-library",
              "testSet": "integration",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
              "tests": 1,
              "rows": [
                "kotlin-jvm",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "InvalidSettingIntegrationTest",
              "module": "build-jvm-library",
              "testSet": "integration",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
              "tests": 5,
              "rows": [
                "language-version",
                "floor-options",
                "abi-check",
                "jvm-library-plugin-tests"
              ],
              "stage": "api-and-tests",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            }
          ],
          "amended": [
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 15,
              "rows": [
                "module-wiring",
                "jvm-library-plugin-tests"
              ],
              "stage": "module",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "SpartanBuildExtensionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
              "tests": 9,
              "rows": [
                "language-version"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "BrandingGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "CatalogsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "ConventionIdsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "ConventionsApplyGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "TestEnvironmentGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "WorkflowsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-14T01:56:03Z"
              }
            },
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "DetektBaselineGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "DetektConventionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "tests": 13,
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "SpartanBuildFrameworkComponentTest",
              "module": "build-base",
              "testSet": "component",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TargetSeamComponentTest",
              "module": "build-base",
              "testSet": "component",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "WriteDetektBaselineConfigComponentTest",
              "module": "build-base",
              "testSet": "component",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TestSetDeterministicTest",
              "module": "build-base",
              "testSet": "deterministic",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "BuildFeaturesIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "BuildScriptIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "DetektLayeringIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "ModuleWithoutKotlinIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "MultiplatformIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "StaticAnalysisIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            },
            {
              "class": "TestSetSelectionIntegrationTest",
              "module": "build-base",
              "testSet": "integration",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-14T05:02:09Z"
              }
            }
          ],
          "other": {
            "byModule": {
              "build-logic": {
                "gating": 6,
                "component": 7,
                "deterministic": 3
              },
              "test-harness": {
                "gating": 3,
                "component": 13,
                "integration": 3,
                "deterministic": 11,
                "nonfunctional": 9
              }
            }
          },
          "rowNames": {
            "kotlin-jvm": "Kotlin/JVM on the base plugin",
            "language-version": "The Kotlin language and API version",
            "floor-options": "The floor's compiler options and Java compatibility",
            "explicit-api": "Explicit API mode",
            "abi-check": "The binary-compatibility check with the opt-in marker",
            "target-seam-call": "The call to the target seam",
            "version-check": "The failure on another framework version",
            "module-wiring": "`build-jvm-library` and its plugin in the build",
            "jvm-library-plugin-tests": "The module's tests by set"
          }
        },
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
        "dump": {
          "merge": "7e64a26",
          "dumps": 2,
          "changed": false,
          "lines": [
            27,
            27
          ],
          "classes": [
            5,
            5
          ],
          "members": [
            12,
            12
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 31,
          "merge": "7e64a26901f97d883800f1724575483b3c1603d1"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "What makes a module a Kotlin/JVM library of the organization is in each library's own precompiled script. KotlinBottools applies Kotlin/JVM, explicit API mode, the floor's compiler options and the binary-compatibility validator itself, and the validator is in maintenance mode while the Kotlin plugin's own ABI validation is experimental.",
        "evidence": [
          "`KotlinBottools/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:11-16` — Kotlin/JVM, `java-library`, the validator and detekt applied",
          "`KotlinBottools/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:21-37` — explicit API mode, the language version and the floor",
          "`research/abi-validation-tool.md` — the validator 0.18.2 is in maintenance mode; the Kotlin plugin's ABI validation changed its task names and DSL in 2.3.20 and 2.4.0"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "validator",
          "name": "The binary-compatibility validator 0.18.2 behind `apiDump` and `apiCheck`, dumps in `api/`",
          "verdict": "accepted",
          "summary": "Applied per module with the library's opt-in marker added; the task names and the dump location are Stable Core and stay if the tool behind them changes.",
          "source": "architecture.md §6.4",
          "link": "architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "kotlin-abi-validation-now",
          "name": "The Kotlin Gradle plugin's own ABI validation now",
          "verdict": "declined",
          "why": "Its opt-in may be changed or removed in any future release, and its names have changed twice.",
          "wins": "Once it is stable: the follow-up F5.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The JVM library plugin applies the base plugin and Kotlin/JVM.",
            "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
            "excerpt": {
              "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
              "heading": "6.4 The JVM library plugin (`build-jvm-library`)",
              "paragraph": "Responsibility: make a module a Kotlin/JVM library of the organization.",
              "hash": "a641ba519ac3"
            }
          },
          {
            "text": "The Java floor sets `jvmTarget`, `-Xjdk-release` and the Java compatibility, which writes `org.gradle.jvm.version` on the published variants.",
            "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
            "excerpt": {
              "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
              "heading": "6.4 The JVM library plugin (`build-jvm-library`)",
              "paragraph": "Responsibility: make a module a Kotlin/JVM library of the organization.",
              "hash": "a641ba519ac3"
            }
          },
          {
            "text": "Explicit API mode is on.",
            "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
            "excerpt": {
              "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
              "heading": "6.4 The JVM library plugin (`build-jvm-library`)",
              "paragraph": "Responsibility: make a module a Kotlin/JVM library of the organization.",
              "hash": "a641ba519ac3"
            }
          },
          {
            "text": "The binary-compatibility validator checks each module's public API through `apiDump` and `apiCheck`, with the dumps in `api/` and the library's opt-in marker added.",
            "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
            "excerpt": {
              "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
              "heading": "6.4 The JVM library plugin (`build-jvm-library`)",
              "paragraph": "Responsibility: make a module a Kotlin/JVM library of the organization.",
              "hash": "a641ba519ac3"
            }
          },
          {
            "text": "The plugin has no settings block of its own and reads `spartanBuild`.",
            "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
            "excerpt": {
              "ref": "architecture.md#64-the-jvm-library-plugin-build-jvm-library",
              "heading": "6.4 The JVM library plugin (`build-jvm-library`)",
              "paragraph": "Responsibility: make a module a Kotlin/JVM library of the organization.",
              "hash": "a641ba519ac3"
            }
          },
          {
            "text": "A `build-base` of another framework version fails the build with one clear message.",
            "ref": "architecture.md#71-in-this-repository",
            "excerpt": {
              "ref": "architecture.md#71-in-this-repository",
              "heading": "7.1 In this repository",
              "paragraph": "Dependency direction. `build-jvm-library` and `build-publishing` each depend on `build-base`, and not on each other. Nothing depends on `build-catalog` at build time; it shares the file. `markers-core` depends on no framework module and no framework module depends on it. · What crosses each boundary. · `build-jvm-library` to `build-base`: a call (apply the plugin, read the settings, call the target seam). · `build-publishing` to `build-base`: a call (apply the plugin, attach its blocks to `spartanBuild`, read the floor and the Kotlin language version). · The plugin modules to the catalog …",
              "hash": "4272d03cdc4a"
            }
          }
        ],
        "defense": "One plugin makes a module a Kotlin/JVM library of the organization from the settings `spartanBuild` already holds, with no settings block of its own, so the later multiplatform plugin reads the same ones. It knows nothing of the publishing plugin, so a module may apply it alone, and it refuses a mixed framework version because two versions of the Experimental target seam are not interchangeable.",
        "steps": [],
        "tests": [
          "integration — Kotlin/JVM with the floor's compiler options and Java compatibility, explicit API mode, `apiDump` and `apiCheck` with the opt-in marker, and the failure on a `build-base` of another framework version, the plugin from the module's injected classpath"
        ],
        "leaves": [
          "Publication and its checks (units 6 and 7)",
          "The acceptance of a whole library (unit 10)"
        ],
        "risks": [
          "The validator 0.18.2 must work on the Kotlin Gradle plugin 2.5.0; if not, `apiDump` and `apiCheck` run over the Kotlin plugin's experimental validation with the opt-in inside the plugin, and the Stable Core names stay (assumption A1)"
        ],
        "source": "architecture.md §6.4, §7.1, §11 unit 5",
        "link": "architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #31 as `7e64a26`: `build-jvm-library`, the framework's second published module, with nothing published, holding the JVM library plugin `io.github.spartanlaboratories.build.jvm-library`: it compares the framework's version first, then applies the base plugin, `java-library`, the Kotlin JVM plugin 2.5.0 and the binary-compatibility validator 0.18.2, which it carries; the Java floor is the convention of Kotlin's `jvmTarget`, explicit API mode is on, the API check leaves out what carries the library's marker, and the `test` source set gets the named test sets through the base plugin's target seam. In `build-base`, `kotlinApiVersion` has no default. `check` runs 68 of the module's tests and `integrationTest` 22 more in nested builds. The pull request's first hosted run passed every job, the plugin tests in 5 minutes 32 seconds, so that job is not split.",
        "changes": [
          {
            "what": "The Java floor is the convention of Kotlin's `jvmTarget` alone: each Kotlin compile task takes `-Xjdk-release` from its own `jvmTarget`, and the Java release is the `release` option of each Java compile task, following the `jvmTarget` of Kotlin's target, not Java's `sourceCompatibility` and `targetCompatibility`.",
            "why": "The compiler refuses a limit that differs from `jvmTarget`, the Kotlin plugin fails a build whose two releases differ, and Java's two compatibility settings take no provider.",
            "when": "#7 landing",
            "link": "architecture.md#64-the-jvm-library-plugin-build-jvm-library"
          },
          {
            "what": "`kotlinApiVersion` has no default: until a library sets it, the API version is the language version the library compiles at, also one its script sets in Kotlin's own block.",
            "why": "A script that lowered only the language version in Kotlin's own block failed its build while the API version kept the setting's value.",
            "when": "#7 landing",
            "link": "architecture.md#9-extension-and-stability"
          }
        ]
      }
    },
    {
      "id": "publishing-plugin",
      "group": "Plugins",
      "name": "The publishing plugin: publication and API documentation",
      "system": "publishing-plugin",
      "where": "build-publishing/",
      "unit": {
        "n": 6,
        "slug": "publishing-plugin",
        "blockedBy": [
          6
        ],
        "issue": 8,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        },
        "board": "8-publishing-plugin/dashboard.html",
        "folder": "8-publishing-plugin/",
        "live": {
          "step": "document",
          "since": "2026-12-15T10:32:45Z",
          "updated": "2026-12-15T12:14:05Z",
          "detail": "Document: 8 of 8 stages done; every stage done.",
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
          "waitingOn": null,
          "resume": null,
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
              "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-8-publishing-plugin",
          "event": {
            "name": "document",
            "at": "2026-12-15T12:14:05Z",
            "note": "8 of 8 stages done"
          },
          "interview": [
            {
              "text": "What do a library's API pages show in the footer when the library sets none?",
              "options": [
                "Dokka's own line, with the year of the build",
                "The footer is a required setting",
                "A line derived from the POM's organization and inception year"
              ],
              "answer": "The footer is a required setting, with no default.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            },
            {
              "text": "Which Kotlin language and API version does Dokka analyse a library with?",
              "options": [
                "The version Kotlin compiles the library at, from Kotlin's own options",
                "Kotlin's own options, and the spartanBuild setting where they name none",
                "The spartanBuild setting alone, as the design says"
              ],
              "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 9,
            "since": "2026-12-15T07:26:33Z"
          },
          "stages": [
            {
              "id": "helpers",
              "name": "Shared test helpers",
              "state": "done",
              "rows": [
                "publishing-plugin-tests"
              ],
              "brief": "The in-memory project and the readers of the repository's files are in test-harness, and no plugin module keeps a copy.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness",
                  "name": "Write the two files and their tests",
                  "state": "done",
                  "finished": "2026-12-14T21:12:29Z"
                },
                {
                  "id": "landed-tests",
                  "name": "Point the landed modules' tests at them and remove the copies",
                  "state": "done",
                  "finished": "2026-12-14T21:12:58Z"
                }
              ],
              "ref": "plan.md#stage-helpers",
              "started": "2026-12-14T21:10:45Z",
              "finished": "2026-12-14T21:13:13Z",
              "report": "The in-memory project and the readers of the repository's files are in test-harness, and build-base and build-jvm-library use them and keep no copy. The check of the three modules passes: 239 tests in test-harness, 55 in build-base and 68 in build-jvm-library."
            },
            {
              "id": "plugin",
              "name": "The publishing plugin",
              "state": "done",
              "rows": [
                "module-wiring",
                "version-check",
                "settings-blocks",
                "publication",
                "platform-detection",
                "pom",
                "api-docs",
                "unsupported-modules",
                "publishing-plugin-tests"
              ],
              "brief": "A Kotlin/JVM library is published with its POM and its API reference from the settings, and any other module is refused.",
              "kind": "work",
              "steps": [
                {
                  "id": "root-files",
                  "name": "Add the module to the settings and the API reference, and move the catalog to Dokka 2.3.1",
                  "state": "done",
                  "finished": "2026-12-14T21:13:36Z"
                },
                {
                  "id": "script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-14T21:14:15Z"
                },
                {
                  "id": "version",
                  "name": "Write the version check",
                  "state": "done",
                  "finished": "2026-12-14T21:14:24Z"
                },
                {
                  "id": "settings",
                  "name": "Write the settings of the four blocks",
                  "state": "done",
                  "finished": "2026-12-14T21:14:29Z"
                },
                {
                  "id": "publication",
                  "name": "Write the publication and its POM",
                  "state": "done",
                  "finished": "2026-12-14T21:14:35Z"
                },
                {
                  "id": "api-docs",
                  "name": "Write Dokka's conventions, the Kotlin versions and the source links",
                  "state": "done",
                  "finished": "2026-12-14T21:14:40Z"
                },
                {
                  "id": "refusals",
                  "name": "Write the check of the module's kind",
                  "state": "done",
                  "finished": "2026-12-14T21:14:46Z"
                },
                {
                  "id": "plugin",
                  "name": "Write the plugin class",
                  "state": "done",
                  "finished": "2026-12-14T21:15:01Z"
                },
                {
                  "id": "dump",
                  "name": "Write the API dump",
                  "state": "done",
                  "finished": "2026-12-14T21:15:12Z"
                },
                {
                  "id": "tests",
                  "name": "Write the support, gating, component and deterministic tests and the test of two framework versions",
                  "state": "done",
                  "finished": "2026-12-14T21:15:57Z"
                }
              ],
              "ref": "plan.md#stage-plugin",
              "started": "2026-12-14T21:13:13Z",
              "finished": "2026-12-14T21:15:57Z",
              "report": "The module build-publishing is in the build with its plugin, its settings and its API dump, and the catalog carries Dokka 2.3.1. The check of the module passes with 69 tests (gating 7, component 32, deterministic 30), the 119 tests of build-logic pass, and the integration test of two framework versions passes."
            },
            {
              "id": "nested-builds",
              "name": "Builds of sample libraries",
              "state": "done",
              "rows": [
                "publishing-plugin-tests"
              ],
              "brief": "What a library publishes, signs and documents is checked in the files a real build writes.",
              "kind": "work",
              "steps": [
                {
                  "id": "publication",
                  "name": "Write the tests of the published files and their signatures",
                  "state": "done",
                  "finished": "2026-12-14T21:17:00Z"
                },
                {
                  "id": "api-docs",
                  "name": "Write the tests of the API reference",
                  "state": "done",
                  "finished": "2026-12-14T21:17:37Z"
                },
                {
                  "id": "settings",
                  "name": "Write the tests of the missing values and of the blocks in a script",
                  "state": "done",
                  "finished": "2026-12-14T21:18:07Z"
                },
                {
                  "id": "features",
                  "name": "Write the test with isolated projects and the configuration cache",
                  "state": "done",
                  "finished": "2026-12-14T21:19:16Z"
                }
              ],
              "ref": "plan.md#stage-nested-builds",
              "started": "2026-12-14T21:15:57Z",
              "finished": "2026-12-14T21:19:16Z",
              "report": "The integration set of build-publishing passes with its 14 tests in 1 minute: the published files and their signatures, the API reference, the missing settings, the blocks in a script, and isolated projects with the configuration cache. The tests sign with a throwaway key alone and publish to folders of their own."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of the settings' root say what the unit adds.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-14T21:19:31Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-14T21:19:37Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-14T21:19:42Z"
                },
                {
                  "id": "kdoc",
                  "name": "Say in the KDoc of the settings' root that a block of another plugin can hold a required setting",
                  "state": "done",
                  "finished": "2026-12-14T21:19:57Z"
                }
              ],
              "ref": "plan.md#stage-prose",
              "started": "2026-12-14T21:19:16Z",
              "finished": "2026-12-14T21:19:58Z",
              "report": "The README has the section on the publishing plugin, CONTRIBUTING and the CHANGELOG have their parts, and the KDoc of the settings' root says that a block of another plugin can hold a required setting. build-base compiles, its API dump is unchanged, and the links of the prose resolve."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [],
              "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-14T21:20:45Z"
                },
                {
                  "id": "nested-builds",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-14T21:26:31Z"
                },
                {
                  "id": "api-reference",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
                  "state": "done",
                  "finished": "2026-12-14T21:27:22Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-14T21:27:34Z"
                }
              ],
              "ref": "plan.md#stage-verification",
              "started": "2026-12-14T21:19:58Z",
              "finished": "2026-12-14T21:27:34Z",
              "report": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
              "result": "passed"
            },
            {
              "id": "library-scripts",
              "name": "A library's own scripts",
              "state": "done",
              "rows": [
                "module-wiring",
                "publication",
                "pom",
                "api-docs",
                "settings-blocks",
                "publishing-plugin-tests",
                "prose"
              ],
              "brief": "A library's own convention plugin compiles the settings, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate counts, a source link is in ASCII, and what a script sets itself has its tests.",
              "steps": [
                {
                  "id": "module",
                  "name": "Make build-base an api dependency, and change the publication, the steps after the script and the source links",
                  "state": "done",
                  "finished": "2026-12-14T22:49:25Z"
                },
                {
                  "id": "tests",
                  "name": "Extend the gating, deterministic and component tests",
                  "state": "done",
                  "finished": "2026-12-14T22:49:46Z"
                },
                {
                  "id": "prose",
                  "name": "Say in the README and in CONTRIBUTING what a script and a convention can do",
                  "state": "done",
                  "finished": "2026-12-14T22:49:53Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-14T22:57:43Z"
                }
              ],
              "ref": "plan.md#stage-library-scripts",
              "started": "2026-12-14T22:47:49Z",
              "finished": "2026-12-14T22:57:43Z",
              "report": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning."
            },
            {
              "id": "source-address",
              "name": "The address of a source link",
              "state": "done",
              "rows": [
                "api-docs",
                "publishing-plugin-tests",
                "prose"
              ],
              "brief": "A source link leads to its file also where a folder's name has an accent as a character of its own, and the README says which JDK Gradle has to run on for the API reference.",
              "steps": [
                {
                  "id": "module",
                  "name": "Escape the letters outside ASCII without composing them",
                  "state": "done",
                  "finished": "2026-12-14T23:53:14Z"
                },
                {
                  "id": "tests",
                  "name": "Add the two cases of a file's address",
                  "state": "done",
                  "finished": "2026-12-14T23:53:29Z"
                },
                {
                  "id": "prose",
                  "name": "Say in the README which JDK Gradle has to run on",
                  "state": "done",
                  "finished": "2026-12-14T23:53:47Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-14T23:56:05Z"
                }
              ],
              "ref": "plan.md#stage-source-address",
              "started": "2026-12-14T23:52:52Z",
              "finished": "2026-12-14T23:56:22Z",
              "report": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning."
            },
            {
              "id": "outside-sources",
              "name": "A module outside the settings directory, and a gating check",
              "state": "done",
              "rows": [
                "api-docs",
                "publishing-plugin-tests"
              ],
              "brief": "A module whose sources are outside the settings directory has no source link, and the plugin fails nothing for it there; the gating set evaluates a library with the plugin.",
              "steps": [
                {
                  "id": "module",
                  "name": "Give no source link to a module outside the settings directory",
                  "state": "done",
                  "finished": "2026-12-15T01:10:25Z"
                },
                {
                  "id": "tests",
                  "name": "Add the component, deterministic and gating tests",
                  "state": "done",
                  "finished": "2026-12-15T01:10:30Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T01:21:31Z"
                }
              ],
              "ref": "plan.md#stage-outside-sources",
              "started": "2026-12-15T01:08:31Z",
              "finished": "2026-12-15T01:21:36Z",
              "report": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning."
            },
            {
              "id": "upload-and-address",
              "name": "An upload that does not release, and the repository's address",
              "state": "done",
              "rows": [
                "publication",
                "pom",
                "publishing-plugin-tests",
                "prose"
              ],
              "brief": "No Gradle property makes an upload to Maven Central a release, a release waits until Central has validated the upload, and an address whose owner starts with a hyphen or whose repository is named . or .. is refused.",
              "steps": [
                {
                  "id": "module",
                  "name": "Give publishToMavenCentral both of its arguments, and refuse an owner that starts with a hyphen and a repository named . or ..",
                  "state": "done",
                  "finished": "2026-12-15T02:27:42Z"
                },
                {
                  "id": "tests",
                  "name": "Add the component test of the two Gradle properties and the addresses of the deterministic test",
                  "state": "done",
                  "finished": "2026-12-15T02:28:37Z"
                },
                {
                  "id": "prose",
                  "name": "Say in the README that an upload does not release",
                  "state": "done",
                  "finished": "2026-12-15T02:28:48Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T02:33:05Z"
                }
              ],
              "ref": "plan.md#stage-upload-and-address",
              "started": "2026-12-15T02:26:53Z",
              "finished": "2026-12-15T02:33:10Z",
              "report": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning."
            },
            {
              "id": "shared-deployment",
              "name": "One upload for the build, and the in-memory project's gating check",
              "state": "done",
              "rows": [
                "publication",
                "publishing-plugin-tests",
                "prose"
              ],
              "brief": "A build that could release a library with another module's release fails before any task runs, with isolated projects an upload without its release fails beside another project, the harness's in-memory project has a gating check, and the README says to leave out the Maven publish plugin's own id.",
              "steps": [
                {
                  "id": "module",
                  "name": "Refuse an upload that another module's release would release, and with isolated projects one beside another project",
                  "state": "done",
                  "finished": "2026-12-15T04:09:45Z"
                },
                {
                  "id": "tests",
                  "name": "Add the integration test of the refusal and the gating check of the in-memory project",
                  "state": "done",
                  "finished": "2026-12-15T04:13:29Z"
                },
                {
                  "id": "prose",
                  "name": "Say in the README and the CHANGELOG when a build fails, and that a library leaves out the Maven publish plugin's own id",
                  "state": "done",
                  "finished": "2026-12-15T04:13:45Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T04:15:48Z"
                }
              ],
              "ref": "plan.md#stage-shared-deployment",
              "started": "2026-12-15T04:08:34Z",
              "finished": "2026-12-15T04:15:52Z",
              "report": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning."
            },
            {
              "id": "upload-version",
              "name": "The upload's own version",
              "state": "done",
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "brief": "A module whose upload is at a release version fails beside another module's release also where its publication is at a snapshot version, and the refusal of a library in the root project with isolated projects has its test.",
              "steps": [
                {
                  "id": "module",
                  "name": "Read the version the upload task is given, in place of the publication's",
                  "state": "done",
                  "finished": "2026-12-15T05:09:56Z"
                },
                {
                  "id": "tests",
                  "name": "Add the dry runs of a library in the root project with a library below it",
                  "state": "done",
                  "finished": "2026-12-15T05:13:40Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T05:15:14Z"
                }
              ],
              "ref": "plan.md#stage-upload-version",
              "started": "2026-12-15T05:09:08Z",
              "finished": "2026-12-15T05:15:19Z",
              "report": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning."
            },
            {
              "id": "upload-version-tests",
              "name": "The tests of the upload's version",
              "state": "done",
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "brief": "The test of a publication at a snapshot version asserts its premise, and an upload with no version fails beside a release, under test.",
              "steps": [
                {
                  "id": "tests",
                  "name": "Print the versions of the libraries below the root, and add the dry run of an upload with no version",
                  "state": "done",
                  "finished": "2026-12-15T06:04:18Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T06:04:54Z"
                }
              ],
              "ref": "plan.md#stage-upload-version-tests",
              "started": "2026-12-15T06:01:57Z",
              "finished": "2026-12-15T06:04:58Z",
              "report": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595."
            },
            {
              "id": "upload-repository",
              "name": "The upload's repository",
              "state": "done",
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "brief": "A module whose repository was chosen at a release version fails beside another module's release also where its version is a snapshot when the check runs, the check's decision has deterministic and gating tests, and the refusals below the root are shown to name no other library.",
              "steps": [
                {
                  "id": "module",
                  "name": "Read the address of the upload's repository, and decide in a function of the values read",
                  "state": "done",
                  "finished": "2026-12-15T07:07:13Z"
                },
                {
                  "id": "tests",
                  "name": "Add the deterministic and gating tests, and the dry run of a version changed after the repository is chosen",
                  "state": "done",
                  "finished": "2026-12-15T07:09:43Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T07:10:51Z"
                }
              ],
              "ref": "plan.md#stage-upload-repository",
              "started": "2026-12-15T07:06:39Z",
              "finished": "2026-12-15T07:10:56Z",
              "report": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning."
            },
            {
              "id": "lazy-refusal",
              "name": "The refusal creates no task",
              "state": "done",
              "rows": [
                "publication",
                "module-wiring",
                "publishing-plugin-tests"
              ],
              "brief": "A build that does not upload to Maven Central creates neither task of the upload, and an upload without its release does not create the release's task.",
              "steps": [
                {
                  "id": "module",
                  "name": "Look the two tasks up by name and find them in the task graph by path",
                  "state": "done",
                  "finished": "2026-12-15T07:52:01Z"
                },
                {
                  "id": "tests",
                  "name": "Print when the tasks are created, assert it in the build that publishes to a directory and in the upload of one library, and find both tasks by name in an evaluated library",
                  "state": "done",
                  "finished": "2026-12-15T07:54:24Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T07:55:45Z"
                }
              ],
              "ref": "plan.md#stage-lazy-refusal",
              "started": "2026-12-15T07:51:32Z",
              "finished": "2026-12-15T07:55:49Z",
              "report": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning."
            },
            {
              "id": "customize-receiver",
              "name": "The receiver of customize",
              "state": "done",
              "rows": [
                "settings-blocks",
                "publishing-plugin-tests"
              ],
              "brief": "Inside `customize` a script reaches Gradle's model of the POM and none of the settings: a block or a setting of `pom` there does not compile, and Gradle's own blocks open as before.",
              "steps": [
                {
                  "id": "module",
                  "name": "Mark the type argument of customize, and let the marker of build-base mark a type",
                  "state": "done",
                  "finished": "2026-12-15T08:46:36Z"
                },
                {
                  "id": "tests",
                  "name": "Open Gradle's own blocks in customize, and add the settings' blocks in customize to the misplaced ones",
                  "state": "done",
                  "finished": "2026-12-15T08:49:11Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T08:50:14Z"
                }
              ],
              "ref": "plan.md#stage-customize-receiver",
              "started": "2026-12-15T08:46:03Z",
              "finished": "2026-12-15T08:50:18Z",
              "report": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning."
            },
            {
              "id": "exact-tests",
              "name": "Exact tests",
              "state": "done",
              "rows": [
                "publishing-plugin-tests"
              ],
              "brief": "A gating test fails where the type argument of `customize` loses its marker, the component test asserts the two names that the check of an upload looks up, and a catalog's key is read as it is written.",
              "steps": [
                {
                  "id": "module",
                  "name": "Make the names of the upload's two tasks internal",
                  "state": "done",
                  "finished": "2026-12-15T09:48:20Z"
                },
                {
                  "id": "harness",
                  "name": "Read a catalog's key as it is written, and test a key that holds a dot",
                  "state": "done",
                  "finished": "2026-12-15T09:48:24Z"
                },
                {
                  "id": "tests",
                  "name": "Read the marker of customize's type argument in a gating test, and assert the two names in the component test",
                  "state": "done",
                  "finished": "2026-12-15T09:51:41Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcomes",
                  "state": "done",
                  "finished": "2026-12-15T09:52:03Z"
                }
              ],
              "ref": "plan.md#stage-exact-tests",
              "started": "2026-12-15T09:46:37Z",
              "finished": "2026-12-15T09:52:06Z",
              "report": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612."
            }
          ],
          "remediation": {
            "pass": 13,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "The refusal of a publication named maven checked before a commit",
                "state": "done",
                "finished": "2026-12-15T10:32:21Z",
                "report": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-15T10:34:08Z",
                "finished": "2026-12-15T10:50:17Z",
                "report": "The review found gaps in the inline documentation, most in the publishing module's internal helpers and in line comments of test code; they are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-15T10:50:17Z",
                "finished": "2026-12-15T11:20:35Z",
                "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
              },
              {
                "id": "dokka-check",
                "name": "API reference check",
                "state": "done",
                "finished": "2026-12-15T11:20:35Z",
                "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-15T11:20:35Z",
                "finished": "2026-12-15T12:04:32Z",
                "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-15T12:04:32Z",
                "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-15T12:04:32Z",
                "finished": "2026-12-15T12:11:42Z"
              },
              {
                "id": "prepare-landing",
                "name": "Commit and sync",
                "state": "done",
                "started": "2026-12-15T10:32:45Z",
                "finished": "2026-12-15T10:34:08Z",
                "report": "The change is committed at 0f1217c, with main unchanged since the branch was cut; its inline documentation and API reference are under review."
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-15T12:11:42Z",
                "finished": "2026-12-15T12:14:05Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-14T17:43:48Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-14T17:43:48Z",
                "ended": "2026-12-14T18:38:57Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-14T17:43:48Z"
                },
                "detail": "The module build-publishing: the publication, signing, the jars, the POM, the API documentation and the settings blocks, without the published-output checks.",
                "interview": [
                  {
                    "text": "What do a library's API pages show in the footer when the library sets none?",
                    "options": [
                      "Dokka's own line, with the year of the build",
                      "The footer is a required setting",
                      "A line derived from the POM's organization and inception year"
                    ],
                    "answer": "The footer is a required setting, with no default.",
                    "asked": "2026-12-14T18:38:57Z",
                    "answered": "2026-12-14T18:41:53Z"
                  },
                  {
                    "text": "Which Kotlin language and API version does Dokka analyse a library with?",
                    "options": [
                      "The version Kotlin compiles the library at, from Kotlin's own options",
                      "Kotlin's own options, and the spartanBuild setting where they name none",
                      "The spartanBuild setting alone, as the design says"
                    ],
                    "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
                    "asked": "2026-12-14T18:38:57Z",
                    "answered": "2026-12-14T18:41:53Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-14T18:41:53Z",
                "ended": "2026-12-14T18:42:30Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-14T18:41:53Z"
                },
                "detail": "The footer is a required setting with no default. The API reference is analysed with the Kotlin version the library compiles at, read from Kotlin's own options.",
                "interview": [
                  {
                    "text": "What do a library's API pages show in the footer when the library sets none?",
                    "options": [
                      "Dokka's own line, with the year of the build",
                      "The footer is a required setting",
                      "A line derived from the POM's organization and inception year"
                    ],
                    "answer": "The footer is a required setting, with no default.",
                    "asked": "2026-12-14T18:38:57Z",
                    "answered": "2026-12-14T18:41:53Z"
                  },
                  {
                    "text": "Which Kotlin language and API version does Dokka analyse a library with?",
                    "options": [
                      "The version Kotlin compiles the library at, from Kotlin's own options",
                      "Kotlin's own options, and the spartanBuild setting where they name none",
                      "The spartanBuild setting alone, as the design says"
                    ],
                    "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
                    "asked": "2026-12-14T18:38:57Z",
                    "answered": "2026-12-14T18:41:53Z"
                  }
                ]
              }
            ],
            "research": [
              {
                "since": "2026-12-14T18:42:30Z",
                "ended": "2026-12-14T19:10:32Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-14T19:00:27Z"
                },
                "detail": "Research: verifying 3 findings.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-14T18:42:30Z",
                    "research": "2026-12-14T18:43:29Z",
                    "verification": "2026-12-14T19:00:27Z",
                    "complete": "2026-12-14T19:10:32Z"
                  }
                },
                "questions": [
                  {
                    "question": "pom-entries",
                    "rows": [
                      "pom"
                    ],
                    "findings": "research/pom-entries.md",
                    "state": "complete",
                    "started": "2026-12-14T18:43:29Z",
                    "returned": "2026-12-14T19:00:05Z"
                  },
                  {
                    "question": "source-link-address",
                    "rows": [
                      "api-docs",
                      "settings-blocks"
                    ],
                    "findings": "research/source-link-address.md",
                    "state": "complete",
                    "started": "2026-12-14T18:43:29Z",
                    "returned": "2026-12-14T19:00:05Z"
                  },
                  {
                    "question": "dokka-release",
                    "rows": [
                      "api-docs"
                    ],
                    "findings": "research/dokka-release.md",
                    "state": "complete",
                    "started": "2026-12-14T18:43:29Z",
                    "returned": "2026-12-14T19:00:05Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-14T19:10:32Z",
                "ended": "2026-12-14T21:09:26Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-14T21:08:05Z"
                },
                "detail": "The consequences are recorded: what the unit publishes, what it changes in this repository, what each library's move meets, what the later units take from it, seven follow-ups and eleven known gaps.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-14T19:10:32Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-14T19:10:32Z",
                      "finished": "2026-12-14T20:30:53Z",
                      "report": "The unit's part of the design holds against the landed modules, and changes in four places: the footer is a required setting, Dokka reads at the Kotlin versions the library compiles at, from(…) adds to a default theme, and the catalog moves to Dokka 2.3.1, because 2.3.0 fails a library that inherits a private member whose type it does not see."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-14T20:30:53Z",
                      "finished": "2026-12-14T20:49:41Z",
                      "report": "The plan is drafted in full: the module with its four settings blocks, 83 tests in four sets, the two test helpers moved to the harness, the prose, and the notes for the earlier documents, in five stages."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-14T20:49:41Z",
                      "finished": "2026-12-14T20:56:13Z",
                      "report": "The plan holds: every file in it is the one that passed in the trial builds, each acceptance criterion names what meets it, and its seams match the landed modules as built. The check corrected wording alone, and nothing is left open.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-14T20:56:13Z",
                      "finished": "2026-12-14T21:08:05Z",
                      "report": "The consequences are recorded: what the unit publishes, what it changes in this repository, what each library's move meets, what the later units take from it, seven follow-ups and eleven known gaps."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-14T21:08:05Z",
                      "finished": "2026-12-14T21:09:26Z",
                      "report": "The plan and its consequences are complete, with no open decision."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-14T21:09:26Z",
                "ended": "2026-12-14T21:10:45Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-14T21:09:26Z"
                },
                "detail": "The plan and its consequences are complete, with no open decision.",
                "branch": "feat/issue-8-publishing-plugin"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-14T21:10:45Z",
                "ended": "2026-12-14T21:28:03Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-14T21:27:34Z",
                  "note": "verification reported done; Quality Review next"
                },
                "detail": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
                "stages": [
                  {
                    "id": "helpers",
                    "name": "Shared test helpers",
                    "state": "done",
                    "rows": [
                      "publishing-plugin-tests"
                    ],
                    "brief": "The in-memory project and the readers of the repository's files are in test-harness, and no plugin module keeps a copy.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "harness",
                        "name": "Write the two files and their tests",
                        "state": "done",
                        "finished": "2026-12-14T21:12:29Z"
                      },
                      {
                        "id": "landed-tests",
                        "name": "Point the landed modules' tests at them and remove the copies",
                        "state": "done",
                        "finished": "2026-12-14T21:12:58Z"
                      }
                    ],
                    "ref": "plan.md#stage-helpers",
                    "started": "2026-12-14T21:10:45Z",
                    "finished": "2026-12-14T21:13:13Z",
                    "report": "The in-memory project and the readers of the repository's files are in test-harness, and build-base and build-jvm-library use them and keep no copy. The check of the three modules passes: 239 tests in test-harness, 55 in build-base and 68 in build-jvm-library."
                  },
                  {
                    "id": "plugin",
                    "name": "The publishing plugin",
                    "state": "done",
                    "rows": [
                      "module-wiring",
                      "version-check",
                      "settings-blocks",
                      "publication",
                      "platform-detection",
                      "pom",
                      "api-docs",
                      "unsupported-modules",
                      "publishing-plugin-tests"
                    ],
                    "brief": "A Kotlin/JVM library is published with its POM and its API reference from the settings, and any other module is refused.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "root-files",
                        "name": "Add the module to the settings and the API reference, and move the catalog to Dokka 2.3.1",
                        "state": "done",
                        "finished": "2026-12-14T21:13:36Z"
                      },
                      {
                        "id": "script",
                        "name": "Write the module's build script",
                        "state": "done",
                        "finished": "2026-12-14T21:14:15Z"
                      },
                      {
                        "id": "version",
                        "name": "Write the version check",
                        "state": "done",
                        "finished": "2026-12-14T21:14:24Z"
                      },
                      {
                        "id": "settings",
                        "name": "Write the settings of the four blocks",
                        "state": "done",
                        "finished": "2026-12-14T21:14:29Z"
                      },
                      {
                        "id": "publication",
                        "name": "Write the publication and its POM",
                        "state": "done",
                        "finished": "2026-12-14T21:14:35Z"
                      },
                      {
                        "id": "api-docs",
                        "name": "Write Dokka's conventions, the Kotlin versions and the source links",
                        "state": "done",
                        "finished": "2026-12-14T21:14:40Z"
                      },
                      {
                        "id": "refusals",
                        "name": "Write the check of the module's kind",
                        "state": "done",
                        "finished": "2026-12-14T21:14:46Z"
                      },
                      {
                        "id": "plugin",
                        "name": "Write the plugin class",
                        "state": "done",
                        "finished": "2026-12-14T21:15:01Z"
                      },
                      {
                        "id": "dump",
                        "name": "Write the API dump",
                        "state": "done",
                        "finished": "2026-12-14T21:15:12Z"
                      },
                      {
                        "id": "tests",
                        "name": "Write the support, gating, component and deterministic tests and the test of two framework versions",
                        "state": "done",
                        "finished": "2026-12-14T21:15:57Z"
                      }
                    ],
                    "ref": "plan.md#stage-plugin",
                    "started": "2026-12-14T21:13:13Z",
                    "finished": "2026-12-14T21:15:57Z",
                    "report": "The module build-publishing is in the build with its plugin, its settings and its API dump, and the catalog carries Dokka 2.3.1. The check of the module passes with 69 tests (gating 7, component 32, deterministic 30), the 119 tests of build-logic pass, and the integration test of two framework versions passes."
                  },
                  {
                    "id": "nested-builds",
                    "name": "Builds of sample libraries",
                    "state": "done",
                    "rows": [
                      "publishing-plugin-tests"
                    ],
                    "brief": "What a library publishes, signs and documents is checked in the files a real build writes.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "publication",
                        "name": "Write the tests of the published files and their signatures",
                        "state": "done",
                        "finished": "2026-12-14T21:17:00Z"
                      },
                      {
                        "id": "api-docs",
                        "name": "Write the tests of the API reference",
                        "state": "done",
                        "finished": "2026-12-14T21:17:37Z"
                      },
                      {
                        "id": "settings",
                        "name": "Write the tests of the missing values and of the blocks in a script",
                        "state": "done",
                        "finished": "2026-12-14T21:18:07Z"
                      },
                      {
                        "id": "features",
                        "name": "Write the test with isolated projects and the configuration cache",
                        "state": "done",
                        "finished": "2026-12-14T21:19:16Z"
                      }
                    ],
                    "ref": "plan.md#stage-nested-builds",
                    "started": "2026-12-14T21:15:57Z",
                    "finished": "2026-12-14T21:19:16Z",
                    "report": "The integration set of build-publishing passes with its 14 tests in 1 minute: the published files and their signatures, the API reference, the missing settings, the blocks in a script, and isolated projects with the configuration cache. The tests sign with a throwaway key alone and publish to folders of their own."
                  },
                  {
                    "id": "prose",
                    "name": "Prose",
                    "state": "done",
                    "rows": [
                      "prose"
                    ],
                    "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of the settings' root say what the unit adds.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "Write the README's part",
                        "state": "done",
                        "finished": "2026-12-14T21:19:31Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Write CONTRIBUTING's part",
                        "state": "done",
                        "finished": "2026-12-14T21:19:37Z"
                      },
                      {
                        "id": "changelog",
                        "name": "Write the CHANGELOG entry",
                        "state": "done",
                        "finished": "2026-12-14T21:19:42Z"
                      },
                      {
                        "id": "kdoc",
                        "name": "Say in the KDoc of the settings' root that a block of another plugin can hold a required setting",
                        "state": "done",
                        "finished": "2026-12-14T21:19:57Z"
                      }
                    ],
                    "ref": "plan.md#stage-prose",
                    "started": "2026-12-14T21:19:16Z",
                    "finished": "2026-12-14T21:19:58Z",
                    "report": "The README has the section on the publishing plugin, CONTRIBUTING and the CHANGELOG have their parts, and the KDoc of the settings' root says that a block of another plugin can hold a required setting. build-base compiles, its API dump is unchanged, and the links of the prose resolve."
                  },
                  {
                    "id": "verification",
                    "name": "Verification",
                    "state": "done",
                    "rows": [],
                    "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "build",
                        "name": "Run ./gradlew build",
                        "state": "done",
                        "finished": "2026-12-14T21:20:45Z"
                      },
                      {
                        "id": "nested-builds",
                        "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                        "state": "done",
                        "finished": "2026-12-14T21:26:31Z"
                      },
                      {
                        "id": "api-reference",
                        "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
                        "state": "done",
                        "finished": "2026-12-14T21:27:22Z"
                      },
                      {
                        "id": "record",
                        "name": "Record the outcomes",
                        "state": "done",
                        "finished": "2026-12-14T21:27:34Z"
                      }
                    ],
                    "ref": "plan.md#stage-verification",
                    "started": "2026-12-14T21:19:58Z",
                    "finished": "2026-12-14T21:27:34Z",
                    "report": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-14T21:28:03Z",
                "ended": "2026-12-14T21:47:25Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-14T21:28:03Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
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
                  }
                ]
              },
              {
                "since": "2026-12-14T22:58:15Z",
                "ended": "2026-12-14T23:22:04Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-14T22:58:15Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-14T23:56:55Z",
                "ended": "2026-12-15T00:17:26Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-14T23:56:55Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T01:22:09Z",
                "ended": "2026-12-15T01:42:00Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T01:22:09Z",
                  "note": "Quality Review 4: running"
                },
                "detail": "Quality Review 4 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T02:33:38Z",
                "ended": "2026-12-15T02:53:12Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T02:33:38Z",
                  "note": "Quality Review 5: running"
                },
                "detail": "Quality Review 5 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T04:16:27Z",
                "ended": "2026-12-15T04:37:16Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T04:16:27Z",
                  "note": "Quality Review 6: running"
                },
                "detail": "Quality Review 6 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T05:15:41Z",
                "ended": "2026-12-15T05:36:47Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T05:15:41Z",
                  "note": "Quality Review 7: running"
                },
                "detail": "Quality Review 7 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T06:05:16Z",
                "ended": "2026-12-15T06:30:19Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T06:05:16Z",
                  "note": "Quality Review 8: running"
                },
                "detail": "Quality Review 8 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T07:11:22Z",
                "ended": "2026-12-15T07:26:33Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T07:11:22Z",
                  "note": "Quality Review 9: running"
                },
                "detail": "Quality Review 9 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T07:56:17Z",
                "ended": "2026-12-15T08:15:01Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T07:56:17Z",
                  "note": "Quality Review 10: running"
                },
                "detail": "Quality Review 10 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T08:50:42Z",
                "ended": "2026-12-15T09:07:36Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T08:50:42Z",
                  "note": "Quality Review 11: running"
                },
                "detail": "Quality Review 11 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T09:52:33Z",
                "ended": "2026-12-15T10:09:49Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T09:52:33Z",
                  "note": "Quality Review 12: running"
                },
                "detail": "Quality Review 12 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T10:14:52Z",
                "ended": "2026-12-15T10:30:37Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-15T10:14:52Z",
                  "note": "Quality Review 13: running"
                },
                "detail": "Quality Review 13 running.",
                "qa": [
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
                    "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-14T21:47:25Z",
                "ended": "2026-12-14T22:58:15Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-14T22:57:43Z",
                  "note": "library-scripts"
                },
                "detail": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Tests of what a script sets itself",
                      "state": "done",
                      "finished": "2026-12-14T22:47:49Z",
                      "report": "The plan is revised: build-base becomes an api dependency, a script's own publication named maven is refused with a clear message, a setting given in an afterEvaluate counts, and a source link is in ASCII. The tests that did not depend on the revision are added and pass."
                    },
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-14T22:47:49Z",
                      "report": "The plan is revised: build-base becomes an api dependency, a script's own publication named maven is refused with a clear message, a setting given in an afterEvaluate counts, and a source link is in ASCII. The tests that did not depend on the revision are added and pass."
                    },
                    {
                      "name": "A library's own scripts",
                      "state": "done",
                      "started": "2026-12-14T22:47:49Z",
                      "finished": "2026-12-14T22:57:43Z",
                      "report": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning."
                    }
                  ]
                },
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
                  }
                ]
              },
              {
                "since": "2026-12-14T23:22:04Z",
                "ended": "2026-12-14T23:56:55Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-14T23:56:22Z",
                  "note": "source-address"
                },
                "detail": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 2,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Tests of when a value is set",
                      "state": "done",
                      "finished": "2026-12-14T23:52:52Z",
                      "report": "The plan is revised: a source link keeps the characters of the file's path, without composing an accent with its letter, and the README says that Dokka reads Java's own classes from the JDK that runs Gradle. The tests of when a value is set and who wins are added and pass."
                    },
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-14T23:52:52Z",
                      "report": "The plan is revised: a source link keeps the characters of the file's path, without composing an accent with its letter, and the README says that Dokka reads Java's own classes from the JDK that runs Gradle. The tests of when a value is set and who wins are added and pass."
                    },
                    {
                      "name": "The address of a source link",
                      "state": "done",
                      "started": "2026-12-14T23:52:52Z",
                      "finished": "2026-12-14T23:56:22Z",
                      "report": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T00:17:26Z",
                "ended": "2026-12-15T01:22:09Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T01:21:36Z",
                  "note": "outside-sources"
                },
                "detail": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 3,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Tests of a missing or invalid address",
                      "state": "done",
                      "finished": "2026-12-15T01:08:31Z",
                      "report": "The plan is revised: a module whose sources are outside the settings directory gets no source link, and the gating set evaluates a library with the plugin. The tests of a missing or invalid repository address in a real build, of a late organization address and of a required setting's message are added and pass."
                    },
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T01:08:31Z",
                      "report": "The plan is revised: a module whose sources are outside the settings directory gets no source link, and the gating set evaluates a library with the plugin. The tests of a missing or invalid repository address in a real build, of a late organization address and of a required setting's message are added and pass."
                    },
                    {
                      "name": "A module outside the settings directory, and a gating check",
                      "state": "done",
                      "started": "2026-12-15T01:08:31Z",
                      "finished": "2026-12-15T01:21:36Z",
                      "report": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T01:42:00Z",
                "ended": "2026-12-15T02:33:38Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T02:33:10Z",
                  "note": "upload-and-address"
                },
                "detail": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 4,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Tests of what a script sets on the theme and the sources jar",
                      "state": "done",
                      "finished": "2026-12-15T02:26:53Z",
                      "report": "The plan is revised: an upload to Maven Central does not release whatever Gradle property is set, a release waits for Central's validation, and an address whose owner starts with a hyphen or whose repository is named '.' or '..' is refused. The tests of the theme beside a script's own files and of a sources jar the script asks Java for are added and pass."
                    },
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T02:26:53Z",
                      "report": "The plan is revised: an upload to Maven Central does not release whatever Gradle property is set, a release waits for Central's validation, and an address whose owner starts with a hyphen or whose repository is named '.' or '..' is refused. The tests of the theme beside a script's own files and of a sources jar the script asks Java for are added and pass."
                    },
                    {
                      "name": "An upload that does not release, and the repository's address",
                      "state": "done",
                      "started": "2026-12-15T02:26:53Z",
                      "finished": "2026-12-15T02:33:10Z",
                      "report": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T02:53:12Z",
                "ended": "2026-12-15T04:16:27Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T04:15:52Z",
                  "note": "shared-deployment"
                },
                "detail": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 5,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T04:08:34Z",
                      "report": "The plan is revised: a build that would release the library with another module's release now fails before any task runs, the harness's in-memory project gets a gating check, and the README says to leave out the Maven publish plugin's own id."
                    },
                    {
                      "name": "One upload for the build, and the in-memory project's gating check",
                      "state": "done",
                      "started": "2026-12-15T04:08:34Z",
                      "finished": "2026-12-15T04:15:52Z",
                      "report": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T04:37:16Z",
                "ended": "2026-12-15T05:15:41Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T05:15:19Z",
                  "note": "upload-version"
                },
                "detail": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 6,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T05:09:08Z",
                      "report": "The plan is revised: the check of an upload beside another module's release reads the version the upload is given, which decides whether a module is part of the deployment, in place of the publication's version; two dry runs are added for it and for a library in the root project with isolated projects."
                    },
                    {
                      "name": "The upload's own version",
                      "state": "done",
                      "started": "2026-12-15T05:09:08Z",
                      "finished": "2026-12-15T05:15:19Z",
                      "report": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T05:36:47Z",
                "ended": "2026-12-15T06:05:16Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T06:04:58Z",
                  "note": "upload-version-tests"
                },
                "detail": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595.",
                "remediation": {
                  "pass": 7,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T06:01:57Z",
                      "report": "The plan is revised: the integration test of a publication at a snapshot version asserts the versions it rests on, and an upload with no version gets a dry run of its own; a script that changes its version once the task graph is ready is recorded as a risk."
                    },
                    {
                      "name": "The tests of the upload's version",
                      "state": "done",
                      "started": "2026-12-15T06:01:57Z",
                      "finished": "2026-12-15T06:04:58Z",
                      "report": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T06:30:19Z",
                "ended": "2026-12-15T07:11:22Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T07:10:56Z",
                  "note": "upload-repository"
                },
                "detail": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 8,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T07:06:39Z",
                      "report": "The plan is revised: the check of an upload beside another module's release also reads the address of the upload's repository, which the Maven publish plugin chose before the script's own afterEvaluate actions, so a version changed after that choice no longer gets past it; the decision becomes a function with deterministic and gating tests, and each refusal below the root is shown to name no other library."
                    },
                    {
                      "name": "The upload's repository",
                      "state": "done",
                      "started": "2026-12-15T07:06:39Z",
                      "finished": "2026-12-15T07:10:56Z",
                      "report": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T07:26:33Z",
                "ended": "2026-12-15T07:56:17Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T07:55:49Z",
                  "note": "lazy-refusal"
                },
                "detail": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 9,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T07:51:32Z",
                      "report": "The plan is revised: the check of an upload beside a release looks the two tasks of the upload up by name and finds them in the task graph by path, so it creates neither in a build that does not run them, and two integration tests show it."
                    },
                    {
                      "name": "The refusal creates no task",
                      "state": "done",
                      "started": "2026-12-15T07:51:32Z",
                      "finished": "2026-12-15T07:55:49Z",
                      "report": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T08:15:01Z",
                "ended": "2026-12-15T08:50:42Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T08:50:18Z",
                  "note": "customize-receiver"
                },
                "detail": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning.",
                "remediation": {
                  "pass": 10,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "The names of the upload's tasks pinned",
                      "state": "done",
                      "finished": "2026-12-15T08:17:07Z",
                      "report": "A component test pins the names of the Maven publish plugin's two tasks that the check of an upload looks up. The module's check passes with 128 tests and the whole build with 610."
                    },
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T08:46:03Z",
                      "report": "The plan is revised: inside pom's customize block the settings' own license and developer blocks were still in reach and set the settings rather than the POM, so customize's type argument carries the settings' marker, which build-base lets mark a type, and the integration test of misplaced blocks covers both."
                    },
                    {
                      "name": "The receiver of customize",
                      "state": "done",
                      "started": "2026-12-15T08:46:03Z",
                      "finished": "2026-12-15T08:50:18Z",
                      "report": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T09:07:36Z",
                "ended": "2026-12-15T09:52:33Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T09:52:06Z",
                  "note": "exact-tests"
                },
                "detail": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612.",
                "remediation": {
                  "pass": 11,
                  "route": "remediation",
                  "steps": [
                    {
                      "name": "Plan revised",
                      "state": "done",
                      "finished": "2026-12-15T09:46:37Z",
                      "report": "The plan is revised: the names of the upload's two tasks are internal and asserted by the component test, the harness reads a catalog key as it is written, and a gating test reads the marker of customize's type argument with the Kotlin reflection that Gradle's API already brings."
                    },
                    {
                      "name": "Exact tests",
                      "state": "done",
                      "started": "2026-12-15T09:46:37Z",
                      "finished": "2026-12-15T09:52:06Z",
                      "report": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T10:09:49Z",
                "ended": "2026-12-15T10:14:52Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T10:14:25Z",
                  "note": "exact-tests"
                },
                "detail": "The gating set checks each of the plugin's refusals: a module of another kind, a missing required setting, an API reference without a footer, an address that is not a repository's page, and a build-base of another version, each with a fragment of its message. Each test fails where its refusal does nothing. The module's check passes with 134 tests, gating 15, and the whole build with 617.",
                "remediation": {
                  "pass": 12,
                  "route": "remediation",
                  "steps": [
                    {
                      "name": "The refusals checked before a commit",
                      "state": "done",
                      "finished": "2026-12-15T10:14:25Z",
                      "report": "The gating set checks each of the plugin's refusals: a module of another kind, a missing required setting, an API reference without a footer, an address that is not a repository's page, and a build-base of another version, each with a fragment of its message. Each test fails where its refusal does nothing. The module's check passes with 134 tests, gating 15, and the whole build with 617."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-15T10:30:37Z",
                "ended": "2026-12-15T10:32:45Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-15T10:32:21Z",
                  "note": "exact-tests"
                },
                "detail": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618.",
                "remediation": {
                  "pass": 13,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "name": "The refusal of a publication named maven checked before a commit",
                      "state": "done",
                      "finished": "2026-12-15T10:32:21Z",
                      "report": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618."
                    }
                  ]
                },
                "qa": [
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
                    "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "publication": "The publication to Maven Central",
            "platform-detection": "The platform, detected once",
            "pom": "The POM from the settings",
            "api-docs": "The API documentation",
            "settings-blocks": "The four settings blocks on `spartanBuild`",
            "unsupported-modules": "The rejection of unsupported modules",
            "version-check": "The failure on another framework version",
            "module-wiring": "The module and its build",
            "publishing-plugin-tests": "The publishing plugin's tests",
            "prose": "The README and the CHANGELOG"
          }
        },
        "tests": {
          "base": "main",
          "updated": "2026-12-15T10:32:21Z",
          "added": [
            {
              "class": "InMemoryProjectsComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt",
              "tests": 3,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 8,
                "at": "2026-12-15T06:30:19Z"
              }
            },
            {
              "class": "RepositoryFilesComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt",
              "tests": 6,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "exact-tests",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 12,
                "at": "2026-12-15T10:09:49Z"
              }
            },
            {
              "class": "ApiDocsComponentTest",
              "module": "build-publishing",
              "testSet": "component",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
              "tests": 19,
              "rows": [
                "api-docs",
                "publishing-plugin-tests"
              ],
              "stage": "upload-and-address",
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "AppliedPluginsComponentTest",
              "module": "build-publishing",
              "testSet": "component",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
              "tests": 3,
              "rows": [
                "settings-blocks",
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "PomComponentTest",
              "module": "build-publishing",
              "testSet": "component",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt",
              "tests": 14,
              "rows": [
                "pom",
                "publishing-plugin-tests"
              ],
              "stage": "outside-sources",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "PublicationComponentTest",
              "module": "build-publishing",
              "testSet": "component",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt",
              "tests": 15,
              "rows": [
                "publication",
                "platform-detection",
                "module-wiring",
                "publishing-plugin-tests"
              ],
              "stage": "exact-tests",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 12,
                "at": "2026-12-15T10:09:49Z"
              }
            },
            {
              "class": "UnsupportedModuleComponentTest",
              "module": "build-publishing",
              "testSet": "component",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
              "tests": 7,
              "rows": [
                "unsupported-modules",
                "publishing-plugin-tests",
                "module-wiring"
              ],
              "stage": "source-address",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "FrameworkVersionDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FrameworkVersionDeterministicTest.kt",
              "tests": 6,
              "rows": [
                "version-check",
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "GitHubRepositoryDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt",
              "tests": 31,
              "rows": [
                "pom",
                "api-docs",
                "publishing-plugin-tests"
              ],
              "stage": "upload-and-address",
              "result": {
                "state": "passed",
                "passed": 31,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-15T04:37:16Z"
              }
            },
            {
              "class": "KotlinPluginDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinPluginDeterministicTest.kt",
              "tests": 2,
              "rows": [
                "unsupported-modules",
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/BuildVersionsGatingTest.kt",
              "tests": 1,
              "rows": [
                "version-check",
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt",
              "tests": 4,
              "rows": [
                "module-wiring",
                "publishing-plugin-tests"
              ],
              "stage": "library-scripts",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "TestEnvironmentGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestEnvironmentGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "FrameworkVersionIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/FrameworkVersionIntegrationTest.kt",
              "tests": 1,
              "rows": [
                "version-check",
                "publishing-plugin-tests"
              ],
              "stage": "plugin",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "ApiDocsIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ApiDocsIntegrationTest.kt",
              "tests": 3,
              "rows": [
                "api-docs",
                "publishing-plugin-tests"
              ],
              "stage": "nested-builds",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "BuildFeaturesIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
              "tests": 4,
              "rows": [
                "api-docs",
                "publishing-plugin-tests",
                "module-wiring"
              ],
              "stage": "lazy-refusal",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 10,
                "at": "2026-12-15T08:15:01Z"
              }
            },
            {
              "class": "MissingSettingIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/MissingSettingIntegrationTest.kt",
              "tests": 4,
              "rows": [
                "settings-blocks",
                "pom",
                "api-docs",
                "publishing-plugin-tests"
              ],
              "stage": "outside-sources",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "PublicationIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt",
              "tests": 3,
              "rows": [
                "publication",
                "platform-detection",
                "pom",
                "publishing-plugin-tests"
              ],
              "stage": "nested-builds",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "SettingsBlocksIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
              "tests": 2,
              "rows": [
                "settings-blocks",
                "publishing-plugin-tests"
              ],
              "stage": "customize-receiver",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 11,
                "at": "2026-12-15T09:07:36Z"
              }
            },
            {
              "class": "SigningIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SigningIntegrationTest.kt",
              "tests": 2,
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "stage": "nested-builds",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "RequiredSettingDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/RequiredSettingDeterministicTest.kt",
              "tests": 3,
              "rows": [
                "pom",
                "api-docs",
                "publishing-plugin-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              },
              "stage": "outside-sources"
            },
            {
              "class": "FilePathDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FilePathDeterministicTest.kt",
              "tests": 6,
              "rows": [
                "api-docs",
                "publishing-plugin-tests"
              ],
              "stage": "outside-sources",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "PluginAppliesGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "outside-sources",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-15T02:53:12Z"
              }
            },
            {
              "class": "ReleaseIntegrationTest",
              "module": "build-publishing",
              "testSet": "integration",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
              "tests": 11,
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "stage": "lazy-refusal",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 10,
                "at": "2026-12-15T08:15:01Z"
              }
            },
            {
              "class": "InMemoryProjectsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "shared-deployment",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 8,
                "at": "2026-12-15T06:30:19Z"
              }
            },
            {
              "class": "UploadWithoutReleaseDeterministicTest",
              "module": "build-publishing",
              "testSet": "deterministic",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt",
              "tests": 13,
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "stage": "upload-repository",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 9,
                "at": "2026-12-15T07:26:33Z"
              }
            },
            {
              "class": "UploadWithoutReleaseGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UploadWithoutReleaseGatingTest.kt",
              "tests": 1,
              "rows": [
                "publication",
                "publishing-plugin-tests"
              ],
              "stage": "upload-repository",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 9,
                "at": "2026-12-15T07:26:33Z"
              }
            },
            {
              "class": "SettingsBlocksGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/SettingsBlocksGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "exact-tests",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 12,
                "at": "2026-12-15T10:09:49Z"
              }
            },
            {
              "class": "RefusalsGatingTest",
              "module": "build-publishing",
              "testSet": "gating",
              "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
              "tests": 6,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "Quality Review 12 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 13,
                "at": "2026-12-15T10:30:37Z"
              }
            }
          ],
          "amended": [
            {
              "class": "DetektConventionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
              "tests": 13,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "SpartanBuildExtensionComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
              "tests": 9,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "TargetSeamComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
              "tests": 9,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "WriteDetektBaselineConfigComponentTest",
              "module": "build-base",
              "testSet": "component",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
              "tests": 2,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
              "tests": 4,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-base",
              "testSet": "gating",
              "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "ApiValidationComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
              "tests": 6,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "AppliedPluginsComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
              "tests": 3,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "CompilerSettingsComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
              "tests": 17,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "TestSourceSetComponentTest",
              "module": "build-jvm-library",
              "testSet": "component",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
              "tests": 2,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "BuildVersionsGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "PublishedPluginGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
              "tests": 4,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "TestSetsGatingTest",
              "module": "build-jvm-library",
              "testSet": "gating",
              "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "BuildLogicSourceComponentTest",
              "module": "test-harness",
              "testSet": "component",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
              "tests": 6,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "BuildSupportGatingTest",
              "module": "test-harness",
              "testSet": "gating",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
              "tests": 13,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "shared-deployment",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-15T04:37:16Z"
              }
            },
            {
              "class": "TestSetsGatingTest",
              "module": "test-harness",
              "testSet": "gating",
              "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
              "tests": 1,
              "rows": [
                "publishing-plugin-tests"
              ],
              "stage": "helpers"
            },
            {
              "class": "RootBuildFilesGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "tests": 15,
              "rows": [
                "module-wiring"
              ],
              "stage": "plugin"
            }
          ],
          "relevant": [],
          "rowNames": {
            "publication": "The publication to Maven Central",
            "platform-detection": "The platform, detected once",
            "pom": "The POM from the settings",
            "api-docs": "The API documentation",
            "settings-blocks": "The four settings blocks on `spartanBuild`",
            "unsupported-modules": "The rejection of unsupported modules",
            "version-check": "The failure on another framework version",
            "module-wiring": "The module and its build",
            "publishing-plugin-tests": "The publishing plugin's tests"
          }
        },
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
            }
          ],
          "activeMs": 60361000,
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
          "merged": null
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "Publication to Maven Central and the API documentation are configured again in each library. KotlinBottools takes its group and version from constants and sets the platform, the POM and Dokka in its own script, and MyGameServer configures its publication in its root script.",
        "evidence": [
          "`KotlinBottools/build-logic/src/main/kotlin/bottools.published-library.gradle.kts:23-24` — the group and version from constants; `:34` the platform; `:36-58` the POM; `:67-87` Dokka",
          "`MyGameServer/build.gradle.kts:29-59` — the publication configured in the root script",
          "`research/publishing-plugin-shape.md` — `configureBasedOnAppliedPlugins` detects the platform after every plugin is applied, and `configure(...)` finalizes it"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-publishing-plugin-detecting",
          "name": "One publishing plugin that detects the platform once every plugin is applied, its settings blocks attached to `spartanBuild`",
          "verdict": "accepted",
          "summary": "Applying it before or after the library plugin gives one result; it supports a Kotlin/JVM module at `1.0.0` and rejects any other kind with one clear error.",
          "source": "architecture.md §6.5",
          "link": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "plugin-per-target",
          "name": "One publishing plugin per target, or a platform call made by each library plugin",
          "verdict": "declined",
          "why": "The first adds Stable Core ids that detection makes unnecessary; the second couples two published modules and leaves a module with no library plugin unconfigured.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "explicit-configure",
          "name": "The publishing plugin calls `configure(KotlinJvm(...))` itself when Kotlin/JVM is applied",
          "verdict": "deferred",
          "why": "Only if the detection gives different results in the two application orders (assumption A3); this unit's tests settle it.",
          "source": "architecture.md §3, A3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The publishing plugin applies the base plugin, Dokka and the base plugin of `com.vanniktech.maven.publish`.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "Every publication goes to Maven Central, signed, with a sources jar, a Dokka javadoc jar and the POM from the settings.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "The coordinates are Gradle's `group`, the project name and `version`, read lazily.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "The platform is detected once, after every plugin is applied, so the order of the library and publishing plugins does not matter.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "Four settings blocks attach to `spartanBuild` where the plugin is applied: the repository, the POM, the API documentation and the checks.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "The API documentation runs with `failOnWarning` and `reportUndocumented`, the organization's theme and source links.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          },
          {
            "text": "At `1.0.0` the plugin publishes a Kotlin/JVM module and rejects every other kind with one clear error.",
            "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
            "excerpt": {
              "ref": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
              "heading": "6.5 The publishing plugin: publication and API documentation (`build-publishing`)",
              "paragraph": "Responsibility: publish a library module to Maven Central with its documentation.",
              "hash": "f28d359024ab"
            }
          }
        ],
        "defense": "One plugin publishes a library module with its documentation, whichever library plugin it sits beside: one platform detection after every plugin is applied makes the order of the two irrelevant and spares a Stable Core id per target. Its settings blocks attach to the one `spartanBuild`, and at `1.0.0` it accepts a Kotlin/JVM module only, so what it does on another kind is not frozen before a plugin that needs it has shown what it needs.",
        "steps": [],
        "tests": [
          "integration — the publication, signing, the jars and the POM, the detection in both application orders, the Dokka conventions, the four settings blocks, the rejection of unsupported modules and the failure on a `build-base` of another framework version"
        ],
        "leaves": [
          "The four checks' scans, settings and wiring (unit 7): the checks block is a shell here",
          "The root Dokka aggregate, which is the root project's (unit 1)",
          "Kotlin Multiplatform modules (follow-up F1)"
        ],
        "risks": [
          "`configureBasedOnAppliedPlugins` must give one result in both application orders; if not, the plugin calls `configure(KotlinJvm(...))` itself (assumption A3)",
          "A block attached to `spartanBuild` must get a type-safe accessor in a library's script; if not, the publishing settings become a second top-level extension before the release unit (assumption A4)",
          "Dokka 2.3.0 with `failOnWarning` and `reportUndocumented` must pass on Kotlin 2.5.0 sources without the unreleased fix for Dokka issue 4620; if not, the framework moves to the first Dokka release that carries it (assumption A8)"
        ],
        "source": "architecture.md §6.5, §11 unit 6",
        "link": "architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#8's run has started; it is not merged yet."
      }
    },
    {
      "id": "publication-checks",
      "group": "Plugins",
      "name": "The published-output checks",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "unit": {
        "n": 7,
        "slug": "publication-checks",
        "blockedBy": [
          8
        ],
        "issue": 9,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The checks that hold a publication to the organization's rules live in KotlinBottools' build logic, tied to it. Its release-metadata check reads a property named for KotlinBottools, and the other libraries' copies have drifted: WebTools' Java-floor check fails any jar without a class.",
        "evidence": [
          "`KotlinBottools/build-logic/src/main/kotlin/` — `VerifyJavaFloor`, `VerifyNoLoggingBackend`, `VerifyReleasableMetadata`, `VerifyUmbrellaSourcesJar`, `VerifyUmbrellaJavadocJar` and their scans",
          "`KotlinBottools/build-logic/src/main/kotlin/BotToolsBuild.kt:255-256` — the version read eagerly and the property `bottools.releaseTag`",
          "`KotlinBottools/build-logic/src/main/kotlin/VerifyJavaFloor.kt:91` — a module with no source passes, where WebTools' copy fails"
        ],
        "source": "architecture.md",
        "link": "architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "generic-kotlinbottools-checks",
          "name": "KotlinBottools' four checks made generic: a pure scan and a task each, their settings on `spartanBuild`",
          "verdict": "accepted",
          "summary": "The release tag read from one generic property in three accepted forms; the version read lazily; every enabled check joined to `check`, the release-metadata check before every publication; the framework's barred logging modules kept inside the framework.",
          "source": "architecture.md §6.6",
          "link": "architecture.md#66-the-published-output-checks-build-publishing"
        },
        {
          "id": "default-list-in-setting",
          "name": "A default list inside a collection setting, with `append` documented",
          "verdict": "declined",
          "why": "A library that wrote `add` would silently check against none of the framework's barred modules; keeping the framework's list out of the setting removes the mistake.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "webtools-floor-form",
          "name": "WebTools' Java-floor check, which fails any jar without a class",
          "verdict": "declined",
          "why": "KotlinBottools' form lets a module with no source pass.",
          "source": "architecture.md §6.6",
          "link": "architecture.md#66-the-published-output-checks-build-publishing"
        },
        {
          "id": "umbrella-count-guards",
          "name": "MyGameTools' count and package-name guards for an umbrella's jars",
          "verdict": "declined",
          "why": "The umbrella checks derive their expectation from the modules' real sources, so the guards give way to them.",
          "source": "architecture.md §6.6",
          "link": "architecture.md#66-the-published-output-checks-build-publishing"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Four checks guard the published output: the Java floor, the logging backend, the release metadata and the umbrella jars.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "Each check is a pure scan with no Gradle type, inside a task.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "The umbrella-jar checks are off by default, and the other three are on.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "Every enabled check is joined to `check`.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "The release-metadata check runs before every publication to any repository.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "A release passes its tag in one Gradle property with a generic name, accepted as the version, as the version with a leading `v`, or as `<artifactId>-<version>`.",
            "ref": "architecture.md#66-the-published-output-checks-build-publishing",
            "excerpt": {
              "ref": "architecture.md#66-the-published-output-checks-build-publishing",
              "heading": "6.6 The published-output checks (`build-publishing`)",
              "paragraph": "Responsibility: fail a build whose published output breaks an organization rule.",
              "hash": "64e08bb84c66"
            }
          },
          {
            "text": "The framework's list of barred logging modules stays inside the check, and the setting holds only a library's additions.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "283faeb388b8"
            }
          }
        ],
        "defense": "The organization's rules on published output, implemented once: KotlinBottools' four checks made generic, each a pure scan inside a task, so every scan is tested without Gradle. A library sets only what is its own (its floor, its strict pins, its additions to the barred modules), and the framework's own list stays inside the check, so `add` never drops it silently.",
        "steps": [],
        "tests": [
          "gating, component and deterministic — each pure scan",
          "integration — the tasks, their settings, their wiring to `check` and before every publication, and the lazy version read"
        ],
        "leaves": [
          "Building an umbrella, and `verifyDocsAggregate` over a root aggregate (follow-up F3)"
        ],
        "risks": [
          "The release-tag property's name is Stable Core from `1.0.0`: a renamed property would drop the tag from the check without a failure"
        ],
        "source": "architecture.md §6.6, §11 unit 7",
        "link": "architecture.md#66-the-published-output-checks-build-publishing"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #9; its run has not started. It starts once #8 has landed."
      }
    },
    {
      "id": "version-catalog",
      "group": "Catalog and markers",
      "name": "The published version catalog",
      "system": "version-catalog",
      "where": "gradle/libs.versions.toml, build-catalog/",
      "unit": {
        "n": 8,
        "slug": "version-catalog",
        "blockedBy": [
          3
        ],
        "issue": 10,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No catalog carries the organization's tool versions. Each library pins Kotlin, Dokka, detekt and the publishing plugin itself, and the pins have drifted between libraries.",
        "evidence": [
          "`research/codebase-blast-radius.md` §1 — the libraries differ in Kotlin version among others",
          "`architecture.md` §8.2, §8.3 — WebTools and MyGameTools on Kotlin 2.2.0, MyGameTools on Dokka 2.2.0",
          "`research/version-catalog-publication.md` — a catalog publishes with `toml` packaging and no jars"
        ],
        "source": "architecture.md",
        "link": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "options": [
        {
          "id": "file-as-source",
          "name": "`gradle/libs.versions.toml` as the one source, published by a `version-catalog` module that adds the three plugins at its version",
          "verdict": "accepted",
          "summary": "Three readers of one file: the catalog module publishes it, the plugin modules and `build-logic` read it as `libs`, and the run-time versions are generated into constants of `build-base`; entries only this repository needs live in a second file.",
          "source": "architecture.md §6.2",
          "link": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
        },
        {
          "id": "generated-catalog",
          "name": "A catalog declared in code with the file generated from it, or versions kept in the plugins with the catalog generated from them",
          "verdict": "declined",
          "why": "The same build cannot import a generated file in its settings, and the catalog module would have to read other projects' state, which isolated projects forbid.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle/libs.versions.toml` is the one source of every version the conventions use.",
            "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
            "excerpt": {
              "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
              "heading": "6.2 The version catalog (`gradle/libs.versions.toml`, `build-catalog`)",
              "paragraph": "Responsibility: be the single source of every version the conventions use, and publish it.",
              "hash": "e37e89c825f1"
            }
          },
          {
            "text": "`build-catalog` publishes that file with the framework's three plugins added at the module's version.",
            "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
            "excerpt": {
              "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
              "heading": "6.2 The version catalog (`gradle/libs.versions.toml`, `build-catalog`)",
              "paragraph": "Responsibility: be the single source of every version the conventions use, and publish it.",
              "hash": "e37e89c825f1"
            }
          },
          {
            "text": "Every alias name is Stable Core, pinned by a test.",
            "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
            "excerpt": {
              "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
              "heading": "6.2 The version catalog (`gradle/libs.versions.toml`, `build-catalog`)",
              "paragraph": "Responsibility: be the single source of every version the conventions use, and publish it.",
              "hash": "e37e89c825f1"
            }
          },
          {
            "text": "A version only this repository's build needs lives in a second catalog file, never in the published one.",
            "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
            "excerpt": {
              "ref": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
              "heading": "6.2 The version catalog (`gradle/libs.versions.toml`, `build-catalog`)",
              "paragraph": "Responsibility: be the single source of every version the conventions use, and publish it.",
              "hash": "e37e89c825f1"
            }
          }
        ],
        "defense": "One file is the single source of every version the conventions use, read three ways: published by the catalog module, read as `libs` by the plugin modules and `build-logic`, and generated into the base plugin's constants. The catalog is a library's one pin, which keeps a build on one framework version; an entry only this repository needs stays in the second file, since publishing the file publishes every entry.",
        "steps": [],
        "tests": [
          "The catalog's plugin entries are exactly the three ids at the build's version, and a test pins the alias set"
        ],
        "leaves": [
          "The tests that tie each plugin module to the file (units 4 to 6)"
        ],
        "risks": [
          "Every alias name is Stable Core from `1.0.0`: a removed or renamed alias fails a library's script compile, and none can be put behind an opt-in",
          "Maven Central meets the catalog first at the release (assumption A11)"
        ],
        "source": "architecture.md §6.2, §11 unit 8",
        "link": "architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #10; its run has not started. It starts once #3 has landed."
      }
    },
    {
      "id": "markers",
      "group": "Catalog and markers",
      "name": "The markers module",
      "system": "markers",
      "where": "markers-core/, markers-core-commoncheck/",
      "unit": {
        "n": 9,
        "slug": "markers",
        "blockedBy": [
          3,
          4
        ],
        "issue": 11,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "`@SupportedExtension` exists three times, in three packages. GeneralTools' copy has no `CONSTRUCTOR` target and is used in shared multiplatform code.",
        "evidence": [
          "`KotlinBottools/bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt`",
          "`MyGameTools/gametools-core/src/main/kotlin/com/spartanlabs/gaming/annotation/SupportedExtension.kt`",
          "`GeneralTools/src/commonMain/kotlin/generaltools/SupportedExtension.kt` — package `com.spartanlabs.generaltools`, without the `CONSTRUCTOR` target"
        ],
        "source": "architecture.md",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "multiplatform-one-jvm-target",
          "name": "A Kotlin Multiplatform `markers-core` with one JVM target, its root POM depending on `markers-core-jvm`",
          "verdict": "accepted",
          "summary": "On its own version line; Java 11, language and API version 2.3 with the standard library at 2.3.0 so a Kotlin 2.2.0 compiler reads it; targets can be added later with no change for its users.",
          "source": "architecture.md §6.7",
          "link": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
        },
        {
          "id": "jvm-only-artifact",
          "name": "A separate JVM-only markers artifact",
          "verdict": "declined",
          "why": "Adding targets later would change what its users depend on.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`markers-core` is a Kotlin Multiplatform library with one JVM target, on its own version line.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "Its first release holds `@SupportedExtension` alone, in KotlinBottools' shape, in package `com.spartanlabs.annotation`.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "Its root POM depends on `markers-core-jvm`, so a consumer that reads only the POM resolves the classes.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "Its JVM variants target Java 11, at language and API version 2.3 with the standard library pinned at 2.3.0.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "The unpublished `markers-core-commoncheck` compiles the shared sources for JavaScript, with a guard that the shared directory holds sources.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "A Kotlin 2.2.0 build on Java 11 and a consumer that reads only the POM prove the publication against a file repository.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          },
          {
            "text": "No plugin module depends on the markers, and no plugin adds them to a library.",
            "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
            "excerpt": {
              "ref": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
              "heading": "6.7 The markers (`markers-core`, `markers-core-commoncheck`)",
              "paragraph": "Responsibility: give every library one `@SupportedExtension`.",
              "hash": "61a58017d5f0"
            }
          }
        ],
        "defense": "One `@SupportedExtension` for every library, on a version line of its own, released only when it changes. A multiplatform module with one JVM target lets targets be added later with no change for its users, the root POM's dependency on the JVM artifact keeps a Maven-only consumer working, and no plugin module depends on it, so the two lines share nothing.",
        "steps": [],
        "tests": [
          "end-to-end — a Kotlin 2.2.0 JVM build on Java 11 and a consumer that reads only the POM, both against a file repository",
          "The JavaScript compile of the shared sources, with its guard that the shared directory holds sources"
        ],
        "leaves": [
          "JavaScript and Wasm targets (follow-up F6)"
        ],
        "risks": [
          "The root-POM rewrite must work with the configuration cache; if not, the markers' publication tasks are declared incompatible with it, in this repository's build only (assumption A5)",
          "A Kotlin 2.2.0 compiler on Java 11 must compile against the markers; if not, they move to language and API version 2.2 with the standard library at 2.2.0 (assumption A6)",
          "The move to package `com.spartanlabs.annotation` is a breaking change for MyGameTools' and GeneralTools' consumers when each library adopts the markers, in its own major release"
        ],
        "source": "architecture.md §6.7, §11 unit 9",
        "link": "architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #11; its run has not started. It starts once #3 and #4 have landed."
      }
    },
    {
      "id": "acceptance",
      "group": "Proof, site and release",
      "name": "The acceptance tests",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "unit": {
        "n": 10,
        "slug": "acceptance",
        "blockedBy": [
          7,
          9,
          10,
          4
        ],
        "issue": 12,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "Nothing proves the framework as a library consumes it. The conventions that build this repository are not the ones it ships, and a library's own Kotlin plugin version, the root `apply false` rule and the catalog import can be tested only against published artifacts.",
        "evidence": [
          "`architecture.md` §5 — the conventions the framework ships are not what builds the framework",
          "`architecture.md` §12 — two copies of the conventions in this repository; a plugin module's metadata version decides every library's script compile",
          "`research/README.md` Summary, Testing the plugins — four behaviours can be tested only against published artifacts"
        ],
        "source": "architecture.md",
        "link": "architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "published-files",
          "name": "An unpublished `acceptance-tests` module that tests the framework from its file-repository publication, its own published files included",
          "verdict": "accepted",
          "summary": "The end-to-end and nonfunctional sets, the issue's second acceptance criterion as a test, and assertions on the framework's own jars, POMs, metadata, marker artifacts and catalog.",
          "source": "architecture.md §6.9",
          "link": "architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "own-checks-on-own-modules",
          "name": "The framework's own checks applied to the framework's modules",
          "verdict": "declined",
          "why": "Not possible in a build that produces them; the acceptance tests assert the same facts from the published files.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`acceptance-tests` proves the framework from its published files alone, through a file repository and never a project dependency.",
            "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
            "excerpt": {
              "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
              "heading": "6.9 The acceptance tests (`acceptance-tests`)",
              "paragraph": "Responsibility: prove the framework as a library consumes it, from published files alone.",
              "hash": "71c72d9fa266"
            }
          },
          {
            "text": "A JVM library that applies the JVM library and publishing plugins by catalog alias is tested to get every required convention with its own settings.",
            "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
            "excerpt": {
              "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
              "heading": "6.9 The acceptance tests (`acceptance-tests`)",
              "paragraph": "Responsibility: prove the framework as a library consumes it, from published files alone.",
              "hash": "71c72d9fa266"
            }
          },
          {
            "text": "The framework's own published files are asserted: every module's jars, POM and module metadata, Java 17 plugin classes with metadata a Gradle 9.7.1 script compiler reads, the three marker artifacts, and the catalog's three plugin ids.",
            "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
            "excerpt": {
              "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
              "heading": "6.9 The acceptance tests (`acceptance-tests`)",
              "paragraph": "Responsibility: prove the framework as a library consumes it, from published files alone.",
              "hash": "71c72d9fa266"
            }
          },
          {
            "text": "Publication is tested unsigned at a snapshot version and signed with a throwaway key, with a consumer resolving the result.",
            "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
            "excerpt": {
              "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
              "heading": "6.9 The acceptance tests (`acceptance-tests`)",
              "paragraph": "Responsibility: prove the framework as a library consumes it, from published files alone.",
              "hash": "71c72d9fa266"
            }
          },
          {
            "text": "Configuration-cache store and reuse, and one run with isolated projects, are tested.",
            "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
            "excerpt": {
              "ref": "architecture.md#69-the-acceptance-tests-acceptance-tests",
              "heading": "6.9 The acceptance tests (`acceptance-tests`)",
              "paragraph": "Responsibility: prove the framework as a library consumes it, from published files alone.",
              "hash": "71c72d9fa266"
            }
          }
        ],
        "defense": "The framework proved as a library consumes it, from its published files alone, which also stands in for the checks the framework's own modules cannot apply in the build that produces them. It turns the issue's second acceptance criterion into a test.",
        "steps": [],
        "tests": [
          "end-to-end and nonfunctional, over the file-repository publication — a JVM library that applies the JVM library and publishing plugins by catalog alias; a multi-module library with the root `apply false` lines and the Dokka aggregate, and the failing case without them; a library that requests its own Kotlin plugin version; the catalog imported by coordinates; publication unsigned and signed, with a consumer resolving it; configuration-cache store and reuse, and one run with isolated projects",
          "The framework's own files: every module's jars, POM and module metadata, Java 17 plugin classes with metadata a Gradle 9.7.1 script compiler reads, the three marker artifacts and the catalog's three plugin ids"
        ],
        "leaves": [
          "The test that compiles each of the README's script snippets (unit 12)"
        ],
        "risks": [
          "Every test starts a nested build, and the published-repository tests first publish the framework line's modules, three with Dokka jars: the time is unmeasured, and this unit measures it (assumption A9)",
          "A file repository proves the marker artifacts and the catalog only so far: Maven Central meets them first at the release (assumption A11)"
        ],
        "source": "architecture.md §6.9, §11 unit 10",
        "link": "architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #12; its run has not started. It starts once #7, #9, #10 and #4 have landed."
      }
    },
    {
      "id": "project-site",
      "group": "Proof, site and release",
      "name": "The project site",
      "system": "project-site",
      "where": "website/, .github/workflows/pages.yml",
      "unit": {
        "n": 11,
        "slug": "project-site",
        "blockedBy": [
          5,
          6
        ],
        "issue": 13,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository has no project site. There is no landing page and no published API reference at `/api/`, which the organization's rule on API documentation and project sites asks for.",
        "evidence": [
          "`architecture.md` §2 — the baseline holds only a one-line `README.md`",
          "`architecture.md` §6.11 — the landing page, the Pages workflow and the check that the aggregated Dokka output exists"
        ],
        "source": "architecture.md",
        "link": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
      },
      "options": [
        {
          "id": "site-and-pages",
          "name": "A `website/` landing page and a Pages workflow publishing the root Dokka aggregate at `/api/`",
          "verdict": "accepted",
          "summary": "Deploy permissions on the deploy job only; the branding files come with the repository build, since every module's Dokka configuration reads them; the Pages source is a repository setting applied outside the tree.",
          "source": "architecture.md §6.11",
          "link": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The project site publishes a landing page and the aggregated API reference at `/api/`.",
            "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
            "excerpt": {
              "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
              "heading": "6.11 The project site (`website/`, `docs/brand/`, `docs/dokka/styles/`, `.github/workflows/pages.yml`)",
              "paragraph": "Responsibility: publish the landing page and the aggregated API reference at `/api/` (R-104).",
              "hash": "f08515a6da16"
            }
          },
          {
            "text": "`pages.yml` grants the deploy permissions to the deploy job only.",
            "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
            "excerpt": {
              "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
              "heading": "6.11 The project site (`website/`, `docs/brand/`, `docs/dokka/styles/`, `.github/workflows/pages.yml`)",
              "paragraph": "Responsibility: publish the landing page and the aggregated API reference at `/api/` (R-104).",
              "hash": "f08515a6da16"
            }
          },
          {
            "text": "A check fails the site build when the aggregated Dokka output is missing.",
            "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
            "excerpt": {
              "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
              "heading": "6.11 The project site (`website/`, `docs/brand/`, `docs/dokka/styles/`, `.github/workflows/pages.yml`)",
              "paragraph": "Responsibility: publish the landing page and the aggregated API reference at `/api/` (R-104).",
              "hash": "f08515a6da16"
            }
          },
          {
            "text": "The repository's Pages source is a repository setting, set by hand.",
            "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
            "excerpt": {
              "ref": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml",
              "heading": "6.11 The project site (`website/`, `docs/brand/`, `docs/dokka/styles/`, `.github/workflows/pages.yml`)",
              "paragraph": "Responsibility: publish the landing page and the aggregated API reference at `/api/` (R-104).",
              "hash": "f08515a6da16"
            }
          }
        ],
        "defense": "The repository's landing page and its aggregated API reference, as the organization's documentation rule asks of every library. The deploy permissions sit on the deploy job only, where two libraries' Pages workflows grant them to the job that runs Gradle.",
        "steps": [],
        "tests": [
          "A check that fails the site build when the aggregated Dokka output is missing"
        ],
        "leaves": [],
        "risks": [
          "The Pages source is a repository setting, set by hand: until it is, the site is not deployed"
        ],
        "source": "architecture.md §6.11, §11 unit 11",
        "link": "architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #13; its run has not started. It starts once #5 and #6 have landed."
      }
    },
    {
      "id": "first-release",
      "group": "Proof, site and release",
      "name": "The first release",
      "system": "repository-build",
      "where": "README.md, CHANGELOG.md",
      "unit": {
        "n": 12,
        "slug": "first-release",
        "blockedBy": [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13
        ],
        "issue": 14,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing of the framework is on Maven Central, and the README does not say how a library applies it. The five artifacts, the README's account and each version line's first CHANGELOG section are the issue's acceptance.",
        "evidence": [
          "`architecture.md` §1, Acceptance — the five artifacts on Maven Central, the README and each line's CHANGELOG",
          "`architecture.md` §2 — Central takes no `-SNAPSHOT`, and a release is cut from the merged default branch in one Gradle invocation",
          "`architecture.md` §12 — Central's validation of the marker artifacts and the catalog is first met at the release"
        ],
        "source": "architecture.md",
        "link": "architecture.md#1-requirements"
      },
      "options": [
        {
          "id": "both-lines-at-once",
          "name": "Both version lines released together at `1.0.0` by the last unit, every build `1.0.0-SNAPSHOT` until then",
          "verdict": "accepted",
          "summary": "The settings surface freezes at this unit, after every assumption has been tested; the README's account is tested by compiling each of its script snippets; the release follows the landing as one invocation over the five modules.",
          "source": "architecture.md §1, §11",
          "link": "architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Both version lines move to `1.0.0` together, once every other unit has landed.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework is the organization's build logic for JVM libraries. A library applies it at one pinned version instead of keeping convention plugins of its own.",
              "hash": "3c54bc5bda30"
            }
          },
          {
            "text": "The README tells a library how to apply the framework: the settings block, the module block, the root block of a multi-module library, a plugin the framework does not carry, the Gradle range and how releases are versioned.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of #1, lands on its own, leaves the repository building with its tests green, and stays at `1.0.0-SNAPSHOT`. Each unit adds its part to the README and its entry under `## [Unreleased]` in the CHANGELOG of its version line (R-135).",
              "hash": "22c46ca35b8a"
            }
          },
          {
            "text": "A test in `acceptance-tests` compiles each script snippet the README documents.",
            "ref": "architecture.md#9-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#9-extension-and-stability",
              "heading": "9. Extension and stability",
              "paragraph": "The framework is a library of build logic, so R-132 applies to it in this form: the conventions are the mechanism, and every value a library might reasonably disagree with is a setting whose default is the organization's.",
              "hash": "7097049213da"
            }
          },
          {
            "text": "Each line's CHANGELOG gets its first `## [1.0.0]` section, and the root file names the markers release with a link to it.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework is the organization's build logic for JVM libraries. A library applies it at one pinned version instead of keeping convention plugins of its own.",
              "hash": "3c54bc5bda30"
            }
          },
          {
            "text": "The settings surface freezes as Stable Core at `1.0.0`.",
            "ref": "architecture.md#9-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#9-extension-and-stability",
              "heading": "9. Extension and stability",
              "paragraph": "The framework is a library of build logic, so R-132 applies to it in this form: the conventions are the mechanism, and every value a library might reasonably disagree with is a setting whose default is the organization's.",
              "hash": "7097049213da"
            }
          },
          {
            "text": "The release follows the landing, as one invocation of the organization's release process over the five published modules.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of #1, lands on its own, leaves the repository building with its tests green, and stays at `1.0.0-SNAPSHOT`. Each unit adds its part to the README and its entry under `## [Unreleased]` in the CHANGELOG of its version line (R-135).",
              "hash": "22c46ca35b8a"
            }
          }
        ],
        "defense": "The release step of the whole initiative: the settings surface freezes only here, after every assumption has been tested by its unit, and both lines move together, so a library meets one consistent framework. The README's account of how to apply the framework is held to the code by compiling each snippet it documents.",
        "steps": [],
        "tests": [
          "In `acceptance-tests`, a test that compiles each script snippet the README documents"
        ],
        "leaves": [],
        "risks": [
          "The first release is one event with five modules and three marker artifacts: Maven Central's validation of the marker artifacts and the catalog is first met then, and a failed validation publishes nothing, so both lines stay unreleased together (assumption A11)",
          "The release needs the organization's rules and release process changed first: the sentences on versioning build tooling and on a second version line's CHANGELOG, and a module's release opened with its own CHANGELOG"
        ],
        "source": "architecture.md §1, §9, §11 unit 12",
        "link": "architecture.md#11-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #14; its run has not started. It starts once #3, #4, #5, #6, #7, #8, #9, #10, #11, #12 and #13 have landed."
      }
    },
    {
      "id": "built-by-release",
      "group": "Left for later",
      "name": "The two test modules built by a release",
      "system": "repository-build",
      "where": "the second catalog file, the root script, `test-harness/`, `acceptance-tests/`",
      "gap": {
        "kind": "risk",
        "summary": "Nothing in this repository applies the framework as a library does. `build-logic` configures every module and the tests take the plugins built from source, so the conventions the framework ships are not what builds the framework, and nothing here uses the artifacts as Maven Central serves them.",
        "evidence": [
          "`architecture.md` §5 — the cost of the repository's own build logic: the conventions the framework ships are not what builds the framework; the acceptance tests close that gap",
          "`architecture.md` §5 — the first release can be built no other way: nothing is on Maven Central before it, and Central takes no `-SNAPSHOT`",
          "`research/self-hosting-gradle-mechanics.md`, `research/self-hosting-prior-art.md` — what Gradle allows when a build applies a released version of the plugins it builds, and how published plugin projects do it"
        ],
        "source": "architecture.md",
        "link": "architecture.md#5-the-repositorys-layout"
      },
      "options": [
        {
          "id": "release-builds-test-modules",
          "name": "After the first release, the latest release at a pinned version builds `test-harness` and `acceptance-tests`, and `build-logic` the rest",
          "verdict": "accepted",
          "summary": "The release is an exact version in the second catalog file, requested in the root `plugins {}` block with `alias(...) apply false`; the two modules apply the JVM library plugin by catalog alias, as a library does; a Dependabot rule limited to that entry moves the pin after each release, and `build-logic` stays as the way back.",
          "source": "architecture.md §5",
          "link": "architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "build-logic-always",
          "name": "`build-logic` building every module after the first release as well",
          "verdict": "declined",
          "why": "The framework's conventions would then run on sample libraries in the tests and never on a module of this repository, and nothing here would use the artifacts as Maven Central serves them.",
          "wins": "If no bot and no one moved the pin after a release: a pin nobody moves goes stale.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "plugin-modules-from-release",
          "name": "The plugin modules' compile, analysis and test conventions from the latest release too",
          "verdict": "declined",
          "why": "Each plugin module would be configured from two sources, and the JVM library plugin beside `java-gradle-plugin` on one module is untested, for little more than the two test modules give.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "release-builds-every-module",
          "name": "The latest release building every module, each kind once the framework supports it",
          "verdict": "declined",
          "why": "Its next steps need publishing support for a Gradle plugin module and for a catalog, which no library uses, and the release process would first have to recognise a module that declares no `coordinates(...)`; the markers' step waits for the multiplatform library plugin.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "dynamic-version",
          "name": "A dynamic version (`latest.release`, `1.+`) in place of the pin",
          "verdict": "declined",
          "why": "One commit could resolve another release on another day, so a release tag could not be rebuilt as it was, and a defective release would reach every build, the build of its own fix included; a lock file would then be the pin, and no bot moves a build script's lock file.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Left to follow-up F10, in its own issue once `1.0.0` is on Maven Central: nothing in this work can do it, since nothing is on Central before the first release.",
            "ref": "architecture.md#4-non-goals",
            "excerpt": {
              "ref": "architecture.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Left out of this work, each a named follow-up:",
              "hash": "e22aba0c2697"
            }
          },
          {
            "text": "When it is done, the latest release, at an exact version this repository pins and moves after each release, builds `test-harness` and `acceptance-tests`, and `build-logic` builds every other module.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs `build-logic`'s tests. See `3-repository-build/final-implementation.md`.",
              "hash": "49e35748024a"
            }
          },
          {
            "text": "Until then `build-logic` builds every module, and the acceptance tests assert the framework's own published files.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs `build-logic`'s tests. See `3-repository-build/final-implementation.md`.",
              "hash": "49e35748024a"
            }
          }
        ],
        "defense": "A scope this work deliberately leaves: the first release can be built no other way. The design is settled now so that the repository build lays its conventions out by concern, letting the two test modules take theirs from a release later without a convention applied twice.",
        "steps": [],
        "tests": [],
        "risks": [
          "The two modules are configured by the release's code, so a setting added in the next version reaches their scripts only once that version is released and pinned",
          "A Kotlin move in the catalog runs the pinned release on a newer Kotlin Gradle plugin than it was built against; a release that does not run on it leaves the two modules to `build-logic` until the next release"
        ],
        "source": "architecture.md §4 F10, §5, §10",
        "link": "architecture.md#5-the-repositorys-layout"
      },
      "asBuilt": {
        "state": "pending"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "Five new modules on Maven Central under `io.github.spartanlaboratories` at `1.0.0`, on two version lines released together once the last unit lands: three Gradle plugins with their marker artifacts, a version catalog and the organization's markers. No library changes in this work: each moves onto the framework in its own issue after the first release, and the organization's rules gain the sentences the release needs first.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "the plan is docs only and no unit publishes; the first release, both lines at `1.0.0`, follows the last unit"
    },
    "downstream": [
      {
        "who": "`build-base` `1.0.0` (new), plugin `io.github.spartanlaboratories.build.base`",
        "kind": "artifact",
        "system": "base-plugin",
        "effect": "additive",
        "summary": "The settings root `spartanBuild`, the toolchain convention, the seven test-set tasks and their test dependencies, and, in a module that applies the Kotlin JVM or Multiplatform plugin, detekt with the framework's baseline and a library's own file layered on it; detekt's own `detektGenerateConfig` writes detekt's defaults into the build directory, where no analysis reads them. Brings detekt's Gradle plugin 2.0.0-alpha.7 onto the build classpath.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-jvm-library` `1.0.0` (new), plugin `io.github.spartanlaboratories.build.jvm-library`",
        "kind": "artifact",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "Kotlin/JVM at language version 2.5 by default, the API version following the language version until a library sets one, the Java floor as the convention of Kotlin's `jvmTarget` with the Java release following it, explicit API mode, `apiDump` and `apiCheck`; what a build sets in Kotlin's own block wins over the settings. Brings the Kotlin Gradle plugin 2.5.0, the binary-compatibility validator 0.18.2 and `build-base` at the same version.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-publishing` `1.0.0` (new), plugin `io.github.spartanlaboratories.build.publishing`",
        "kind": "artifact",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "Publication to Maven Central with signing, the sources jar, the Dokka javadoc jar and the POM from the settings; the API documentation with `failOnWarning` and `reportUndocumented`; the four published-output checks. Kotlin/JVM modules only. Brings Dokka 2.3.0, `com.vanniktech.maven.publish` 0.37.0 and `build-base` at the same version.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Three plugin marker artifacts (new), one per plugin id",
        "kind": "artifact",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`pom` packaging: what a `plugins {}` request by id resolves to.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-catalog` `1.0.0` (new)",
        "kind": "artifact",
        "system": "version-catalog",
        "effect": "additive",
        "summary": "A version catalog, `toml` packaging and no jars: the versions the conventions use and the three plugins at the release version, under aliases that are Stable Core.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`markers-core` `1.0.0` (new), with `markers-core-jvm`",
        "kind": "artifact",
        "system": "markers",
        "effect": "additive",
        "summary": "`@SupportedExtension` in `com.spartanlabs.annotation`: Java 11 class files, language and API version 2.3, a dependency on the standard library 2.3.0. The root POM depends on `markers-core-jvm`, so a consumer that reads only the POM resolves the classes.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The organization's libraries",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "None changes in this work. KotlinBottools, WebTools, MyGameTools, GeneralTools, SpartanGraphics and MyGameServer each move onto the framework in its own issue after the first release (follow-up F7), KotlinBottools first and fully; MyGameClient and OrganizationPage publish nothing to Maven Central.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A library's build, once it has moved",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "Carries the framework's tools on its build classpath, so its Kotlin Gradle plugin, Dokka, detekt and publishing plugin move with the framework's releases. A library that requests its own Kotlin plugin version beside the framework's plugins in one script gets one version, the higher of the two; a root script that names an older Kotlin plugin alone, without the JVM library plugin, fails with the name of a method.",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "A library's own consumers",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "They see what the library then publishes: the standard library of the Kotlin Gradle plugin the framework carries (2.5.0 at `1.0.0`) unless the library declares its own, class metadata at the language version it sets (2.5 by default), and class files at its Java floor (11 by default).",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "Consumers of MyGameTools and GeneralTools",
        "kind": "consumer",
        "system": "markers",
        "effect": "breaking",
        "summary": "`@SupportedExtension` moves to package `com.spartanlabs.annotation` in `markers-core`: a breaking change in each library's own major release when it adopts the markers. KotlinBottools has no release yet, so its adoption breaks no released API if it lands before KotlinBottools' first release, SpartanLaboratories/KotlinBottools#16.",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "The organization's rules and release process",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Cross-repository work in `SpartanLaboratories/.github`: the logging rule gains a sentence for build logic, due before the base plugin landed and still open after it; the versioning and CHANGELOG rules and the release process change before the first release; the documentation rule's module-level lines when the first library moves.",
        "link": "consequences.md#5-the-organizations-rules-and-documents"
      }
    ],
    "adaptation": [
      {
        "who": "A library moving onto the framework",
        "system": null,
        "need": "required",
        "summary": "Replaces its own convention plugins with the framework's at one pinned version, its own values set on `spartanBuild`, and meets the defaults at once: Kotlin 2.5.0, explicit API mode, detekt, the binary-compatibility check and the published-output checks, each a setting it may change. Its modules sit side by side, and a floor above 22 needs a line of its own for the validator, until the Kotlin plugin's own ABI validation replaces the validator (follow-up F5).",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A library's release workflow",
        "system": "published-output-checks",
        "need": "required",
        "summary": "Passes the release tag in the framework's one generic release-tag property, accepted as the version, as the version with a leading `v`, or as `<artifactId>-<version>`.",
        "link": "architecture.md#66-the-published-output-checks-build-publishing"
      },
      {
        "who": "A multi-module library's root",
        "system": null,
        "need": "required",
        "summary": "Writes its own root block, the Dokka aggregate and the `apply false` lines, as the README documents it, until follow-up F3 brings the root of a multi-module library into the framework. A root script that names the Kotlin plugin or the base plugin names the JVM library plugin beside it, with `apply false`, and one with no line for any of them works; otherwise the base plugin there fails while the build is configured, with detekt's message, and an older Kotlin plugin with the name of a method.",
        "link": "architecture.md#4-non-goals"
      },
      {
        "who": "Users of `@SupportedExtension` in MyGameTools and GeneralTools",
        "system": "markers",
        "need": "required",
        "summary": "Take it from package `com.spartanlabs.annotation` once that library adopts the markers, in its own major release.",
        "link": "consequences.md#4-downstream-consumers"
      }
    ],
    "api": [
      {
        "surface": "The three plugin ids",
        "change": "added",
        "tier": "stable-core",
        "summary": "`io.github.spartanlaboratories.build.base`, `.build.jvm-library` and `.build.publishing`: fixed strings, with no incompatible change before `2.0.0`.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "`spartanBuild` and its settings types",
        "system": "base-plugin",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Open by parameter: every policy value is a setting whose default is the organization's, and a changed default is a major release; it grows only by new members and blocks. Gradle creates the instances, so nothing subclasses them. The publishing plugin attaches its four blocks where it is applied.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "The task names: the seven test-set tasks, `apiDump`, `apiCheck`, the five check tasks and `dokkaGeneratePublicationHtml`",
        "change": "added",
        "tier": "stable-core",
        "summary": "Closed; where a name is a third party's today, the framework keeps it if the tool behind it changes.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "The dump location `api/<project>.api` and the release-tag property's name",
        "change": "added",
        "tier": "stable-core",
        "summary": "Closed: a renamed property would drop the tag from the check without a failure.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "The coordinates and the catalog's alias names",
        "system": "version-catalog",
        "change": "added",
        "tier": "stable-core",
        "summary": "A removed or renamed alias fails a library's script compile, so the aliases only grow; the versions the entries hold move with the carried tools and are not promised.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "The base plugin's target seam",
        "system": "base-plugin",
        "change": "added",
        "tier": "experimental",
        "summary": "Test-set registration and test dependencies for a target, public behind `build-base`'s opt-in marker; it graduates when the multiplatform library plugin is built on it (F1), and a breaking change to it before then is no major release.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "`com.spartanlabs.annotation.SupportedExtension`",
        "system": "markers",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Its name, package, targets and retention, and `markers-core`'s coordinates, on the markers' version line.",
        "link": "architecture.md#9-extension-and-stability"
      },
      {
        "surface": "The plugin, task and scan classes",
        "change": "added",
        "tier": "internal",
        "extendTier": "closed",
        "summary": "Not API.",
        "link": "architecture.md#9-extension-and-stability"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md",
    "units": [
      {
        "unit": "repository-build",
        "basis": "as-built",
        "summary": "The repository's own build, with nothing published: the wrapper, the two catalog files, an unpublished `build-logic` with five conventions and 100 tests, both version lines at `1.0.0-SNAPSHOT` and the root Dokka aggregate, which writes no page until a module joins it. The later units take its seams: the conventions' ids, the TestKit properties and lock, the `test` repositories and the version entries, and each published Kotlin module sits directly under the root directory, in a directory named as its project.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "3-repository-build/consequences.md",
        "link": "3-repository-build/consequences.md",
        "changes": [
          {
            "what": "Each Kotlin module that applies the publication convention sits directly under the root directory, in a directory named as its project: the three plugin modules, and the markers module if its Dokka configuration goes through `themeDokka()`.",
            "why": "`themeDokka()` builds a module's Dokka source link from the project's name, so the link is right only for a module laid out where the parent's layout places it.",
            "when": "#3 landing",
            "ref": "3-repository-build/consequences.md#4-sibling-units"
          }
        ]
      },
      {
        "unit": "test-harness",
        "basis": "as-built",
        "summary": "The unpublished TestKit harness, with nothing published: the workspace, nested builds, sample projects with a plugin source of two cases, five report readers and a throwaway signing key. `./gradlew build` runs its gating, component and deterministic sets; `./gradlew integrationTest nonfunctionalTest` runs its nested-build sets, among them a smoke test on Gradle 9.7.1 with the JDK 21 toolchain, the convention samples of `build-logic` and the tests of its security controls. Every later unit whose tests start a nested build takes it, compiling those tests at Kotlin API version 2.4 or lower and naming its own logging backend, if it wants one, from a launcher session listener.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "4-test-harness/consequences.md",
        "link": "4-test-harness/consequences.md",
        "changes": [
          {
            "what": "`./gradlew build` runs the harness's gating, component and deterministic sets, where the plan had its component set alone; the nested-build sets are integration and nonfunctional, the last holding the tests of the harness's security controls.",
            "why": "The plan's re-passes after the quality reviews put each test in the set whose definition it meets and added the security controls with their tests.",
            "when": "#4 landing",
            "ref": "4-test-harness/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "A module whose tests want logback names it from a JUnit Platform launcher session listener, never with a system property of its `Test` tasks.",
            "why": "A system property of a `Test` task reaches Gradle's test worker and the Tooling API, which cannot load logback and print an error, and every nested build the tests start.",
            "when": "#4 landing",
            "ref": "4-test-harness/consequences.md#4-sibling-units"
          },
          {
            "what": "The harness's contract with the units that take it gained its security controls: `NestedBuild` scrubs the environment a nested build starts from and keeps every runner out of debug mode, a multi-project sample's module names follow a fixed form, every path a sample holds stays inside its workspace and names no device Windows keeps, and closing a workspace deletes nothing a link in it points at.",
            "why": "The plan's re-passes after the quality reviews made these controls part of the seams later units rely on.",
            "when": "#4 landing",
            "ref": "4-test-harness/consequences.md#4-sibling-units"
          }
        ]
      },
      {
        "unit": "ci",
        "basis": "as-built",
        "summary": "The repository's first workflow, with nothing published: every push and pull request to `main` runs the build, the API documentation and the sets that start nested builds on a Linux runner with a JDK 21, its actions pinned by commit and its token read-only, and `WorkflowsGatingTest` holds the workflow to the build. The root has a task for each nested-build set, so a later module joins the jobs by declaring its sets, with no edit to the workflow; a renamed job, or a further Gradle command or option in `ci.yml`, changes `WorkflowsGatingTest` with it. The ruleset on `main` that makes the three jobs required is applied by hand after the merge.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "5-ci/consequences.md",
        "link": "5-ci/consequences.md",
        "changes": [
          {
            "what": "A further Gradle command in `ci.yml`, or an option to one, changes `WorkflowsGatingTest` with it: the workflow holds three Gradle commands, each on its step's `run:` line, with `--stacktrace` and `--continue` as their only options.",
            "why": "A test beyond the plan's nine holds the commands to that form, added in the Correction after Quality Review 1, so a command in a named step or a block, or an option that leaves work out, fails the gating set.",
            "when": "#5 landing",
            "ref": "5-ci/consequences.md#4-sibling-units"
          }
        ]
      },
      {
        "unit": "base-plugin",
        "basis": "as-built",
        "summary": "The framework's first published module, `build-base`, built and tested with nothing published: the settings `spartanBuild`, the toolchain convention, detekt with the framework's configuration and each JVM compilation's analysis on `check` in a module that applies a Kotlin plugin, the named test sets and their dependencies behind an opt-in seam, and the framework's version as a getter. `build-logic` gains the shared generator and helpers, and the harness moves to Java 17. Every later plugin module applies the base plugin by its id, compares the framework's version first and generates its constants in a package of its own.",
        "release": {
          "bump": "none",
          "unreleased": true
        },
        "source": "6-base-plugin/consequences.md",
        "link": "6-base-plugin/consequences.md",
        "changes": [
          {
            "what": "The nested-build sets take 4 minutes 2 seconds and 1.24 GB from an empty TestKit home, not about 4 minutes 50 seconds and 1.3 GB; on the hosted runner the plugin-test job took 4 minutes 45 seconds with this module's sets, where about 9 minutes were expected, and it is not split.",
            "why": "Measured by the verification run and by the pull request's first hosted run, which settled the plan's B2 and B3, both holding.",
            "when": "#6 landing",
            "ref": "6-base-plugin/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "detekt's own task `detektGenerateConfig` writes detekt's default configuration to `build/spartan-build/detekt-defaults.yml` in each module, which no analysis reads, and a known gap follows: after a move to a framework release with another detekt, that file holds the earlier defaults until `clean`.",
            "why": "The revised plan gives the task a file of its own, so it no longer overwrites the framework's file or undoes its overrides in the library's.",
            "when": "#6 landing",
            "ref": "6-base-plugin/consequences.md#1-published-artifacts"
          },
          {
            "what": "`build-logic` also gains `CatalogNotationsDeterministicTest`, a test of the helpers `marker()` and `notation()`.",
            "why": "The revised plan closes the gap of a helper no test called.",
            "when": "#6 landing",
            "ref": "6-base-plugin/consequences.md#2-blast-radius-in-this-repository"
          }
        ]
      },
      {
        "unit": "jvm-library-plugin",
        "basis": "as-built",
        "summary": "The framework's second published module, `build-jvm-library`, built and tested with nothing published: the JVM library plugin applies the base plugin, `java-library`, Kotlin/JVM and the binary-compatibility validator, which it carries, hands the floor, the Kotlin versions and the marker to the compilers and the API check, turns explicit API mode on and gives the `test` source set the named test sets. `build-base`'s `kotlinApiVersion` loses its default. A library's root script that names the Kotlin plugin or the base plugin names this plugin beside it, with `apply false`; a library's modules sit side by side, and a floor above 22 needs a line of the library's own, until #19.",
        "release": {
          "bump": "none",
          "unreleased": true
        },
        "source": "7-jvm-library-plugin/consequences.md",
        "link": "7-jvm-library-plugin/consequences.md",
        "changes": [
          {
            "what": "`kotlinApiVersion` of `build-base` has no default: until a library sets it, the API version is the language version the library compiles at; what a build sets in Kotlin's own block wins over the settings, and one source set can have a Java release of its own, set on both of its compile tasks.",
            "why": "Quality Reviews 1 and 2 found a script that lowered only the language version, or set a Java target on Kotlin's target, failing or missing its release; the plan was corrected for every place a script can set a value.",
            "when": "#7 landing",
            "ref": "7-jvm-library-plugin/consequences.md#1-published-artifacts"
          },
          {
            "what": "`integrationTest` runs the module's 22 tests in about a minute, and a first run of the nested-build sets from an empty TestKit home takes four to seven minutes; on the hosted runner the plugin-test job took 5 minutes 32 seconds with this module's sets, where about six were expected, and it is not split.",
            "why": "Measured by the verification runs and by the pull request's first hosted run, which settled the plan's J2 and J3, both holding.",
            "when": "#7 landing",
            "ref": "7-jvm-library-plugin/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "The acceptance tests (#12) also keep the machine's signing key out of the framework's own test publication.",
            "why": "The publication task signs with the key of the machine's Gradle home where there is one, also at a snapshot version, while the design has a test publication never signed with a real key.",
            "when": "#7 landing",
            "ref": "7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "publishing-plugin",
        "basis": "plan",
        "summary": "The publishing plugin, with nothing published: `build-publishing`, the framework's third published module, publishes a Kotlin/JVM library to Maven Central, signed, with its sources, its API reference and a POM from the settings, whichever plugin is applied first. Its four blocks on `spartanBuild` hold three required values, `check` generates the POM and the API reference, any other kind of module is refused, the catalog moves to Dokka 2.3.1 and the two shared test helpers move to `test-harness`. Both version lines stay at `1.0.0-SNAPSHOT`.",
        "release": {
          "bump": "none",
          "unreleased": true
        },
        "source": "8-publishing-plugin/consequences.md",
        "link": "8-publishing-plugin/consequences.md"
      }
    ],
    "changes": [
      {
        "unit": "repository-build",
        "when": "#3 landing",
        "none": true,
        "why": "It publishes nothing and changes no entry of the initiative's impact; the module layout it relies on is the parent's own.",
        "ref": "3-repository-build/consequences.md#1-published-artifacts"
      },
      {
        "unit": "test-harness",
        "when": "#4 landing",
        "none": true,
        "why": "It publishes nothing and changes no entry of the initiative's impact: the harness is an unpublished project of the repository's own build, and what it fixes for the later units is their seams.",
        "ref": "4-test-harness/consequences.md#1-published-artifacts"
      },
      {
        "unit": "ci",
        "when": "#5 landing",
        "none": true,
        "why": "It publishes nothing and changes no entry of the initiative's impact: the workflow and the root tasks are the repository's own, and what it fixes for the later units is their seams.",
        "ref": "5-ci/consequences.md#1-published-artifacts"
      },
      {
        "unit": "base-plugin",
        "when": "#6 landing",
        "entry": "downstream.0",
        "system": "base-plugin",
        "what": "detekt comes with a module's Kotlin plugin, JVM or Multiplatform, so a module that applies neither gets the settings and the toolchain convention alone; and detekt's own `detektGenerateConfig` writes detekt's defaults to `build/spartan-build/detekt-defaults.yml`, where no analysis reads them, not to the library's `config/detekt/detekt.yml`.",
        "why": "detekt's plugin cannot be applied where the class path has no Kotlin Gradle plugin, and `build-base` carries none; the task's file of its own keeps it from overwriting the framework's configuration or the library's own.",
        "ref": "6-base-plugin/consequences.md#1-published-artifacts"
      },
      {
        "unit": "base-plugin",
        "when": "#6 landing",
        "entry": "adaptation.2",
        "system": "base-plugin",
        "what": "A library's root script that names the base plugin, or a plugin that brings it, names the Kotlin plugin too, unless one of those plugins carries it.",
        "why": "detekt comes with the Kotlin plugin, so a root script with neither fails while it is configured, with detekt's message; the release's account of how a library applies the framework holds the rule.",
        "ref": "6-base-plugin/consequences.md#4-sibling-units"
      },
      {
        "unit": "base-plugin",
        "when": "#6 landing",
        "entry": "downstream.10",
        "what": "The logging rule's sentence for build logic, due before the base plugin landed, is still open: `build-base` logs through Gradle's logger and carries no logging library, while the rule's text has all Kotlin code log through kotlin-logging.",
        "why": "It was due before this unit landed and was still open when the unit's consequences were reconciled; the follow-up stays with the organization's rules.",
        "ref": "6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves"
      },
      {
        "unit": "jvm-library-plugin",
        "when": "#7 landing",
        "entry": "downstream.1",
        "system": "jvm-library-plugin",
        "what": "The API version follows the language version a library compiles at until it sets `kotlinApiVersion`, which has no default; the Java release follows Kotlin's `jvmTarget`, whose convention is the floor, through each compile task's `release`, and what a build sets in Kotlin's own block wins over the settings.",
        "why": "A script that lowered only the language version in Kotlin's own block failed its build, and Java's `sourceCompatibility` and `targetCompatibility` take no provider, while the Kotlin plugin fails a build whose two releases differ.",
        "ref": "7-jvm-library-plugin/consequences.md#1-published-artifacts"
      },
      {
        "unit": "jvm-library-plugin",
        "when": "#7 landing",
        "entry": "downstream.7",
        "what": "A library that requests its own Kotlin plugin version gets the higher of the two only where one script names both plugins; a root script that names an older Kotlin plugin alone makes the modules run it, and the build fails with the name of a method.",
        "why": "The modules run what the root script has on its class path; the rule on the root script keeps one version.",
        "ref": "7-jvm-library-plugin/consequences.md#1-published-artifacts"
      },
      {
        "unit": "jvm-library-plugin",
        "when": "#7 landing",
        "entry": "adaptation.2",
        "system": "jvm-library-plugin",
        "what": "A root script that names the Kotlin plugin or the base plugin names the JVM library plugin beside it, with `apply false`; a root script with no line for any of them works.",
        "why": "Without that line an older Kotlin plugin in the root script fails with the name of a method, and the base plugin with detekt's message; the first release's account of how a library applies the framework holds the rule.",
        "ref": "7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves"
      },
      {
        "unit": "jvm-library-plugin",
        "when": "#7 landing",
        "entry": "adaptation.0",
        "system": "jvm-library-plugin",
        "what": "A library moving onto the framework lays its modules side by side and, with a floor above 22, gives the validator a newer ASM in its own script, until the Kotlin plugin's own ABI validation replaces the validator (#19).",
        "why": "The validator configures every project below the one it is applied in, and reads class files with an ASM that knows Java up to 22.",
        "ref": "7-jvm-library-plugin/consequences.md#8-known-gaps"
      }
    ]
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "name": "f1-multiplatform-library-plugin",
      "note": "F1. The multiplatform library plugin, `build-multiplatform-library`, after the first release: Kotlin Multiplatform in the publishing plugin, the target seam out of Experimental; WebTools' multiplatform modules, GeneralTools and SpartanGraphics' `graphics-core` can then move."
    },
    {
      "name": "f2-umbrella-module",
      "note": "F2. An umbrella module that bundles the plugins, once there are more plugins for it to cover than the three."
    },
    {
      "name": "f3-multi-module-root",
      "note": "F3. The root of a multi-module library: the Dokka aggregate and its theme, the `apply false` lines, `verifyDocsAggregate`, the foojay toolchain resolver and an umbrella module's construction. Until then the README documents the root block a library writes."
    },
    {
      "name": "f4-settings-plugin",
      "note": "F4. A settings plugin: a new plugin id, added without a break."
    },
    {
      "name": "f5-kotlin-abi-validation",
      "note": "F5. The Kotlin Gradle plugin's own ABI validation, once a Kotlin release needs no opt-in for it: the same `apiDump`, `apiCheck` and dump location; the dumps' contents change once."
    },
    {
      "name": "f6-markers-js-wasm",
      "note": "F6. JavaScript and Wasm targets for the markers, after their first release, so GeneralTools' copy of `@SupportedExtension` can be replaced."
    },
    {
      "name": "f7-library-moves",
      "note": "F7. Each library's move onto the framework, one issue per library, after the first release and what each library waits for."
    },
    {
      "name": "f8-shared-module-values",
      "note": "F8. Values shared by a library's modules: property-backed conventions, added without a break."
    },
    {
      "name": "f9-dokka-theme",
      "note": "F9. The organization's Dokka theme shipped with the framework; until then each library keeps its theme files."
    },
    {
      "name": "f10-test-modules-by-release",
      "note": "F10. `test-harness` and `acceptance-tests` built by the latest release, once `1.0.0` is on Maven Central: the pinned release in the second catalog file, the root `apply false` line, the two modules on the JVM library plugin by catalog alias, and a Dependabot configuration that moves the pin alone."
    },
    {
      "issue": 65,
      "repo": "SpartanLaboratories/KotlinBottools",
      "title": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
      "note": "open: adds to KotlinBottools' publishing convention the skip of test-fixtures variants from publication and a check on the published module files; the publishing plugin has neither, so KotlinBottools' move settles a home for both."
    },
    {
      "issue": 16,
      "repo": "SpartanLaboratories/KotlinBottools",
      "title": "Phase 17 — Release 1.0.0 to Maven Central and archive the predecessor repositories",
      "note": "open: KotlinBottools' first release; whether KotlinBottools' adoption of the markers breaks a released API depends on which of the two lands first."
    },
    {
      "issue": 3,
      "repo": "SpartanLaboratories/SpartanGraphics",
      "title": "G1: Build skeleton",
      "note": "open: builds SpartanGraphics' own conventions while this work is built; each one it adds is one more for that library's move to replace."
    },
    {
      "issue": 7,
      "repo": "SpartanLaboratories/GeneralTools",
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "note": "open: GeneralTools' move onto the framework waits for it, for F1 and for F6."
    },
    {
      "issue": 142,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "pages.yml grants pages: write and id-token: write to the build job that runs Gradle",
      "note": "open: this repository's Pages workflow grants those permissions to the deploy job only."
    },
    {
      "issue": 101,
      "repo": "SpartanLaboratories/WebTools",
      "title": "pages.yml grants pages: write and id-token: write to the build job that runs Gradle",
      "note": "open: this repository's Pages workflow grants those permissions to the deploy job only."
    }
  ],
  "documents": [
    {
      "label": "Issue #1",
      "path": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1",
      "note": "the request: convention plugins, a version catalog and the organization's markers, as this repository's build framework for JVM libraries"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "what the questions take as given, the twelve questions, their verification in two rounds, the summary, where the findings differ and the gaps the design has to close; twelve findings files beside it: the publishing plugin's shape, the plugins' form and compatibility, distribution and a library's setup, the settings surface, the binary-compatibility check, detekt and its baseline, the version catalog, the markers module, testing the plugins, the existing build logic with each library's move, and building this repository with its own released plugins: what Gradle allows, and how published plugin projects do it"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "the requirements, the current state, the assumptions and non-goals, the repository's layout and how its own modules are built before and after the first release, the eleven systems, their interactions, each library's move, extension and stability, the alternatives considered, the twelve units in landing order and the risks"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "the artifacts the first release publishes, what the units add to this repository, each library's move onto the framework, what its consumers see, the changes to the organization's rules, what each unit gives the units after it, the neighbouring issues and the ten follow-ups"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The research's start was recorded at 2026-12-06 18:51:02 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:31:02 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-started",
          "from": "2026-12-06T18:51:02Z",
          "to": "2026-12-06T18:31:02Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:07 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:38:16 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:07Z",
          "to": "2026-12-06T18:38:16Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:11 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:38:29 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:11Z",
          "to": "2026-12-06T18:38:29Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:16 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:39:13 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:16Z",
          "to": "2026-12-06T18:39:13Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:21 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:40:10 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:21Z",
          "to": "2026-12-06T18:40:10Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:25 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:41:13 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:25Z",
          "to": "2026-12-06T18:41:13Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:29 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:43:42 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:29Z",
          "to": "2026-12-06T18:43:42Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:34 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:44:11 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:34Z",
          "to": "2026-12-06T18:44:11Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:39 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:44:33 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:39Z",
          "to": "2026-12-06T18:44:33Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:44 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:44:45 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:44Z",
          "to": "2026-12-06T18:44:45Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 18:51:48 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:46:13 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T18:51:48Z",
          "to": "2026-12-06T18:46:13Z"
        }
      },
      {
        "what": "The verification's start was recorded at 2026-12-06 19:07:09 UTC: The event reached the board late, so its arrival was recorded; this is the time it happened, read from the clock at that moment. It is recorded at 18:52:41 UTC.",
        "when": "2026-12-06",
        "retime": {
          "event": "verification-started",
          "from": "2026-12-06T19:07:09Z",
          "to": "2026-12-06T18:52:41Z"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-06 20:59:55 UTC: Two research questions' returns reached the board together and were recorded at one arrival time. This is the time the later of them, the Gradle mechanics question, returned, read from the clock at that moment. The earlier, the prior-art question, returned at 20:51:26Z; the record holds the two at one time and cannot hold them apart. It is recorded at 20:57:38 UTC; the questions' times move with it.",
        "when": "2026-12-06",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-06T20:59:55Z",
          "to": "2026-12-06T20:57:38Z"
        }
      },
      {
        "what": "The repository build Row's accepted option read \"builds every module\" and \"the framework's plugins reach a build only inside the tests\", written before the architecture ruled how this repository's own modules are built after the first release. It now reads as sections 5 and 6.1 do: `build-logic` builds every module of the first release, its conventions laid out by concern for the plugin modules, the catalog, the markers and the two test modules, and the framework's plugins built from source reach a build only inside the tests. The ruling's own options stand on the Row left for later, the two test modules built by a release.",
        "when": "2026-12-06"
      },
      {
        "what": "Three statements the board repeats are brought to the documents as amended in the Document step: the baseline held only a one-line `README.md` (the Gaps of the repository-build, ci and project-site Rows), KotlinBottools' adoption of the markers breaks no released API only if it lands before KotlinBottools' first release (the impact on consumers), and the neighbouring issues gain SpartanLaboratories/KotlinBottools#65 and #16.",
        "when": "2026-12-06"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
