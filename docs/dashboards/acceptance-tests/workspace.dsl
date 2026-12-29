// acceptance-tests — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Maintainer" "Changes the framework and has to know that a library still gets what it promises."
        central = softwareSystem "Maven Central" "Where the sample builds resolve everything that is not the framework's." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            at = container "Acceptance tests" "Proves the framework as a library consumes it, from published files alone; unpublished." "Kotlin/JVM test module · unpublished" {
                // ---- the module ----
                script = component "Build script" "Applies the latest release of the JVM library plugin, names the three test sets, publishes the four framework modules to their test repositories before the sets that need them, and hands those sets the repository's directory and the build's version." "Gradle Kotlin DSL" "Public"
                gating = component "Module checks" "Hold the build script's wiring, the root settings' include, the named sets and the one logging provider to what the module is for." "gating tests" "Internal"
                repos = component "AcceptanceRepositories" "The four test repositories as one plugin source: the framework's group comes from them alone, the rest from Maven Central." "internal object" "Internal"
                // ---- the framework's own files ----
                files = component "FrameworkFilesFixture" "One version directory of a test repository, its files under the names the tests write, snapshot or release." "internal class" "Internal"
                own = component "Published-file tests" "Read what the three plugin modules, their markers and the catalog publish; they start no build." "end-to-end tests" "Internal"
                // ---- a library's builds ----
                sample = component "LibrarySample" "The sample library: it imports the published catalog, applies the two plugins by alias and gives each setting a value of its own." "internal object" "Internal"
                library = component "Library tests" "Build, publish, sign and resolve a library that applies the framework, and two with a convention plugin of their own." "end-to-end tests" "Internal"
                roots = component "Root-script tests" "Which root build scripts a library of several modules can have, the base plugin alone, and two framework versions in one build." "end-to-end tests" "Internal"
                kinds = component "Module-kind tests" "Publish a Gradle plugin and a version catalog, unsigned and signed, and have a consumer take each; and publish a module with kotlin-dsl, or have it refused for a precompiled script plugin." "end-to-end tests" "Internal"
                kindSample = component "PublishedModuleSample" "What the samples of a Gradle plugin module and of a version catalog share: the publishing settings, a repository of the build's own, the sample's Gradle plugin and the signing key of a release." "internal object" "Internal"
                kotlinFloor = component "Kotlin-floor tests" "Publish a library that promises Kotlin 2.2.0 and have a consumer on it compile, and have the same consumer refused by a library without a floor; and publish libraries on a newer Kotlin plugin." "end-to-end tests" "Internal"
                fixtures = component "Test-fixtures tests" "Publish libraries that publish their test fixtures on purpose and one that keeps them out, and have the tests of another build ask for them." "end-to-end tests" "Internal"
                cache = component "Cache and isolation tests" "The configuration cache stored and reused, and a publication under isolated projects, each with the Kotlin-floor check and the test-fixtures check." "nonfunctional tests" "Internal"
                readme = component "README tests" "Build the library the README describes, its other form, and every other Kotlin block as a module's script, under the README's own settings." "end-to-end tests" "Internal"
            }
            rb = container "Repository build" "Gives nested-build tasks their lock, directories and timeout, names the test sets, and names the release that builds the module." "Included build"
            cat = container "Version catalog" "Published to its test repository; the sample libraries import it." "Gradle version catalog"
            base = container "Base plugin" "Published to its test repository; the plugins above it bring it to a library." "Gradle plugin"
            jvm = container "JVM library plugin" "Published to its test repository; the sample libraries apply it." "Gradle plugin"
            pub = container "Publishing plugin" "Published to its test repository; the sample libraries apply it." "Gradle plugin"
            th = container "Test harness" "Sample projects, nested builds and the readers of what they write." "Kotlin/JVM test module"
            ci = container "Continuous integration" "Runs the module's nested-build sets on every push and pull request to main." "GitHub Actions workflow"
        }
        user -> repo.at.script "Runs the test sets of"
        repo.ci -> repo.at.script "Runs the test sets of"
        repo.rb -> repo.at.script "Gives the nested-build tasks their lock, directories and timeout in"
        repo.at.script -> repo.base "Publishes to a test repository first"
        repo.at.script -> repo.jvm "Publishes to a test repository first, and applies the latest release of"
        repo.at.script -> repo.pub "Publishes to a test repository first"
        repo.at.script -> repo.cat "Publishes to a test repository first"
        repo.at.gating -> repo.at.script "Checks"
        repo.at.own -> repo.at.files "Look files up with"
        repo.at.own -> repo.cat "Read the published files of"
        repo.at.own -> repo.base "Read the published files of"
        repo.at.own -> repo.jvm "Read the published files of"
        repo.at.own -> repo.pub "Read the published files of"
        repo.at.own -> repo.th "Read jars, POMs, metadata and catalogs with"
        repo.at.files -> repo.at.repos "Finds a test repository with"
        repo.at.library -> repo.at.sample "Build"
        repo.at.library -> repo.at.repos "Take the framework from"
        repo.at.library -> repo.th "Run nested builds with"
        repo.at.roots -> repo.at.repos "Take the framework from"
        repo.at.roots -> repo.th "Run nested builds with"
        repo.at.kinds -> repo.at.kindSample "Build"
        repo.at.kinds -> repo.at.repos "Take the framework from"
        repo.at.kinds -> repo.at.files "Look the published files up with"
        repo.at.kinds -> repo.th "Run nested builds with"
        repo.at.kinds -> repo.cat "Import, as published"
        repo.at.kinds -> repo.jvm "Apply, as published"
        repo.at.kinds -> repo.pub "Apply, as published"
        repo.at.kindSample -> repo.at.sample "Takes the group, the version and the address of"
        repo.at.kotlinFloor -> repo.at.repos "Take the framework from"
        repo.at.kotlinFloor -> repo.at.sample "Take the group, the version and the settings' values of"
        repo.at.kotlinFloor -> repo.th "Run nested builds with"
        repo.at.kotlinFloor -> repo.cat "Import, as published"
        repo.at.kotlinFloor -> repo.jvm "Apply, as published"
        repo.at.kotlinFloor -> repo.pub "Apply, as published"
        repo.at.fixtures -> repo.at.repos "Take the framework from"
        repo.at.fixtures -> repo.at.sample "Take the group, the version and the settings' values of"
        repo.at.fixtures -> repo.th "Run nested builds with"
        repo.at.fixtures -> repo.cat "Import, as published"
        repo.at.fixtures -> repo.jvm "Apply, as published"
        repo.at.fixtures -> repo.pub "Apply, as published"
        repo.at.cache -> repo.at.repos "Take the framework from"
        repo.at.cache -> repo.th "Run nested builds with"
        repo.at.readme -> repo.at.repos "Take the framework from"
        repo.at.readme -> repo.th "Read the README and run nested builds with"
        repo.at.readme -> repo.cat "Import, as published"
        repo.at.readme -> repo.jvm "Apply, as published"
        repo.at.readme -> repo.pub "Apply, as published"
        repo.at.sample -> repo.at.repos "Takes the framework from"
        repo.at.sample -> repo.cat "Imports, as published"
        repo.at.sample -> repo.jvm "Applies, as published"
        repo.at.sample -> repo.pub "Applies, as published"
        repo.at.repos -> repo.th "Describes the repositories with"
        repo.at.repos -> central "Leaves every other group to"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Acceptance tests works with." {
            include *
            autoLayout lr
        }
        component repo.at "Components" "Acceptance tests as built." {
            include *
            autoLayout tb
        }
        dynamic repo.at "AcceptanceRun" "The framework is published to files, and a sample library is built from them." {
            user -> repo.at.script "Runs e2eTest"
            repo.at.script -> repo.pub "Publishes the framework's modules to their test repositories"
            repo.at.library -> repo.at.sample "Describes the library"
            repo.at.sample -> repo.at.repos "Takes the framework from the four repositories"
            repo.at.library -> repo.th "Runs the library's build and reads what it wrote"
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
