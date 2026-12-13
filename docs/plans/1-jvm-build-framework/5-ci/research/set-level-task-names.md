# Research: a test set's task name at the root before a module declares the set

Read on 2026-12-13. Gradle 9.7.1 is the version everything below is measured on or read at, unless a finding says
otherwise.

## 1. Question

How can `./gradlew integrationTest e2eTest nonfunctionalTest`, run at the root of a multi-project Gradle build, name
every test set that starts nested builds when no module declares one of them yet? Today Gradle fails such a command with
"Task 'e2eTest' not found in root project".

An answer has to meet these requirements:

- each module that declares a set runs it, and a set no module declares passes;
- the modules' own tasks keep their lock, timeout and reports, and stay off `check`;
- no module lists the root's tasks, and the root lists no module;
- Gradle 9.7.1 stores and reuses the configuration cache for the command and prints no deprecation warning;
- a set's name stands in one place, or a test ties each copy to it;
- someone who runs a set that no module declares can see that nothing ran.

## 2. Bottom line

- **Register a task with no dependencies for each name in the root build script (option a).** Gradle runs a name given
  without a path in every project of the build that has a task of that name, so the root tasks only make the name valid.
  The probe on 9.7.1 (F4 to F6) shows: the command passes, each module that declares the set runs it, the root task adds
  no module task and no module configuration, and the configuration cache is stored and then reused with no warning,
  also with isolated projects on.
- **Do not make the root depend on the modules (option c).** Every way to reach into the modules from the root fails
  under isolated projects with "Project ':' cannot access 'Project.tasks' functionality on subprojects", and listing
  module paths fails when a module lacks the set (F7). Name selection already does the fan-out.
- **A root task cannot know that no module has the set** without reaching across projects: a task-graph callback is not
  run on a configuration-cache hit and is forbidden under isolated projects (F8). What can be shown is a fixed line from
  the root task's own action that says the root runs nothing and that a `:<module>:<set>` line is the proof of a run
  (F9). Without that line, the root task reads as `UP-TO-DATE`, which says nothing.
- **What holds the names together is a gating test**, not an import: the root script lists the three names as string
  literals, and a test in `build-logic` compares that list with `TestSet.nestedBuildTaskNames` and with the workflow's
  command. Option (b), the same registration from a `build-logic` convention, removes the literal list at the price of
  putting `build-logic`'s whole runtime classpath on the root's plugin classpath. Reading Gradle's source says that
  classpath resolves once and the Kotlin plugin is not loaded twice (F10), but that is unrun, and three names do not pay
  for it.
- **An option that only test tasks have, `--tests` among them, fails on the bare name once the root has a task of that
  name** (F12). A filtered run names the module's task.
- The `:e2eTest` form (with a leading colon) selects only the root task, and a command run from a module's directory is
  unchanged: it still fails for a set that module lacks. A workflow must run at the root and name sets without colons.

## 3. Findings

### F1. A bare task name selects the task in every project below the current one (established, Gradle docs and source)

Gradle's command-line chapter says: "You can also run a task for _all_ subprojects using a task _selector_ that consists
of only the task name. The following command runs the `test` task for all subprojects when invoked from the _root
project directory_" and, in its recap,
"`// Run a task that may exist in the root or any subproject (ambiguous if defined in more than one)`"
([`command_line_interface.adoc` at
v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/command_line_interface.adoc)).
The "ambiguous" remark does not match behaviour: the probe (F4) selects the root task and the module task of the same
name together, without an ambiguity error.

The selection code agrees with the probe. `DefaultTaskSelector.getSelection` calls `configureHierarchy(targetProject)`,
then `TaskNameResolver.selectWithName`, which for an unqualified name collects the tasks of that name from the project
and all its subprojects (`MultiProjectTaskSelectionResult`) and returns them if the set is not empty; only when the set
is empty does it try abbreviations over the distinct task names and then throw `TaskSelectionException`
([`DefaultTaskSelector`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/DefaultTaskSelector.java),
[`TaskNameResolver`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/TaskNameResolver.java)).
So the failure in the question is "no project has the name", and one task of that name anywhere in the tree removes it.
Abbreviation matches against distinct names (`Abbreviated task name 'n' matched 'nonfunctionalTest'` under `--info`), so
a root task that repeats a module's name adds no name and no ambiguity.

### F2. Lifecycle tasks are the documented tool for CI-facing names (established, Gradle docs)

"Lifecycle tasks are tasks that do not do work themselves. These tasks have no actions, instead, they bundle actionable
tasks and serve as _targets_ for the build." and "A well-organized setup of lifecycle tasks enhances the accessibility
of your build for new users and simplifies integration with CI." ([`organizing_tasks.adoc` at
v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/task-development/organizing_tasks.adoc)).
The documented way to wire one is `dependsOn`; here the wiring is the name selector, so the root task has nothing to
depend on.

### F3. Isolated projects forbid every cross-project read the aggregating option needs (established, Gradle docs and probe)

"When the Isolated Projects feature is enabled, the projects in a multi-project build are 'isolated' from each other.
This means that build logic, such as build scripts or plugins, applied to a project cannot directly access the mutable
state of other projects." Since 9.6.0 `TaskContainer.findByPath` and `getByPath` "emit violations when a task from
another project is requested". Since 9.7.0 the property is `org.gradle.isolated-projects` (the `.unsafe` spelling "is
still accepted"), the feature is incubating, and the build "fails immediately" on the first violation
([`isolated_projects.adoc` at
v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/isolated_projects.adoc)).
Isolated projects are not announced as the default for Gradle 10: the team's post of 2026-08-19 says "Isolated Projects
stays, because it's central to where Gradle's performance is headed and we're committed to making it stable", and moves
the configuration cache's default to Gradle 11 ([Gradle blog](https://blog.gradle.org/gradle-is-going-agentic)). No
announcement about task selection by name was found for Gradle 10; the 9.7.1 upgrade notes for Gradle 10 list nothing on
it
([`upgrading_version_9.adoc`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_9.adoc)).

### F4. The probe: option (a) on 9.7.1 (probe, Gradle 9.7.1, JDK 21, own Gradle user home, `--no-daemon`)

The sample has no third-party plugin. Root: `base`. Module `a` registers `integrationTest` and `nonfunctionalTest`
(a `DefaultTask` subclass with an `@OutputFile`, an action that sleeps 1.5 s and writes the file, `usesService` of a
single-permit build service registered in the settings). Module `b` has an empty script. An included build has its own
`integrationTest`. `org.gradle.configuration-cache=true`. The root script, variant `a`:

```kotlin
plugins { base }
listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { n ->
    tasks.register(n) { group = "verification"; description = "Root lifecycle $n." }
}
```

Without the root tasks (baseline), `gradle integrationTest e2eTest nonfunctionalTest` prints
`Task 'e2eTest' not found in root project 'probe' and its subprojects.` and `BUILD FAILED`.

With them, `gradle --warning-mode all integrationTest e2eTest nonfunctionalTest`:

```
Calculating task graph as no cached configuration is available for tasks: integrationTest e2eTest nonfunctionalTest
> Task :integrationTest UP-TO-DATE
> Task :e2eTest UP-TO-DATE
> Task :nonfunctionalTest UP-TO-DATE
> Task :a:nonfunctionalTest
PROBE running :a:nonfunctionalTest ...
> Task :a:integrationTest
PROBE running :a:integrationTest ...
BUILD SUCCESSFUL in 12s
2 actionable tasks: 2 executed
Configuration cache entry stored.
```

and the second run: `Reusing configuration cache.`, the five tasks `UP-TO-DATE`, `2 actionable tasks: 2 up-to-date`,
`Configuration cache entry reused.` No line contains "deprecat" or "warning" in either run. The included build's task
did not run. Module `b`, which has neither task, caused no failure.

Further commands on variant `a`:

| Command | Result |
|---|---|
| `e2eTest` (no module has it) | `> Task :e2eTest UP-TO-DATE`, `BUILD SUCCESSFUL`, no "actionable tasks" line (zero), cache stored, then reused |
| `:e2eTest` | the root task only |
| `:integrationTest` | the root task only; `:a:integrationTest` does not run |
| `integrationTest`, run in `a/` | `:a:integrationTest` only (the root task is not below `a`) |
| `integrationTest` or `e2eTest`, run in `b/` | `Task 'e2eTest' not found in project ':b'.` as before: the root tasks do not help from a module directory |
| `iT` | `:integrationTest` and `:a:integrationTest`; `nT` likewise for `nonfunctionalTest`; `e2eT` selects the root `e2eTest` |

Without the root tasks `e2eT` is "not found". `eT` matches nothing with or without them (the digit splits the name), so
it is no hazard either way. The extra names are the same as the modules' names, so no abbreviation becomes ambiguous.

### F5. Registering the root tasks configures nothing in the modules (probe)

Each registration lambda printed a line when Gradle realised its task (`--no-configuration-cache`): `help` printed none,
root or module; `e2eTest` printed only the root task's line; `integrationTest` printed the root task and
`:a:integrationTest`, which the name selection selects anyway. The projects are configured regardless, because selecting
a bare name configures the hierarchy (F1). Registration is lazy and reaches into no other project.

### F6. Order, parallelism and the lock (probe)

The root tasks have no action and take no service, so they finish at once and never wait for the lock. No order is
promised between a root task and a module task: they ran before the module tasks in these runs, and a module's two tasks
ran in the opposite order to the command line. The module tasks ran one after another (1.5 s each, the second starting
within 20 ms of the first ending) under the single-permit service, with the default and with `--parallel`. The module
tasks are untouched by the root tasks: their lock, outputs and `UP-TO-DATE` behaviour are the same as without them.

### F7. Option (c), the root depending on the modules, fails the requirements (probe)

Three forms, each as a root task `nestedBuildTests`, command `gradle --warning-mode all nestedBuildTests`:

| Form | Without isolated projects | With `-Dorg.gradle.unsafe.isolated-projects=true` |
|---|---|---|
| `dependsOn(provider { subprojects.flatMap { it.tasks.matching { t -> t.name in names }.toList() } })` | runs `:a:nonfunctionalTest`, `:a:integrationTest`, `:nestedBuildTests`; cache stored and reused | `Project ':' cannot access 'Project.tasks' functionality on subprojects`, build fails |
| `dependsOn(provider { subprojects.flatMap { p -> names.mapNotNull { p.tasks.findByName(it) } } })` | same | same failure |
| `dependsOn(subprojects.flatMap { p -> names.map { "${p.path}:$it" } })` | `Task with name 'e2eTest' not found in project ':a'.` | not reached |

An aggregate also does not make the three names valid: it has a name of its own, so `e2eTest` still fails at the root. A
same-name aggregate adds nothing to the selector, which already runs the modules' tasks. The supported cross-project
channel under isolated projects is dependency management (a consumable configuration the root resolves), which needs the
root to list the modules or each module to add itself to the root: both are against the requirements.

### F8. A root task cannot learn that no module has the set without reaching across projects (probe)

A callback registered in the root script, `gradle.taskGraph.whenReady { ... allTasks ... }`, printed which module tasks
were in the graph on the first run (`PROBE whenReady: module tasks present for [integrationTest]`) and printed nothing
on the next run, `Reusing configuration cache.`: the callback runs at configuration, and a cache hit skips
configuration. With isolated projects it fails at once: `Project ':' cannot access the tasks in the task graph that were
created by other projects`. An execution-time read of the graph is not available to a cache-safe action either. A build
service fed by a task-completion listener and reporting when it closes at the end of the build could count what ran; it
was not tried and needs the requested names, so it is a larger mechanism than the three lines it would replace.

### F9. What a reader sees when nothing ran (probe)

| Root task | Output of `gradle e2eTest` with no module declaring `e2eTest` |
|---|---|
| no action (F4) | `> Task :e2eTest UP-TO-DATE`, `BUILD SUCCESSFUL`: reads as a pass of something that was checked earlier |
| `onlyIf("no module is guaranteed to declare e2eTest") { false }` | `> Task :e2eTest SKIPPED`; the reason shows only at `--info`: `Skipping task ':e2eTest' as task onlyIf '...' is false.`. Beside a module task of the same name that ran, `SKIPPED` reads as if the set was skipped |
| `doLast { logger.lifecycle("...") }` | `> Task :e2eTest` and the line, always printed, also when modules ran; counted as an actionable task (`1 actionable task: 1 executed`) |

The `doLast` form was stored and reused from the configuration cache, also under `--isolated-projects`
(`Configuration cache entry reused.`, no warning). Its action reads only the task's own `logger` and a captured string;
it needs no `project`. A message that is true whether or not modules ran:

```
e2eTest: the root runs nothing itself; a module that declares the set runs :<module>:e2eTest,
and no such line means none does.
```

`help --task integrationTest` lists each task with its path, so the reader sees both (`:a:integrationTest (registered in
build file 'a\build.gradle.kts')` and `:integrationTest (registered in build file 'build.gradle.kts')`, each with its
description and group). For a name only the root has, `help --task e2eTest` lists the root task alone, with the
description that says what it is. `tasks --group verification` lists the root tasks (`check`, `e2eTest`,
`integrationTest`, `nonfunctionalTest`) and not the modules' tasks; `tasks --all` lists `a:integrationTest` among them.
Setting a `group` and a `description` on the root tasks is what makes them appear in the first view with meaning.

### F10. Option (b): what a `build-logic` convention applied to the root puts on the root's plugin classpath (reading of Gradle's source and the repository's scripts; not run)

`DefaultPluginRequestApplicator.applyPlugins`
([v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java))
adds the dependency of every request of one `plugins {}` block to one script classpath
(`scriptHandler::addScriptClassPathDependency`), resolves it once and exports it into one class-loader scope. A plugin
from an included build is a project dependency on the build that produces it (`LocalPluginResolution.accept` calls
`visitor.visitDependency(projectDependencyFactory.create(...))` in
[`CompositeBuildPluginResolverContributor`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/composite-builds/src/main/java/org/gradle/composite/internal/plugins/CompositeBuildPluginResolverContributor.java)).

So `plugins { base; alias(libs.plugins.kotlin.jvm) apply false; alias(libs.plugins.dokka); id("buildframework.<new>") }`
gives one classpath: the Kotlin and Dokka markers as today, plus the `build-logic` jar and its runtime classpath (the
five markers its `implementation` lines name: Kotlin, Dokka, detekt, the validator, the publishing plugin). Kotlin and
Dokka appear twice at the same version, because the root's catalog and `build-logic`'s `libs` read the one file
`gradle/libs.versions.toml`, and dependency resolution merges equal coordinates into one jar in one loader. So the
Kotlin plugin is not loaded twice at the root and Dokka still shares its loader. What changes: detekt, the validator,
the publishing plugin and `build-logic`'s classes (so `TestSet` could be imported in the root script) join the root's
loader, and the modules inherit them from it; a module's request for `buildframework.kotlin-jvm` then resolves through
`AlreadyOnClasspathPluginResolver`, which rejects a request whose version differs from the parent's ("the plugin is
already on the classpath with a different version"). One catalog keeps the versions equal; two would not.

The existing conventions do not fit the root: `buildframework.nested-build-tests` only configures existing `Test` tasks
(and would register the TestKit lock at the root), and `buildframework.test-sets` applies `java` and creates the
`testSets` extension. So (b) is a sixth convention, which `ConventionIdsGatingTest` ("the script plugins are exactly the
five conventions") and the convention tests must list.

### F11. Idiomatic Kotlin DSL for the registration (Gradle docs)

Register lazily with `tasks.register(name) { ... }`, never `tasks.create`. The delegate form
`val x by tasks.registering` is deprecated: "All Kotlin DSL property delegate extensions have been deprecated and will
be removed in Gradle 10. This includes container delegates (`by registering`, `by creating`, `by existing`,
`by getting`)"
([`upgrading_version_9.adoc`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_9.adoc)).
Gradle 10 also stops passing the `Task` to `dependsOn` closures and deprecates reading task relationships in an action;
none of this touches a task with no dependencies and a one-line action.

### F12. With a root task of the set's name, an option that only test tasks have fails on that name (Gradle's source and probe)

Gradle applies the options written after a task name to every task the name selects, and fails when one of those tasks
does not know an option. The source says so in a comment, "we expect that all options must be applicable for each task"
([`CommandLineTaskConfigurer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/commandline/CommandLineTaskConfigurer.java),
v9.7.1). The root's task is not a `Test` task, so it knows neither `--tests` nor `--fail-fast`.

The probe is a second sample on 9.7.1: the root has `base` and the tasks of option (a), and module `a` has `java` and a
`Test` task `integrationTest`.

| Command | Result |
|---|---|
| `integrationTest --tests "*PlainTest"`, the root without a task of that name | `:a:integrationTest` takes the filter |
| the same, the root with the task | `Problem configuring task :integrationTest from command line.`, `Unknown command-line option '--tests'.` |
| `integrationTest --fail-fast`, the root with the task | the same failure, for `--fail-fast` |
| `:a:integrationTest --tests "*PlainTest"`; `integrationTest --tests "*PlainTest"` run in `a/` | `:a:integrationTest` takes the filter |
| `integrationTest --rerun`, the root with the task | both tasks run: every task has `--rerun` |

The bare name with a filter has a second limit, whatever the root holds: a `Test` task that has tests and none that
match fails with "No tests found for given includes", so once two modules declare a set, a filter for a class of one
fails the other. A module's path has neither limit.

A variant keeps the option: root tasks of type `Test` with no classes (`testClassesDirs = files()`). They take
`--tests`, and store and reuse the configuration cache. The plain console shows them as `NO-SOURCE`; the rich one, the
default in a terminal, prints nothing of them, so a run of a set that no module declares looks like a check that passed.

## 4. How comparable projects do it

Read at the commits named; the repositories' default branches on 2026-12-13.

- **Dokka** ([`build.gradle.kts` at
  8223bc7](https://github.com/Kotlin/dokka/blob/8223bc7ae084a93ad291c3c5456e41bf17461110/build.gradle.kts)): the root
  registers a task of the same name as the module and included-build tasks, in a helper
  `registerParentGroupTasks(groupName, taskNames, includedBuildFilter)` with `description = "A parent task that calls
  tasks with the same name in all subprojects and included builds"` and `dependsOn(subprojectTasks(taskName),
  includedBuildTasks(taskName, includedBuildFilter))`; `subprojectTasks` filters `subprojects` with
  `getTasksByName(taskName, false).isNotEmpty()` and returns `":${it.path}:$taskName"` paths. The root `integrationTest`
  is a single `tasks.register("integrationTest")` depending on the included build `dokka-integration-tests`. This is
  option (c) with a same-name root task; it reads other projects and so is outside isolated projects, which Dokka's
  `gradle.properties` does not enable (it sets `org.gradle.configuration-cache=true` and
  `org.gradle.configuration-cache-problems=warn`).
- **detekt** ([`build.gradle.kts` at
  43961be](https://github.com/detekt/detekt/blob/43961be46a331c19c66899b994a05e47b479e354/build.gradle.kts)):
  `setOf("detektMain", "detektTest", ...).forEach { taskName -> tasks.register(taskName) {
  dependsOn(gradle.includedBuild("detekt-gradle-plugin").task(":$taskName")) } }`: root tasks whose names stand for the
  included build's tasks, a literal list of names in the root script. Its workflow names them at the root (`./gradlew
  detektMain detektTest ...`). No cross-project read; the target is a build, not a module.
- **gradle/gradle** ([at c8e6970](https://github.com/gradle/gradle/tree/c8e6970d129b5b0a99b409cb542bb20bf63ffbed)): runs
  with `org.gradle.isolated-projects=true` in `gradle.properties`. Its CI names (`quickTest`, `platformTest`,
  `allVersionsIntegMultiVersionTest`, ...) are registered with no action by a convention that each project applies,
  `registerCITestDistributionLifecycleTasks` in `gradlebuild.unittest-and-compile.gradle.kts`, in group `CI Lifecycle`,
  and each module's own convention adds `dependsOn` to its real test tasks; the CI then selects a bare name at the root.
  The root's own lifecycle tasks (`gradlebuild.lifecycle.gradle.kts`, `registerEarlyFeedbackRootLifecycleTasks`) list
  module paths such as `":docs:checkstyleApi"` as strings, which is the form that fails when a module lacks the task
  (F7). So the build with the most experience of isolated projects uses the bare-name fan-out with no-action tasks and
  keeps explicit paths for the few tasks that exist once.
- **Spring Boot** ([at
  a58d578](https://github.com/spring-projects/spring-boot/tree/a58d5787e0360938c7d6699c5cca0f2ba20f4896)): the root
  `build.gradle` applies `base` and configures `allprojects`/`subprojects` only; `systemTest` comes from the per-module
  `SystemTestPlugin` (`SYSTEM_TEST_TASK_NAME = "systemTest"` in `buildSrc`), and
  [`run-system-tests.yml`](https://github.com/spring-projects/spring-boot/blob/a58d5787e0360938c7d6699c5cca0f2ba20f4896/.github/workflows/run-system-tests.yml)
  runs `./gradlew systemTest` at the root. Nothing at the root makes the name valid: it works because modules have the
  task and fails if none did.
- **JUnit** ([at fd3ffd0](https://github.com/junit-team/junit-framework/tree/fd3ffd0740826d04a5c406629d5428109a92873c)):
  its workflow (`_build.yml`) names module-qualified tasks (`:platform-tooling-support-tests:test`, then `build`): the
  path form, which edits the workflow when a module is added.
- **kotlinx.coroutines, ktor, kotlinx-kover**: their root scripts ([coroutines at
  8de702c](https://github.com/Kotlin/kotlinx.coroutines/blob/8de702c6c9d4767607f43e6228825c60ae1c6841/build.gradle.kts),
  [ktor at 7f34281](https://github.com/ktorio/ktor/blob/7f34281b5777d137ec319a2b73a800ade35a8326/build.gradle.kts),
  [kover at
  bf2ab8a](https://github.com/Kotlin/kotlinx-kover/blob/bf2ab8ab1c91444e7ae15f9bdd3bd716b99dd1a3/build.gradle.kts))
  register no task of the modules' names (a search for `tasks.register`, `tasks.named` and `dependsOn` found none); they
  rely on the selector alone.

The shape across them: name fan-out is the common mechanism; a root task is added when a name must exist before, or
without, the modules (detekt, Dokka, gradle/gradle), and the one build that enforces isolated projects registers its
names with no action rather than reading the modules.

## 5. Pitfalls

- **`:name` is not `name`.** With the colon, Gradle selects only the root task and the modules never run (F4). A
  workflow must not use it, and the root tasks make that mistake pass silently.
- **A filter needs the module's task** (F12): `./gradlew :<module>:integrationTest --tests "..."`, since the root's task
  does not know the option.
- **Running from a module directory is unchanged** (F4): `./gradlew e2eTest` in `test-harness/` fails exactly as before.
- **`UP-TO-DATE` for an action-less task reads as success of a check** (F9). A task that only says it did nothing needs
  a visible line; a `SKIPPED` outcome beside a module task that ran is confusing, and its reason is hidden at the
  default level.
- **Reading the modules from the root** (`subprojects`, `allprojects`, `tasks.matching`, `taskGraph.whenReady`,
  `findByPath`) runs only without isolated projects, and `whenReady` is also skipped on a configuration-cache hit (F7,
  F8). Dokka does it; gradle/gradle, which enforces isolated projects, does not.
- **The isolated-projects switch has a new name** since 9.7.0 (`org.gradle.isolated-projects`, `--isolated-projects`);
  the `.unsafe` spelling still works on 9.7.1 and printed no deprecation line in the probe.
- **A literal list of names in the root script is a copy** (detekt keeps one too). A new nested-build `TestSet` entry
  would be missing from the root and the workflow until a test says so.
- **Option (b) changes what every module inherits** (F10): the root's loader gains five carried plugins, and a version
  difference between the root's catalog line and `build-logic`'s would turn into a plugin request error in a module.

## 6. Recommendation for this repository

**Option (a), with a gating test as the tie and a one-line action as the visible "nothing ran".**

In the root `build.gradle.kts`, after the Dokka region and before the `check` line, add:

```kotlin
//region test sets that start nested builds
// A task name given without a path runs in every project that has it, and fails when no project does. These root tasks
// keep the name valid before a module declares the set; a module that declares it runs its own task of that name.
listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { testTask ->
    tasks.register(testTask) {
        group = "verification"
        description = "Runs $testTask in every module that declares its test set; the root has no tests of its own."
        doLast {
            logger.lifecycle(
                "$testTask: the root runs nothing itself; a module that declares the set runs :<module>:$testTask.",
            )
        }
    }
}
//endregion
```

What it does against the requirements:

- *Each module that declares a set runs it; a set no module declares passes:* F4. The root task is never added to
  `check`, which stays `base`'s plus `build-logic`'s `check`, so the sets stay off it.
- *Modules keep their lock, timeout and reports:* the root tasks touch no module (F5, F6).
- *No module lists the root's tasks and the root lists no module:* F4 and F7; the root has three names, no path.
- *Configuration cache and warnings:* stored and reused, no warning, with and without isolated projects (F4, F9).
- *Nothing ran is visible:* the line of F9, printed by the root task, and the absence of a `:<module>:<set>` line.

What ties the names together: three copies exist, the root script's list, `TestSet.nestedBuildTaskNames`, and the
workflow's command. Add to `RootBuildFilesGatingTest` (the class that already reads the root script) one test that
extracts the quoted names of the `listOf(...)` that precedes `tasks.register(testTask)` and asserts it equals
`TestSet.nestedBuildTaskNames`; and one that reads `.github/workflows/ci.yml`'s command and asserts that it names
exactly those, with no `:` in front and no module name. The test lives in `build-logic`, which sees `TestSet`, and is a
gating test as its neighbours are. A new nested-build `TestSet` entry then fails at commit time until the root and the
workflow list it.

Why not the other options:

- **(b)** is sound on the reading of Gradle's source (F10): one resolution, no second copy of the Kotlin plugin, and the
  enum would be imported rather than copied. It is rejected for now because it makes the root run a sixth convention and
  carry detekt, the validator and the publishing plugin in the loader that Dokka and the modules share, in exchange for
  removing a three-name list that a test already guards; the load behaviour is unrun here. It becomes the better choice
  when the root needs more of `build-logic` than these names.
- **(c)** fails under isolated projects and, with paths, when a module lacks the set (F7); it also leaves the three
  names invalid (F7).
- **(d)** edits the workflow with every module that declares a further set, and fails today for `e2eTest`; a unit that
  adds a module is to edit no workflow.
- **A no-action task without a line** passes but reads as `UP-TO-DATE` (F9); **`onlyIf`** reads as `SKIPPED` next to a
  run (F9).

## 7. Load-bearing claims

1. A bare task name runs in all subprojects when invoked from the root. Quote: "You can also run a task for _all_
   subprojects using a task _selector_ that consists of only the task name." Source: [`command_line_interface.adoc` at
   v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/command_line_interface.adoc),
   Gradle 9.7.1. Probe: `gradle integrationTest` with variant `a` printed `> Task :integrationTest UP-TO-DATE` and
   `> Task :a:integrationTest UP-TO-DATE` and `BUILD SUCCESSFUL`.
2. Selection fails only when no project has the name, and configures the hierarchy first. Quote (code):
   `getConfigurer().configureHierarchy(targetProject);` followed by
   `TaskSelectionResult tasks = taskNameResolver.selectWithName(taskName, targetProject, includeSubprojects);`, and in
   `selectWithName`:
   `new MultiProjectTaskSelectionResult(taskName, project, false).collectTasks(tasks); if (!tasks.isEmpty()) {`. Source:
   [`DefaultTaskSelector`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/DefaultTaskSelector.java)
   and
   [`TaskNameResolver`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/TaskNameResolver.java),
   v9.7.1.
3. With root tasks absent the command fails, and with them it passes. Probe: baseline
   `Task 'e2eTest' not found in root project 'probe' and its subprojects.`; with variant `a`, `BUILD SUCCESSFUL` and
   `Configuration cache entry reused.` on the second run, 9.7.1.
4. The root tasks realise no module task and no module configuration of their own. Probe, `--no-configuration-cache`:
   `gradle -Pvariant=a help` printed no `PROBE realised` line; `gradle -Pvariant=a e2eTest` printed only
   `PROBE realised root e2eTest`; 9.7.1.
5. Lifecycle tasks are action-less and meant for CI. Quote: "Lifecycle tasks are tasks that do not do work themselves."
   and "A well-organized setup of lifecycle tasks enhances the accessibility of your build for new users and simplifies
   integration with CI." Source: [`organizing_tasks.adoc` at
   v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/task-development/organizing_tasks.adoc).
6. Isolated projects forbid reading other projects' tasks. Quote: "This means that build logic, such as build scripts or
   plugins, applied to a project cannot directly access the mutable state of other projects." Source:
   [`isolated_projects.adoc` at
   v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/isolated_projects.adoc).
   Probe: both reaching forms of option (c) with `-Dorg.gradle.unsafe.isolated-projects=true` printed
   `Project ':' cannot access 'Project.tasks' functionality on subprojects` and `BUILD FAILED`; option (a) with the same
   flag, and with `--isolated-projects`, printed `Configuration cache entry stored.` then
   `Configuration cache entry reused.`; 9.7.1.
7. Isolated projects stay and are not announced for Gradle 10's default. Quote: "Isolated Projects stays, because it's
   central to where Gradle's performance is headed and we're committed to making it stable." and "The plan is now to
   make Configuration Cache the default in Gradle 11 rather than Gradle 10, not to drop it." Source: [Gradle blog,
   2026-08-19](https://blog.gradle.org/gradle-is-going-agentic).
8. A task-graph callback is skipped on a configuration-cache hit and forbidden under isolated projects. Probe: `gradle
   -Pvariant=whenReady integrationTest e2eTest` printed `PROBE whenReady: module tasks present for [integrationTest]` on
   the first run and no such line after `Reusing configuration cache.`; with
   `-Dorg.gradle.unsafe.isolated-projects=true` it printed `Project ':' cannot access the tasks in the task graph that
   were created by other projects`; 9.7.1.
9. The `doLast` form is configuration-cache and isolated-projects safe. Probe: `gradle -Pvariant=a-logger
    --isolated-projects --warning-mode all integrationTest e2eTest nonfunctionalTest`, second run: `Configuration cache
    entry reused.` and the lines `e2eTest: runs only where a module declares it; ...`; no line with "deprecat"; 9.7.1.
10. All plugin requests of one `plugins {}` block join one script classpath, resolved once. Quote (code):
    `pluginDependencies.getAdditionalDependencies().forEach(scriptHandler::addScriptClassPathDependency);` then
    `classLoaderScope.export(scriptHandler.getInstrumentedScriptClassPath());`. Source:
    [`DefaultPluginRequestApplicator`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java),
    v9.7.1.
11. An included-build plugin resolves to a project dependency on the build that publishes it. Quote (code):
    `visitor.visitDependency(projectDependencyFactory.create(producingProjectIdentityPath));`. Source:
    [`CompositeBuildPluginResolverContributor`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/composite-builds/src/main/java/org/gradle/composite/internal/plugins/CompositeBuildPluginResolverContributor.java),
    v9.7.1.
12. A plugin already on a parent's classpath is reused, and a different version is rejected. Quote (code):
    `"the plugin is already on the classpath with a different version ("`. Source:
    [`AlreadyOnClasspathPluginResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/AlreadyOnClasspathPluginResolver.java),
    v9.7.1.
13. Kotlin DSL container delegates are deprecated. Quote: "All Kotlin DSL property delegate extensions have been
    deprecated and will be removed in Gradle 10. This includes container delegates (`by registering`, `by creating`,
    `by existing`, `by getting`)". Source: [`upgrading_version_9.adoc` at
    v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_9.adoc).
14. Prior art: Dokka's root parent tasks. Quote: `description = "A parent task that calls tasks with the same name in
    all subprojects and included builds"`. Source: [`build.gradle.kts` at
    8223bc7](https://github.com/Kotlin/dokka/blob/8223bc7ae084a93ad291c3c5456e41bf17461110/build.gradle.kts).
15. Prior art: gradle/gradle enforces isolated projects and registers its CI names with no action. Quote (properties):
    `org.gradle.isolated-projects=true` in [`gradle.properties` at
    c8e6970](https://github.com/gradle/gradle/blob/c8e6970d129b5b0a99b409cb542bb20bf63ffbed/gradle.properties); quote
    (code): `register("quickTest") {` with `group = ciGroup` and no `dependsOn`, in
    `registerCITestDistributionLifecycleTasks` of
    [`gradlebuild.unittest-and-compile.gradle.kts`](https://github.com/gradle/gradle/blob/c8e6970d129b5b0a99b409cb542bb20bf63ffbed/build-logic/jvm/src/main/kotlin/gradlebuild.unittest-and-compile.gradle.kts).
16. A task option has to be known to every task its name selects. Quote (code):
    `//we expect that all options must be applicable for each task`, above the throw of
    `"Problem configuring task " + task.getPath() + " from command line."`. Source:
    [`CommandLineTaskConfigurer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/execution/commandline/CommandLineTaskConfigurer.java),
    v9.7.1. Probe: `gradle integrationTest --tests "*PlainTest"` with the root task printed
    `Unknown command-line option '--tests'.` and `BUILD FAILED`; 9.7.1.

## 8. Gaps

- **Option (b) was not run.** F10 is a reading of Gradle's resolution code and of this repository's scripts. The claim
  that the root resolves the Kotlin plugin once, and that modules then resolve the convention ids from the root's
  loader, was not checked by building the repository, and the sample has no carried-plugin classpath to imitate it. If
  (b) is chosen, its first check is `./gradlew help` and the Dokka aggregate at the root with the Kotlin plugin's class
  identity logged, and the warning the Kotlin plugin prints when it is loaded in more than one loader must be absent.
- **Whether `tasks.matching` in option (c) realises every module task** was not measured; only that it works without
  isolated projects and fails with them.
- **A build-end report of what ran** (a build service with a task-completion listener) was not tried; F8 states only why
  the simpler routes fail.
- **Nothing was run on Linux or on a hosted runner.** The probe is on Windows 11 with a Temurin 21.0.9; name selection
  and the configuration cache do not depend on the platform, but the output lines were not compared elsewhere.
- **No Gradle 10 statement on task selection by name was found**; the sources read are the 9.7.1 documentation and a
  2026-08-19 post. A later release note could change that.
- **The probe's module tasks are not `Test` tasks.** They have an output and the build service, but not the
  `isFailOnNoMatchingTests` behaviour or the timeout; those belong to the repository's conventions and the root tasks do
  not touch them.
- **The wording of the root task's line** (F9, section 6) is a suggestion; the probe shows only that an action of this
  shape is cache-safe and prints once per root task.
