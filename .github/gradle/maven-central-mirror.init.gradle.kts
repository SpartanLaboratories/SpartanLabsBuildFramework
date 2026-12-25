// CI copies this into the init.d folder of each Gradle home its builds use. Wherever a build's settings name Maven
// Central or the Plugin Portal, Google's mirror of Maven Central is asked first; what the mirror does not hold still
// comes from the repository behind it. The repositories a build script names are left alone: one that names Maven
// Central reads the mirror's address from the system property buildframework.central.mirror and puts it first.

val mirrorUrl = "https://maven-central.storage-download.googleapis.com/maven2/"
val behindTheMirror = setOf("https://repo.maven.apache.org/maven2/", "https://plugins.gradle.org/m2")

System.setProperty("buildframework.central.mirror", mirrorUrl)

fun RepositoryHandler.askTheMirrorFirst() {
    if (filterIsInstance<MavenArtifactRepository>().none { it.url.toString() in behindTheMirror }) return
    val mirror = maven {
        name = "GoogleCentralMirror"
        url = uri(mirrorUrl)
    }
    remove(mirror)
    addFirst(mirror)
}

settingsEvaluated {
    // Settings that name no plugin repository use the Plugin Portal, which sends Central's artifacts on to Central.
    if (pluginManagement.repositories.isEmpty()) pluginManagement.repositories.gradlePluginPortal()
    pluginManagement.repositories.askTheMirrorFirst()
    dependencyResolutionManagement.repositories.askTheMirrorFirst()
}
