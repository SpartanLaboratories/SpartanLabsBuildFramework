package com.spartanlabs.testing.support.build

//region 2. Intended Function
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
//endregion

/**
 * An in-memory project, the root of a build of its own, with plugins applied by id in the order given. The plugins come
 * from the test's class path.
 *
 * It runs on the calling thread. It creates the directory `project` under the directory given, and names `home` under
 * it as the Gradle user home, which Gradle creates as it needs it.
 *
 * The test JVM must not bind slf4j to logback: Gradle's own logger is what an in-memory project needs there.
 *
 * @param directory a directory of the test's own. The project's directory is `project` in it, with any files the test
 *   put there first, and the Gradle user home is `home`, so the machine's own is never read.
 * @param plugins the plugins' ids.
 * @return the project, not evaluated.
 * @throws org.gradle.api.plugins.UnknownPluginException if the class path holds no plugin of an id.
 */
public fun inMemoryProject(directory: File, vararg plugins: String): Project =
    ProjectBuilder.builder()
        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
        .withGradleUserHomeDir(directory.resolve("home"))
        .build()
        .also { project -> plugins.forEach(project.pluginManager::apply) }
