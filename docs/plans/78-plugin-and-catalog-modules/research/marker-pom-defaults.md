# How a plugin marker's POM gets a name and a description

Answers question
[1](README.md#1-how-does-a-plugin-markers-pom-get-the-modules-name-and-description-where-its-declaration-states-none)
of the research index. Sources read on 2026-12-27: Gradle at `v9.7.1` and `v9.9.4` (the latest release that day),
`com.vanniktech.maven.publish` 0.37.0 and `com.gradle.plugin-publish` 2.2.1. Trial builds ran on Gradle 9.7.1 with
`kotlin-dsl` 6.7.3 and JDK 21.

## 1. Question

Where, when and through which Gradle API does the publishing plugin fill the POM of each plugin marker of a Gradle
plugin module? An answer has to meet these requirements:

- The two fields are taken separately: a declaration that states only one keeps it, and the other comes from
  `spartanBuild.pom.name` or `spartanBuild.pom.description`.
- A value the script sets on the marker's POM itself wins over both.
- It holds for a module with several plugins, in either order of the publishing plugin and `java-gradle-plugin`, for
  declarations made before and after the publishing plugin is applied, and for the plugins of precompiled scripts.
- Only Gradle's public API is used, no setting is read before the script has run, and the configuration cache and
  isolated projects both work.

## 2. Bottom line

- **Lay a convention once more on each marker's `pom.name` and `pom.description`, in the publishing plugin's second
  round of `afterEvaluate` actions.** Each is the declaration's own string where it has one, else the setting. Gradle
  documents that this round runs after Gradle's own action, and the trial builds met every requirement this way.
- **Writing the settings into the declarations does not work.** In the order `java-gradle-plugin` first, `kotlin-dsl`
  included, Gradle has already read the declarations when the publishing plugin's first action runs.
- **Pair by the publication's name, `<declaration name>PluginMarkerMaven`,** which the Gradle user guide documents.
  Match it with `matching { }`, not `named()`, because a declaration can have no marker.
- **With `automatedPublishing = false` Gradle makes no publication at all.** Such a module with no publication of its
  own publishes nothing and the build still succeeds.
- **Gradle 9.9.4 changes nothing here.** The code that makes the markers and the code that declares the plugins of
  precompiled scripts are the same as in 9.7.1.
- **One limit:** `.set(…)` and `=` in a script win; `.convention(…)` on a marker's POM is replaced.

## 3. Findings

### 3.1 When each action runs

Gradle's documentation and code guarantee the second round. The `afterEvaluate` Javadoc says that an action added
inside an `afterEvaluate` action runs after all previously added ones (claim 1; tier: documented contract). In the
code, `NotifyAfterEvaluate` in
[`LifecycleProjectEvaluator`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/configuration/project/LifecycleProjectEvaluator.java)
loops over `DefaultProject.stepEvaluationListener`, which collects the actions added during one round into the next.

Gradle's action that makes the markers is an ordinary first-round action. `JavaGradlePluginPlugin` applies
`MavenPluginPublishPlugin` once `maven-publish` is there, and that plugin's `apply` calls `afterEvaluate` (claims 2
and 3; version 9.7.1 and 9.9.4). So its place in the first round follows the order of the plugins:

| Order of the plugins applied | First round | Second round |
|---|---|---|
| `java-gradle-plugin` or `kotlin-dsl` first | Gradle's, the publishing plugin's, the script's | The plugin's |
| The publishing plugin first | The publishing plugin's, Gradle's, the script's | The plugin's |

A trial build confirmed both. The plugin in `buildSrc` logged each publication as it was made and each of its rounds:

```text
:gradle-first: publication bothPluginMarkerMaven made
:gradle-first: round 1 (plugin)
:gradle-first: round 2 (plugin): [bothPluginMarkerMaven, …, pluginMaven]
:publishing-first: round 1 (plugin)
:publishing-first: publication bothPluginMarkerMaven made
:publishing-first: round 2 (plugin): [bothPluginMarkerMaven, …, pluginMaven]
```

The `kotlin-dsl` modules showed the same two sequences.

**Precompiled scripts.** `kotlin-dsl` declares their plugins while it is being applied, not in an `afterEvaluate`
action. `KotlinDslPlugin.apply` applies `java-gradle-plugin` and then the precompiled-script plugin, whose
[`enableOn`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt)
declares one plugin for each `*.gradle.kts` file at once (claim 4). The declarations therefore exist before the module's
script body runs, the script can set their `displayName` with `gradlePlugin.plugins.named(id)`, and Gradle makes a
marker for each. The trial's two `kotlin-dsl` modules had both markers in either order.

### 3.2 The POMs the trial builds generated

The trial plugin applied `com.vanniktech.maven.publish.base`, called `configureBasedOnAppliedPlugins`, laid
`name` and `description` conventions in `publications.configureEach`, and added two rounds of `afterEvaluate` actions.
The second round ran this:

```kotlin
gradlePlugin.plugins.configureEach {
    val declaration = this
    publications.matching { it.name == "${declaration.name}PluginMarkerMaven" }.configureEach {
        pom.name.convention(providers.provider { declaration.displayName }.orElse(settings.name))
        pom.description.convention(providers.provider { declaration.description }.orElse(description))
    }
}
```

In the table, **D** is the declaration's value, **S** the setting's, **X** the script's and "none" an absent element.
Each cell is `name / description`. "Without it" is the same build without the second-round code.

| Case | Without it | With the second round |
|---|---|---|
| Declaration states both | D / D | D / D |
| States `displayName` only | D / none | D / S |
| States `description` only | none / D | S / D |
| States neither | none / none | S / S |
| Two or more plugins in one module | each as above | each as above |
| Declared before the publishing plugin is applied | as above | as above |
| `kotlin-dsl` script, `displayName` set, either order | D / none | D / S |
| `kotlin-dsl` script, nothing set, either order | none / none | S / S |
| Script `name.set` in `publications…configureEach` | X / X | X / X |
| Script `name.set` in its own `afterEvaluate` | X / X | X / X |
| Script `.convention` in `configureEach`, both stated | D / D | D / D |
| Script `.convention` in its `afterEvaluate`, neither stated | X / X | S / S |
| `mavenPublishing { pom { name.set(…) } }` | X / X | X / X |
| `displayName` set in the script's `afterEvaluate` | none / none | D / S |
| `displayName = ""`, `description = ""` | empty / empty | empty / empty |

- `before`, `gradle-first` and `publishing-first` modules gave the same results for the first four rows.
- The `mavenPublishing` row holds for `pluginMaven` and for every marker, over a declaration's own strings too.
- The configuration cache stored and reused an entry, and with
  `-Dorg.gradle.unsafe.isolated-projects=true` the same POMs were generated with no problem reported.
- A missing `description` setting failed only the POM of a marker whose declaration states none, with
  `Failed to query the value of property 'description'. > trialPom.description has no value`. The POM of a marker
  whose declaration states one was generated while the setting was unset.
- A script's `publishing.publications.named("directPluginMarkerMaven")` in the body fails with
  `Publication with name 'directPluginMarkerMaven' not found.` The same call in the script's `afterEvaluate` works in
  the order tried, the publishing plugin first.

The explicit values win because a `Property` returns its convention only where no value was set (claim 6).

**Writing into the declarations (option b),** tried the same way: the publishing plugin's first-round action set the
missing strings on each declaration. It filled the markers only where the publishing plugin was applied first
(`publishing-first` and the `kotlin-dsl` module in that order). In `gradle-first`, `before` and the other `kotlin-dsl`
module the POMs stayed as today, because Gradle had already read the strings.

### 3.3 Pairing a marker with its declaration

- The user guide states the name: one marker publication for each plugin of the `gradlePlugin {}` block, "named
  `<pluginName>PluginMarkerMaven`" (claim 5; 9.7.1 and 9.9.4). Tier: documented.
- The other public key is the coordinates. The guide documents a marker's as
  `plugin.id:plugin.id.gradle.plugin:plugin.version`, so `artifactId == "${id}.gradle.plugin"` also pairs
  ([Plugin Marker Artifacts](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/fundamentals/authoring-builds/plugins_intermediate.adoc)).
  It depends on values a script can change, and Gradle assigns them only after it has created the publication, so
  `configureEach` cannot see them yet.
- There is no public property that marks a publication as a marker or links it to its declaration. Gradle's flag,
  `MavenPublicationInternal.setAlias`, is internal
  ([`MavenPluginPublishPlugin`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-development/src/main/java/org/gradle/plugin/devel/plugins/MavenPluginPublishPlugin.java)).

### 3.4 A module with automated publishing off

- Gradle's action returns at once: no `pluginMaven` and no marker (claims 7 and 8).
- `configure(GradlePlugin(…))` only adds the sources and javadoc jars to publications whose names do not end in
  `PluginMarkerMaven` (claim 9). It creates none.
- Trial, no publication of the script's own: the module had an empty set of publications, the publish task succeeded
  and wrote no file.
- Trial, a script publication `own` from `components["java"]`: it was published with the jar, the sources jar, the
  javadoc jar, the POM and the module metadata, and no marker. No consumer can then apply the plugin by its id from
  that repository unless the script makes a marker itself.
- For Maven Central (read in the source, not run): the Maven publish plugin's prepare task is a dependency of the
  `PublishToMavenRepository` tasks alone (claim 10). With no publication there is no such task, nothing is registered
  for upload, and `publishToMavenCentral` succeeds with nothing uploaded. So does `publishAndReleaseToMavenCentral`,
  whose one further task, `enableAutomaticMavenCentralPublishing`, uploads nothing itself.

### 3.5 Gradle 9.7.1 against 9.9.4

`MavenPluginPublishPlugin`, `DefaultPrecompiledScriptPluginsSupport`, `PrecompiledScriptPlugins`, `KotlinDslPlugin`
and `LifecycleProjectEvaluator` are identical at both tags. `PluginDeclaration` differs in added Javadoc only, and
`displayName` and `description` are still plain strings. At the tag `v9.9.4` the sources still stand under
`platforms/extensibility/plugin-development/`. The trials were not repeated on 9.9.4.

## 4. How comparable projects do it

| Project | How a marker's POM gets its two fields | What that means here |
|---|---|---|
| Gradle itself, 9.7.1 | `convention(declaration.getDisplayName())`, the same for description | Empty where unstated |
| Maven publish plugin 0.37.0 | Fills neither. Its `pom { }` reaches every publication | A value there covers all |
| Plugin Publish 2.2.1 | Fills neither. Requires both for each plugin | Its form of option d |
| Kotlin's own build, `v2.3.0` | A lazy provider of the declaration, with `set` | Overrides any script |
| Anvil, `v2.5.1` | One `set` of name and description on every publication | Declarations are ignored |

- Kotlin:
  [`getPluginDeclarationFor`](https://github.com/JetBrains/kotlin/blob/v2.3.0/repo/gradle-build-conventions/gradle-plugins-common/src/main/kotlin/gradle/GradleCommon.kt)
  finds the declaration by `"${id}.gradle.plugin"` against the publication's `artifactId`, lazily, and
  [`configureKotlinPomAttributes`](https://github.com/JetBrains/kotlin/blob/v2.3.0/repo/gradle-build-conventions/gradle-plugins-common/src/main/kotlin/plugins/KotlinBuildPublishingPlugin.kt)
  does `name.set(explicitName.orElse(…))`. The declaration-then-fallback shape is the same as the one recommended; `set`
  suits a build that owns every script and not a plugin whose users may set values.
- Anvil:
  [`PublishConventionPlugin`](https://github.com/square/anvil/blob/v2.5.1/build-logic/conventions/src/main/kotlin/com/squareup/anvil/conventions/PublishConventionPlugin.kt)
  sets `pom.name` and `pom.description` in `configureEach` over all publications.
- Plugin Publish was read by disassembling its published jar. `ConfigValidator` refuses a plugin with a blank
  `displayName` or `description` ("Plugin '…' has no '…' property set"; a description may still come from the old
  `pluginBundle` block), and no class of it outside the bundled libraries refers to `MavenPom`.

What a consumer sees: a marker is a POM with one dependency. Its name and description are for people who browse a
repository, and Maven Central requires both.

## 5. Pitfalls and regrets

- **`.convention(…)` is not "setting a value".** A script that lays a convention on a marker's POM in its own
  `afterEvaluate` loses it to the second round. Today it keeps it. `name = "…"` and `.set(…)` are unaffected.
- **A value for every publication covers every marker.** `mavenPublishing { pom { name = … } }` and
  `spartanBuild.pom.customize { }` then win over each declaration's own strings. This repository's
  `build-publishing/build.gradle.kts` sets `name` and `description` that way today.
- **A declaration can have no marker.** One added in a script's `afterEvaluate` got none in the trial (Gradle's action
  had already run), and automated publishing off gives none. `named()` would fail the build in both cases.
- **The second round reads the declaration later than Gradle does.** A `displayName` set in a script's `afterEvaluate`
  reaches the POM with the fill and is missed by Gradle alone. This is harmless, but it is a difference.
- **A blank string counts as stated** unless the code says otherwise, and gives an empty element.
- **Filling from inside `configureEach` by writing to the declaration** would rest on Gradle creating the publication
  before it reads the strings. That order is in the code and documented nowhere.
- **A marker cannot be prepared by hand under Gradle's name.** The user guide says publications can be defined early,
  but Gradle makes markers with `create`, not `maybeCreate`, so an earlier one of the same name would clash (read in
  the source, not tried).

## 6. Recommendation for this repo

Take option a. In `BuildPublishingPlugin.apply`, call one new function from the inner `afterEvaluate`, beside
`linkSources` and `nameOrganization`, and keep the function in `Publication.kt`:

```kotlin
internal fun Project.describeMarkers(settings: PomSettings) {
    val development = extensions.findByType(GradlePluginDevelopmentExtension::class.java) ?: return
    if (!development.isAutomatedPublishing) return
    val description = required(settings.description, "pom.description", "what the library does, in a sentence")
    development.plugins.configureEach { declaration ->
        mavenPublications.matching { it.name == "${declaration.name}PluginMarkerMaven" }.configureEach { marker ->
            marker.pom.name.convention(
                providers.provider { declaration.displayName?.takeIf(String::isNotBlank) }.orElse(settings.name),
            )
            marker.pom.description.convention(
                providers.provider { declaration.description?.takeIf(String::isNotBlank) }.orElse(description),
            )
        }
    }
}
```

It reads no setting itself, since both sides of `orElse` are providers, and it names only public API. The other options
fail or cost more:

- **Option b** fails in one order of the plugins (section 3.2), and reading the settings early enough to beat Gradle
  would read them before the script has run.
- **Option c,** `pom.withXml`, would add the elements to the finished XML only. `pom.name` would stay empty for
  whatever reads the POM model, the providers would have to be carried into the XML action for the configuration
  cache, and it gains nothing over a convention. It was not tried.
- **Option d** makes every module write what the settings already hold.

Three choices the code above makes, each easy to reverse:

- A blank `displayName` or `description` counts as not stated.
- A marker a script makes by hand in a module with automated publishing off is left alone.
- A module with automated publishing off should be refused by name in the first release, because without a publication
  of its own it publishes nothing and succeeds. Accepting it later is an addition.

A test of the published marker POMs belongs with it, in both orders of the plugins and with a precompiled script, so
that a later Gradle that renames the markers or moves its action fails the test and not a release.

## 7. Load-bearing claims

1. **Order of nested `afterEvaluate` actions.** "If you call this method within an <code>afterEvaluate</code> action,
   the passed action executes after all previously added <code>afterEvaluate</code> actions finish executing."
   ([`Project.afterEvaluate` Javadoc](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/Project.java),
   9.7.1; the same at `v9.9.4`.)
2. **Gradle's plugin for marker publications is applied once `maven-publish` is there.**
   `project.getPluginManager().withPlugin("maven-publish",`
   `appliedPlugin -> project.getPluginManager().apply(MavenPluginPublishPlugin.class));`
   ([`JavaGradlePluginPlugin.configurePublishing`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-development/src/main/java/org/gradle/plugin/devel/plugins/JavaGradlePluginPlugin.java),
   9.7.1.)
3. **It works in an `afterEvaluate` action and lays conventions.** `project.afterEvaluate(new Action<Project>() {` …
   `publication.getPom().getName().convention(declaration.getDisplayName());`
   ([`MavenPluginPublishPlugin`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-development/src/main/java/org/gradle/plugin/devel/plugins/MavenPluginPublishPlugin.java),
   9.7.1; identical at `v9.9.4`.)
4. **Precompiled scripts are declared while the plugin is applied.**
   `if (serviceOf<PrecompiledScriptPluginsSupport>().enableOn(target)) {`
   ([`PrecompiledScriptPlugins.apply`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/precompiled/PrecompiledScriptPlugins.kt)),
   and in it `plugins.withType<JavaGradlePluginPlugin> {` `exposeScriptsAsGradlePlugins(`
   ([`DefaultPrecompiledScriptPluginsSupport.enableOn`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt),
   9.7.1; identical at `v9.9.4`.)
5. **The marker publications' names are documented.** "multiple <<plugins_intermediate.adoc#sec:plugin_markers,"marker"
   publications>> (one for each plugin defined in the `gradlePlugin {}` block), named
   `<pluginName>PluginMarkerMaven`"
   ([Java Gradle Plugin guide, source](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/core-plugins/java_gradle_plugin.adoc),
   9.7.1; the same at `v9.9.4`.)
6. **A convention counts only where no value is set.** "If the convention is set and no explicit value or value
   provider has been specified, then the convention will be returned as the value of the property (when queried)."
   ([`Property.convention` Javadoc](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/provider/Property.java),
   9.7.1.)
7. **Automated publishing off stops Gradle's action.** `if (!pluginDevelopment.isAutomatedPublishing()) {` `return;`
   (`MavenPluginPublishPlugin`, as in claim 3.)
8. **The guide says the same.** "To opt out and define the publications yourself, set `automatedPublishing = false` in
   the `gradlePlugin {}` block; the plugin then creates no publications automatically."
   ([the guide at `v9.9.4`](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/reference/core-plugins/java_gradle_plugin.adoc).)
   The guide at `v9.7.1` does not have this sentence; there the code of claim 7 shows it.
9. **The Maven publish plugin skips markers when it adds jars.** `project.mavenPublicationsWithoutPluginMarker {`
   ([`GradlePlugin.configure`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt)),
   which is `if (!it.name.endsWith("PluginMarkerMaven")) {`
   ([`ProjectExtensions.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/ProjectExtensions.kt),
   0.37.0.)
10. **An upload is prepared only as a dependency of a publish task.**
    `if (publishTask.name.endsWith("ToMavenCentralRepository")) {` `publishTask.dependsOn(prepareTask)`
    ([`MavenPublishBaseExtension.publishToMavenCentral`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt),
    0.37.0.)

## 8. Gaps

- The function in section 6 was not compiled in that form. The trial ran the form in section 3.2, without the blank
  check, the `isAutomatedPublishing` check and the repository's lambda style.
- No trial used the publishing plugin itself, signing, or a Kotlin/JVM module with a hand-written plugin class. The
  trial's modules were `java-gradle-plugin` with a Java class and `kotlin-dsl` with precompiled scripts.
- The trials ran on 9.7.1 only. The statement about 9.9.4 rests on comparing sources.
- That Maven Central refuses an empty name or description element was not checked. It is refused where absent
  (see the earlier findings named in the research index).
- The script-set values of section 3.2 (the four `Script` rows) were tried only with the publishing plugin applied
  first.
- A declaration added in a script's `afterEvaluate` was tried only with `java-gradle-plugin` applied first. That it
  gets no marker in the other order follows from the order of the actions.
- Nothing was uploaded to Maven Central or to the Plugin Portal.
