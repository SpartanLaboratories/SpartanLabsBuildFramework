package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.tasks.KotlinCompile
//endregion

/** The task that compiles the test fixtures' Kotlin. */
private const val COMPILE_TEST_FIXTURES = "compileTestFixturesKotlin"

/**
 * Compiles the module's test fixtures in the explicit API mode of its own code where they are published on purpose. In
 * any other module their mode is never written, and one that a script or another plugin has chosen stands. It is for a
 * module with the Kotlin JVM plugin and `java-test-fixtures`.
 *
 * The mode is set as Gradle makes the compile task, and one that is set on the task after that wins. A task that is
 * made before the setting publishes the fixtures gets the mode once the module's script has run, or after every
 * `afterEvaluate` action where one of those sets the value. Where something has read the mode of such an early task
 * before the setting publishes the fixtures, the mode is final and Gradle fails the build.
 *
 * @param published whether the module publishes its test fixtures on purpose.
 * @throws org.gradle.api.UnknownTaskException when the module has no test fixtures.
 */
// A file of its own, whose class names the Kotlin plugin's types: the module compiles against that plugin, and runs
// without it in a build that has none.
internal fun Project.followExplicitApiMode(published: Provider<Boolean>) {
    val kotlin = extensions.getByType(KotlinJvmProjectExtension::class.java)
    val own = providers.provider { kotlin.explicitApi ?: ExplicitApiMode.Disabled }
    // Set, and no convention: the Kotlin plugin has set a value itself, off for every compilation but the main one. It
    // is off here too where a later value of the setting takes the fixtures back.
    val mode = published.zip(own) { on, mode -> if (on) mode else ExplicitApiMode.Disabled }
    // The compile tasks made before the setting publishes the fixtures, which get the mode later, once it does.
    val early = mutableListOf<KotlinCompile>()
    tasks.named(COMPILE_TEST_FIXTURES, KotlinCompile::class.java) { task ->
        if (published.get()) task.explicitApiMode.set(mode) else early += task
    }
    val catchUp = {
        if (early.isNotEmpty() && published.get()) {
            early.forEach { task -> task.explicitApiMode.set(mode) }
            early.clear()
        }
    }
    // Before the script's own actions, so that a mode one of them sets wins, and after them, for a value one sets.
    afterEvaluate { project ->
        catchUp()
        project.afterEvaluate { catchUp() }
    }
}
