package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [SampleProject] as a value: files added, replaced, removed and moved without changing the
 * original, the paths, directories, module names and Gradle properties it refuses, names Windows keeps for devices and
 * Gradle's `buildSrc` among them, the order of its files, the exact text of the generated settings for each plugin
 * source and with the statements a caller writes into each section, the files of the single-project and multi-project
 * factories, and the resolution report added to a build script.
 */
class SampleProjectDeterministicTest {

    private val repository: URI = URI("file:///file-repositories/repo/")

    private fun published(): PluginSource.Published =
        PluginSource.Published(listOf(FileRepository("r1", repository, setOf("g1"))), "1.0.0-SNAPSHOT")

    private fun occurrences(text: String, part: String): Int = text.windowed(part.length).count { it == part }

    //region files
    @JUnitTest
    fun `the empty sample holds no file`() {
        assertEquals(emptyMap(), SampleProject.EMPTY.files)
    }

    @JUnitTest
    fun `withFile adds and replaces and leaves the original unchanged`() {
        val original = SampleProject.EMPTY.withFile("a.txt", "first")

        val added = original.withFile("dir/b.txt", "second")
        val replaced = added.withFile("a.txt", "third")

        assertEquals(mapOf("a.txt" to "first"), original.files)
        assertEquals(mapOf("a.txt" to "first", "dir/b.txt" to "second"), added.files)
        assertEquals(mapOf("a.txt" to "third", "dir/b.txt" to "second"), replaced.files)
    }

    @JUnitTest
    fun `withFile writes an empty file by default`() {
        assertEquals(mapOf("empty.txt" to ""), SampleProject.EMPTY.withFile("empty.txt").files)
    }

    @JUnitTest
    fun `withFile refuses a blank, absolute, parent-bearing or backslash path`() {
        listOf("", " ", "/etc/passwd", "C:/dir/a.txt", "../a.txt", "dir/../../a.txt", "dir\\a.txt").forEach { path ->
            assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile(path, "text") }
        }
    }

    @JUnitTest
    fun `withFile accepts a name that only holds two dots`() {
        assertEquals(setOf("dir/a..b.txt"), SampleProject.EMPTY.withFile("dir/a..b.txt").files.keys)
    }

    @JUnitTest
    fun `withoutFile removes a file and leaves the original unchanged`() {
        val original = SampleProject.EMPTY.withFile("a.txt", "first").withFile("b.txt", "second")

        val removed = original.withoutFile("a.txt")

        assertEquals(mapOf("b.txt" to "second"), removed.files)
        assertEquals(setOf("a.txt", "b.txt"), original.files.keys)
    }

    @JUnitTest
    fun `withoutFile names the path of an absent file`() {
        val failure = assertFailsWith<NoSuchElementException> { SampleProject.EMPTY.withFile("a.txt").withoutFile("b.txt") }

        assertTrue("b.txt" in failure.message.orEmpty(), failure.message)
        assertTrue("a.txt" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `files keep the order they were added in and a replaced file its place, through under and withoutFile too`() {
        val sample = SampleProject.EMPTY.withFile("b.txt").withFile("a.txt").withFile("c.txt").withFile("b.txt", "again")

        assertEquals(listOf("b.txt", "a.txt", "c.txt"), sample.files.keys.toList())
        assertEquals(listOf("x/b.txt", "x/a.txt", "x/c.txt"), sample.under("x").files.keys.toList())
        assertEquals(listOf("b.txt", "c.txt"), sample.withoutFile("a.txt").files.keys.toList())
    }

    @JUnitTest
    fun `under moves every file and leaves the original unchanged`() {
        val original = SampleProject.EMPTY.withFile("a.txt", "first").withFile("dir/b.txt", "second")

        val moved = original.under("producer")

        assertEquals(mapOf("producer/a.txt" to "first", "producer/dir/b.txt" to "second"), moved.files)
        assertEquals(setOf("a.txt", "dir/b.txt"), original.files.keys)
    }

    @JUnitTest
    fun `under refuses a directory that would leave the workspace or ends with a slash`() {
        listOf("", " ", "producer/", "..", "../escaped", "a/../..", "/abs", "C:/tmp/escaped", "dir\\sub").forEach { path ->
            assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile("a.txt").under(path) }
        }
    }

    @JUnitTest
    fun `under accepts a nested directory and a name that only holds two dots`() {
        assertEquals(setOf("a/b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/b").files.keys)
        assertEquals(setOf("a/..b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/..b").files.keys)
    }

    @JUnitTest
    fun `withFile and under refuse a name Windows keeps for a device, in any segment and any case`() {
        listOf("NUL", "nul.txt", "dir/con", "Aux.tar.gz", "com1", "LPT9.log", "NUL .txt", "com¹").forEach { path ->
            assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile(path) }
        }
        listOf("nul", "x/con").forEach { directory ->
            assertFailsWith<IllegalArgumentException>(directory) { SampleProject.EMPTY.withFile("a.txt").under(directory) }
        }
        assertEquals(
            "A sample file's path holds a name Windows keeps for a device: 'dir/con'",
            assertFailsWith<IllegalArgumentException> { SampleProject.EMPTY.withFile("dir/con") }.message,
        )
    }

    @JUnitTest
    fun `withFile accepts a name that only begins like a device or has one as its extension`() {
        val paths = listOf("nullable.txt", "console.txt", "com10.txt", "lpt.txt", "auxiliary/a.txt", "a.nul")

        val sample = paths.fold(SampleProject.EMPTY) { sample, path -> sample.withFile(path) }

        assertEquals(paths, sample.files.keys.toList())
    }
    //endregion

    //region Gradle properties
    @JUnitTest
    fun `withGradleProperty creates gradle properties when absent`() {
        assertEquals(mapOf("gradle.properties" to "key=value\n"), SampleProject.EMPTY.withGradleProperty("key", "value").files)
    }

    @JUnitTest
    fun `withGradleProperty appends a line to the existing text`() {
        val sample = SampleProject.EMPTY.withFile("gradle.properties", "first=1\n")

        assertEquals("first=1\nkey=value\n", sample.withGradleProperty("key", "value").files["gradle.properties"])
        assertEquals("first=1\n", sample.files["gradle.properties"])
    }

    @JUnitTest
    fun `withGradleProperty appends after a line break when the existing text lacks one`() {
        val sample = SampleProject.EMPTY.withFile("gradle.properties", "first=1")

        assertEquals("first=1\nkey=value\n", sample.withGradleProperty("key", "value").files["gradle.properties"])
    }

    @JUnitTest
    fun `withGradleProperty writes the value as given`() {
        val sample = SampleProject.EMPTY.withGradleProperty("key", "line one\\nline two = 3")

        assertEquals("key=line one\\nline two = 3\n", sample.files["gradle.properties"])
    }

    @JUnitTest
    fun `withGradleProperty refuses a blank key and a key with whitespace, an equals sign or a colon`() {
        listOf("", " ", "a b", "a\tb", "a=b", "a:b").forEach { key ->
            assertFailsWith<IllegalArgumentException>(key) { SampleProject.EMPTY.withGradleProperty(key, "value") }
        }
    }

    @JUnitTest
    fun `withGradleProperty refuses a value with a line break`() {
        listOf("a\nb", "a\rb", "a\r\nb").forEach { value ->
            assertFailsWith<IllegalArgumentException> { SampleProject.EMPTY.withGradleProperty("key", value) }
        }
    }
    //endregion

    //region settings
    @JUnitTest
    fun `the settings of the injected source are exactly the two sections and the root name`() {
        assertEquals(
            //language=kotlin
            """
            pluginManagement {
                repositories {
                    mavenCentral()
                }
            }

            dependencyResolutionManagement {
                repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                repositories {
                    mavenCentral()
                }
            }

            rootProject.name = "sample"
            """.trimIndent() + "\n",
            SampleProject.settings(PluginSource.Injected, "sample"),
        )
    }

    @JUnitTest
    fun `plugin management statements come first and includes follow the root name`() {
        assertEquals(
            //language=kotlin
            """
            pluginManagement {
                includeBuild("build-logic")
                repositories {
                    mavenCentral()
                }
            }

            dependencyResolutionManagement {
                repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                repositories {
                    mavenCentral()
                }
            }

            rootProject.name = "sample"
            include("core")
            include("extras")
            """.trimIndent() + "\n",
            SampleProject.settings(
                PluginSource.Injected,
                "sample",
                includes = listOf("core", "extras"),
                pluginManagementStatements = listOf("includeBuild(\"build-logic\")"),
            ),
        )
    }

    @JUnitTest
    fun `a plugin management statement of several lines is indented line by line and an empty line stays empty`() {
        val settings = SampleProject.settings(
            PluginSource.Injected,
            "sample",
            pluginManagementStatements = listOf("first()\n\nsecond()"),
        )

        assertTrue(settings.startsWith("pluginManagement {\n    first()\n\n    second()\n    repositories {\n"), settings)
    }

    @JUnitTest
    fun `dependency resolution statements come last inside its section, once each`() {
        val settings = SampleProject.settings(
            PluginSource.Injected,
            "sample",
            dependencyResolutionStatements = listOf("versionCatalogs {\n    create(\"spartan\") { from(\"g:c:1\") }\n}", "other()"),
        )

        assertEquals(
            //language=kotlin
            """
            dependencyResolutionManagement {
                repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                repositories {
                    mavenCentral()
                }
                versionCatalogs {
                    create("spartan") { from("g:c:1") }
                }
                other()
            }
            """.trimIndent() + "\n",
            settings.substringAfter("}\n\n").substringBefore("\n\nrootProject") + "\n",
        )
        assertEquals(1, occurrences(settings, "versionCatalogs {"))
        assertEquals(1, occurrences(settings, "other()"))
    }

    @JUnitTest
    fun `no dependency resolution statement gives the settings text as before`() {
        assertEquals(
            SampleProject.settings(PluginSource.Injected, "sample", includes = listOf("core")),
            SampleProject.settings(PluginSource.Injected, "sample", includes = listOf("core"), dependencyResolutionStatements = emptyList()),
        )
    }

    @JUnitTest
    fun `the factories pass dependency resolution statements through to the settings`() {
        val statements = listOf("versionCatalogs { create(\"spartan\") { from(\"g:c:1\") } }")

        assertEquals(
            SampleProject.settings(PluginSource.Injected, "sample", dependencyResolutionStatements = statements),
            SampleProject.singleProject(PluginSource.Injected, "sample", "", dependencyResolutionStatements = statements)
                .files.getValue("settings.gradle.kts"),
        )
        assertEquals(
            SampleProject.settings(
                PluginSource.Injected, "sample", includes = listOf("core"), dependencyResolutionStatements = statements,
            ),
            SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to ""), dependencyResolutionStatements = statements)
                .files.getValue("settings.gradle.kts"),
        )
    }

    @JUnitTest
    fun `the settings of the published source hold its repositories in both sections`() {
        assertEquals(
            //language=kotlin
            """
            pluginManagement {
                repositories {
                    exclusiveContent {
                        forRepositories(
                            maven { name = "r1"; url = uri("file:///file-repositories/repo/") },
                        )
                        filter {
                            includeGroupAndSubgroups("g1")
                        }
                    }
                    mavenCentral()
                }
            }

            dependencyResolutionManagement {
                repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                repositories {
                    exclusiveContent {
                        forRepositories(
                            maven { name = "r1"; url = uri("file:///file-repositories/repo/") },
                        )
                        filter {
                            includeGroupAndSubgroups("g1")
                        }
                    }
                    mavenCentral()
                }
            }

            rootProject.name = "consumer"
            """.trimIndent() + "\n",
            SampleProject.settings(published(), "consumer"),
        )
    }

    @JUnitTest
    fun `the settings of the published source hold two exclusive content blocks, one repositories mode and no plugin portal`() {
        val settings = SampleProject.settings(published(), "consumer")

        assertEquals(2, occurrences(settings, "exclusiveContent {"))
        assertEquals(1, occurrences(settings, "repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS"))
        assertFalse("gradlePluginPortal" in settings, settings)
    }

    @JUnitTest
    fun `the settings of the injected source fail on a project repository too`() {
        val settings = SampleProject.settings(PluginSource.Injected, "sample")

        assertEquals(1, occurrences(settings, "repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS"))
    }

    @JUnitTest
    fun `a root name with a quote and a dollar sign is escaped`() {
        val settings = SampleProject.settings(PluginSource.Injected, "a\"b\$c")

        assertTrue("rootProject.name = \"a\\\"b\\\$c\"\n" in settings, settings)
    }

    @JUnitTest
    fun `an included module's name is escaped`() {
        val settings = SampleProject.settings(PluginSource.Injected, "r", includes = listOf("a\$b"))

        assertTrue("include(\"a\\\$b\")\n" in settings, settings)
    }

    @JUnitTest
    fun `the settings refuse a blank root name`() {
        assertFailsWith<IllegalArgumentException> { SampleProject.settings(PluginSource.Injected, " ") }
    }
    //endregion

    //region factories
    @JUnitTest
    fun `the default gradle properties are the four lines`() {
        assertEquals(
            "org.gradle.configuration-cache=true\n" +
                "org.gradle.vfs.watch=false\n" +
                "kotlin.compiler.execution.strategy=in-process\n" +
                "org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g\n",
            SampleProject.GRADLE_PROPERTIES,
        )
    }

    @JUnitTest
    fun `the file names are Gradle's`() {
        assertEquals("settings.gradle.kts", SampleProject.SETTINGS_FILE)
        assertEquals("build.gradle.kts", SampleProject.BUILD_SCRIPT_FILE)
        assertEquals("gradle.properties", SampleProject.GRADLE_PROPERTIES_FILE)
    }

    @JUnitTest
    fun `singleProject holds exactly the settings, the given script and the default gradle properties`() {
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", "plugins { java }\n")

        assertEquals(
            mapOf(
                "settings.gradle.kts" to SampleProject.settings(PluginSource.Injected, "sample"),
                "build.gradle.kts" to "plugins { java }\n",
                "gradle.properties" to SampleProject.GRADLE_PROPERTIES,
            ),
            sample.files,
        )
    }

    @JUnitTest
    fun `singleProject takes other gradle properties`() {
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", "", gradleProperties = "a=b\n")

        assertEquals("a=b\n", sample.files["gradle.properties"])
    }

    @JUnitTest
    fun `multiProject takes other gradle properties`() {
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to ""), gradleProperties = "a=b\n")

        assertEquals("a=b\n", sample.files["gradle.properties"])
    }

    @JUnitTest
    fun `singleProject refuses a blank root name`() {
        assertFailsWith<IllegalArgumentException> { SampleProject.singleProject(PluginSource.Injected, "", "") }
    }

    @JUnitTest
    fun `multiProject includes every module and holds each module's script and the root script`() {
        val sample = SampleProject.multiProject(
            PluginSource.Injected,
            "sample",
            "// root\n",
            mapOf("core" to "// core\n", "extras" to "// extras\n"),
        )

        assertEquals(
            mapOf(
                "settings.gradle.kts" to SampleProject.settings(PluginSource.Injected, "sample", includes = listOf("core", "extras")),
                "build.gradle.kts" to "// root\n",
                "gradle.properties" to SampleProject.GRADLE_PROPERTIES,
                "core/build.gradle.kts" to "// core\n",
                "extras/build.gradle.kts" to "// extras\n",
            ),
            sample.files,
        )
        assertTrue("include(\"core\")\ninclude(\"extras\")\n" in sample.files.getValue("settings.gradle.kts"))
    }

    @JUnitTest
    fun `multiProject refuses a blank root name, an empty module map and a module name that is not one directory and project name or is a device`() {
        assertFailsWith<IllegalArgumentException> {
            SampleProject.multiProject(PluginSource.Injected, " ", "", mapOf("core" to ""))
        }
        assertFailsWith<IllegalArgumentException> { SampleProject.multiProject(PluginSource.Injected, "sample", "", emptyMap()) }
        listOf(
            "", " ", "../outside", "a/b", "a\\b", "a:b", ".", "..", ".gradle", "-a", "a.", "a..", "buildSrc", "BuildSrc", "nul", "Com1",
        ).forEach { module ->
            assertFailsWith<IllegalArgumentException>(module) {
                SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to "", module to ""))
            }
        }
        assertEquals(
            "A module's name is a letter or digit, followed by letters, digits, '.', '_' or '-' and not ending with '.': 'a.'",
            assertFailsWith<IllegalArgumentException> {
                SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("a." to ""))
            }.message,
        )
        assertEquals(
            "A module's name is the one Gradle keeps for the build logic, 'buildSrc' in any case: 'BuildSrc'",
            assertFailsWith<IllegalArgumentException> {
                SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("BuildSrc" to ""))
            }.message,
        )
        assertEquals(
            "A module's name holds a name Windows keeps for a device: 'nul'",
            assertFailsWith<IllegalArgumentException> {
                SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("nul" to ""))
            }.message,
        )
    }

    @JUnitTest
    fun `multiProject accepts module names of letters, digits, dots, underscores and hyphens`() {
        val modules = listOf("core", "m.1", "first-module", "x_y", "2nd", "a", "x-", "y_", "buildSrc2")

        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules.associateWith { "" })

        assertEquals(modules.map { "$it/build.gradle.kts" }.toSet(), sample.files.keys.filter { '/' in it }.toSet())
    }
    //endregion

    //region the resolution report
    @JUnitTest
    fun `withResolutionReport adds the report script and appends the statements to the build script`() {
        val original = SampleProject.singleProject(PluginSource.Injected, "sample", "plugins { java }\n")

        val sample = original.withResolutionReport(listOf("compileClasspath", "runtimeClasspath"))

        assertEquals(ResolutionReport.script, sample.files["resolution-report.gradle.kts"])
        assertEquals(
            "plugins { java }\n" +
                "\n" +
                "extra[\"resolutionReport.configurations\"] =\n" +
                "    listOf(\"compileClasspath\", \"runtimeClasspath\")\n" +
                "apply(from = rootProject.file(\"resolution-report.gradle.kts\"))\n",
            sample.files["build.gradle.kts"],
        )
        assertEquals("plugins { java }\n", original.files["build.gradle.kts"])
        assertFalse("resolution-report.gradle.kts" in original.files)
    }

    @JUnitTest
    fun `withResolutionReport appends to the build script named`() {
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "// root\n", mapOf("core" to "// core\n"))
            .withResolutionReport(listOf("runtimeClasspath"), buildScript = "core/build.gradle.kts")

        assertEquals("// root\n", sample.files["build.gradle.kts"])
        assertEquals("// core\n\n" + ResolutionReport.applyStatement(listOf("runtimeClasspath")), sample.files["core/build.gradle.kts"])
        assertEquals(ResolutionReport.script, sample.files["resolution-report.gradle.kts"])
    }

    @JUnitTest
    fun `withResolutionReport names the build script the sample does not hold`() {
        val failure = assertFailsWith<NoSuchElementException> {
            SampleProject.EMPTY.withFile("settings.gradle.kts").withResolutionReport(listOf("runtimeClasspath"))
        }

        assertTrue("build.gradle.kts" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `withResolutionReport names a named build script the sample does not hold and the paths it holds`() {
        val failure = assertFailsWith<NoSuchElementException> {
            SampleProject.EMPTY.withFile("settings.gradle.kts").withFile("core/build.gradle.kts")
                .withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")
        }

        assertEquals(
            "The sample holds no build script 'app/build.gradle.kts': [settings.gradle.kts, core/build.gradle.kts]",
            failure.message,
        )
    }

    @JUnitTest
    fun `withResolutionReport refuses an empty list of configurations`() {
        assertFailsWith<IllegalArgumentException> {
            SampleProject.singleProject(PluginSource.Injected, "sample", "").withResolutionReport(emptyList())
        }
    }
    //endregion
}
