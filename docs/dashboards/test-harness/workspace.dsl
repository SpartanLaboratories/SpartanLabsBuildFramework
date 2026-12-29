// test-harness — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Test author" "Writes a test of this repository that needs a real Gradle build."
        central = softwareSystem "Maven Central and the Gradle Plugin Portal" "Where the nested builds resolve from." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            th = container "Test harness" "Lets a test describe a sample build, run it as a nested build and read what it produced; unpublished." "Kotlin/JVM test module · unpublished" {
                // ---- describe a build ----
                sample = component "SampleProject" "An immutable description of a generated build: every file by its path, with its text." "class" "Public"
                source = component "PluginSource and FileRepository" "Where a sample gets the plugins under test: the module's own class path, or a file repository at one version." "sealed interface and data class" "Public"
                key = component "ThrowawayPgpKey" "A signing key for one test run, handed to a sample as Gradle properties." "object" "Public"
                text = component "Kotlin text" "Quotes a value as a Kotlin string literal for a generated script." "internal function" "Internal"
                snippet = component "KotlinSnippet" "The Kotlin blocks of a Markdown document, each with its line, its heading and the scripts it names, so a test can build what the document shows." "data class" "Public"
                // ---- run it ----
                projects = component "ProjectWorkspace" "A directory of the harness's own for one test class; closing it deletes it as far as the system lets it." "class · AutoCloseable" "Public"
                nested = component "NestedBuild" "Runs a build of a workspace through TestKit, in an environment with no Gradle project property from outside." "class" "Public"
                memory = component "inMemoryProject" "A project with the plugins asked for, in the test's own process, for a test that needs no build." "function" "Public"
                // ---- read what it made ----
                readers = component "Output readers" "CatalogToml, JarClasses, ModuleMetadata, PomFile, ResolutionReport and TestReports, and the listing of a published version's files: what a build wrote, each read independently of the code under test." "classes, objects and functions" "Public"
                script = component "Resolution report script" "The Gradle script a sample applies to write down what it resolved." "Gradle Kotlin DSL resource" "Internal"
                repofiles = component "Repository files" "The repository's root directory and a version of its catalog, for a test that compares with them." "functions and constant" "Public"
            }
            rb = container "Repository build" "Gives nested-build tasks their lock, directories and timeout, names the test sets, and names the release that builds the module." "Included build"
            cat = container "Version catalog" "Its tests read the repository's files." "Gradle version catalog"
            plugins = container "Plugin modules" "The base plugin, the JVM library plugin, the publishing plugin and the published-output checks." "Gradle plugins"
            mk = container "Markers" "Its consumer proof is a nested build." "Kotlin Multiplatform library"
            at = container "Acceptance tests" "Its sample libraries are nested builds that take the framework from published files." "Kotlin/JVM test module"
        }
        user -> repo.th.sample "Describes a build with"
        user -> repo.th.nested "Runs it with"
        user -> repo.th.readers "Reads its output with"
        repo.rb -> repo.th "Gives the nested-build tasks their lock, directories and timeout in"
        repo.th -> repo.plugins "Is built by the latest release of the JVM library plugin among"
        repo.plugins -> repo.th.nested "Tests run sample libraries with"
        repo.plugins -> repo.th.memory "Tests apply a plugin in"
        repo.mk -> repo.th.nested "Tests run two consumers with"
        repo.cat -> repo.th.repofiles "Tests read the catalog file with"
        repo.cat -> repo.th.readers "Tests read the generated catalog with"
        repo.at -> repo.th.nested "Runs its sample libraries with"
        repo.at -> repo.th.source "Serves the framework from file repositories with"
        repo.at -> repo.th.readers "Reads the published files with"
        repo.at -> repo.th.snippet "Reads the README's Kotlin blocks with"
        repo.th.nested -> repo.th.projects "Runs a build in"
        repo.th.nested -> repo.th.source "Injects the class path or not by"
        repo.th.nested -> central "Its builds resolve from"
        repo.th.projects -> repo.th.sample "Writes the files of"
        repo.th.sample -> repo.th.source "Takes the settings and plugin lines from"
        repo.th.sample -> repo.th.text "Quotes with"
        repo.th.sample -> repo.th.script "Adds"
        repo.th.key -> repo.th.sample "Is written into"
        repo.th.readers -> repo.th.projects "Read the output in"
        repo.th.readers -> repo.th.script "Read the lines written by"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Test harness works with." {
            include *
            autoLayout lr
        }
        component repo.th "Components" "Test harness as built." {
            include *
            autoLayout tb
        }
        dynamic repo.th "OneNestedBuild" "A test runs a sample library and checks what it published." {
            user -> repo.th.sample "Describes the sample"
            repo.th.projects -> repo.th.sample "Writes its files"
            user -> repo.th.nested "Runs a task of it"
            repo.th.nested -> repo.th.projects "Builds in the workspace"
            user -> repo.th.readers "Reads the POM, the metadata or the jar"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
