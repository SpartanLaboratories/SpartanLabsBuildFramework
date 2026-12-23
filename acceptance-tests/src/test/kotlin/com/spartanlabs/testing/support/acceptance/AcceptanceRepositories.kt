package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

/**
 * The test repositories of the four framework-line modules, as the module's nested-build sets reach them: each module
 * publishes to `<module>/build/test-repo` before the set runs, and a nested build resolves the framework's group from
 * those four folders alone ([source]). Stateless; every value is read at each call.
 *
 * [version] and [source] read the build's version, which only `e2eTest` and `nonfunctionalTest` set, and throw
 * [IllegalStateException] in any other task. [testRepository], [repositories] and [source] read the repository's
 * directory, and throw [IllegalStateException] in a task that does not set it; the module's `gatingTest` and `test` set
 * it too.
 */
internal object AcceptanceRepositories {

    /** The group of the framework's modules; the markers of its plugins are in its subgroups. */
    internal const val GROUP: String = "io.github.spartanlaboratories"

    /** The system property that holds the build's version, this module's own. */
    internal const val VERSION_PROPERTY: String = "buildframework.acceptance.version"

    /** The four framework-line modules whose test publications the tests read, in alphabetical order. */
    internal val MODULES: List<String> = listOf("build-base", "build-catalog", "build-jvm-library", "build-publishing")

    /**
     * The build's version, which every module publishes at.
     *
     * @throws IllegalStateException if [VERSION_PROPERTY] is not set.
     */
    internal val version: String
        get() = checkNotNull(System.getProperty(VERSION_PROPERTY)) {
            "System property $VERSION_PROPERTY is not set; run the test through e2eTest or nonfunctionalTest"
        }

    /**
     * The test repository of [module].
     *
     * @param module one of [MODULES].
     * @return the repository's root directory, `<repository>/<module>/build/test-repo`.
     * @throws IllegalStateException if the repository's directory is not set.
     */
    internal fun testRepository(module: String): Path = repositoryDirectory.toPath().resolve("$module/build/test-repo")

    /**
     * The four test repositories, one [FileRepository] each, named after its module and serving [GROUP].
     *
     * @return the repositories, in the order of [MODULES].
     * @throws IllegalStateException if the repository's directory is not set.
     */
    internal fun repositories(): List<FileRepository> = MODULES.map { FileRepository(it, testRepository(it), setOf(GROUP)) }

    /**
     * The plugin source of a nested build that takes the framework from its test publication: a nested build with it
     * resolves the plugins, their markers and the catalog of [GROUP] from the four repositories and [extra] alone, at
     * the build's version, and every other module from Maven Central.
     *
     * @param extra more repositories for the same group, after the four; none by default.
     * @return the plugin source.
     * @throws IllegalStateException if the repository's directory or the build's version is not set.
     */
    internal fun source(extra: List<FileRepository> = emptyList()): PluginSource.Published =
        PluginSource.Published(repositories() + extra, version)
}
