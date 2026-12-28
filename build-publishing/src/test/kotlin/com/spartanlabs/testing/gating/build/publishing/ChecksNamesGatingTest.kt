package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.RELEASE_TAG_PROPERTY
import com.spartanlabs.build.publishing.VERIFY_JAVA_FLOOR
import com.spartanlabs.build.publishing.VERIFY_KOTLIN_FLOOR
import com.spartanlabs.build.publishing.VERIFY_NO_LOGGING_BACKEND
import com.spartanlabs.build.publishing.VERIFY_RELEASABLE_METADATA
import com.spartanlabs.build.publishing.VERIFY_TEST_FIXTURES_PUBLICATION
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_JAVADOC_JAR
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_SOURCES_JAR
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the names a library and its release rely on: the seven tasks of the published-output checks and the
 * Gradle property of the release tag. A renamed property would drop the tag from the check without a failure.
 */
class ChecksNamesGatingTest {

    @JUnitTest
    fun `the seven tasks keep their names`() {
        assertEquals(
            listOf(
                "verifyJavaFloor",
                "verifyKotlinFloor",
                "verifyNoLoggingBackend",
                "verifyReleasableMetadata",
                "verifyTestFixturesPublication",
                "verifyUmbrellaSourcesJar",
                "verifyUmbrellaJavadocJar",
            ),
            listOf(
                VERIFY_JAVA_FLOOR,
                VERIFY_KOTLIN_FLOOR,
                VERIFY_NO_LOGGING_BACKEND,
                VERIFY_RELEASABLE_METADATA,
                VERIFY_TEST_FIXTURES_PUBLICATION,
                VERIFY_UMBRELLA_SOURCES_JAR,
                VERIFY_UMBRELLA_JAVADOC_JAR,
            ),
        )
    }

    @JUnitTest
    fun `the release tag keeps its property`() {
        assertEquals("spartanBuild.releaseTag", RELEASE_TAG_PROPERTY)
    }
}
