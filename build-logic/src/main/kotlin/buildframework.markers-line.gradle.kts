// The markers line: this module's version is `markersVersion` of the root gradle.properties, not `version`, which is the
// framework's. It comes before buildframework.publication because that convention reads the version once.
check(!pluginManager.hasPlugin("com.vanniktech.maven.publish.base")) {
    "buildframework.markers-line comes before buildframework.publication in $path, which reads the version once"
}
val markersVersion: String? = providers.gradleProperty("markersVersion").orNull
version = checkNotNull(markersVersion) {
    "buildframework.markers-line: $path has no markersVersion, which the root gradle.properties sets"
}
