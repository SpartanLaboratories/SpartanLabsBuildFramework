# How a module with `kotlin-dsl` publishes, and what its API reference needs

Read 2026-12-27. Trial builds ran on Gradle 9.7.1 (embedded Kotlin 2.4.0), JDK 21, Dokka 2.3.1 and
`com.vanniktech.maven.publish.base` 0.37.0, and published `-SNAPSHOT` versions to a folder. Each trial module set on
those plugins what [`ApiDocs.kt`](../../../../build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt)
and [`Publication.kt`](../../../../build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt) set.
The publishing plugin itself was not applied.

## 1. Question

Does a module that applies `kotlin-dsl` publish as any other Gradle plugin module does? An answer has to meet these
requirements:

- The API reference renders with `failOnWarning` and `reportUndocumented` on, and asks for no documentation of what
  Gradle generates.
- Every plugin of the module, precompiled scripts included, has a marker, in either order of the plugins applied.
- A consumer's build can resolve what the published POM and module metadata name.
- The configuration cache and isolated projects work, or what does not is named.

## 2. Bottom line

- **A `kotlin-dsl` module with plugin classes only publishes as any plugin module does.** Nothing has to be added.
- **One precompiled script makes the API reference fail.** The warnings come from the class Gradle generates for each
  script and from the script itself. Dokka's default suppression of generated files does not reach the folders
  `kotlin-dsl` uses, and suppressing files does not remove every warning.
- **One adjustment fixes it:** take `**/*.gradle.kts` and `build/generated-sources` out of Dokka's source roots. The
  reference then documents the module's classes and nothing of its scripts. A module of scripts alone passes with a
  javadoc jar that holds no page.
- **The publication needs nothing of its own.** The files, the markers in both orders, what a consumer resolves, the
  configuration cache and isolated projects all worked. A marker gets no name or description unless its declaration
  states them, which is so for every declaration without them
  ([`marker-pom-defaults.md`](marker-pom-defaults.md)).
- **A script in no package gets a marker whose group id is the bare file name,** outside any namespace an account on
  Maven Central owns. That is a naming matter for the author, not something `kotlin-dsl` publishing can repair.
- **Recommendation: accept the module as a Gradle plugin module, with the one adjustment.** Do not refuse it.

## 3. Findings

### F1. A module of plugin classes passes unchanged (observed: trial build)

A `kotlin-dsl` module with one documented plugin class, declared in `gradlePlugin { }`, passes
`dokkaGeneratePublicationHtml` with both options on. The pages are the class and its members. Nothing is generated
into its sources.

### F2. A precompiled script fails the reference (observed: trial build; source at `v9.7.1`)

A script in a package, a script in none, and a script beside a plugin class all fail the same way. The script had a
`plugins { }` block, an accessor block, a `val`, a `fun`, and a documented task class that extends `DefaultTask`:

```
w: Couldn't resolve link: [com.example.Conventions_gradle] in file:…/build/generated-sources/kotlin-dsl-plugins/…/ConventionsPlugin.kt   (4 times)
w: `DefaultTask` is unresolved in file:…/src/main/kotlin/com/example/conventions.gradle.kts
w: Undocumented: com.example/ConventionsPlugin/apply/#org.gradle.api.Project/ (jvm)
> Failed with warningCount=6 and errorCount=0
```

| What `kotlin-dsl` adds to the sources | Folder under `build/generated-sources/` | Reported |
|---|---|---|
| Plugin wrappers, one `public class …Plugin` for each script | `kotlin-dsl-plugins` | Yes: its KDoc links to the script class, and `apply` has no KDoc |
| Type-safe accessors | `kotlin-dsl-accessors` | No: they are `internal` |
| Plugin-spec builders | `kotlin-dsl-external-plugin-spec-builders` | No: they are `internal` |
| The script itself, in `src/main/kotlin` | — | Yes: Dokka reads it without Gradle's implicit imports |

- An undocumented class declared in a script is reported as `Undocumented`. A `val` or `fun` of a script was not
  reported and got no page.
- With warnings let through, a script shows only the classes it declares, listed as classes of the package, beside the
  wrapper class "Precompiled … script plugin". The script, its `val`s and its functions have no page.
- A module without scripts has none of the generated folders' files, so it is F1's case.

### F3. No suppression setting of Dokka is enough; the source roots are (observed: trial build; source at `v2.3.1`)

- `suppressGeneratedFiles` is on by default and covers two places: `{buildDir}/generated`
  ([`DokkaBasePlugin`](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/DokkaBasePlugin.kt)) and,
  with the Kotlin Gradle plugin 2.3.0 or later, the folders in the `generatedKotlin` set of a Kotlin source set
  ([`KotlinAdapter`](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt)).
  `kotlin-dsl` writes to `{buildDir}/generated-sources` and adds those folders to the ordinary `kotlin` set (claim 2),
  so the default reaches none of them.
- Adding `build/generated-sources` and the scripts to `suppressedFiles` removes the `Undocumented` and `unresolved`
  warnings. The four `Couldn't resolve link` warnings stay: Dokka resolves KDoc links of a suppressed file too.
- Taking both out of `sourceRoots` passes. All four modules of F1 and F2 passed with roots set from the `main` source
  set's Kotlin folders. The form below starts from the existing roots, so a root that a script adds with
  `sourceRoots.from(…)` is kept. It passed for two modules with a class, two scripts and such a root, with the
  configuration cache and isolated projects on:

```kotlin
afterEvaluate {
    val generated = layout.buildDirectory.dir("generated-sources")
    dokka.dokkaSourceSets.configureEach {
        val roots = files(sourceRoots.from.toList())
        sourceRoots.setFrom(roots.asFileTree.matching { exclude("**/*.gradle.kts") }
            .filter { !it.toPath().startsWith(generated.get().asFile.toPath()) })
    }
}
```

- With nothing left in the source roots (scripts alone), the Dokka task succeeds and writes no page.

### F4. The publication is a plugin module's (observed: trial build)

Two modules differed only in the order of `kotlin-dsl` and the publishing base plugin in `plugins { }`. Their
published files and metadata were the same in kind.

- `pluginMaven`: the jar, the sources jar, the javadoc jar, the POM and the `.module` file.
- One marker POM for each plugin: the declared class plugin, each script in a package, each script in none.
- The POM names what the module declares, here the plugin a script applies (`runtime` scope). It names no
  `kotlin-stdlib` and nothing of `gradleKotlinDsl()`. A module with `org.jetbrains.kotlin.jvm` and
  `java-gradle-plugin`, and no `kotlin-dsl`, published `kotlin-stdlib` 2.4.0 in compile scope.
- The `.module` file has `apiElements`, `runtimeElements` and `sourcesElements`, with the usual attributes of a JVM
  library (`org.jetbrains.kotlin.platform.type` `jvm`, `org.gradle.jvm.version` 21, the trial's JDK).
- A second build applied a script in a package, a script in none and the class plugin from the folder, by id and
  version. `help` succeeded.

### F5. The sources jar holds the generated code and is built in the right order (observed: trial build)

- After deleting `build/`, `sourcesJar` alone ran the generating tasks first. No task reported an undeclared dependency.
- The jar holds the author's `.kt` and `.gradle.kts` files, the wrapper classes and the generated accessors: 215
  entries for one class and two scripts.

### F6. A script's marker is a declaration with an id and a class only (established: source at `v9.7.1`; trial build)

- [`declareScriptPlugins`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt)
  sets `id` and `implementationClass`, and no display name or description.
- The declarations are made while `kotlin-dsl` is applied
  ([`PrecompiledScriptPlugins.apply`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/precompiled/PrecompiledScriptPlugins.kt)),
  so they exist before any `afterEvaluate` action, in either order.
- In the trial, the marker POMs of the scripts and of a class declared without the two values had no `<name>` and no
  `<description>`, although a default was set on every publication's POM.
- `gradlePlugin.plugins.named("<script id>") { displayName = …; description = … }` in the build script reached that
  script's marker POM.
- A script with no package keeps its file name as its id, so its marker's group id is that name
  ([F2 of the earlier findings](../../1-jvm-build-framework/research/plugin-implementation-and-compatibility.md)).

### F7. Configuration cache and isolated projects work for the build and the publish (observed: trial build)

`build` and a publish to a folder stored the configuration cache and reported no problem, both with
`--configuration-cache` and with `-Dorg.gradle.unsafe.isolated-projects=true`. An open Gradle issue reports isolated
projects problems in the IDE's script model for precompiled scripts outside the root project
([gradle#40167](https://github.com/gradle/gradle/issues/40167)); neither run here requests that model.

### F8. With the framework's JVM library plugin (established: source at `v9.7.1`; one trial)

- `kotlin-dsl` does not refuse another Kotlin Gradle plugin: it applies whichever `KotlinPluginWrapper` is on the class
  path and warns that a version other than Gradle's "is not recommended"
  ([`EmbeddedKotlinPlugin`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/embedded/EmbeddedKotlinPlugin.kt)).
  `build-jvm-library` carries 2.5.0, so a module with both can be configured with that warning.
- At `v9.9.4` it still only warns, and compares the Kotlin compiler's version when the build runs
  ([source](https://github.com/gradle/gradle/blob/v9.9.4/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/embedded/EmbeddedKotlinPlugin.kt)).
  One case fails at both releases: a Kotlin Gradle plugin older than 1.8.0 in a module with precompiled scripts.
- `build-jvm-library` also turns explicit API mode on. In the trial, that mode made `compileKotlin` fail on a script's
  top-level `val`, `fun` and class without visibility; the errors named the script, not the generated files.

### F9. Advice and versions (established: Gradle documentation)

- Gradle 9.9.4's documentation still says that publishing precompiled script plugins "is not recommended", as F1 of the
  [earlier findings](../../1-jvm-build-framework/research/plugin-implementation-and-compatibility.md) quotes it for
  9.7.1. The advice is about precompiled scripts, not about classes built with
  `kotlin-dsl`. It is advice and no restriction: the same section begins with "You can publish a precompiled script
  plugin to a repository".
- The wrapper template and the `generated-sources` folders are the same at `v9.9.4`.
- Dokka 2.3.1 is still the newest release on Maven Central.
- Dokka got `languageVersion` 2.4 and no `apiVersion` in the trial, although `kotlin-dsl` compiles at 2.2: it sets the
  versions on the compile tasks, and the publishing plugin reads the target's options. No page or warning differed
  because of it in these trials.

## 4. How comparable projects do it

| Project | What it publishes | API reference | Markers |
|---|---|---|---|
| [mschout conventions 0.7.2](https://github.com/mschout/mschout-gradle-convention-plugins/blob/0.7.2/conventions/build.gradle.kts) | Precompiled scripts, `kotlin-dsl`, to Maven Central | No Dokka; the javadoc jar holds only its manifest. The sources jar holds 461 generated accessor files among its 496 entries | One for each script; ids under the namespace its author owns; name and description are the module's |
| [dependency-guard 0.5.0](https://github.com/dropbox/dependency-guard/blob/0.5.0/dependency-guard/build.gradle.kts) | A plugin class, `kotlin-dsl`, to Maven Central | Dokka; the javadoc jar holds pages | Name and description present |
| [KMP-Splash 1.9.0](https://github.com/kmpbits/KMP-Splash/blob/v1.9.0/plugin/build.gradle.kts) | A plugin class, `kotlin-dsl`, to Maven Central | Dokka; the javadoc jar holds pages | Display name and description in the declaration |

The [Hiero conventions](../../1-jvm-build-framework/research/plugin-implementation-and-compatibility.md), read earlier,
publish precompiled scripts to the Plugin Portal. No project found generates a reference for precompiled scripts.

## 5. Pitfalls and regrets

- **Keeping scripts in Dokka's sources to "document" them does not work.** It shows classes declared inside a script as
  if the package held them, and nothing else of the script.
- **A documented script is documented nowhere in the reference.** Its KDoc and its plugin id reach a reader through the
  sources jar and the project's README only.
- **Replacing `sourceRoots` with `src/main/kotlin` drops the other roots,** such as a generated constants file that the
  module adds itself. Compute the new roots from the existing ones (F3).
- **Excluding all of `build/generated-sources`** also hides an author's own generator that writes there. The narrower
  rule is the folders whose names start with `kotlin-dsl-`.
- **A marker outside the namespaces its author owns** would go into the same upload as the rest of the build.
- **Explicit API mode** asks a convention script for visibility on its top-level declarations (F8).
- **Generated accessors are published** in the sources jar (F5). That is what `java.withSourcesJar()` does for any
  generated source root.

## 6. Recommendation for this repo

**Accept a module with `kotlin-dsl` as a Gradle plugin module.** Refusing it by name would refuse modules of plugin
classes that already publish unchanged (F1), and the one failure has a small cure. Publishing it with nothing added is
not enough, because one script fails `check`.

- **Where:** in the plugin's `afterEvaluate` action, for a module that has
  `org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins`. `kotlin-dsl` applies that id, and a module can apply it
  without `kotlin-dsl`, so it names the cause exactly.
- **What:** recompute each Dokka source set's `sourceRoots` without `**/*.gradle.kts` and without the
  `build/generated-sources/kotlin-dsl-*` folders, as F3 shows. Capture the build directory's provider, not the project,
  so the action stays fit for the configuration cache.
- **Say so** in the plugin's KDoc and in the consumer documentation: precompiled scripts are published, and the API
  reference does not show them.
- **Cover in the integration tests:** a plugin class, a script in a package beside it, both orders of the plugins, and a
  script-only module.
- **Do not** turn `failOnWarning` or `reportUndocumented` off, and do not use `suppressedFiles` alone (F3).
- **Markers** need no `kotlin-dsl` rule: whatever fills a declaration's missing name and description covers scripts.

A module of scripts alone meets the letter of "has Kotlin" and publishes an empty reference. Accepting it follows the
same adjustment. Refusing it instead would be a separate rule with its own error.

## 7. Load-bearing claims

1. **Gradle generates a public wrapper whose KDoc links to the script class** (Gradle 9.7.1, the same at 9.9.4):
   > `Precompiled [$scriptFileName][$compiledScriptTypeName] script plugin.` … `@see $compiledScriptTypeName` … `public`
   > `class $simplePluginAdapterClassName : org.gradle.api.Plugin<$targetType>`

   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/tasks/GenerateScriptPluginAdapters.kt>
2. **The generated folders are source roots of `main` under `generated-sources`** (9.7.1, the same at 9.9.4):
   > `buildDir("generated-sources/kotlin-dsl-$purpose/kotlin")` … `kotlinSourceDirectorySet.srcDir(files(outputDir).builtBy(task))`

   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt>
3. **Dokka's suppression of generated files covers two places, and neither holds what `kotlin-dsl` generates** (Dokka
   2.3.1). They are `build/generated` and, with the Kotlin Gradle plugin 2.3.0 or later, the `generatedKotlin` folders
   of a source set:
   > `suppressGeneratedFiles.map { suppressGenerated ->` … `layout.buildDirectory.dir("generated")`

   <https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/DokkaBasePlugin.kt>
   > `suppressGeneratedFiles.map { suppressGenerated ->` … `details.generatedSourceDirectories`, which is filled from
   > `generatedKotlin.sourceDirectories`

   <https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt>

   The option's own documentation names the first place alone: "Generated files are expected to be present under
   `{project}/{buildDir}/generated` directory."
4. **A script's declaration has an id and a class only** (9.7.1):
   ```kotlin
   plugins.create(scriptPlugin.id) {
       it.id = scriptPlugin.id
       it.implementationClass = scriptPlugin.implementationClass
   }
   ```

   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt>
5. **`kotlin-dsl` warns about another Kotlin version** (9.7.1):
   > "Using the `kotlin-dsl` plugin together with a different Kotlin version (for example, by using the Kotlin Gradle
   > plugin (`kotlin(jvm)`)) in the same project is not recommended."

   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/embedded/EmbeddedKotlinPlugin.kt>
6. **Gradle advises against publishing precompiled scripts, and does not forbid it** (user guide 9.9.4, the same at
   9.7.1):
   > "You can publish a precompiled script plugin to a repository" … "However, publishing precompiled script plugins is
   > not recommended (they are meant for internal use only). To publish them, you should first convert the precompiled
   > script plugin into a binary plugin."

   <https://docs.gradle.org/current/userguide/pre_compiled_script_plugin_advanced.html>
7. **Maven Central takes components only under a verified namespace, which is a group id** (page read 2026-12-27):
   > "Before you can publish your components, you must choose a namespace. In the Maven ecosystem, this is also known as
   > a groupId" … "Before Sonatype can grant you permissions to publish under your requested namespace, we must validate
   > that you own the web domain reflected by your namespace."

   <https://central.sonatype.org/register/namespace/>

   A namespace covers the group ids under it too: "if you control example.com, you can use any groupId starting with
   com.example". A namespace of a code host, such as `io.github.<account>`, needs no web domain.

## 8. Gaps

- **The publishing plugin was not applied.** Its published-output checks, its release-metadata check and its signing
  were not run on a `kotlin-dsl` module. The `.module` file has the same three variants as the trial's plugin module
  without `kotlin-dsl`.
- **Nothing was signed or uploaded.** That Central refuses a marker whose group id is a bare file name, and with it the
  upload that holds it, is inferred from claim 7 and was not observed.
- **The narrower folder rule (`kotlin-dsl-*`) was not run.** The trial excluded all of `build/generated-sources`.
- **Settings and init scripts were not tried.** The wrapper template is the same for them.
- **`kotlin-dsl` with `build-jvm-library` was not built together.** F8 rests on source and on explicit API mode alone.
- **No Dokka or Gradle issue about this failure was found.** Only the web issue search and a web search were available,
  so this is not proof that none exists.
- **The published examples are few,** and none of them renders a reference for precompiled scripts.
- **Whether an empty API reference is acceptable for a module of scripts alone** is a choice about the plugin's promise,
  not a fact that sources settle.
