# Findings: publishing a Gradle plugin module and a version catalog

Answers question
[2](README.md#2-what-does-publishing-a-gradle-plugin-module-and-a-version-catalog-take-and-in-what-form) of the research
index. Read on 2026-12-25 at `988ddea`, and tried in the trial release that
[`own-build-on-a-release.md`](own-build-on-a-release.md) describes.

**In short.** The Maven publish plugin the framework carries already publishes both kinds. The framework's publishing
plugin refuses them by a list, and five of its parts assume a module with one publication, named `maven`, that holds a
jar. The trial changed seven files of `build-publishing`, with 63 lines added and 14 removed, and needed no new plugin
id, setting or task name. What a plugin module then still states by itself is two lines, and no other repository
publishes a module of either kind, so a plugin of its own for either would hold next to nothing and have one user.

## 1. What the Maven publish plugin does with each kind

`configureBasedOnAppliedPlugins`, which the framework calls (section 2), picks the first kind that fits, in
this order: multiplatform, the Android kinds, the Gradle Plugin Portal's plugin, `java-gradle-plugin`, Kotlin/JVM, the
Java plugins, `java-platform`, `version-catalog` (claim 1).

- **A Gradle plugin module** is recognised before its Kotlin plugin is. Gradle itself makes its publications:
  `pluginMaven` for the jar, and one marker, `<name>PluginMarkerMaven`, for each plugin id (claim 2).
- **A version catalog** that applies Kotlin for its tests, as `build-catalog` does, is taken for a Kotlin/JVM library.
  Its kind has to be stated, as `build-logic` does today (`buildframework.publication.gradle.kts:57-60`).
- **A module with `com.gradle.plugin-publish`** is given another form, with jars that plugin makes. No build of the
  organization applies it.

## 2. What the framework's publishing plugin has to add

Paths are under `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/`.

| Part | What it assumes today | What the two kinds need |
|---|---|---|
| The kinds it accepts, `SupportedModule.kt:13-31` | A Kotlin/JVM library; both kinds are on the list it refuses | Both off the list. A plugin module still has to have the Kotlin/JVM plugin, which its API reference is made from; a catalog needs neither |
| The publication, `Publication.kt:76-92` | The kind follows from the plugins applied | The catalog's kind stated, for the reason in section 1 |
| The POM, `Publication.kt:208-211` | The settings' name and description reach every publication as defaults | A marker's POM filled as well: Gradle gives it the plugin declaration's display name and description as defaults, which replace the settings' and are empty where the declaration has none (claim 3). Maven Central requires both ([`central-upload-and-its-outcomes.md`](../../1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md), section 1) |
| The release-metadata check, `PublishedOutputs.kt:66-71`, `:89`, `ReleasableMetadataScan.kt:72` | One metadata file, of the publication `maven`, with a library variant in it | The file of `pluginMaven` for a plugin module. For a catalog, whose one variant is of the category `platform`, a rule of its own |
| The other checks and the API reference on `check`, `Checks.kt:69`, `ApiDocs.kt:59` | A jar, a sources jar and a javadoc jar | A plugin module has all three and passes. A catalog has none, so for it they are left out |

The first landing of a further kind gives these parts their notion of a kind. The multiplatform module
([#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15)) is then one kind more, with a root
publication and one for each target.

## 3. A kind of the publishing plugin, or a plugin of its own

| Option | What it holds | Verdict |
|---|---|---|
| **Both kinds in the publishing plugin** | Everything in section 2. A plugin module takes the JVM library plugin beside it, for its floor, its Kotlin version, its API dump, detekt and the test sets | Recommended. A build that failed with an error before now publishes, so no library sees a change |
| A plugin for Gradle plugin modules, with an id and a catalog alias | `java-gradle-plugin`, Gradle's Kotlin standard library as `compileOnly`, and one compiler option. The publishing plugin has to learn the kind all the same | Not now: a name to keep for good, for two lines and one user. It wins when a second repository publishes a Gradle plugin |
| A plugin for a version catalog | Nothing is left for it: what such a module states is its own entries | No |
| Both kinds left on `build-logic`'s convention | — | No. The convention, its signing rule and its POM defaults stay for four modules, and the framework's releases go on without the checks a library's pass ([`14-first-release/consequences.md`](../../1-jvm-build-framework/14-first-release/consequences.md), line 185) |

**Tier.** Stable Core, closed, and an addition. No name is new: the publications of a plugin module are Gradle's, and a
catalog's is `maven`, as a library's is. The promise is that both kinds go on publishing through `1.x`.

## 4. Who else would use it

Nobody today. The builds of the organization's public repositories, at the commit named:

| Repository | Read at | A plugin or a catalog in its build |
|---|---|---|
| KotlinBottools | `9af37da` | An unpublished `build-logic` on `kotlin-dsl` (`build-logic/build.gradle.kts:9`) |
| WebTools | `8cb52f2` | The same (`:6`) |
| MyGameTools | `30e3109` | The same (`:10`) |
| SpartanGraphics | `e8b11c3` | The same (`:13`); a platform, `graphics-bom` (`graphics-bom/build.gradle.kts:12`), which is another kind |
| OrganizationPage | `bc8cbb2` | The same (`:4`) |
| GeneralTools | `56d93e9`, the branch for `3.0.0` | The same (`build-logic/build.gradle.kts:12`) |
| MyGameServer | `ac3135e` | `kotlin-dsl` in its one module, an application (`build.gradle.kts:5`) |

None publishes a Gradle plugin or a version catalog. MyGameClient, an application, applies neither plugin; SpartanUI and
MagicBot have no build yet; and KotlinBottools' predecessors are to be archived
([KotlinBottools#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16)).

## 5. Gaps

- A Gradle plugin module written in Java, and one with `com.gradle.plugin-publish`, were not tried.
- The trial gave every marker the settings' name and description. A module with several plugins has a marker for each,
  so a display name and a description that a declaration states for itself should win. The trial built none that states
  one.

## Load-bearing claims

1. **The order in which the Maven publish plugin 0.37.0 recognises a module.** `project.plugins.hasPlugin("java-gradle-plugin") -> { configure(GradlePlugin(javadocJar, sourcesJar)) }`
   stands before `project.plugins.hasPlugin("org.jetbrains.kotlin.jvm")`, and
   `project.plugins.hasPlugin("version-catalog") -> { configure(VersionCatalog()) }` stands last
   (<https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt>,
   lines 477-522).
2. **The publications Gradle 9.7.1 makes for a plugin module.** `publishing.getPublications().maybeCreate("pluginMaven", MavenPublication.class)`
   and `publications.create(declaration.getName() + "PluginMarkerMaven", MavenPublication.class)`
   (<https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-development/src/main/java/org/gradle/plugin/devel/plugins/MavenPluginPublishPlugin.java>,
   lines 77 and 90).
3. **The defaults Gradle 9.7.1 gives a marker's POM.** `publication.getPom().getName().convention(declaration.getDisplayName())`
   and `publication.getPom().getDescription().convention(declaration.getDescription())` (the same file, lines 114-115).
