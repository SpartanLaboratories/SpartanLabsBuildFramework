package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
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

/** Gating tests - the generated constant: the framework's version is the version line of `gradle.properties`. */
class BuildVersionsGatingTest {

    @JUnitTest
    fun `the framework version is the version line of gradle properties`() {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }

        assertEquals(properties.getProperty("version"), BuildVersions.FRAMEWORK)
    }
}
