package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.KotlinSnippet
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/**
 * The library the README's "Applying the framework" describes, written from the README's own Kotlin blocks, and the
 * README's other Kotlin blocks as scripts of modules beside its own.
 *
 * Where a block goes follows from the blocks alone, so a block added to the README is built without a change here:
 *
 * - A block that names its files, such as `// core/build.gradle.kts`, belongs to the library. In the README's order,
 *   one whose files are all new adds them to [library]; one that names a file again shows another form of the library,
 *   with the block's files in place of the library's own ([otherForms]).
 * - A block that names no file is a piece of a module's script ([withFragments]).
 *
 * The README shows the script of `core` and says that `stats` has the same, so `stats` gets it as long as no block of
 * the README names a script of its own. The README shows no other file, so the sample adds what the build needs: one
 * documented public function in each module, the harness's `gradle.properties`, and one file in each folder the root
 * script reads, [STYLE_SHEET] for the style sheets and [BRAND_ASSET] for the logo.
 *
 * Every sample is an immutable value, and nothing here reads or writes a file.
 *
 * @param readme the README's text.
 * @throws IllegalArgumentException if the harness's reader refuses the README ([KotlinSnippet.parse]).
 * @throws NoSuchElementException if no block of the README names `core/build.gradle.kts`.
 */
internal class ReadmeLibrary(readme: String) {

    private val snippets: List<KotlinSnippet> = KotlinSnippet.parse(readme).getOrThrow()

    // A block that names a file an earlier block has named is another form of the library, and adds none of its files.
    private val scripts: Map<String, String> = snippets.fold(emptyMap()) { files, snippet ->
        if (snippet.scripts.keys.any(files::containsKey)) files else files + snippet.scripts
    }

    /** The paths of the scripts the README shows for the library, in its order. */
    internal val documentedFiles: List<String> = scripts.keys.toList()

    /** The library, each of its scripts from the first block of the README that names it. */
    internal val library: SampleProject = sample(scripts)

    /** The library in each other form the README shows, by the line of the block that shows it. */
    internal val otherForms: Map<Int, SampleProject> =
        snippets.filter { snippet -> snippet.scripts.any { (path, text) -> scripts[path] != text } }
            .associate { snippet -> snippet.line to sample(scripts + snippet.scripts) }

    /** The blocks that name no file, each a piece of a module's script, in the README's order. */
    internal val fragments: List<KotlinSnippet> = snippets.filter { it.scripts.isEmpty() }

    /**
     * The library with one more module for each of [fragments], named by [moduleOf], whose script is the fragment. A
     * fragment that applies its own plugins is taken as it is ([appliesPlugins]); one that applies none gets the two the
     * README's module applies, in front of it.
     */
    internal val withFragments: SampleProject = fragments.fold(
        library.withFile(
            SampleProject.SETTINGS_FILE,
            library.files.getValue(SampleProject.SETTINGS_FILE) +
                fragments.joinToString("") { "include(\"${moduleOf(it)}\")\n" },
        ),
    ) { sample, fragment ->
        val plugins = if (appliesPlugins(fragment)) "" else MODULE_PLUGINS
        sample.withFile("${moduleOf(fragment)}/${SampleProject.BUILD_SCRIPT_FILE}", plugins + fragment.text)
    }

    /**
     * The name of the module that holds [fragment] in [withFragments].
     *
     * @param fragment one of [fragments].
     * @return `line-<n>`, after the fragment's line in the README, so the output of a build that fails names the line.
     */
    internal fun moduleOf(fragment: KotlinSnippet): String = "line-${fragment.line}"

    /**
     * Whether [fragment] says which plugins its module applies, in a `plugins` block of its own.
     *
     * @param fragment one of [fragments].
     * @return true when it has such a block.
     */
    internal fun appliesPlugins(fragment: KotlinSnippet): Boolean = "plugins {" in fragment.text

    private fun sample(scripts: Map<String, String>): SampleProject {
        val stats = mapOf("stats/build.gradle.kts" to scripts.getValue("core/build.gradle.kts"))
        val properties = SampleProject.GRADLE_PROPERTIES_FILE to SampleProject.GRADLE_PROPERTIES
        return (stats + scripts + properties + SOURCES + ASSETS).entries
            .fold(SampleProject.EMPTY) { sample, (path, text) -> sample.withFile(path, text) }
    }

    internal companion object {
        /** The modules of the library the README describes. */
        internal val MODULES: List<String> = listOf("core", "stats")

        /** The name of the one style sheet, in the folder the README's root script takes them from. */
        internal const val STYLE_SHEET: String = "sample.css"

        /** The name of the one brand asset, in the folder the README's root script takes them from. */
        internal const val BRAND_ASSET: String = "mark.svg"

        private val ASSETS: Map<String, String> = mapOf(
            "docs/dokka/styles/$STYLE_SHEET" to
                //language=CSS
                ":root { --sample: 0; }\n",
            "docs/brand/$BRAND_ASSET" to
                //language=XML
                """<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>""" + "\n",
        )

        // Each module's one source file, which passes the framework's explicit API mode and detekt.
        private val SOURCES: Map<String, String> = MODULES.associate { module ->
            "$module/src/main/kotlin/sample/$module/Trimmed.kt" to
                //language=kotlin
                """
                |package sample.$module
                |
                |/** The text without the spaces around it. */
                |public fun trimmed(text: String): String = text.trim()
                |""".trimMargin()
        }

        //language=kotlin
        private val MODULE_PLUGINS: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |""".trimMargin()
    }
}
