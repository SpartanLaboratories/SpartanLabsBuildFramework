package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
import com.spartanlabs.build.publishing.ChecksSettings
import com.spartanlabs.build.publishing.LoggingBackendSettings
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.ReleaseMetadataSettings
import com.spartanlabs.build.publishing.UmbrellaJarsSettings
//endregion

//region 2. Intended Function
import kotlin.reflect.KFunction
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the type of `customize`: the type argument of its `Action`, Gradle's `MavenPom`, carries the marker
 * [SpartanBuildDsl], which keeps the settings of the outer blocks out of a script's reach inside the block. The
 * compiler keeps a type's annotation in the class's Kotlin metadata alone, which Kotlin's reflection reads: the one
 * that Gradle's API brings to the test's class path. And the types the `Action` methods of `checks` take: each block's
 * own type, which carries the marker as a class annotation the compiler keeps in the class file alone, out of
 * reflection's reach.
 */
class SettingsBlocksGatingTest {

    @JUnitTest
    fun `the type argument of customize carries the marker`() {
        val pom = PomSettings::customize.parameters.last().type.arguments.single().type

        assertTrue(pom?.annotations.orEmpty().any { it is SpartanBuildDsl }, "$pom: ${pom?.annotations}")
    }

    @JUnitTest
    fun `each Action method of checks takes its block's type`() {
        val blocks = mapOf(
            "loggingBackend" to LoggingBackendSettings::class,
            "releaseMetadata" to ReleaseMetadataSettings::class,
            "umbrellaJars" to UmbrellaJarsSettings::class,
        )

        blocks.forEach { (name, type) ->
            val method = ChecksSettings::class.members.filterIsInstance<KFunction<*>>().single { it.name == name }
            assertEquals(type, method.parameters.last().type.arguments.single().type?.classifier, name)
        }
    }
}
