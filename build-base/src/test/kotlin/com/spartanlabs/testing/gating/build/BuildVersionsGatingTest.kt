package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the generated constants: the framework's version is the version line of `gradle.properties`, and each
 * test dependency is the one its catalog entry names.
 */
class BuildVersionsGatingTest {

    @JUnitTest
    fun `the framework version is the version line of gradle properties`() {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }

        assertEquals(properties.getProperty("version"), BuildVersions.FRAMEWORK)
    }

    @JUnitTest
    fun `each test dependency is the one its catalog entry names`() {
        val kotlin = catalogVersion("kotlin")

        assertEquals("org.junit:junit-bom:${catalogVersion("junit")}", BuildVersions.JUNIT_BOM)
        assertEquals("org.jetbrains.kotlin:kotlin-test-junit5:$kotlin", BuildVersions.KOTLIN_TEST_JUNIT5)
        assertEquals("ch.qos.logback:logback-classic:${catalogVersion("logback")}", BuildVersions.LOGBACK)
        // The JUnit BOM manages both, so neither names a version.
        assertEquals("org.junit.jupiter:junit-jupiter", BuildVersions.JUNIT_JUPITER)
        assertEquals("org.junit.platform:junit-platform-launcher", BuildVersions.JUNIT_PLATFORM_LAUNCHER)
    }
}
