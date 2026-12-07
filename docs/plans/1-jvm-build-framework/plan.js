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
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-06T23:41:43Z",
    "updated": "2026-12-06T23:41:43Z",
    "detail": "0 of 12 units landed; #3 in progress; #4 up next.",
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
      "repository-build.built"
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
    "next": "test-harness",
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
        "live": {
          "step": "document",
          "since": "2026-12-07T03:50:42Z",
          "updated": "2026-12-07T18:25:47Z",
          "detail": "Document: 7 of 7 tasks done; every task done.",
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
              "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-3-repository-build",
          "event": {
            "name": "document",
            "at": "2026-12-07T18:25:47Z",
            "note": "7 of 7 tasks done"
          },
          "asked": [
            {
              "step": "plan",
              "text": "How far should this unit test its own build-logic conventions, given that no module applies them yet?",
              "options": [
                "Plain helpers only: the set names and selector, and the version-line readers",
                "The helpers plus one component test per convention on an in-memory project, with no nested build",
                "The above plus one nested-build integration test per convention over a sample project"
              ],
              "answer": null,
              "asked": "2026-12-07T00:15:01Z",
              "answered": "2026-12-07T00:19:34Z"
            },
            {
              "step": "plan",
              "text": "Where is each version line's single declaration?",
              "options": [
                "Two entries in the root gradle.properties",
                "Two constants in one Kotlin file in build-logic"
              ],
              "answer": null,
              "asked": "2026-12-07T00:15:01Z",
              "answered": "2026-12-07T00:19:34Z"
            },
            {
              "step": "plan",
              "text": "Should the parent design's layout section get a dated note that the root build also applies the base plugin and its check runs build-logic's check, written when the plan documents are brought in line with the build?",
              "answer": null,
              "asked": "2026-12-07T01:50:21Z",
              "answered": "2026-12-07T02:05:13Z"
            },
            {
              "step": "implementation",
              "text": "The plan's log line for a declared test set names the project path, but the extension's pinned constructor cannot read it. How is the gap closed?",
              "options": [
                "Revise the plan: add the project path to the extension's constructor and log it",
                "Accept the shorter log line that names the set only, recorded as a deviation"
              ],
              "answer": null,
              "asked": "2026-12-07T02:38:27Z",
              "answered": "2026-12-07T02:41:26Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 1,
            "since": "2026-12-07T03:00:16Z"
          },
          "stages": [
            {
              "id": "repository-files",
              "name": "Repository files",
              "state": "done",
              "rows": [
                "wrapper",
                "settings-and-root",
                "catalogs",
                "version-lines"
              ],
              "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
              "kind": "work",
              "steps": [
                {
                  "id": "wrapper",
                  "name": "Copy the wrapper",
                  "state": "done",
                  "finished": "2026-12-07T02:09:29Z"
                },
                {
                  "id": "ignore-rules",
                  "name": "Write .gitignore and .gitattributes",
                  "state": "done",
                  "finished": "2026-12-07T02:09:53Z"
                },
                {
                  "id": "properties",
                  "name": "Write gradle.properties",
                  "state": "done",
                  "finished": "2026-12-07T02:10:07Z"
                },
                {
                  "id": "catalogs",
                  "name": "Write the two catalog files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:20Z"
                }
              ],
              "started": "2026-12-07T02:07:38Z",
              "finished": "2026-12-07T02:10:33Z",
              "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
            },
            {
              "id": "build-skeleton",
              "name": "Build skeleton",
              "state": "done",
              "rows": [
                "settings-and-root",
                "build-logic",
                "dokka-aggregate"
              ],
              "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
              "kind": "work",
              "steps": [
                {
                  "id": "branding",
                  "name": "Copy the branding files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:56Z"
                },
                {
                  "id": "settings",
                  "name": "Write the two settings scripts",
                  "state": "done",
                  "finished": "2026-12-07T02:11:57Z"
                },
                {
                  "id": "build-logic-build",
                  "name": "Write build-logic's build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:05Z"
                },
                {
                  "id": "root-build",
                  "name": "Write the root build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:16Z"
                }
              ],
              "started": "2026-12-07T02:10:33Z",
              "finished": "2026-12-07T02:14:02Z",
              "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
            },
            {
              "id": "spike",
              "name": "Spike",
              "state": "done",
              "rows": [
                "build-logic"
              ],
              "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
              "kind": "check",
              "steps": [
                {
                  "id": "first-run",
                  "name": "Run the skeleton build",
                  "state": "done",
                  "finished": "2026-12-07T02:14:51Z"
                },
                {
                  "id": "spike-test",
                  "name": "Apply the six plugins to one project and evaluate it",
                  "state": "done",
                  "finished": "2026-12-07T02:15:56Z"
                },
                {
                  "id": "record",
                  "name": "Note the task names and the outcomes",
                  "state": "done",
                  "finished": "2026-12-07T02:16:10Z"
                }
              ],
              "started": "2026-12-07T02:14:02Z",
              "finished": "2026-12-07T02:16:16Z",
              "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
              "result": "passed"
            },
            {
              "id": "helpers",
              "name": "Helpers",
              "state": "done",
              "rows": [
                "build-logic",
                "test-conventions",
                "catalogs",
                "version-lines"
              ],
              "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-build-constants",
                  "name": "Write RepositoryBuild",
                  "state": "done",
                  "finished": "2026-12-07T02:18:45Z"
                },
                {
                  "id": "test-set",
                  "name": "Write TestSet and its tests",
                  "state": "done",
                  "finished": "2026-12-07T02:20:02Z"
                },
                {
                  "id": "extension",
                  "name": "Write TestSetsExtension",
                  "state": "done",
                  "finished": "2026-12-07T02:20:27Z"
                },
                {
                  "id": "lock",
                  "name": "Write the lock and the nested-build configuration",
                  "state": "done",
                  "finished": "2026-12-07T02:20:48Z"
                },
                {
                  "id": "publication-defaults",
                  "name": "Write the POM, Dokka and repository helpers",
                  "state": "done",
                  "finished": "2026-12-07T02:21:38Z"
                },
                {
                  "id": "gating-tests",
                  "name": "Write the catalog, root-file, branding and test-environment gating tests",
                  "state": "done",
                  "finished": "2026-12-07T02:23:16Z"
                }
              ],
              "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
              "started": "2026-12-07T02:16:16Z",
              "finished": "2026-12-07T02:23:22Z",
              "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
            },
            {
              "id": "conventions",
              "name": "Conventions",
              "state": "done",
              "rows": [
                "build-logic",
                "plugin-module-convention",
                "published-module-convention",
                "test-conventions"
              ],
              "brief": "The five conventions exist, each with a component test class, and a gating test applies them together.",
              "kind": "work",
              "steps": [
                {
                  "id": "kotlin-jvm",
                  "name": "Write the Kotlin/JVM convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:25:23Z"
                },
                {
                  "id": "test-sets",
                  "name": "Write the test-set convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:26:30Z"
                },
                {
                  "id": "nested-build-tests",
                  "name": "Write the nested-build convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:27:27Z"
                },
                {
                  "id": "plugin-module",
                  "name": "Write the plugin-module convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:28:57Z"
                },
                {
                  "id": "publication",
                  "name": "Write the publication convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:30:51Z"
                },
                {
                  "id": "ids-gating",
                  "name": "Write the convention-id gating test",
                  "state": "done",
                  "finished": "2026-12-07T02:32:08Z"
                },
                {
                  "id": "apply-gating",
                  "name": "Write the gating test of the conventions applied together"
                }
              ],
              "started": "2026-12-07T02:23:22Z",
              "finished": "2026-12-07T02:32:14Z",
              "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "licence-changelog-readme",
                "version-lines"
              ],
              "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
              "kind": "work",
              "steps": [
                {
                  "id": "licence",
                  "name": "Add LICENSE",
                  "state": "done",
                  "finished": "2026-12-07T02:32:39Z"
                },
                {
                  "id": "readme",
                  "name": "Write the README's first form",
                  "state": "done",
                  "finished": "2026-12-07T02:33:20Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:47Z"
                },
                {
                  "id": "changelog",
                  "name": "Write CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:57Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-07T02:32:14Z",
              "finished": "2026-12-07T02:34:08Z",
              "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "settings-and-root",
                "dokka-aggregate"
              ],
              "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-07T02:34:59Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:35:14Z"
                },
                {
                  "id": "build-logic-check",
                  "name": "Run ./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-07T02:35:31Z"
                },
                {
                  "id": "environment",
                  "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:36:11Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-07T02:36:52Z"
                }
              ],
              "started": "2026-12-07T02:34:08Z",
              "finished": "2026-12-07T02:37:41Z",
              "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
              "result": "passed"
            }
          ],
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Minor fixes",
                "state": "done",
                "finished": "2026-12-07T03:49:12Z",
                "report": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10)."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-07T03:52:26Z",
                "finished": "2026-12-07T04:13:12Z",
                "report": "The documentation check found twelve gaps, all in the code's comments and KDoc and none in the Dokka configuration; they are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-07T04:13:12Z",
                "finished": "2026-12-07T04:40:44Z",
                "report": "The comments and KDoc now match the code: every gap found in them is closed, with no executable line changed, and the same 100 tests pass. The API reference build is being checked."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-07T04:40:44Z",
                "finished": "2026-12-07T04:42:20Z",
                "report": "The API reference task, dokkaGeneratePublicationHtml, completes with no warning; the aggregate has no module yet, so it writes no page. The plan documents are being brought in line with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-07T04:42:20Z",
                "finished": "2026-12-07T05:00:04Z",
                "report": "The plan documents now match the build: the as-built record states the final build with its seven departures from the plan, the consequences name two known gaps more and what the later units must keep to, and the parent design carries its dated correction. The README and the CHANGELOG are being checked against the build."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-07T05:00:04Z",
                "finished": "2026-12-07T05:05:06Z",
                "report": "The README now says the API reference command writes no page until a module is in the build, and the CHANGELOG entry names the README's new parts; both changes are recorded in the as-built record as departures from the plan."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-07T05:05:40Z",
                "finished": "2026-12-07T18:22:28Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-07T18:22:28Z",
                "finished": "2026-12-07T18:25:47Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-06T23:41:43Z",
                "endedBy": "sized",
                "to": "plan"
              }
            ],
            "plan": [
              {
                "since": "2026-12-06T23:41:43Z",
                "ended": "2026-12-07T00:15:01Z",
                "endedBy": "halted",
                "to": "plan",
                "event": {
                  "name": "sized",
                  "at": "2026-12-06T23:41:43Z"
                },
                "detail": "Sized; the plan starts.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-06T23:41:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-06T23:41:43Z"
                    },
                    {
                      "id": "write",
                      "state": "todo"
                    },
                    {
                      "id": "check",
                      "state": "todo"
                    },
                    {
                      "id": "consequences",
                      "state": "todo"
                    },
                    {
                      "id": "report",
                      "state": "todo"
                    }
                  ]
                },
                "held": true,
                "asked": [
                  {
                    "text": "How far should this unit test its own build-logic conventions, given that no module applies them yet?",
                    "options": [
                      "Plain helpers only: the set names and selector, and the version-line readers",
                      "The helpers plus one component test per convention on an in-memory project, with no nested build",
                      "The above plus one nested-build integration test per convention over a sample project"
                    ],
                    "answer": null,
                    "asked": "2026-12-07T00:15:01Z",
                    "answered": "2026-12-07T00:19:34Z"
                  },
                  {
                    "text": "Where is each version line's single declaration?",
                    "options": [
                      "Two entries in the root gradle.properties",
                      "Two constants in one Kotlin file in build-logic"
                    ],
                    "answer": null,
                    "asked": "2026-12-07T00:15:01Z",
                    "answered": "2026-12-07T00:19:34Z"
                  }
                ]
              },
              {
                "since": "2026-12-07T00:19:34Z",
                "ended": "2026-12-07T00:25:29Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-07T00:19:34Z"
                },
                "detail": "Resumed at the plan.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-06T23:41:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-06T23:41:43Z"
                    },
                    {
                      "id": "write",
                      "state": "todo"
                    },
                    {
                      "id": "check",
                      "state": "todo"
                    },
                    {
                      "id": "consequences",
                      "state": "todo"
                    },
                    {
                      "id": "report",
                      "state": "todo"
                    }
                  ]
                }
              },
              {
                "since": "2026-12-07T01:12:15Z",
                "ended": "2026-12-07T01:50:21Z",
                "endedBy": "halted",
                "to": "plan",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-07T01:47:52Z"
                },
                "detail": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-06T23:41:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-06T23:41:43Z",
                      "finished": "2026-12-07T01:16:18Z",
                      "report": "The re-validation found the baseline unchanged and no sibling unit landed, so the plan is drafted against the parent architecture's contracts for every later unit."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-07T01:16:18Z",
                      "finished": "2026-12-07T01:31:43Z",
                      "report": "The draft lays out five conventions by concern in the included build logic, the wrapper, the two catalogs, the root scripts and documents, with a component test per convention and seven build stages ending in a check."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-07T01:31:43Z",
                      "finished": "2026-12-07T01:43:53Z",
                      "report": "The plan meets the parent design and every sibling unit at its seams; the check corrected a branch note, an error-handling reading and three seam descriptions in place, and turned the included-build assumption into a fact read from Gradle's own source.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-07T01:43:53Z",
                      "finished": "2026-12-07T01:47:52Z",
                      "report": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends."
                    },
                    {
                      "id": "report",
                      "state": "current",
                      "started": "2026-12-07T01:47:52Z"
                    }
                  ]
                },
                "held": true,
                "asked": [
                  {
                    "text": "Should the parent design's layout section get a dated note that the root build also applies the base plugin and its check runs build-logic's check, written when the plan documents are brought in line with the build?",
                    "answer": null,
                    "asked": "2026-12-07T01:50:21Z",
                    "answered": "2026-12-07T02:05:13Z"
                  }
                ]
              },
              {
                "since": "2026-12-07T02:05:13Z",
                "ended": "2026-12-07T02:05:13Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-07T02:05:13Z"
                },
                "detail": "Resumed at the plan.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-06T23:41:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-06T23:41:43Z",
                      "finished": "2026-12-07T01:16:18Z",
                      "report": "The re-validation found the baseline unchanged and no sibling unit landed, so the plan is drafted against the parent architecture's contracts for every later unit."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-07T01:16:18Z",
                      "finished": "2026-12-07T01:31:43Z",
                      "report": "The draft lays out five conventions by concern in the included build logic, the wrapper, the two catalogs, the root scripts and documents, with a component test per convention and seven build stages ending in a check."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-07T01:31:43Z",
                      "finished": "2026-12-07T01:43:53Z",
                      "report": "The plan meets the parent design and every sibling unit at its seams; the check corrected a branch note, an error-handling reading and three seam descriptions in place, and turned the included-build assumption into a fact read from Gradle's own source.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-07T01:43:53Z",
                      "finished": "2026-12-07T01:47:52Z",
                      "report": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-07T01:47:52Z",
                      "finished": "2026-12-07T02:05:13Z",
                      "report": "The plan for the repository build is accepted, with its five conventions, their component tests and both version lines in the root properties file."
                    }
                  ]
                }
              }
            ],
            "research": [
              {
                "since": "2026-12-07T00:25:29Z",
                "ended": "2026-12-07T01:12:15Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-07T00:49:22Z"
                },
                "detail": "Research: verifying 1 finding.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-07T00:25:29Z",
                    "research": "2026-12-07T00:26:10Z",
                    "verification": "2026-12-07T00:49:22Z",
                    "complete": "2026-12-07T01:12:15Z"
                  }
                },
                "questions": [
                  {
                    "question": "projectbuilder-convention-tests",
                    "rows": [
                      "build-logic",
                      "plugin-module-convention",
                      "published-module-convention",
                      "test-conventions"
                    ],
                    "findings": "research/projectbuilder-convention-tests.md",
                    "state": "complete",
                    "started": "2026-12-07T00:26:10Z",
                    "returned": "2026-12-07T00:48:14Z"
                  }
                ]
              }
            ],
            "branch": [
              {
                "since": "2026-12-07T02:05:13Z",
                "ended": "2026-12-07T02:07:38Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-07T02:05:13Z"
                },
                "detail": "The plan for the repository build is accepted, with its five conventions, their component tests and both version lines in the root properties file.",
                "branch": "feat/issue-3-repository-build"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-07T02:07:38Z",
                "ended": "2026-12-07T02:38:27Z",
                "endedBy": "halted",
                "to": "implementation",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-07T02:37:41Z",
                  "note": "verification reported done; Quality Review next"
                },
                "detail": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
                "stages": [
                  {
                    "id": "repository-files",
                    "name": "Repository files",
                    "state": "done",
                    "rows": [
                      "wrapper",
                      "settings-and-root",
                      "catalogs",
                      "version-lines"
                    ],
                    "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "wrapper",
                        "name": "Copy the wrapper",
                        "state": "done",
                        "finished": "2026-12-07T02:09:29Z"
                      },
                      {
                        "id": "ignore-rules",
                        "name": "Write .gitignore and .gitattributes",
                        "state": "done",
                        "finished": "2026-12-07T02:09:53Z"
                      },
                      {
                        "id": "properties",
                        "name": "Write gradle.properties",
                        "state": "done",
                        "finished": "2026-12-07T02:10:07Z"
                      },
                      {
                        "id": "catalogs",
                        "name": "Write the two catalog files",
                        "state": "done",
                        "finished": "2026-12-07T02:10:20Z"
                      }
                    ],
                    "started": "2026-12-07T02:07:38Z",
                    "finished": "2026-12-07T02:10:33Z",
                    "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
                  },
                  {
                    "id": "build-skeleton",
                    "name": "Build skeleton",
                    "state": "done",
                    "rows": [
                      "settings-and-root",
                      "build-logic",
                      "dokka-aggregate"
                    ],
                    "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "branding",
                        "name": "Copy the branding files",
                        "state": "done",
                        "finished": "2026-12-07T02:10:56Z"
                      },
                      {
                        "id": "settings",
                        "name": "Write the two settings scripts",
                        "state": "done",
                        "finished": "2026-12-07T02:11:57Z"
                      },
                      {
                        "id": "build-logic-build",
                        "name": "Write build-logic's build script",
                        "state": "done",
                        "finished": "2026-12-07T02:13:05Z"
                      },
                      {
                        "id": "root-build",
                        "name": "Write the root build script",
                        "state": "done",
                        "finished": "2026-12-07T02:13:16Z"
                      }
                    ],
                    "started": "2026-12-07T02:10:33Z",
                    "finished": "2026-12-07T02:14:02Z",
                    "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
                  },
                  {
                    "id": "spike",
                    "name": "Spike",
                    "state": "done",
                    "rows": [
                      "build-logic"
                    ],
                    "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "first-run",
                        "name": "Run the skeleton build",
                        "state": "done",
                        "finished": "2026-12-07T02:14:51Z"
                      },
                      {
                        "id": "spike-test",
                        "name": "Apply the six plugins to one project and evaluate it",
                        "state": "done",
                        "finished": "2026-12-07T02:15:56Z"
                      },
                      {
                        "id": "record",
                        "name": "Note the task names and the outcomes",
                        "state": "done",
                        "finished": "2026-12-07T02:16:10Z"
                      }
                    ],
                    "started": "2026-12-07T02:14:02Z",
                    "finished": "2026-12-07T02:16:16Z",
                    "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
                    "result": "passed"
                  },
                  {
                    "id": "helpers",
                    "name": "Helpers",
                    "state": "done",
                    "rows": [
                      "build-logic",
                      "test-conventions",
                      "catalogs",
                      "version-lines"
                    ],
                    "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "repository-build-constants",
                        "name": "Write RepositoryBuild",
                        "state": "done",
                        "finished": "2026-12-07T02:18:45Z"
                      },
                      {
                        "id": "test-set",
                        "name": "Write TestSet and its tests",
                        "state": "done",
                        "finished": "2026-12-07T02:20:02Z"
                      },
                      {
                        "id": "extension",
                        "name": "Write TestSetsExtension",
                        "state": "done",
                        "finished": "2026-12-07T02:20:27Z"
                      },
                      {
                        "id": "lock",
                        "name": "Write the lock and the nested-build configuration",
                        "state": "done",
                        "finished": "2026-12-07T02:20:48Z"
                      },
                      {
                        "id": "publication-defaults",
                        "name": "Write the POM, Dokka and repository helpers",
                        "state": "done",
                        "finished": "2026-12-07T02:21:38Z"
                      },
                      {
                        "id": "gating-tests",
                        "name": "Write the catalog, root-file and branding gating tests",
                        "state": "done",
                        "finished": "2026-12-07T02:23:16Z"
                      }
                    ],
                    "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
                    "started": "2026-12-07T02:16:16Z",
                    "finished": "2026-12-07T02:23:22Z",
                    "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
                  },
                  {
                    "id": "conventions",
                    "name": "Conventions",
                    "state": "done",
                    "rows": [
                      "build-logic",
                      "plugin-module-convention",
                      "published-module-convention",
                      "test-conventions"
                    ],
                    "brief": "The five conventions exist, each with a component test class.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "kotlin-jvm",
                        "name": "Write the Kotlin/JVM convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:25:23Z"
                      },
                      {
                        "id": "test-sets",
                        "name": "Write the test-set convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:26:30Z"
                      },
                      {
                        "id": "nested-build-tests",
                        "name": "Write the nested-build convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:27:27Z"
                      },
                      {
                        "id": "plugin-module",
                        "name": "Write the plugin-module convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:28:57Z"
                      },
                      {
                        "id": "publication",
                        "name": "Write the publication convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:30:51Z"
                      },
                      {
                        "id": "ids-gating",
                        "name": "Write the convention-id gating test",
                        "state": "done",
                        "finished": "2026-12-07T02:32:08Z"
                      }
                    ],
                    "started": "2026-12-07T02:23:22Z",
                    "finished": "2026-12-07T02:32:14Z",
                    "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
                  },
                  {
                    "id": "prose",
                    "name": "Prose",
                    "state": "done",
                    "rows": [
                      "licence-changelog-readme",
                      "version-lines"
                    ],
                    "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "licence",
                        "name": "Add LICENSE",
                        "state": "done",
                        "finished": "2026-12-07T02:32:39Z"
                      },
                      {
                        "id": "readme",
                        "name": "Write the README's first form",
                        "state": "done",
                        "finished": "2026-12-07T02:33:20Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Write CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-07T02:33:47Z"
                      },
                      {
                        "id": "changelog",
                        "name": "Write CHANGELOG.md",
                        "state": "done",
                        "finished": "2026-12-07T02:33:57Z"
                      }
                    ],
                    "ref": "plan.md#prose-stage-prose",
                    "started": "2026-12-07T02:32:14Z",
                    "finished": "2026-12-07T02:34:08Z",
                    "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
                  },
                  {
                    "id": "verification",
                    "name": "Verification",
                    "state": "done",
                    "rows": [
                      "settings-and-root",
                      "dokka-aggregate"
                    ],
                    "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "build",
                        "name": "Run ./gradlew build",
                        "state": "done",
                        "finished": "2026-12-07T02:34:59Z"
                      },
                      {
                        "id": "reuse",
                        "name": "Run it again and see the configuration cache reused",
                        "state": "done",
                        "finished": "2026-12-07T02:35:14Z"
                      },
                      {
                        "id": "build-logic-check",
                        "name": "Run ./gradlew :build-logic:check",
                        "state": "done",
                        "finished": "2026-12-07T02:35:31Z"
                      },
                      {
                        "id": "environment",
                        "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
                        "state": "done",
                        "finished": "2026-12-07T02:36:11Z"
                      },
                      {
                        "id": "dokka",
                        "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                        "state": "done",
                        "finished": "2026-12-07T02:36:52Z"
                      }
                    ],
                    "started": "2026-12-07T02:34:08Z",
                    "finished": "2026-12-07T02:37:41Z",
                    "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
                    "result": "passed"
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "The plan's log line for a declared test set names the project path, but the extension's pinned constructor cannot read it. How is the gap closed?",
                    "options": [
                      "Revise the plan: add the project path to the extension's constructor and log it",
                      "Accept the shorter log line that names the set only, recorded as a deviation"
                    ],
                    "answer": null,
                    "asked": "2026-12-07T02:38:27Z",
                    "answered": "2026-12-07T02:41:26Z"
                  }
                ]
              },
              {
                "since": "2026-12-07T02:41:26Z",
                "ended": "2026-12-07T02:48:26Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-07T02:48:07Z",
                  "note": "conventions reported done; Quality Review next"
                },
                "detail": "The testSets extension now takes the project's path, which buildframework.test-sets passes in, and each declared test set is logged with that path; ./gradlew build and ./gradlew :build-logic:check pass with all gating, component and deterministic tests green.",
                "stages": [
                  {
                    "id": "repository-files",
                    "name": "Repository files",
                    "state": "done",
                    "rows": [
                      "wrapper",
                      "settings-and-root",
                      "catalogs",
                      "version-lines"
                    ],
                    "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "wrapper",
                        "name": "Copy the wrapper",
                        "state": "done",
                        "finished": "2026-12-07T02:09:29Z"
                      },
                      {
                        "id": "ignore-rules",
                        "name": "Write .gitignore and .gitattributes",
                        "state": "done",
                        "finished": "2026-12-07T02:09:53Z"
                      },
                      {
                        "id": "properties",
                        "name": "Write gradle.properties",
                        "state": "done",
                        "finished": "2026-12-07T02:10:07Z"
                      },
                      {
                        "id": "catalogs",
                        "name": "Write the two catalog files",
                        "state": "done",
                        "finished": "2026-12-07T02:10:20Z"
                      }
                    ],
                    "started": "2026-12-07T02:07:38Z",
                    "finished": "2026-12-07T02:10:33Z",
                    "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
                  },
                  {
                    "id": "build-skeleton",
                    "name": "Build skeleton",
                    "state": "done",
                    "rows": [
                      "settings-and-root",
                      "build-logic",
                      "dokka-aggregate"
                    ],
                    "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "branding",
                        "name": "Copy the branding files",
                        "state": "done",
                        "finished": "2026-12-07T02:10:56Z"
                      },
                      {
                        "id": "settings",
                        "name": "Write the two settings scripts",
                        "state": "done",
                        "finished": "2026-12-07T02:11:57Z"
                      },
                      {
                        "id": "build-logic-build",
                        "name": "Write build-logic's build script",
                        "state": "done",
                        "finished": "2026-12-07T02:13:05Z"
                      },
                      {
                        "id": "root-build",
                        "name": "Write the root build script",
                        "state": "done",
                        "finished": "2026-12-07T02:13:16Z"
                      }
                    ],
                    "started": "2026-12-07T02:10:33Z",
                    "finished": "2026-12-07T02:14:02Z",
                    "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
                  },
                  {
                    "id": "spike",
                    "name": "Spike",
                    "state": "done",
                    "rows": [
                      "build-logic"
                    ],
                    "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "first-run",
                        "name": "Run the skeleton build",
                        "state": "done",
                        "finished": "2026-12-07T02:14:51Z"
                      },
                      {
                        "id": "spike-test",
                        "name": "Apply the six plugins to one project and evaluate it",
                        "state": "done",
                        "finished": "2026-12-07T02:15:56Z"
                      },
                      {
                        "id": "record",
                        "name": "Note the task names and the outcomes",
                        "state": "done",
                        "finished": "2026-12-07T02:16:10Z"
                      }
                    ],
                    "started": "2026-12-07T02:14:02Z",
                    "finished": "2026-12-07T02:16:16Z",
                    "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
                    "result": "passed"
                  },
                  {
                    "id": "helpers",
                    "name": "Helpers",
                    "state": "done",
                    "rows": [
                      "build-logic",
                      "test-conventions",
                      "catalogs",
                      "version-lines"
                    ],
                    "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "repository-build-constants",
                        "name": "Write RepositoryBuild",
                        "state": "done",
                        "finished": "2026-12-07T02:18:45Z"
                      },
                      {
                        "id": "test-set",
                        "name": "Write TestSet and its tests",
                        "state": "done",
                        "finished": "2026-12-07T02:20:02Z"
                      },
                      {
                        "id": "extension",
                        "name": "Write TestSetsExtension",
                        "state": "done",
                        "finished": "2026-12-07T02:20:27Z"
                      },
                      {
                        "id": "lock",
                        "name": "Write the lock and the nested-build configuration",
                        "state": "done",
                        "finished": "2026-12-07T02:20:48Z"
                      },
                      {
                        "id": "publication-defaults",
                        "name": "Write the POM, Dokka and repository helpers",
                        "state": "done",
                        "finished": "2026-12-07T02:21:38Z"
                      },
                      {
                        "id": "gating-tests",
                        "name": "Write the catalog, root-file and branding gating tests",
                        "state": "done",
                        "finished": "2026-12-07T02:23:16Z"
                      }
                    ],
                    "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
                    "started": "2026-12-07T02:16:16Z",
                    "finished": "2026-12-07T02:23:22Z",
                    "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
                  },
                  {
                    "id": "conventions",
                    "name": "Conventions",
                    "state": "done",
                    "rows": [
                      "build-logic",
                      "plugin-module-convention",
                      "published-module-convention",
                      "test-conventions"
                    ],
                    "brief": "The five conventions exist, each with a component test class.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "kotlin-jvm",
                        "name": "Write the Kotlin/JVM convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:25:23Z"
                      },
                      {
                        "id": "test-sets",
                        "name": "Write the test-set convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:26:30Z"
                      },
                      {
                        "id": "nested-build-tests",
                        "name": "Write the nested-build convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:27:27Z"
                      },
                      {
                        "id": "plugin-module",
                        "name": "Write the plugin-module convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:28:57Z"
                      },
                      {
                        "id": "publication",
                        "name": "Write the publication convention and its test",
                        "state": "done",
                        "finished": "2026-12-07T02:30:51Z"
                      },
                      {
                        "id": "ids-gating",
                        "name": "Write the convention-id gating test",
                        "state": "done",
                        "finished": "2026-12-07T02:32:08Z"
                      }
                    ],
                    "started": "2026-12-07T02:23:22Z",
                    "finished": "2026-12-07T02:32:14Z",
                    "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
                  },
                  {
                    "id": "prose",
                    "name": "Prose",
                    "state": "done",
                    "rows": [
                      "licence-changelog-readme",
                      "version-lines"
                    ],
                    "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "licence",
                        "name": "Add LICENSE",
                        "state": "done",
                        "finished": "2026-12-07T02:32:39Z"
                      },
                      {
                        "id": "readme",
                        "name": "Write the README's first form",
                        "state": "done",
                        "finished": "2026-12-07T02:33:20Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Write CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-07T02:33:47Z"
                      },
                      {
                        "id": "changelog",
                        "name": "Write CHANGELOG.md",
                        "state": "done",
                        "finished": "2026-12-07T02:33:57Z"
                      }
                    ],
                    "ref": "plan.md#prose-stage-prose",
                    "started": "2026-12-07T02:32:14Z",
                    "finished": "2026-12-07T02:34:08Z",
                    "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
                  },
                  {
                    "id": "verification",
                    "name": "Verification",
                    "state": "done",
                    "rows": [
                      "settings-and-root",
                      "dokka-aggregate"
                    ],
                    "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "build",
                        "name": "Run ./gradlew build",
                        "state": "done",
                        "finished": "2026-12-07T02:34:59Z"
                      },
                      {
                        "id": "reuse",
                        "name": "Run it again and see the configuration cache reused",
                        "state": "done",
                        "finished": "2026-12-07T02:35:14Z"
                      },
                      {
                        "id": "build-logic-check",
                        "name": "Run ./gradlew :build-logic:check",
                        "state": "done",
                        "finished": "2026-12-07T02:35:31Z"
                      },
                      {
                        "id": "environment",
                        "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
                        "state": "done",
                        "finished": "2026-12-07T02:36:11Z"
                      },
                      {
                        "id": "dokka",
                        "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                        "state": "done",
                        "finished": "2026-12-07T02:36:52Z"
                      }
                    ],
                    "started": "2026-12-07T02:34:08Z",
                    "finished": "2026-12-07T02:37:41Z",
                    "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-07T02:48:26Z",
                "ended": "2026-12-07T03:00:16Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-07T02:48:26Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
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
                  }
                ]
              },
              {
                "since": "2026-12-07T03:34:18Z",
                "ended": "2026-12-07T03:46:38Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-07T03:34:18Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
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
                    "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-07T03:00:16Z",
                "ended": "2026-12-07T03:34:18Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-07T03:33:41Z",
                  "note": "3 of 3 sub-steps done"
                },
                "detail": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10).",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Test and documentation fixes",
                      "state": "done",
                      "finished": "2026-12-07T03:07:47Z",
                      "report": "The review's test and documentation fixes are in: the declaration's documentation matches the plan, and the component, gating and deterministic tests cover the source links, the root-relative paths, the root build files and every task description."
                    },
                    {
                      "name": "Plan re-pass",
                      "state": "done",
                      "started": "2026-12-07T03:07:47Z",
                      "finished": "2026-12-07T03:33:41Z",
                      "report": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10)."
                    },
                    {
                      "name": "Build the re-passed plan",
                      "state": "done",
                      "finished": "2026-12-07T03:33:41Z",
                      "report": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10)."
                    }
                  ]
                },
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
                  }
                ]
              },
              {
                "since": "2026-12-07T03:46:38Z",
                "ended": "2026-12-07T03:50:42Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-07T03:49:12Z",
                  "note": "1 of 1 sub-step done"
                },
                "detail": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10).",
                "remediation": {
                  "pass": 2,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "name": "Minor fixes",
                      "state": "done",
                      "finished": "2026-12-07T03:49:12Z",
                      "report": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10)."
                    }
                  ]
                },
                "qa": [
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
                    "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "wrapper": "The Gradle wrapper",
            "settings-and-root": "The settings and root scripts",
            "catalogs": "The two catalog files",
            "build-logic": "The included build logic, laid out by concern",
            "plugin-module-convention": "The convention for a plugin module",
            "published-module-convention": "The convention for a published module",
            "test-conventions": "The conventions for tests",
            "dokka-aggregate": "The root Dokka aggregate and the branding files",
            "licence-changelog-readme": "The licence, the root CHANGELOG and the README",
            "version-lines": "The two version lines"
          },
          "recon": {
            "interview": {
              "reconstructed": true,
              "ended": null,
              "trail": [],
              "milestones": []
            }
          }
        },
        "dates": {
          "created": "2026-12-06",
          "landed": null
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
              "paragraph": "Every published module is a project of the root build, not of an included build, because a release names its modules as `:module:task` in one invocation of the root build.",
              "hash": "9164f9cee5fd"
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
        "state": "pending",
        "summary": "#3's run has started; it is not merged yet."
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
          "landed": null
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
        "state": "pending",
        "summary": "Filed as #4; its run has not started. It starts once #3 has landed."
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
          "landed": null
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
        "state": "pending",
        "summary": "Filed as #5; its run has not started. It starts once #3 and #4 have landed."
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
          "landed": null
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
              "hash": "0a78670569a4"
            }
          },
          {
            "text": "Every default is a convention wired lazily, so a library's own value or the native DSL overrides it.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "0a78670569a4"
            }
          },
          {
            "text": "The base plugin applies detekt with the framework's baseline first and a library's `config/detekt/detekt.yml` last, when the file exists.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "0a78670569a4"
            }
          },
          {
            "text": "The base plugin owns the seven named test sets, their task names and the test dependencies.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "0a78670569a4"
            }
          },
          {
            "text": "A target plugin hands its test classes and runtime classpath to the base plugin through the target seam.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "0a78670569a4"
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
              "hash": "0a78670569a4"
            }
          },
          {
            "text": "The base plugin declares no repository.",
            "ref": "architecture.md#63-the-base-plugin-build-base",
            "excerpt": {
              "ref": "architecture.md#63-the-base-plugin-build-base",
              "heading": "6.3 The base plugin (`build-base`)",
              "paragraph": "Responsibility: hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin target.",
              "hash": "0a78670569a4"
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
        "state": "pending",
        "summary": "Filed as #6; its run has not started. It starts once #3 and #4 have landed."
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
          "landed": null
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
        "state": "pending",
        "summary": "Filed as #7; its run has not started. It starts once #6 has landed."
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
        "summary": "Filed as #8; its run has not started. It starts once #6 has landed."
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
              "hash": "0a78670569a4"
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
              "paragraph": "Every published module is a project of the root build, not of an included build, because a release names its modules as `:module:task` in one invocation of the root build.",
              "hash": "9164f9cee5fd"
            }
          },
          {
            "text": "Until then `build-logic` builds every module, and the acceptance tests assert the framework's own published files.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "Every published module is a project of the root build, not of an included build, because a release names its modules as `:module:task` in one invocation of the root build.",
              "hash": "9164f9cee5fd"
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
        "summary": "The settings root `spartanBuild`, the toolchain convention, detekt with the framework's baseline and a library's own file layered on it, the seven test-set tasks and their test dependencies. Brings detekt's Gradle plugin 2.0.0-alpha.7 onto the build classpath.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-jvm-library` `1.0.0` (new), plugin `io.github.spartanlaboratories.build.jvm-library`",
        "kind": "artifact",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "Kotlin/JVM at language and API version 2.5 by default, the Java floor's compiler options and Java compatibility, explicit API mode, `apiDump` and `apiCheck`. Brings the Kotlin Gradle plugin 2.5.0, the binary-compatibility validator 0.18.2 and `build-base` at the same version.",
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
        "summary": "Carries the framework's tools on its build classpath, so its Kotlin Gradle plugin, Dokka, detekt and publishing plugin move with the framework's releases. A library that requests its own Kotlin plugin version beside the framework's plugins gets one version, the higher of the two.",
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
        "summary": "Cross-repository work in `SpartanLaboratories/.github`: the logging rule gains a sentence for build logic before the base plugin lands; the versioning and CHANGELOG rules and the release process change before the first release; the documentation rule's module-level lines when the first library moves.",
        "link": "consequences.md#5-the-organizations-rules-and-documents"
      }
    ],
    "adaptation": [
      {
        "who": "A library moving onto the framework",
        "system": null,
        "need": "required",
        "summary": "Replaces its own convention plugins with the framework's at one pinned version, its own values set on `spartanBuild`, and meets the defaults at once: Kotlin 2.5.0, explicit API mode, detekt, the binary-compatibility check and the published-output checks, each a setting it may change.",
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
        "summary": "Writes its own root block, the Dokka aggregate and the `apply false` lines, as the README documents it, until follow-up F3 brings the root of a multi-module library into the framework.",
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
        "basis": "plan",
        "summary": "The repository's own build, with nothing published: the wrapper, the two catalog files, an unpublished `build-logic` with five conventions and its tests, both version lines at `1.0.0-SNAPSHOT` and the root Dokka aggregate. The later units take its seams: the conventions' ids, the TestKit properties and lock, the `test` repositories and the version entries.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "3-repository-build/consequences.md",
        "link": "3-repository-build/consequences.md"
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
