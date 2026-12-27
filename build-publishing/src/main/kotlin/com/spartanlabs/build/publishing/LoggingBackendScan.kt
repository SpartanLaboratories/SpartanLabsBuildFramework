package com.spartanlabs.build.publishing

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.zip.ZipFile
//endregion

/**
 * The scans of the logging-backend check: they read a jar or a folder of class files and a module's coordinates, and
 * report what makes it a logging backend. They touch no Gradle type. They run synchronously on the thread of the task
 * that calls them and keep no state between calls.
 *
 * A backend is known by its content, when the file holds the entry slf4j looks for to find a backend, and by its name,
 * when its module is barred. The slf4j API, the bridges that route another logging API to slf4j, and kotlin-logging
 * are neither.
 *
 * A scan that reads a file returns a [Result]: a success holds what was found, possibly nothing, and a failure the
 * exception of a file that could not be read.
 */
internal object LoggingBackendScan {
    private const val MULTI_RELEASE_PREFIX = "META-INF/versions/"

    // What slf4j 2 loads through the ServiceLoader to find its backend.
    private const val SLF4J_2_PROVIDER = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"

    // The class slf4j 1 links against to find its backend.
    private const val SLF4J_1_BINDER = "org/slf4j/impl/StaticLoggerBinder.class"

    private val PROVIDER_PATHS = setOf(SLF4J_2_PROVIDER, SLF4J_1_BINDER)

    /** The modules that are a logging backend or bind slf4j to one, each as `group:module`: the framework's list. */
    val DEFAULT_BARRED_MODULES: Set<String> = setOf(
        "ch.qos.logback:logback-classic",
        "ch.qos.logback:logback-core",
        "org.slf4j:slf4j-simple",
        "org.slf4j:slf4j-jdk14",
        "org.slf4j:slf4j-reload4j",
        "org.slf4j:slf4j-log4j12",
        "org.slf4j:slf4j-nop",
        "org.slf4j:slf4j-jcl",
        "org.apache.logging.log4j:log4j-slf4j-impl",
        "org.apache.logging.log4j:log4j-slf4j2-impl",
        "org.apache.logging.log4j:log4j-core",
        "ch.qos.reload4j:reload4j",
        "log4j:log4j",
        "org.tinylog:slf4j-tinylog",
        "org.tinylog:tinylog-impl",
        "org.jboss.slf4j:slf4j-jboss-logmanager",
    )

    /**
     * The modules the check bars: the framework's list and the script's additions.
     *
     * @param additions the modules the script bars beside the framework's list, each as `group:module`.
     * @return a new read-only set holding [DEFAULT_BARRED_MODULES] and [additions].
     */
    fun barredModules(additions: Set<String>): Set<String> = DEFAULT_BARRED_MODULES + additions

    /**
     * Finds the entries of a jar or a folder that make it a backend of slf4j: the slf4j 2 provider file
     * `META-INF/services/org.slf4j.spi.SLF4JServiceProvider` and the slf4j 1 binder class
     * `org/slf4j/impl/StaticLoggerBinder.class`, each also under `META-INF/versions/<n>/`. Only the entries' names are
     * read.
     *
     * @param root a jar, or a folder of class files.
     * @return the entries found, sorted, each as its path inside [root] with `/` between its parts; none when there is
     *   none; or a failure when [root] does not exist or cannot be read as a zip file.
     */
    fun providerEntries(root: File): Result<List<String>> = runCatching {
        val names = when {
            root.isDirectory -> root.walkTopDown().filter { it.isFile }
                .map { it.relativeTo(root).invariantSeparatorsPath }.toList()
            root.isFile -> ZipFile(root).use { zip ->
                zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList()
            }
            else -> throw FileNotFoundException("$root does not exist")
        }
        names.filter { unversioned(it) in PROVIDER_PATHS }.sorted()
    }

    /**
     * Finds the barred module that a module is, by its group and its name alone.
     *
     * @param coordinates the module as `group:module:version`, whose version is not read; `null` for a file of no
     *   module.
     * @param barred the barred modules, each as `group:module`.
     * @return the entry of [barred] the module matches; or `null` when it matches none, or [coordinates] is `null` or
     *   has no group and name.
     */
    fun barredBy(coordinates: String?, barred: Set<String>): String? =
        coordinates?.split(':')
            ?.takeIf { it.size >= 2 }
            ?.let { "${it[0]}:${it[1]}" }
            ?.takeIf { it in barred }

    /**
     * Checks one file of a runtime classpath by its content and, when its module is known, by its name. Each finding is
     * a line, `<file name> (<coordinates>): <rule>`, the rule `holds <entry>` for each entry [providerEntries] finds
     * and then `is the barred module <group:module>` where [barredBy] matches.
     *
     * @param file a jar, or a folder of class files.
     * @param coordinates the module [file] comes from, as `group:module:version`; `null` for a file of no module, whose
     *   lines then say `no module coordinates`.
     * @param barred the barred modules, each as `group:module`.
     * @return the findings, none when [file] is no backend; or a failure when [file] does not exist or cannot be read
     *   as a zip file.
     */
    fun scan(file: File, coordinates: String?, barred: Set<String>): Result<List<String>> =
        providerEntries(file).map { entries ->
            val label = "${file.name} (${coordinates ?: "no module coordinates"})"
            entries.map { "$label: holds $it" } +
                listOfNotNull(barredBy(coordinates, barred)?.let { "$label: is the barred module $it" })
        }

    // An entry under META-INF/versions/<n>/ is read as the path after that prefix; any other as it stands.
    private fun unversioned(entryName: String): String =
        if (entryName.startsWith(MULTI_RELEASE_PREFIX)) {
            entryName.removePrefix(MULTI_RELEASE_PREFIX).substringAfter('/', "")
        } else {
            entryName
        }
}
