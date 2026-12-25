// CI copies this into the init.d folder of each Gradle home its builds use. Wherever a build's settings name Maven
// Central or the Plugin Portal, Google's mirror of Maven Central is asked first; what the mirror does not hold still
// comes from the repository behind it. The repositories a build script names are left alone: one that names Maven
// Central reads the mirror's address from the system property buildframework.central.mirror and puts it first.
//
// The script runs in every build of a Gradle home it is installed in, included builds too. It sets the system property
// when it is evaluated and changes the repositories once the build's settings are evaluated, before any project is.
//
// Gradle asks the repository behind the mirror when the mirror answers that it does not have a file. When the mirror
// cannot be reached, or answers 429 or a server error, the resolution fails and the repository behind it is not asked.
// The script sets no timeout and no retry: those of the build apply.
//
// Security-sensitive: a host other than Maven Central is asked first for the plugins and dependencies a build runs, and
// what it serves is trusted as Maven Central's files are. The connection is HTTPS; the script verifies no file.

/** The address of Google's mirror of Maven Central. */
val mirrorUrl = "https://maven-central.storage-download.googleapis.com/maven2/"

/** The addresses, as Gradle writes them, of the repositories the mirror goes before: Central and the Plugin Portal. */
val behindTheMirror = setOf("https://repo.maven.apache.org/maven2/", "https://plugins.gradle.org/m2")

System.setProperty("buildframework.central.mirror", mirrorUrl)

/**
 * Adds the mirror as the first repository of this container when the container holds a Maven repository whose address
 * is in [behindTheMirror]. The other repositories keep their order. A container that holds none is left unchanged.
 *
 * @receiver the repositories of a build's settings, those for plugins or those for dependencies.
 */
fun RepositoryHandler.askTheMirrorFirst() {
    if (filterIsInstance<MavenArtifactRepository>().none { it.url.toString() in behindTheMirror }) return
    val mirror = maven {
        name = "GoogleCentralMirror"
        url = uri(mirrorUrl)
    }
    // maven { } adds the repository at the end of the container, so it is taken out and put back at the front.
    remove(mirror)
    addFirst(mirror)
}

settingsEvaluated {
    // Settings that name no plugin repository use the Plugin Portal, which sends Central's artifacts on to Central.
    // It is named here so that the container holds a Maven repository for the mirror to precede.
    if (pluginManagement.repositories.isEmpty()) pluginManagement.repositories.gradlePluginPortal()
    pluginManagement.repositories.askTheMirrorFirst()
    dependencyResolutionManagement.repositories.askTheMirrorFirst()
}
