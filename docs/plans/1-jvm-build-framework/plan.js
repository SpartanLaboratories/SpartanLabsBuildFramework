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
    "updated": "2026-12-08T00:13:43Z",
    "detail": "1 of 12 units landed; #4 in progress; #5 up next.",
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
      "test-harness.built"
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
    "next": "ci",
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
        "landing": {
          "pr": 24,
          "merge": "bebeca74777aab6154a98a8f3538cf07c7affce2"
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
              "paragraph": "> Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin > classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` > (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs > `build-logic`'s tests. See > `3-repository-build/final-implementation.md`.",
              "hash": "508868d22508"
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
          "landed": null
        },
        "board": "4-test-harness/dashboard.html",
        "folder": "4-test-harness/",
        "live": {
          "step": "document",
          "since": "2026-12-13T04:54:25Z",
          "updated": "2026-12-13T06:43:20Z",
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
              "route": "on-the-spot"
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-4-test-harness",
          "event": {
            "name": "document",
            "at": "2026-12-13T06:43:20Z",
            "note": "7 of 7 tasks done"
          },
          "asked": [
            {
              "step": "plan",
              "text": "How far should this unit put build-logic's conventions under nested-build test? The record of #3 leaves five behaviours its in-memory tests cannot show and addresses them to the nested-build tests, from #4 on: configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and deleting the test repository before a publication. #4's own scope names only a smoke test.",
              "options": [
                "a. Every behaviour, on every convention and every module kind: each of the five behaviours asserted on an unpublished Kotlin module, a published Gradle plugin module, a published version catalog and a multi-module sample. About six test classes over four or more sample builds in test-harness's integration and nonfunctional sets, each sample with a copy of build-logic; the longest nested-build time of the three; it overlaps what the acceptance tests (#12) check on the published plugins.",
                "b. Each behaviour once, on the two smallest samples: an unpublished Kotlin module applying buildframework.kotlin-jvm, buildframework.test-sets and buildframework.nested-build-tests, covering task execution and set selection, dependency resolution, and configuration-cache store and reuse; and a Gradle plugin module applying buildframework.plugin-module and buildframework.publication, published twice to its build/test-repo, covering the marker artifacts and the deletion. It needs a port of KotlinBottools' BuildLogicSource that copies build-logic's sources and the two catalog files into the sample. Three or four test classes in the integration and nonfunctional sets; it closes #3's follow-up row in full.",
                "c. Only the conventions test-harness applies itself: the unpublished Kotlin module sample alone, covering configuration-cache store and reuse, task execution and dependency resolution. Two test classes and no plugin-module sample; the markers and the deletion stay open and move to #6, whose module build-base is the first to apply buildframework.publication."
              ],
              "answer": null,
              "asked": "2026-12-08T00:39:25Z",
              "answered": "2026-12-08T00:42:08Z"
            },
            {
              "step": "plan",
              "text": "Do the six assumptions the plan proceeds on stand? 1. The smoke test publishes a stand-in plugin to a file repository and resolves it by its marker, on Gradle 9.7.1 with the JDK 21 toolchain. 2. The walkthrough of CONTRIBUTING.md's test-set instructions is done by hand on test-harness and recorded in the as-built record, CONTRIBUTING.md corrected if it diverges, and #3's row for it marked closed by #4. 3. Both build-logic wording fixes land as one change in this unit. 4. The README's Building sentence is reworded to stay true: no published module is in the build yet, so no page is written. 5. The harness takes plugin ids, versions and repositories from its callers and holds no expected values; test-harness is unpublished and stays out of the Dokka aggregate; KotlinBottools' ModuleSource is not ported. 6. The follow-ups of #3 this unit closes are recorded in #4's consequences.md, and #3's rows get closed marks with links.",
              "options": [
                "They stand",
                "Change one or more"
              ],
              "answer": null,
              "asked": "2026-12-08T00:39:25Z",
              "answered": "2026-12-08T00:42:08Z"
            },
            {
              "step": "implementation",
              "text": "The build is complete and every command the plan names passes. It leaves open points the plan does not settle. The slf4j.provider system property on test-harness's Test tasks makes Gradle's own test worker print an slf4j error with a stack trace as each test JVM starts, and CONTRIBUTING.md recommends the same property to a module that depends on the harness. Seven details the plan does not pin were chosen during the build. README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, where it measured 2 minutes 10 seconds. consequences.md says test-harness sets no group, where it inherits the root's. Whether gradleTestKit() reaches a module that depends on the harness is not shown by this module alone. How are they settled?",
              "options": [
                "One revision of the plan settles them, and the build then makes what the revision changes.",
                "The work stops here as it stands: built, uncommitted, on its branch."
              ],
              "answer": null,
              "asked": "2026-12-08T02:49:32Z",
              "answered": "2026-12-08T02:50:47Z"
            },
            {
              "step": "remediation",
              "text": "May the harness's component tests keep working on real files in a temporary directory the test creates itself? Eight component classes do, the review's rubric counts a real file as an external interface, and the landed component tests of build-logic use such directories too. The four other findings that change the plan are settled without it.",
              "options": [
                "a. Yes: a test's own temporary directory counts as part of the isolated unit, and the eight classes stay in the component set",
                "b. No: real files are an external interface, so parsing is separated from file access in the readers, about 33 parsing cases move to the deterministic set and about 30 file cases move to the integration set, off check"
              ],
              "answer": null,
              "asked": "2026-12-08T14:10:30Z",
              "answered": "2026-12-08T14:10:30Z"
            },
            {
              "step": "remediation",
              "text": "The third quality review, the last one allowed, asked for changes: six small findings, with all 385 tests passing and every finding of the second review closed. Two are defects in the code, and fixing them changes what the code does: closing a workspace leaves a read-only file behind on Windows, and a multi-project sample accepts a module named buildSrc, which Gradle refuses as a project name. Four are in the tests: the log recorder the tests share has no test of its own, a multi-project sample's gradle.properties text is given by no test, and two documented behaviours have neither a test nor an entry among the checks that are not automated. How does the run go on?",
              "options": [
                "a. All six are fixed, the plan corrected first where its own text is wrong, and the change is documented and landed with no further review",
                "b. All six are fixed in the same way, then one more review reads the fixes before the change is documented and landed",
                "c. The four test findings are fixed now; the two code defects stay, recorded as known gaps and follow-ups; then the change is documented and landed",
                "d. The work stops here as it stands: built, uncommitted, on its branch"
              ],
              "answer": null,
              "asked": "2026-12-09T00:45:08Z",
              "answered": "2026-12-13T04:01:33Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 2,
            "since": "2026-12-08T16:49:43Z"
          },
          "stages": [
            {
              "id": "module",
              "name": "The module",
              "state": "done",
              "rows": [
                "module",
                "workspace-nested-build",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
              "kind": "work",
              "steps": [
                {
                  "id": "settings",
                  "name": "Include the module in the root settings",
                  "state": "done",
                  "finished": "2026-12-08T02:09:43Z"
                },
                {
                  "id": "catalogs",
                  "name": "Add the four libraries and pin them in the catalog gating test",
                  "state": "done",
                  "finished": "2026-12-08T02:10:21Z"
                },
                {
                  "id": "build-script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-08T02:10:40Z"
                },
                {
                  "id": "logging",
                  "name": "Write the test logging configuration",
                  "state": "done",
                  "finished": "2026-12-08T02:10:44Z"
                },
                {
                  "id": "workspace",
                  "name": "Write ProjectWorkspace and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:13:53Z"
                }
              ],
              "started": "2026-12-08T02:08:00Z",
              "finished": "2026-12-08T02:14:08Z",
              "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
            },
            {
              "id": "samples",
              "name": "Samples and nested builds",
              "state": "done",
              "rows": [
                "sample-project-plugin-source",
                "workspace-nested-build",
                "component-tests"
              ],
              "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
              "kind": "work",
              "steps": [
                {
                  "id": "quoting",
                  "name": "Write the Kotlin string quoting",
                  "state": "done",
                  "finished": "2026-12-08T02:15:23Z"
                },
                {
                  "id": "file-repository",
                  "name": "Write FileRepository",
                  "state": "done",
                  "finished": "2026-12-08T02:15:30Z"
                },
                {
                  "id": "plugin-source",
                  "name": "Write PluginSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:31Z"
                },
                {
                  "id": "sample-project",
                  "name": "Write SampleProject and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:37Z"
                },
                {
                  "id": "nested-build",
                  "name": "Write NestedBuild and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:18:27Z"
                }
              ],
              "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
              "started": "2026-12-08T02:14:08Z",
              "finished": "2026-12-08T02:18:37Z",
              "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
            },
            {
              "id": "readers",
              "name": "Readers and the key",
              "state": "done",
              "rows": [
                "report-readers",
                "throwaway-key",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
              "kind": "work",
              "steps": [
                {
                  "id": "test-reports",
                  "name": "Write TestReports and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "module-metadata",
                  "name": "Write ModuleMetadata and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "jar-classes",
                  "name": "Write JarClasses and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "pom-file",
                  "name": "Write PomFile and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "resolution-report",
                  "name": "Write ResolutionReport, its script and withResolutionReport",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                },
                {
                  "id": "throwaway-key",
                  "name": "Write ThrowawayPgpKey and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                }
              ],
              "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
              "started": "2026-12-08T02:18:37Z",
              "finished": "2026-12-08T02:24:17Z",
              "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
            },
            {
              "id": "smoke",
              "name": "Smoke test",
              "state": "done",
              "rows": [
                "smoke-test",
                "nested-jdk"
              ],
              "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "published-files",
                  "name": "Write the helpers that read a published repository",
                  "state": "done",
                  "finished": "2026-12-08T02:25:46Z"
                },
                {
                  "id": "smoke-test",
                  "name": "Write the smoke test",
                  "state": "done",
                  "finished": "2026-12-08T02:26:19Z"
                }
              ],
              "started": "2026-12-08T02:24:17Z",
              "finished": "2026-12-08T02:26:42Z",
              "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
            },
            {
              "id": "conventions",
              "name": "Convention samples",
              "state": "done",
              "rows": [
                "convention-samples"
              ],
              "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-property",
                  "name": "Pass the repository directory and declare the copied files as inputs",
                  "state": "done",
                  "finished": "2026-12-08T02:27:10Z"
                },
                {
                  "id": "build-logic-source",
                  "name": "Write BuildLogicSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:28:36Z"
                },
                {
                  "id": "samples",
                  "name": "Write the two convention samples",
                  "state": "done",
                  "finished": "2026-12-08T02:29:56Z"
                },
                {
                  "id": "kotlin-module-test",
                  "name": "Write the Kotlin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "plugin-module-test",
                  "name": "Write the plugin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "cache-test",
                  "name": "Write the configuration-cache nonfunctional test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                }
              ],
              "started": "2026-12-08T02:26:42Z",
              "finished": "2026-12-08T02:33:29Z",
              "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
            },
            {
              "id": "wording",
              "name": "Wording fixes",
              "state": "done",
              "rows": [
                "build-logic-wording"
              ],
              "brief": "componentTest's description and a Dokka test's name say what they cover.",
              "kind": "work",
              "steps": [
                {
                  "id": "description",
                  "name": "Reword componentTest's description",
                  "state": "done",
                  "finished": "2026-12-08T02:33:47Z"
                },
                {
                  "id": "test-name",
                  "name": "Rename the Dokka theme test",
                  "state": "done",
                  "finished": "2026-12-08T02:33:52Z"
                }
              ],
              "started": "2026-12-08T02:33:29Z",
              "finished": "2026-12-08T02:34:07Z",
              "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "contributing"
              ],
              "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-08T02:34:43Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-08T02:34:50Z"
                },
                {
                  "id": "component",
                  "name": "Run ./gradlew componentTest",
                  "state": "done",
                  "finished": "2026-12-08T02:35:06Z"
                },
                {
                  "id": "integration",
                  "name": "Run ./gradlew integrationTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:06Z"
                },
                {
                  "id": "nonfunctional",
                  "name": "Run ./gradlew nonfunctionalTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:50Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-08T02:37:03Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes, the run times and the walkthrough",
                  "state": "done",
                  "finished": "2026-12-08T02:38:08Z"
                }
              ],
              "started": "2026-12-08T02:34:07Z",
              "finished": "2026-12-08T02:39:22Z",
              "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
              "result": "passed"
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "readme-changelog",
                "contributing"
              ],
              "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-08T02:39:53Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-08T02:40:11Z"
                },
                {
                  "id": "contributing",
                  "name": "Update CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-08T02:40:41Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-08T02:39:22Z",
              "finished": "2026-12-08T02:42:29Z",
              "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
            },
            {
              "id": "corrections",
              "name": "Logging and corrections",
              "state": "done",
              "rows": [
                "module",
                "report-readers",
                "component-tests",
                "readme-changelog",
                "contributing"
              ],
              "brief": "The module's tests bind slf4j to logback from a launcher session listener and print no slf4j error, module metadata that lacks a mandatory value fails to parse, and the README and CONTRIBUTING state the first run's measured cost and how a consumer's tests name logback.",
              "steps": [
                {
                  "id": "listener",
                  "name": "Write LogbackProviderSessionListener, its service file and its component test",
                  "state": "done",
                  "finished": "2026-12-08T04:04:22Z"
                },
                {
                  "id": "build-script",
                  "name": "Replace the Test tasks' slf4j.provider property with the launcher dependency",
                  "state": "done",
                  "finished": "2026-12-08T04:04:45Z"
                },
                {
                  "id": "module-metadata",
                  "name": "Make ModuleMetadata fail on a missing mandatory value, with its component test",
                  "state": "done",
                  "finished": "2026-12-08T04:05:40Z"
                },
                {
                  "id": "readme",
                  "name": "Reword the README's first-run sentence",
                  "state": "done",
                  "finished": "2026-12-08T04:05:51Z"
                },
                {
                  "id": "contributing",
                  "name": "Reword CONTRIBUTING's first-run cell and logging point",
                  "state": "done",
                  "finished": "2026-12-08T04:06:04Z"
                },
                {
                  "id": "record",
                  "name": "Run the first-run check and record its outcome",
                  "state": "done",
                  "finished": "2026-12-08T04:09:33Z"
                }
              ],
              "started": "2026-12-08T04:02:55Z",
              "finished": "2026-12-08T04:10:06Z",
              "report": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused."
            },
            {
              "id": "sets",
              "name": "Test sets and security controls",
              "state": "done",
              "rows": [
                "module",
                "workspace-nested-build",
                "sample-project-plugin-source",
                "report-readers",
                "throwaway-key",
                "component-tests",
                "smoke-test",
                "readme-changelog",
                "contributing"
              ],
              "brief": "Each of the module's tests is in the set whose definition it meets, with the gating and deterministic sets declared; `NestedBuild` takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the harness's security controls have nonfunctional tests; and the README, CONTRIBUTING and the CHANGELOG name the sets.",
              "steps": [
                {
                  "id": "nested-build",
                  "name": "Give NestedBuild an environment parameter, with the runner's component cases",
                  "state": "done",
                  "finished": "2026-12-08T14:29:44Z"
                },
                {
                  "id": "workspace",
                  "name": "Name workspaces at random and fail on a name in use, with the create failure case",
                  "state": "done",
                  "finished": "2026-12-08T14:30:18Z"
                },
                {
                  "id": "containment",
                  "name": "Keep every sample path inside its workspace",
                  "state": "done",
                  "finished": "2026-12-08T14:31:38Z"
                },
                {
                  "id": "sets",
                  "name": "Declare the gating and deterministic sets and give gatingTest and test the repository directory",
                  "state": "done",
                  "finished": "2026-12-08T14:32:15Z"
                },
                {
                  "id": "deterministic",
                  "name": "Move the pure cases into the deterministic set and add the quoting and text cases",
                  "state": "done",
                  "finished": "2026-12-08T14:33:53Z"
                },
                {
                  "id": "component",
                  "name": "Add the array and object cases of ModuleMetadata",
                  "state": "done",
                  "finished": "2026-12-08T14:34:12Z"
                },
                {
                  "id": "listener",
                  "name": "Give the launcher session listener a constructor for its bind and move its live checks to gating",
                  "state": "done",
                  "finished": "2026-12-08T14:34:33Z"
                },
                {
                  "id": "gating",
                  "name": "Write the gating tests of each part and of the declared sets",
                  "state": "done",
                  "finished": "2026-12-08T14:34:51Z"
                },
                {
                  "id": "nonfunctional",
                  "name": "Write the nonfunctional tests of the security controls",
                  "state": "done",
                  "finished": "2026-12-08T14:36:24Z"
                },
                {
                  "id": "smoke",
                  "name": "Add buildAndFail on a passing build to the smoke test",
                  "state": "done",
                  "finished": "2026-12-08T14:37:56Z"
                },
                {
                  "id": "docs",
                  "name": "Name the sets in the README, CONTRIBUTING and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-08T14:38:04Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcome",
                  "state": "done",
                  "finished": "2026-12-08T14:45:12Z"
                }
              ],
              "started": "2026-12-08T14:23:18Z",
              "finished": "2026-12-08T14:45:12Z",
              "report": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it."
            },
            {
              "id": "coverage",
              "name": "Seams and coverage",
              "state": "done",
              "rows": [
                "module",
                "workspace-nested-build",
                "sample-project-plugin-source",
                "report-readers",
                "throwaway-key",
                "component-tests",
                "smoke-test",
                "convention-samples",
                "readme-changelog"
              ],
              "brief": "Every input from outside a test of the harness is one the test gives: a workspace's random source, a key's creation time and random source, a file repository's URL; a workspace's deletion follows no link; a sample refuses the names Windows keeps for devices and a module name that ends with a dot; every runner is out of debug mode and a report needs a configuration; each documented branch, text form and log line of the harness and its test support has a case; the repository controls, the scrub and the report script's configuration cache are shown in nested builds; and the CHANGELOG names the new controls.",
              "steps": [
                {
                  "id": "workspace",
                  "name": "Give ProjectWorkspace.create a random source and delete a workspace without following links, with the shared log recorder and their cases",
                  "state": "done",
                  "finished": "2026-12-08T20:28:56Z"
                },
                {
                  "id": "file-repository",
                  "name": "Give FileRepository its URL and render it as given, with its cases",
                  "state": "done",
                  "finished": "2026-12-08T20:30:21Z"
                },
                {
                  "id": "key",
                  "name": "Give ThrowawayPgpKey.generate a creation time and a random source, with its cases",
                  "state": "done",
                  "finished": "2026-12-08T20:32:30Z"
                },
                {
                  "id": "sample-project",
                  "name": "Refuse sample paths Windows keeps for a device and module names that end with a dot, with their cases",
                  "state": "done",
                  "finished": "2026-12-08T20:33:34Z"
                },
                {
                  "id": "runner-report",
                  "name": "Keep every runner out of debug mode, refuse an empty report list and document two readers' edge values",
                  "state": "done",
                  "finished": "2026-12-08T20:35:22Z"
                },
                {
                  "id": "scrub-kdoc",
                  "name": "Name in the scrub's deterministic test what the scrub removes and keeps",
                  "state": "done",
                  "finished": "2026-12-08T22:27:51Z"
                },
                {
                  "id": "readers",
                  "name": "Add the readers' and samples' unreached branches, text forms and logs",
                  "state": "done",
                  "finished": "2026-12-08T22:30:13Z"
                },
                {
                  "id": "support",
                  "name": "Test the test support and give the gating tests the set folders as an input",
                  "state": "done",
                  "finished": "2026-12-08T22:33:41Z"
                },
                {
                  "id": "nonfunctional",
                  "name": "Show the repository controls, the scrub and the report's cache in nested builds",
                  "state": "done",
                  "finished": "2026-12-08T20:51:59Z"
                },
                {
                  "id": "smoke",
                  "name": "Give the smoke test two repositories, a managed plugin request and every accepted module shape",
                  "state": "done",
                  "finished": "2026-12-08T22:37:01Z"
                },
                {
                  "id": "docs",
                  "name": "Name the new controls in the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-08T20:59:58Z"
                },
                {
                  "id": "record",
                  "name": "Run the stage's commands and record the outcome",
                  "state": "done",
                  "finished": "2026-12-08T22:40:38Z"
                }
              ],
              "started": "2026-12-08T20:16:22Z",
              "finished": "2026-12-08T22:41:23Z",
              "report": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give."
            }
          ],
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "The plan corrected for the six findings",
                "state": "done",
                "started": "2026-12-13T04:04:58Z",
                "finished": "2026-12-13T04:47:47Z",
                "report": "The plan now gives the text of every fix. Closing a workspace takes the read-only mark off an entry Windows refuses to delete and tries again, never through a link. A multi-project sample refuses the module name buildSrc in any case, since a file system that ignores case makes such a module the build logic as well. The log recorder of the tests gets a test of its own."
              },
              {
                "name": "The six fixes",
                "state": "done",
                "started": "2026-12-13T04:47:47Z",
                "finished": "2026-12-13T04:54:04Z",
                "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
              },
              {
                "name": "Every test set run again",
                "state": "done",
                "finished": "2026-12-13T04:54:04Z",
                "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T04:54:25Z",
                "finished": "2026-12-13T05:14:33Z",
                "report": "The code is committed at cda54cc. The documentation check found 31 points, all in KDoc, comments and editor hints: mostly failures a function's KDoc leaves out, and comments that state something the code does not do. They are being applied, with no change to behaviour, API or tests."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T05:14:33Z",
                "finished": "2026-12-13T05:53:17Z",
                "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T05:53:17Z",
                "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T05:53:17Z",
                "finished": "2026-12-13T06:28:22Z",
                "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T06:28:22Z",
                "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T06:28:22Z",
                "finished": "2026-12-13T06:35:45Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T06:35:45Z",
                "finished": "2026-12-13T06:43:20Z"
              }
            ]
          },
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z",
              "resolved": "2026-12-13T06:28:22Z"
            },
            {
              "text": "The slf4j.provider system property of the module's Test tasks makes Gradle's test worker print an SLF4J error with a stack trace at the start of every test JVM of test-harness; the build script is the plan's and is unchanged.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 6.1",
              "shownOpen": "2026-12-08T02:14:08Z",
              "resolved": "2026-12-08T04:08:36Z"
            },
            {
              "text": "The system property slf4j.provider on test-harness's Test tasks makes Gradle's own test worker print an slf4j error and a ClassNotFoundException stack trace at the start of every test JVM; the tasks pass. The build script and CONTRIBUTING.md's sentence recommending the property are as planned.",
              "raised": "implementation-stage prose",
              "shownOpen": "2026-12-08T02:42:29Z",
              "resolved": "2026-12-08T04:08:36Z"
            },
            {
              "text": "Whether gradleTestKit() reaches a consumer through the harness's api configuration is not shown by this module alone; the first module that depends on the harness shows it.",
              "raised": "implementation-stage prose",
              "shownOpen": "2026-12-08T02:42:29Z",
              "resolved": "2026-12-08T04:02:55Z"
            },
            {
              "text": "Seven details the plan does not pin were chosen during the build: PluginSource.repositoryStatements() returns its block line by line and the generated settings indent those lines; every generated text ends with a line break; the three consumers of the smoke test share the root project name consumer; ModuleMetadata reads an absent group, module, capability part or file name as the text null; ResolutionReport.read and TestReports.resultClasses take an empty project directory for a project at the workspace's root; NestedBuildComponentTest reads the runner's TestKit directory through TestKit's internal DefaultGradleRunner; and CONTRIBUTING.md's section on the test harness sits between its build-logic section and its catalogs section.",
              "raised": "halted",
              "ref": "final-implementation.md, As built",
              "shownOpen": "2026-12-08T02:49:32Z",
              "resolved": "2026-12-08T04:05:40Z"
            },
            {
              "text": "README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, in the plan's words; it measured 2 minutes 10 seconds on one machine with a fast connection.",
              "raised": "halted",
              "ref": "plan.md section 6.12",
              "shownOpen": "2026-12-08T02:49:32Z",
              "resolved": "2026-12-08T04:06:04Z"
            },
            {
              "text": "consequences.md says test-harness sets no group; its apiElements capability carries the group io.github.spartanlaboratories, which every project of the build inherits from the root gradle.properties.",
              "raised": "halted",
              "ref": "consequences.md section 1",
              "shownOpen": "2026-12-08T02:49:32Z",
              "resolved": "2026-12-08T04:02:55Z"
            },
            {
              "text": "The plan's sections 6.8 and 9 give the smoke test eight cases and its section 7 no gating test of the included projects. The build now holds thirteen cases, with two more samples and a Gradle user home line in the producer's script, and that gating test. The as-built record logs them as deviations until the plan holds them.",
              "raised": "implementation-stage",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T05:31:43Z",
              "resolved": "2026-12-08T14:23:18Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z",
              "resolved": "2026-12-13T06:28:22Z"
            },
            {
              "text": "The plan gives seven details of this stage in prose where the code needs text: the wording of two KDoc changes and of one line comment, the code of two test cases (the plugin module sample's published files read back, and the output a failing nested build carries), the scripts of the smoke test's multi-project sample, and a hand check of the gating task's inputs that an empty folder cannot show, since Gradle leaves empty folders out of a directory input. The steps readers, support, smoke and record wait on them.",
              "raised": "implementation-stage coverage",
              "ref": "plan.md",
              "shownOpen": "2026-12-08T21:10:01Z",
              "resolved": "2026-12-08T22:17:55Z"
            }
          ],
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-08T00:13:43Z",
                "endedBy": "sized",
                "to": "plan"
              }
            ],
            "plan": [
              {
                "since": "2026-12-08T00:13:43Z",
                "ended": "2026-12-08T00:39:25Z",
                "endedBy": "halted",
                "to": "plan",
                "event": {
                  "name": "sized",
                  "at": "2026-12-08T00:13:43Z"
                },
                "detail": "Sized; the plan starts.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-08T00:13:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-08T00:13:43Z"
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
                    "text": "How far should this unit put build-logic's conventions under nested-build test? The record of #3 leaves five behaviours its in-memory tests cannot show and addresses them to the nested-build tests, from #4 on: configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and deleting the test repository before a publication. #4's own scope names only a smoke test.",
                    "options": [
                      "a. Every behaviour, on every convention and every module kind: each of the five behaviours asserted on an unpublished Kotlin module, a published Gradle plugin module, a published version catalog and a multi-module sample. About six test classes over four or more sample builds in test-harness's integration and nonfunctional sets, each sample with a copy of build-logic; the longest nested-build time of the three; it overlaps what the acceptance tests (#12) check on the published plugins.",
                      "b. Each behaviour once, on the two smallest samples: an unpublished Kotlin module applying buildframework.kotlin-jvm, buildframework.test-sets and buildframework.nested-build-tests, covering task execution and set selection, dependency resolution, and configuration-cache store and reuse; and a Gradle plugin module applying buildframework.plugin-module and buildframework.publication, published twice to its build/test-repo, covering the marker artifacts and the deletion. It needs a port of KotlinBottools' BuildLogicSource that copies build-logic's sources and the two catalog files into the sample. Three or four test classes in the integration and nonfunctional sets; it closes #3's follow-up row in full.",
                      "c. Only the conventions test-harness applies itself: the unpublished Kotlin module sample alone, covering configuration-cache store and reuse, task execution and dependency resolution. Two test classes and no plugin-module sample; the markers and the deletion stay open and move to #6, whose module build-base is the first to apply buildframework.publication."
                    ],
                    "answer": null,
                    "asked": "2026-12-08T00:39:25Z",
                    "answered": "2026-12-08T00:42:08Z"
                  },
                  {
                    "text": "Do the six assumptions the plan proceeds on stand? 1. The smoke test publishes a stand-in plugin to a file repository and resolves it by its marker, on Gradle 9.7.1 with the JDK 21 toolchain. 2. The walkthrough of CONTRIBUTING.md's test-set instructions is done by hand on test-harness and recorded in the as-built record, CONTRIBUTING.md corrected if it diverges, and #3's row for it marked closed by #4. 3. Both build-logic wording fixes land as one change in this unit. 4. The README's Building sentence is reworded to stay true: no published module is in the build yet, so no page is written. 5. The harness takes plugin ids, versions and repositories from its callers and holds no expected values; test-harness is unpublished and stays out of the Dokka aggregate; KotlinBottools' ModuleSource is not ported. 6. The follow-ups of #3 this unit closes are recorded in #4's consequences.md, and #3's rows get closed marks with links.",
                    "options": [
                      "They stand",
                      "Change one or more"
                    ],
                    "answer": null,
                    "asked": "2026-12-08T00:39:25Z",
                    "answered": "2026-12-08T00:42:08Z"
                  }
                ]
              },
              {
                "since": "2026-12-08T00:42:08Z",
                "ended": "2026-12-08T00:44:17Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-08T00:42:08Z"
                },
                "detail": "Each of the five behaviours is put under nested-build test once, on the two smallest samples (option b), and the six assumptions the plan proceeds on stand.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-08T00:13:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-08T00:13:43Z"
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
                "since": "2026-12-08T01:23:15Z",
                "ended": "2026-12-08T02:06:29Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-08T02:00:34Z"
                },
                "detail": "consequences.md records that nothing is published, that the root settings, the second catalog file and two build-logic texts change while build-logic's conventions come under nested-build test from test-harness, the seams each later unit takes, the two follow-ups and two known gaps of the repository build that this change closes and the three rows it leaves with their units, and five follow-ups for later units.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-08T00:13:43Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-08T00:13:43Z",
                      "finished": "2026-12-08T01:26:10Z",
                      "report": "The unit's slice holds against the code as built: the harness attaches to the nested-build wiring, the per-module test repository and the two catalog files as they stand, its tests cover the five convention behaviours on two samples and a smoke test, and the research settled the nested build's JDK, the module's classpath and the published plugin settings."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-08T01:26:10Z",
                      "finished": "2026-12-08T01:45:50Z",
                      "report": "The draft plan builds test-harness in eight stages: the module and its catalog entries, the plugin source with the sample project and nested build, the report readers with the throwaway key, a smoke test that resolves a stand-in plugin by its marker on Gradle 9.7.1 and the JDK 21 toolchain, the two convention samples in the integration and nonfunctional sets, the two build-logic wording fixes, a verification of the whole build, and the README, CHANGELOG and CONTRIBUTING."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-08T01:45:50Z",
                      "finished": "2026-12-08T01:54:00Z",
                      "report": "The check corrected six points in place, namely the claim that build-logic's environment filter also covers the harness's test JVMs, what the nested-build methods' KDoc states, an assertion that proved nothing about a missing task, the repositories of the two failing consumers, the metadata file beside the published jars, and the Kotlin API version that modules whose tests use the harness compile at, and the plan is accepted.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-08T01:54:00Z",
                      "finished": "2026-12-08T02:00:34Z",
                      "report": "consequences.md records that nothing is published, that the root settings, the second catalog file and two build-logic texts change while build-logic's conventions come under nested-build test from test-harness, the seams each later unit takes, the two follow-ups and two known gaps of the repository build that this change closes and the three rows it leaves with their units, and five follow-ups for later units."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-08T02:00:34Z",
                      "finished": "2026-12-08T02:06:29Z",
                      "report": "The plan is complete with no open consideration: an unpublished test-harness module with a closed plugin source of two cases, a smoke test on Gradle 9.7.1 with the JDK 21 toolchain, and nested-build tests of build-logic's conventions on two samples."
                    }
                  ]
                }
              }
            ],
            "research": [
              {
                "since": "2026-12-08T00:44:17Z",
                "ended": "2026-12-08T01:23:15Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-08T01:08:02Z"
                },
                "detail": "Research: verifying 3 findings.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-08T00:44:17Z",
                    "research": "2026-12-08T00:50:48Z",
                    "verification": "2026-12-08T01:08:02Z",
                    "complete": "2026-12-08T01:23:15Z"
                  }
                },
                "questions": [
                  {
                    "question": "nested-build-jdk",
                    "rows": [
                      "nested-jdk",
                      "smoke-test"
                    ],
                    "findings": "research/nested-build-jdk.md",
                    "state": "complete",
                    "started": "2026-12-08T00:50:48Z",
                    "returned": "2026-12-08T01:03:33Z"
                  },
                  {
                    "question": "harness-classpath",
                    "rows": [
                      "module",
                      "report-readers",
                      "throwaway-key"
                    ],
                    "findings": "research/harness-classpath.md",
                    "state": "complete",
                    "started": "2026-12-08T00:50:48Z",
                    "returned": "2026-12-08T01:04:46Z"
                  },
                  {
                    "question": "published-plugin-settings",
                    "rows": [
                      "sample-project-plugin-source",
                      "smoke-test"
                    ],
                    "findings": "research/published-plugin-settings.md",
                    "state": "complete",
                    "started": "2026-12-08T00:50:48Z",
                    "returned": "2026-12-08T01:03:40Z"
                  }
                ]
              }
            ],
            "branch": [
              {
                "since": "2026-12-08T02:06:29Z",
                "ended": "2026-12-08T02:08:00Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-08T02:06:29Z"
                },
                "detail": "The plan is complete with no open consideration: an unpublished test-harness module with a closed plugin source of two cases, a smoke test on Gradle 9.7.1 with the JDK 21 toolchain, and nested-build tests of build-logic's conventions on two samples.",
                "branch": "feat/issue-4-test-harness"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-08T02:08:00Z",
                "ended": "2026-12-08T02:49:32Z",
                "endedBy": "halted",
                "to": "implementation",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-08T02:42:29Z",
                  "note": "prose reported done; Quality Review next"
                },
                "detail": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The slf4j.provider system property of the module's Test tasks makes Gradle's test worker print an SLF4J error with a stack trace at the start of every test JVM of test-harness; the build script is the plan's and is unchanged.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 6.1",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The system property slf4j.provider on test-harness's Test tasks makes Gradle's own test worker print an slf4j error and a ClassNotFoundException stack trace at the start of every test JVM; the tasks pass. The build script and CONTRIBUTING.md's sentence recommending the property are as planned.",
                    "raised": "implementation-stage prose",
                    "shownOpen": "2026-12-08T02:42:29Z"
                  },
                  {
                    "text": "Whether gradleTestKit() reaches a consumer through the harness's api configuration is not shown by this module alone; the first module that depends on the harness shows it.",
                    "raised": "implementation-stage prose",
                    "shownOpen": "2026-12-08T02:42:29Z"
                  }
                ],
                "stages": [
                  {
                    "id": "module",
                    "name": "The module",
                    "state": "done",
                    "rows": [
                      "module",
                      "workspace-nested-build",
                      "sample-project-plugin-source",
                      "component-tests"
                    ],
                    "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "settings",
                        "name": "Include the module in the root settings",
                        "state": "done",
                        "finished": "2026-12-08T02:09:43Z"
                      },
                      {
                        "id": "catalogs",
                        "name": "Add the four libraries and pin them in the catalog gating test",
                        "state": "done",
                        "finished": "2026-12-08T02:10:21Z"
                      },
                      {
                        "id": "build-script",
                        "name": "Write the module's build script",
                        "state": "done",
                        "finished": "2026-12-08T02:10:40Z"
                      },
                      {
                        "id": "logging",
                        "name": "Write the test logging configuration",
                        "state": "done",
                        "finished": "2026-12-08T02:10:44Z"
                      },
                      {
                        "id": "workspace",
                        "name": "Write ProjectWorkspace and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:13:53Z"
                      }
                    ],
                    "started": "2026-12-08T02:08:00Z",
                    "finished": "2026-12-08T02:14:08Z",
                    "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
                  },
                  {
                    "id": "samples",
                    "name": "Samples and nested builds",
                    "state": "done",
                    "rows": [
                      "sample-project-plugin-source",
                      "workspace-nested-build",
                      "component-tests"
                    ],
                    "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "quoting",
                        "name": "Write the Kotlin string quoting",
                        "state": "done",
                        "finished": "2026-12-08T02:15:23Z"
                      },
                      {
                        "id": "file-repository",
                        "name": "Write FileRepository",
                        "state": "done",
                        "finished": "2026-12-08T02:15:30Z"
                      },
                      {
                        "id": "plugin-source",
                        "name": "Write PluginSource and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:17:31Z"
                      },
                      {
                        "id": "sample-project",
                        "name": "Write SampleProject and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:17:37Z"
                      },
                      {
                        "id": "nested-build",
                        "name": "Write NestedBuild and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:18:27Z"
                      }
                    ],
                    "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
                    "started": "2026-12-08T02:14:08Z",
                    "finished": "2026-12-08T02:18:37Z",
                    "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
                  },
                  {
                    "id": "readers",
                    "name": "Readers and the key",
                    "state": "done",
                    "rows": [
                      "report-readers",
                      "throwaway-key",
                      "sample-project-plugin-source",
                      "component-tests"
                    ],
                    "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "test-reports",
                        "name": "Write TestReports and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "module-metadata",
                        "name": "Write ModuleMetadata and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "jar-classes",
                        "name": "Write JarClasses and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "pom-file",
                        "name": "Write PomFile and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "resolution-report",
                        "name": "Write ResolutionReport, its script and withResolutionReport",
                        "state": "done",
                        "finished": "2026-12-08T02:24:01Z"
                      },
                      {
                        "id": "throwaway-key",
                        "name": "Write ThrowawayPgpKey and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:24:01Z"
                      }
                    ],
                    "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
                    "started": "2026-12-08T02:18:37Z",
                    "finished": "2026-12-08T02:24:17Z",
                    "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
                  },
                  {
                    "id": "smoke",
                    "name": "Smoke test",
                    "state": "done",
                    "rows": [
                      "smoke-test",
                      "nested-jdk"
                    ],
                    "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "published-files",
                        "name": "Write the helpers that read a published repository",
                        "state": "done",
                        "finished": "2026-12-08T02:25:46Z"
                      },
                      {
                        "id": "smoke-test",
                        "name": "Write the smoke test",
                        "state": "done",
                        "finished": "2026-12-08T02:26:19Z"
                      }
                    ],
                    "started": "2026-12-08T02:24:17Z",
                    "finished": "2026-12-08T02:26:42Z",
                    "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
                  },
                  {
                    "id": "conventions",
                    "name": "Convention samples",
                    "state": "done",
                    "rows": [
                      "convention-samples"
                    ],
                    "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "repository-property",
                        "name": "Pass the repository directory and declare the copied files as inputs",
                        "state": "done",
                        "finished": "2026-12-08T02:27:10Z"
                      },
                      {
                        "id": "build-logic-source",
                        "name": "Write BuildLogicSource and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:28:36Z"
                      },
                      {
                        "id": "samples",
                        "name": "Write the two convention samples",
                        "state": "done",
                        "finished": "2026-12-08T02:29:56Z"
                      },
                      {
                        "id": "kotlin-module-test",
                        "name": "Write the Kotlin module integration test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      },
                      {
                        "id": "plugin-module-test",
                        "name": "Write the plugin module integration test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      },
                      {
                        "id": "cache-test",
                        "name": "Write the configuration-cache nonfunctional test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      }
                    ],
                    "started": "2026-12-08T02:26:42Z",
                    "finished": "2026-12-08T02:33:29Z",
                    "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
                  },
                  {
                    "id": "wording",
                    "name": "Wording fixes",
                    "state": "done",
                    "rows": [
                      "build-logic-wording"
                    ],
                    "brief": "componentTest's description and a Dokka test's name say what they cover.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "description",
                        "name": "Reword componentTest's description",
                        "state": "done",
                        "finished": "2026-12-08T02:33:47Z"
                      },
                      {
                        "id": "test-name",
                        "name": "Rename the Dokka theme test",
                        "state": "done",
                        "finished": "2026-12-08T02:33:52Z"
                      }
                    ],
                    "started": "2026-12-08T02:33:29Z",
                    "finished": "2026-12-08T02:34:07Z",
                    "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
                  },
                  {
                    "id": "verification",
                    "name": "Verification",
                    "state": "done",
                    "rows": [
                      "contributing"
                    ],
                    "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "build",
                        "name": "Run ./gradlew build",
                        "state": "done",
                        "finished": "2026-12-08T02:34:43Z"
                      },
                      {
                        "id": "reuse",
                        "name": "Run it again and see the configuration cache reused",
                        "state": "done",
                        "finished": "2026-12-08T02:34:50Z"
                      },
                      {
                        "id": "component",
                        "name": "Run ./gradlew componentTest",
                        "state": "done",
                        "finished": "2026-12-08T02:35:06Z"
                      },
                      {
                        "id": "integration",
                        "name": "Run ./gradlew integrationTest",
                        "state": "done",
                        "finished": "2026-12-08T02:36:06Z"
                      },
                      {
                        "id": "nonfunctional",
                        "name": "Run ./gradlew nonfunctionalTest",
                        "state": "done",
                        "finished": "2026-12-08T02:36:50Z"
                      },
                      {
                        "id": "dokka",
                        "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                        "state": "done",
                        "finished": "2026-12-08T02:37:03Z"
                      },
                      {
                        "id": "record",
                        "name": "Record the outcomes, the run times and the walkthrough",
                        "state": "done",
                        "finished": "2026-12-08T02:38:08Z"
                      }
                    ],
                    "started": "2026-12-08T02:34:07Z",
                    "finished": "2026-12-08T02:39:22Z",
                    "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
                    "result": "passed"
                  },
                  {
                    "id": "prose",
                    "name": "Prose",
                    "state": "done",
                    "rows": [
                      "readme-changelog",
                      "contributing"
                    ],
                    "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "Write the README's part",
                        "state": "done",
                        "finished": "2026-12-08T02:39:53Z"
                      },
                      {
                        "id": "changelog",
                        "name": "Write the CHANGELOG entry",
                        "state": "done",
                        "finished": "2026-12-08T02:40:11Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Update CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-08T02:40:41Z"
                      }
                    ],
                    "ref": "plan.md#prose-stage-prose",
                    "started": "2026-12-08T02:39:22Z",
                    "finished": "2026-12-08T02:42:29Z",
                    "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "The build is complete and every command the plan names passes. It leaves open points the plan does not settle. The slf4j.provider system property on test-harness's Test tasks makes Gradle's own test worker print an slf4j error with a stack trace as each test JVM starts, and CONTRIBUTING.md recommends the same property to a module that depends on the harness. Seven details the plan does not pin were chosen during the build. README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, where it measured 2 minutes 10 seconds. consequences.md says test-harness sets no group, where it inherits the root's. Whether gradleTestKit() reaches a module that depends on the harness is not shown by this module alone. How are they settled?",
                    "options": [
                      "One revision of the plan settles them, and the build then makes what the revision changes.",
                      "The work stops here as it stands: built, uncommitted, on its branch."
                    ],
                    "answer": null,
                    "asked": "2026-12-08T02:49:32Z",
                    "answered": "2026-12-08T02:50:47Z"
                  }
                ]
              },
              {
                "since": "2026-12-08T02:50:47Z",
                "ended": "2026-12-08T04:11:14Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-08T04:10:06Z",
                  "note": "corrections reported done; Quality Review next"
                },
                "detail": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  }
                ],
                "stages": [
                  {
                    "id": "module",
                    "name": "The module",
                    "state": "done",
                    "rows": [
                      "module",
                      "workspace-nested-build",
                      "sample-project-plugin-source",
                      "component-tests"
                    ],
                    "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "settings",
                        "name": "Include the module in the root settings",
                        "state": "done",
                        "finished": "2026-12-08T02:09:43Z"
                      },
                      {
                        "id": "catalogs",
                        "name": "Add the four libraries and pin them in the catalog gating test",
                        "state": "done",
                        "finished": "2026-12-08T02:10:21Z"
                      },
                      {
                        "id": "build-script",
                        "name": "Write the module's build script",
                        "state": "done",
                        "finished": "2026-12-08T02:10:40Z"
                      },
                      {
                        "id": "logging",
                        "name": "Write the test logging configuration",
                        "state": "done",
                        "finished": "2026-12-08T02:10:44Z"
                      },
                      {
                        "id": "workspace",
                        "name": "Write ProjectWorkspace and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:13:53Z"
                      }
                    ],
                    "started": "2026-12-08T02:08:00Z",
                    "finished": "2026-12-08T02:14:08Z",
                    "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
                  },
                  {
                    "id": "samples",
                    "name": "Samples and nested builds",
                    "state": "done",
                    "rows": [
                      "sample-project-plugin-source",
                      "workspace-nested-build",
                      "component-tests"
                    ],
                    "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "quoting",
                        "name": "Write the Kotlin string quoting",
                        "state": "done",
                        "finished": "2026-12-08T02:15:23Z"
                      },
                      {
                        "id": "file-repository",
                        "name": "Write FileRepository",
                        "state": "done",
                        "finished": "2026-12-08T02:15:30Z"
                      },
                      {
                        "id": "plugin-source",
                        "name": "Write PluginSource and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:17:31Z"
                      },
                      {
                        "id": "sample-project",
                        "name": "Write SampleProject and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:17:37Z"
                      },
                      {
                        "id": "nested-build",
                        "name": "Write NestedBuild and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:18:27Z"
                      }
                    ],
                    "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
                    "started": "2026-12-08T02:14:08Z",
                    "finished": "2026-12-08T02:18:37Z",
                    "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
                  },
                  {
                    "id": "readers",
                    "name": "Readers and the key",
                    "state": "done",
                    "rows": [
                      "report-readers",
                      "throwaway-key",
                      "sample-project-plugin-source",
                      "component-tests"
                    ],
                    "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "test-reports",
                        "name": "Write TestReports and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "module-metadata",
                        "name": "Write ModuleMetadata and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "jar-classes",
                        "name": "Write JarClasses and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "pom-file",
                        "name": "Write PomFile and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:21:56Z"
                      },
                      {
                        "id": "resolution-report",
                        "name": "Write ResolutionReport, its script and withResolutionReport",
                        "state": "done",
                        "finished": "2026-12-08T02:24:01Z"
                      },
                      {
                        "id": "throwaway-key",
                        "name": "Write ThrowawayPgpKey and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:24:01Z"
                      }
                    ],
                    "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
                    "started": "2026-12-08T02:18:37Z",
                    "finished": "2026-12-08T02:24:17Z",
                    "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
                  },
                  {
                    "id": "smoke",
                    "name": "Smoke test",
                    "state": "done",
                    "rows": [
                      "smoke-test",
                      "nested-jdk"
                    ],
                    "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "published-files",
                        "name": "Write the helpers that read a published repository",
                        "state": "done",
                        "finished": "2026-12-08T02:25:46Z"
                      },
                      {
                        "id": "smoke-test",
                        "name": "Write the smoke test",
                        "state": "done",
                        "finished": "2026-12-08T02:26:19Z"
                      }
                    ],
                    "started": "2026-12-08T02:24:17Z",
                    "finished": "2026-12-08T02:26:42Z",
                    "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
                  },
                  {
                    "id": "conventions",
                    "name": "Convention samples",
                    "state": "done",
                    "rows": [
                      "convention-samples"
                    ],
                    "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "repository-property",
                        "name": "Pass the repository directory and declare the copied files as inputs",
                        "state": "done",
                        "finished": "2026-12-08T02:27:10Z"
                      },
                      {
                        "id": "build-logic-source",
                        "name": "Write BuildLogicSource and its component test",
                        "state": "done",
                        "finished": "2026-12-08T02:28:36Z"
                      },
                      {
                        "id": "samples",
                        "name": "Write the two convention samples",
                        "state": "done",
                        "finished": "2026-12-08T02:29:56Z"
                      },
                      {
                        "id": "kotlin-module-test",
                        "name": "Write the Kotlin module integration test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      },
                      {
                        "id": "plugin-module-test",
                        "name": "Write the plugin module integration test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      },
                      {
                        "id": "cache-test",
                        "name": "Write the configuration-cache nonfunctional test",
                        "state": "done",
                        "finished": "2026-12-08T02:32:19Z"
                      }
                    ],
                    "started": "2026-12-08T02:26:42Z",
                    "finished": "2026-12-08T02:33:29Z",
                    "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
                  },
                  {
                    "id": "wording",
                    "name": "Wording fixes",
                    "state": "done",
                    "rows": [
                      "build-logic-wording"
                    ],
                    "brief": "componentTest's description and a Dokka test's name say what they cover.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "description",
                        "name": "Reword componentTest's description",
                        "state": "done",
                        "finished": "2026-12-08T02:33:47Z"
                      },
                      {
                        "id": "test-name",
                        "name": "Rename the Dokka theme test",
                        "state": "done",
                        "finished": "2026-12-08T02:33:52Z"
                      }
                    ],
                    "started": "2026-12-08T02:33:29Z",
                    "finished": "2026-12-08T02:34:07Z",
                    "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
                  },
                  {
                    "id": "verification",
                    "name": "Verification",
                    "state": "done",
                    "rows": [
                      "contributing"
                    ],
                    "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "build",
                        "name": "Run ./gradlew build",
                        "state": "done",
                        "finished": "2026-12-08T02:34:43Z"
                      },
                      {
                        "id": "reuse",
                        "name": "Run it again and see the configuration cache reused",
                        "state": "done",
                        "finished": "2026-12-08T02:34:50Z"
                      },
                      {
                        "id": "component",
                        "name": "Run ./gradlew componentTest",
                        "state": "done",
                        "finished": "2026-12-08T02:35:06Z"
                      },
                      {
                        "id": "integration",
                        "name": "Run ./gradlew integrationTest",
                        "state": "done",
                        "finished": "2026-12-08T02:36:06Z"
                      },
                      {
                        "id": "nonfunctional",
                        "name": "Run ./gradlew nonfunctionalTest",
                        "state": "done",
                        "finished": "2026-12-08T02:36:50Z"
                      },
                      {
                        "id": "dokka",
                        "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                        "state": "done",
                        "finished": "2026-12-08T02:37:03Z"
                      },
                      {
                        "id": "record",
                        "name": "Record the outcomes, the run times and the walkthrough",
                        "state": "done",
                        "finished": "2026-12-08T02:38:08Z"
                      }
                    ],
                    "started": "2026-12-08T02:34:07Z",
                    "finished": "2026-12-08T02:39:22Z",
                    "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
                    "result": "passed"
                  },
                  {
                    "id": "prose",
                    "name": "Prose",
                    "state": "done",
                    "rows": [
                      "readme-changelog",
                      "contributing"
                    ],
                    "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "Write the README's part",
                        "state": "done",
                        "finished": "2026-12-08T02:39:53Z"
                      },
                      {
                        "id": "changelog",
                        "name": "Write the CHANGELOG entry",
                        "state": "done",
                        "finished": "2026-12-08T02:40:11Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Update CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-08T02:40:41Z"
                      }
                    ],
                    "ref": "plan.md#prose-stage-prose",
                    "started": "2026-12-08T02:39:22Z",
                    "finished": "2026-12-08T02:42:29Z",
                    "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
                  },
                  {
                    "id": "corrections",
                    "name": "Logging and corrections",
                    "state": "done",
                    "rows": [
                      "module",
                      "report-readers",
                      "component-tests",
                      "readme-changelog",
                      "contributing"
                    ],
                    "brief": "The module's tests bind slf4j to logback from a launcher session listener and print no slf4j error, module metadata that lacks a mandatory value fails to parse, and the README and CONTRIBUTING state the first run's measured cost and how a consumer's tests name logback.",
                    "steps": [
                      {
                        "id": "listener",
                        "name": "Write LogbackProviderSessionListener, its service file and its component test",
                        "state": "done",
                        "finished": "2026-12-08T04:04:22Z"
                      },
                      {
                        "id": "build-script",
                        "name": "Replace the Test tasks' slf4j.provider property with the launcher dependency",
                        "state": "done",
                        "finished": "2026-12-08T04:04:45Z"
                      },
                      {
                        "id": "module-metadata",
                        "name": "Make ModuleMetadata fail on a missing mandatory value, with its component test",
                        "state": "done",
                        "finished": "2026-12-08T04:05:40Z"
                      },
                      {
                        "id": "readme",
                        "name": "Reword the README's first-run sentence",
                        "state": "done",
                        "finished": "2026-12-08T04:05:51Z"
                      },
                      {
                        "id": "contributing",
                        "name": "Reword CONTRIBUTING's first-run cell and logging point",
                        "state": "done",
                        "finished": "2026-12-08T04:06:04Z"
                      },
                      {
                        "id": "record",
                        "name": "Run the first-run check and record its outcome",
                        "state": "done",
                        "finished": "2026-12-08T04:09:33Z"
                      }
                    ],
                    "started": "2026-12-08T04:02:55Z",
                    "finished": "2026-12-08T04:10:06Z",
                    "report": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused."
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-08T04:11:14Z",
                "ended": "2026-12-08T05:18:13Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-08T04:11:14Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  }
                ],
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
                  }
                ]
              },
              {
                "since": "2026-12-08T14:55:32Z",
                "ended": "2026-12-08T16:49:43Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-08T14:55:32Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-08T22:43:54Z",
                "ended": "2026-12-09T00:35:44Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-08T22:43:54Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "qa": [
                  {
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
                    "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, all of them minor; every finding of Quality Review 2 is closed. They touch three Rows: the workspace and nested builds, the sample projects and the plugin source, and the harness's component tests. In the code, closing a workspace leaves a read-only file on Windows, and a multi-project sample accepts a module named `buildSrc`. In the tests, the shared log recorder of the tests has no test of its own, and three documented behaviours have neither a case nor an entry among the checks that are not automated. The test check ran every test and all 385 passed: 284 in `test-harness` (16 gating, 120 component, 31 integration, 90 deterministic, 27 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic).",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html"
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-08T05:18:13Z",
                "ended": "2026-12-08T14:10:30Z",
                "endedBy": "halted",
                "to": "remediation",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-08T05:31:43Z",
                  "note": "1 of 3 sub-steps done; the next current"
                },
                "detail": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The plan's sections 6.8 and 9 give the smoke test eight cases and its section 7 no gating test of the included projects. The build now holds thirteen cases, with two more samples and a Gradle user home line in the producer's script, and that gating test. The as-built record logs them as deviations until the plan holds them.",
                    "raised": "implementation-stage",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T05:31:43Z"
                  }
                ],
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan re-pass",
                      "state": "current",
                      "started": "2026-12-08T05:18:13Z"
                    },
                    {
                      "name": "The gating test of the include and three integration cases of the smoke test",
                      "state": "done",
                      "started": "2026-12-08T05:18:13Z",
                      "finished": "2026-12-08T05:31:43Z",
                      "report": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes."
                    },
                    {
                      "name": "The fixes that follow the plan re-pass",
                      "state": "todo"
                    }
                  ]
                },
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
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "May the harness's component tests keep working on real files in a temporary directory the test creates itself? Eight component classes do, the review's rubric counts a real file as an external interface, and the landed component tests of build-logic use such directories too. The four other findings that change the plan are settled without it.",
                    "options": [
                      "a. Yes: a test's own temporary directory counts as part of the isolated unit, and the eight classes stay in the component set",
                      "b. No: real files are an external interface, so parsing is separated from file access in the readers, about 33 parsing cases move to the deterministic set and about 30 file cases move to the integration set, off check"
                    ],
                    "answer": null,
                    "asked": "2026-12-08T14:10:30Z",
                    "answered": "2026-12-08T14:10:30Z"
                  }
                ]
              },
              {
                "since": "2026-12-08T14:10:30Z",
                "ended": "2026-12-08T14:55:32Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-08T14:45:12Z",
                  "note": "3 of 3 sub-steps done"
                },
                "detail": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Plan re-pass",
                      "state": "done",
                      "started": "2026-12-08T05:18:13Z",
                      "finished": "2026-12-08T14:23:18Z",
                      "report": "The plan is revised after the review. A new last stage, Test sets and security controls, declares the gating and deterministic sets and puts each of the module's tests in the set whose definition it meets; gives NestedBuild the environment a nested build starts from; names workspaces at random, a name in use failing; keeps every path a sample holds inside its workspace; adds nonfunctional tests of the security controls and one more case to the smoke test; and names the sets in the README, CONTRIBUTING and the CHANGELOG. The component tests keep working on the test's own temporary directories, which the plan now states with its reason. The plan also holds the gating test of the included projects and the smoke-test cases built beside the re-pass. The replaced plan is kept under superseded."
                    },
                    {
                      "name": "The gating test of the include and three integration cases of the smoke test",
                      "state": "done",
                      "started": "2026-12-08T05:18:13Z",
                      "finished": "2026-12-08T05:31:43Z",
                      "report": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes."
                    },
                    {
                      "name": "The fixes that follow the plan re-pass",
                      "state": "done",
                      "started": "2026-12-08T14:23:18Z",
                      "finished": "2026-12-08T14:45:12Z",
                      "report": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it."
                    }
                  ]
                },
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
                  }
                ]
              },
              {
                "since": "2026-12-08T16:49:43Z",
                "ended": "2026-12-08T22:43:54Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-08T22:41:23Z",
                  "note": "3 of 3 sub-steps done"
                },
                "detail": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "remediation": {
                  "pass": 2,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Second plan re-pass",
                      "state": "done",
                      "started": "2026-12-08T16:49:43Z",
                      "finished": "2026-12-08T20:16:22Z",
                      "report": "The plan is revised a second time after the review. A new last stage, Seams and coverage, gives the harness the inputs its tests could not fix: ProjectWorkspace.create takes a random source, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given or takes from a directory when it is made. Closing a workspace deletes it without following a link inside it, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is kept out of TestKit's debug mode, and a resolution report needs at least one configuration. The stage adds a case for each documented branch, text form and log line of the harness and of its test support, nonfunctional tests of the repository controls, the environment scrub and the report under the configuration cache in real nested builds, and five more methods in the smoke test. The replaced plan is kept under superseded."
                    },
                    {
                      "name": "The fixes that follow the second plan re-pass",
                      "state": "done",
                      "started": "2026-12-08T20:16:22Z",
                      "finished": "2026-12-08T22:41:23Z",
                      "report": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give."
                    },
                    {
                      "name": "The details of the stage the plan gives in prose",
                      "state": "done",
                      "started": "2026-12-08T21:10:01Z",
                      "finished": "2026-12-08T22:17:55Z",
                      "report": "The plan now gives every declaration, test case, KDoc and comment of the stage as its text, the seven open details among them. The gating tasks count an empty set folder as an input, since a directory input leaves empty folders out unless told otherwise, and the hand check of that input is four runs: up to date, failing on an added empty folder, passing once it is removed, and up to date again. The stage gains a step for the KDoc of the scrub's deterministic test, after the step on the runners and the report. The plan also states how the first run's two to three minutes are derived from the measured times, to be checked when the stage's outcome is recorded. The replaced plan is kept under superseded. The open steps are finished from the plan as it now stands."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-09T00:35:44Z",
                "ended": "2026-12-09T00:45:08Z",
                "endedBy": "halted",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-09T00:35:44Z",
                  "note": "Quality Review 3: changes-requested"
                },
                "detail": "Quality Review 3: changes requested, 6 findings (6 minor; 4 test, 2 code).",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "remediation": {
                  "pass": 3
                },
                "qa": [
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
                    "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html"
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "The third quality review, the last one allowed, asked for changes: six small findings, with all 385 tests passing and every finding of the second review closed. Two are defects in the code, and fixing them changes what the code does: closing a workspace leaves a read-only file behind on Windows, and a multi-project sample accepts a module named buildSrc, which Gradle refuses as a project name. Four are in the tests: the log recorder the tests share has no test of its own, a multi-project sample's gradle.properties text is given by no test, and two documented behaviours have neither a test nor an entry among the checks that are not automated. How does the run go on?",
                    "options": [
                      "a. All six are fixed, the plan corrected first where its own text is wrong, and the change is documented and landed with no further review",
                      "b. All six are fixed in the same way, then one more review reads the fixes before the change is documented and landed",
                      "c. The four test findings are fixed now; the two code defects stay, recorded as known gaps and follow-ups; then the change is documented and landed",
                      "d. The work stops here as it stands: built, uncommitted, on its branch"
                    ],
                    "answer": null,
                    "asked": "2026-12-09T00:45:08Z",
                    "answered": "2026-12-13T04:01:33Z"
                  }
                ]
              },
              {
                "since": "2026-12-13T04:01:33Z",
                "ended": "2026-12-13T04:54:25Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-13T04:54:04Z",
                  "note": "3 of 3 sub-steps done"
                },
                "detail": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic.",
                "open": [
                  {
                    "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
                    "raised": "implementation-stage module",
                    "ref": "plan.md section 7",
                    "shownOpen": "2026-12-08T02:14:08Z"
                  },
                  {
                    "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
                    "raised": "implementation-stage sets",
                    "ref": "final-implementation.md",
                    "shownOpen": "2026-12-08T14:45:12Z"
                  }
                ],
                "remediation": {
                  "pass": 3,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "name": "The plan corrected for the six findings",
                      "state": "done",
                      "started": "2026-12-13T04:04:58Z",
                      "finished": "2026-12-13T04:47:47Z",
                      "report": "The plan now gives the text of every fix. Closing a workspace takes the read-only mark off an entry Windows refuses to delete and tries again, never through a link. A multi-project sample refuses the module name buildSrc in any case, since a file system that ignores case makes such a module the build logic as well. The log recorder of the tests gets a test of its own."
                    },
                    {
                      "name": "The six fixes",
                      "state": "done",
                      "started": "2026-12-13T04:47:47Z",
                      "finished": "2026-12-13T04:54:04Z",
                      "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
                    },
                    {
                      "name": "Every test set run again",
                      "state": "done",
                      "finished": "2026-12-13T04:54:04Z",
                      "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
                    }
                  ]
                },
                "qa": [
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
                    "route": "on-the-spot"
                  }
                ]
              }
            ]
          },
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
            "convention-samples": "`build-logic`'s conventions under nested-build test",
            "readme-changelog": "The README and CHANGELOG",
            "contributing": "`CONTRIBUTING.md` and its test-set walkthrough"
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
            }
          ],
          "activeMs": 91219000,
          "untimed": 1,
          "rows": 14,
          "asBuilt": {
            "amended": 10,
            "as-planned": 2,
            "pending": 2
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
          "merged": null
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
        "summary": "#4's run has started; it is not merged yet."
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
              "paragraph": "> Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin > classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` > (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs > `build-logic`'s tests. See > `3-repository-build/final-implementation.md`.",
              "hash": "508868d22508"
            }
          },
          {
            "text": "Until then `build-logic` builds every module, and the acceptance tests assert the framework's own published files.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "> Corrected 2026-12-06 (#3 as built): the root `build.gradle.kts` holds more than the aggregate and the plugin > classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check` > (`tasks.named(\"check\") { dependsOn(gradle.includedBuild(\"build-logic\").task(\":check\")) }`), so the root `check` runs > `build-logic`'s tests. See > `3-repository-build/final-implementation.md`.",
              "hash": "508868d22508"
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
        "basis": "plan",
        "summary": "The unpublished TestKit harness, with nothing published: the workspace, nested builds, sample projects with a plugin source of two cases, five report readers and a throwaway signing key, with its component tests, a smoke test on Gradle 9.7.1 with the JDK 21 toolchain and nested-build tests of `build-logic`'s conventions. Every later unit whose tests start a nested build takes it, compiling those tests at Kotlin API version 2.4 or lower.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "4-test-harness/consequences.md",
        "link": "4-test-harness/consequences.md"
      }
    ],
    "changes": [
      {
        "unit": "repository-build",
        "when": "#3 landing",
        "none": true,
        "why": "It publishes nothing and changes no entry of the initiative's impact; the module layout it relies on is the parent's own.",
        "ref": "3-repository-build/consequences.md#1-published-artifacts"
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
