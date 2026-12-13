package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.marker
import com.spartanlabs.buildlogic.notation
//endregion

//region 2. Intended Function
import org.gradle.api.Transformer
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.ModuleIdentifier
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Proxy
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the catalog helpers: a plugin's entry gives its marker's coordinates, and a library's entry its
 * notation, with the version where the entry has one.
 */
class CatalogNotationsDeterministicTest {

    @JUnitTest
    fun `a plugin's marker is its id, the id with gradle plugin after it, and its version`() {
        assertEquals(
            "org.example.tool:org.example.tool.gradle.plugin:1.2.3",
            plugin(id = "org.example.tool", version = "1.2.3").marker().get(),
        )
    }

    @JUnitTest
    fun `a library's notation is its group, name and version`() {
        assertEquals("org.example:library:1.2.3", library("org.example", "library", version = "1.2.3").notation().get())
    }

    @JUnitTest
    fun `a library with no version has a notation with none`() {
        assertEquals("org.example:library", library("org.example", "library", version = "").notation().get())
    }
}

// Stand-ins for the entries Gradle reads from a catalog file. Each answers what the helpers ask and fails on the rest.

private fun plugin(id: String, version: String): Provider<PluginDependency> = Entry(
    object : PluginDependency {
        override fun getPluginId() = id

        override fun getVersion() = version(version)
    },
)

private fun library(group: String, name: String, version: String): Provider<MinimalExternalModuleDependency> = Entry(
    object : MinimalExternalModuleDependency by unused() {
        override fun getModule() = object : ModuleIdentifier {
            override fun getGroup() = group

            override fun getName() = name
        }

        override fun getVersionConstraint() = version(version)
    },
)

/** The version of an entry; an entry that names none has the empty one. */
private fun version(required: String): VersionConstraint = object : VersionConstraint by unused() {
    override fun getRequiredVersion() = required
}

private class Entry<T : Any>(private val value: T) : Provider<T> by unused() {
    override fun get(): T = value

    override fun <S : Any> map(transformer: Transformer<out S?, in T>): Provider<S> =
        Entry(checkNotNull(transformer.transform(value)))
}

private inline fun <reified T : Any> unused(): T = T::class.java.cast(
    Proxy.newProxyInstance(T::class.java.classLoader, arrayOf(T::class.java)) { _, method, _ ->
        throw UnsupportedOperationException("The stand-in has no ${method.name}.")
    },
)
