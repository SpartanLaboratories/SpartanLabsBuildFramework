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
 * Compiles the module's test fixtures in the explicit API mode of its own code while they are published on purpose, and
 * in none otherwise, as the Kotlin plugin does by itself. A mode the script sets on the task wins. It is for a module
 * with the Kotlin JVM plugin and `java-test-fixtures`.
 *
 * @param published whether the module publishes its test fixtures on purpose.
 * @throws org.gradle.api.UnknownTaskException when the module has no test fixtures.
 */
// A file of its own, whose class names the Kotlin plugin's types: the module compiles against that plugin, and runs
// without it in a build that has none.
internal fun Project.followExplicitApiMode(published: Provider<Boolean>) {
    val kotlin = extensions.getByType(KotlinJvmProjectExtension::class.java)
    val own = providers.provider { kotlin.explicitApi ?: ExplicitApiMode.Disabled }
    tasks.named(COMPILE_TEST_FIXTURES, KotlinCompile::class.java) { task ->
        // Set, and no convention: the Kotlin plugin has set a value itself, off for every compilation but the main one.
        task.explicitApiMode.set(published.zip(own) { on, mode -> if (on) mode else ExplicitApiMode.Disabled })
    }
}
