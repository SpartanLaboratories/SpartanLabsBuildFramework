package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [PomFile] over POM texts written in the test: the trimmed text of an element by path, `null` for an
 * absent path, the dependency list with its version, scope and optional flag, a metadata-style root read the same way,
 * and the failures for a DOCTYPE, malformed XML and a missing file, a dependency without a group or artifact read as
 * empty, only the project's own dependency list read, every field trimmed, and what parsing logs.
 */
class PomFileComponentTest {

    @TempDir lateinit var directory: Path

    private fun file(name: String, text: String): Path = directory.resolve(name).also { Files.writeString(it, text) }

    private fun pom(): PomFile =
        PomFile.parse(
            file(
                "sample.pom",
                //language=XML
                """
                <?xml version="1.0" encoding="UTF-8"?>
                <project xmlns="http://maven.apache.org/POM/4.0.0">
                  <modelVersion>4.0.0</modelVersion>
                  <groupId>sample.group</groupId>
                  <artifactId>sample</artifactId>
                  <version>1.0.0-SNAPSHOT</version>
                  <licenses>
                    <license>
                      <name>
                        The Apache License, Version 2.0
                      </name>
                    </license>
                    <license>
                      <name>A second licence</name>
                    </license>
                  </licenses>
                  <scm>
                    <url> https://example.invalid/sample </url>
                  </scm>
                  <dependencies>
                    <dependency>
                      <groupId>sample.group</groupId>
                      <artifactId>first</artifactId>
                      <version>1.0.0-SNAPSHOT</version>
                      <scope>compile</scope>
                    </dependency>
                    <dependency>
                      <groupId>other.group</groupId>
                      <artifactId>second</artifactId>
                      <scope>runtime</scope>
                      <optional>true</optional>
                    </dependency>
                    <dependency>
                      <groupId>other.group</groupId>
                      <artifactId>third</artifactId>
                      <version>2.0</version>
                      <optional>TRUE</optional>
                    </dependency>
                  </dependencies>
                </project>
                """.trimIndent(),
            ),
        ).getOrThrow()

    @JUnitTest
    fun `text returns the trimmed text of the first element at a path`() {
        assertEquals("The Apache License, Version 2.0", pom().text("licenses/license/name"))
        assertEquals("https://example.invalid/sample", pom().text("scm/url"))
        assertEquals("sample", pom().text("artifactId"))
    }

    @JUnitTest
    fun `text returns null for an absent path`() {
        assertNull(pom().text("developers/developer/name"))
        assertNull(pom().text("scm/connection"))
    }

    @JUnitTest
    fun `dependencies lists the group, artifact, version, scope and optional flag in order`() {
        val dependencies = pom().dependencies()

        assertEquals(
            listOf(
                listOf("sample.group", "first", "1.0.0-SNAPSHOT", "compile", false),
                listOf("other.group", "second", null, "runtime", true),
                listOf("other.group", "third", "2.0", null, false),
            ),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
        )
    }

    @JUnitTest
    fun `dependencies is empty without a dependencies element`() {
        val pom = PomFile.parse(file("bare.pom", "<project><artifactId>bare</artifactId></project>")).getOrThrow()

        assertEquals(emptyList(), pom.dependencies())
    }

    @JUnitTest
    fun `a dependency without a groupId or an artifactId reads them as empty`() {
        val pom = PomFile.parse(
            file(
                "partial.pom",
                //language=XML
                "<project><dependencies><dependency><artifactId>a</artifactId></dependency>" +
                    "<dependency><groupId>g</groupId></dependency></dependencies></project>",
            ),
        ).getOrThrow()

        assertEquals(
            listOf(listOf("", "a", null, null, false), listOf("g", "", null, null, false)),
            pom.dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
        )
    }

    @JUnitTest
    fun `dependencies reads the project's own list and not dependency management or a plugin's`() {
        val pom = PomFile.parse(
            file(
                "nested.pom",
                //language=XML
                "<project>" +
                    "<dependencyManagement><dependencies><dependency><groupId>g</groupId><artifactId>managed</artifactId>" +
                    "</dependency></dependencies></dependencyManagement>" +
                    "<build><plugins><plugin><dependencies><dependency><groupId>g</groupId><artifactId>tool</artifactId>" +
                    "</dependency></dependencies></plugin></plugins></build>" +
                    "<dependencies><dependency><groupId>g</groupId><artifactId>direct</artifactId></dependency></dependencies>" +
                    "</project>",
            ),
        ).getOrThrow()

        assertEquals(listOf("direct"), pom.dependencies().map { it.artifactId })
    }

    @JUnitTest
    fun `every field of a dependency is trimmed and optional is true for a trimmed true and false for false`() {
        val pom = PomFile.parse(
            file(
                "spaced.pom",
                //language=XML
                "<project><dependencies>" +
                    "<dependency><groupId> g </groupId><artifactId> a </artifactId><version> 1.0 </version>" +
                    "<scope> test </scope><optional> true </optional></dependency>" +
                    "<dependency><groupId>g</groupId><artifactId>b</artifactId><optional>false</optional></dependency>" +
                    "</dependencies></project>",
            ),
        ).getOrThrow()

        assertEquals(
            listOf(listOf("g", "a", "1.0", "test", true), listOf("g", "b", null, null, false)),
            pom.dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
        )
    }

    @JUnitTest
    fun `parsing logs the file and a failure with its exception`() {
        val good = file("good.pom", "<project/>")
        val bad = file("bad.pom", "<project>")

        val (_, parsed) = recordingHarnessLogs { PomFile.parse(good) }
        val (_, failed) = recordingHarnessLogs { PomFile.parse(bad) }

        assertEquals(listOf(Level.DEBUG to "parsed $good"), parsed.levelsAndMessages())
        assertEquals(listOf(Level.WARN to "could not parse $bad"), failed.levelsAndMessages())
        assertNotNull(failed.single().throwableProxy)
    }

    @JUnitTest
    fun `a metadata-style root is read by path too`() {
        val metadata = PomFile.parse(
            file(
                "maven-metadata.xml",
                //language=XML
                """
                <?xml version="1.0" encoding="UTF-8"?>
                <metadata>
                  <groupId>sample.group</groupId>
                  <versioning>
                    <snapshot>
                      <timestamp>20260101.000000</timestamp>
                      <buildNumber>1</buildNumber>
                    </snapshot>
                  </versioning>
                </metadata>
                """.trimIndent(),
            ),
        ).getOrThrow()

        assertEquals("1", metadata.text("versioning/snapshot/buildNumber"))
        assertEquals("sample.group", metadata.text("groupId"))
    }

    @JUnitTest
    fun `a POM with a DOCTYPE is a failure`() {
        val file = file(
            "doctype.pom",
            //language=XML
            """
            <?xml version="1.0" encoding="UTF-8"?>
            <!DOCTYPE project [<!ENTITY name "sample">]>
            <project><artifactId>&name;</artifactId></project>
            """.trimIndent(),
        )

        assertTrue(PomFile.parse(file).isFailure)
    }

    @JUnitTest
    fun `malformed XML is a failure`() {
        assertTrue(PomFile.parse(file("malformed.pom", "<project><artifactId>sample</project>")).isFailure)
    }

    @JUnitTest
    fun `a missing file is a failure`() {
        assertTrue(PomFile.parse(directory.resolve("missing.pom")).isFailure)
    }
}
