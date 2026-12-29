// repository-build — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Maintainer" "Adds a module to the repository, or builds, tests and publishes the modules that are there."
        central = softwareSystem "Maven Central" "Where the build resolves its plugins and dependencies from, and where a module's publication goes." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            rb = container "Repository build" "Configures this repository's own modules from one source of versions." "Included build · Gradle Kotlin DSL" {
                // ---- the markers, which no release builds ----
                line = component "buildframework.markers-line" "Sets a module's version to markersVersion, the markers' own version line, before its publication is configured." "convention plugin" "Public"
                mpp = component "buildframework.multiplatform-library" "The convention of a Kotlin Multiplatform library with one JVM target: Kotlin 2.3 and Java 11, explicit API mode, the API dump and detekt on check." "convention plugin" "Public"
                common = component "buildframework.common-check" "The convention of a check module: compiles a multiplatform library's shared sources for JavaScript and runs nothing." "convention plugin" "Public"
                sets = component "buildframework.test-sets" "The extension testSets: one task for each declared test set, and JUnit 5 with kotlin.test on every test task." "convention plugin" "Public"
                // ---- what a module adds to the release's plugins, or to the conventions above ----
                plugin = component "buildframework.plugin-module" "What no release gives a Gradle plugin module: the standard library Gradle embeds, for compilation alone, and every SAM conversion compiled to a class. It applies no plugin." "convention plugin" "Public"
                testRepo = component "buildframework.test-repository" "Adds a file repository the tests read to a published module, emptied before each publication, and leaves a build that publishes the module nowhere else unsigned." "convention plugin" "Public"
                nested = component "buildframework.nested-build-tests" "Gives the three tasks that start nested builds the build's one lock, their directories and a 30-minute timeout." "convention plugin" "Public"
                publication = component "buildframework.publication" "Publishes a module no release builds, the markers alone, to Maven Central, signed, with the organization's POM and its API reference as the javadoc jar; an upload to Maven Central releases nothing, and one that another module's release would release fails the build." "convention plugin" "Public"
                // ---- helpers ----
                setsExt = component "TestSet and TestSetsExtension" "The six test sets that run under Gradle, and the extension that registers their tasks." "enum and extension" "Internal"
                declared = component "declareTestSets" "Names the test sets of a module on the release: a named set with no test fails, and the task test runs those that start no nested build." "Kotlin function" "Internal"
                lock = component "TestKitHomeLock" "The build service with one permit that makes the nested-build tasks of all modules run one after another." "Gradle build service" "Internal"
                defaults = component "Publication defaults" "The organization's POM entries, the Dokka theme, the multiplatform root POM, the test repository, the signing decision and the check of an upload." "Kotlin functions" "Internal"
                constants = component "RepositoryBuild" "The constants the conventions and the modules' scripts share: toolchain, floors, the repository's address, paths, property names and the timeout." "Kotlin object" "Internal"
                versions = component "GenerateBuildVersions" "The task type that writes a plugin module's version constants, and the catalog helpers marker and notation." "Gradle task type" "Internal"
                shared = component "VerifySharedSources" "The guard of a check module: fails when the shared source directory holds no Kotlin file." "Gradle task type" "Internal"
                // ---- the root build ----
                root = component "Root scripts" "settings.gradle.kts, build.gradle.kts and gradle.properties: the modules, the one repository, the framework's latest release with its JVM library and publishing plugins for the six modules it builds, the version lines, a release's wait for Maven Central, the API reference aggregate and the root test-set tasks, two of which also run build-logic's own sets." "Gradle Kotlin DSL" "Public"
                buildcat = component "Build catalog file" "gradle/build.versions.toml, read as buildLibs: the versions only this repository's build needs; never published." "TOML" "Internal"
            }
            cat = container "Version catalog" "The versions the framework's conventions use, read by this build as libs; this build also imports its latest release, as spartan, and the release's publishing plugin publishes its module." "Gradle version catalog"
            plugins = container "Plugin modules" "The base plugin, the JVM library plugin and the publishing plugin, each a module of this build. The latest release of the last two builds these three modules, the catalog's and the two test modules." "Gradle plugins"
            mk = container "Markers" "The markers library and the module that checks its shared sources." "Kotlin Multiplatform library"
            th = container "Test harness" "The module nested-build tests are written with." "Kotlin/JVM test module"
            at = container "Acceptance tests" "The module that tests the framework from its published files." "Kotlin/JVM test module"
            ci = container "Continuous integration" "Runs this build on every push and pull request to main." "GitHub Actions workflow"
            site = container "Project site" "The landing page and the API reference; build-logic holds its checks." "Static site · GitHub Actions workflow"
        }
        user -> repo.rb.root "Runs the build through"
        repo.ci -> repo.rb.root "Runs the build, the API reference and the test-set tasks of"
        repo.rb -> repo.ci "Checks the workflow and tests the init script of its mirror of Maven Central in"
        repo.site -> repo.rb.root "Publishes the API reference aggregate of"
        repo.rb -> repo.site "Checks the pages and the workflow of"
        repo.rb.root -> repo.plugins "Includes"
        repo.rb.root -> repo.mk "Includes"
        repo.rb.root -> repo.th "Includes"
        repo.rb.root -> repo.at "Includes"
        repo.rb.root -> repo.cat "Includes the module of, and reads the file as libs"
        repo.rb.root -> central "Resolves every module's dependencies, and the framework's release, from"
        repo.plugins -> repo.rb.plugin "Apply"
        repo.plugins -> repo.rb.testRepo "Apply"
        repo.plugins -> repo.rb.nested "Apply"
        repo.plugins -> repo.rb.declared "Name their test sets with"
        repo.plugins -> repo.rb.constants "Take the values they share from"
        repo.plugins -> repo.rb.versions "Generate their version constants with"
        repo.mk -> repo.rb.mpp "Applies"
        repo.mk -> repo.rb.common "Its check module applies"
        repo.mk -> repo.rb.line "Applies"
        repo.mk -> repo.rb.sets "Applies"
        repo.mk -> repo.rb.nested "Applies"
        repo.mk -> repo.rb.publication "Applies"
        repo.mk -> repo.rb.testRepo "Applies"
        repo.th -> repo.plugins "Is built by the latest release of the JVM library plugin among"
        repo.th -> repo.rb.nested "Applies"
        repo.th -> repo.rb.declared "Names its test sets with"
        repo.at -> repo.plugins "Is built by the latest release of the JVM library plugin among"
        repo.at -> repo.rb.declared "Names its test sets with"
        repo.at -> repo.rb.nested "Applies"
        repo.cat -> repo.plugins "Its module is built by the latest release of"
        repo.cat -> repo.rb.testRepo "Its module applies"
        repo.cat -> repo.rb.declared "Its module names its test set with"
        repo.cat -> repo.rb.constants "Its module takes the values it shares from"
        repo.rb.sets -> repo.rb.setsExt "Creates the extension testSets of"
        repo.rb.declared -> repo.rb.setsExt "Takes the sets and what test runs from"
        repo.rb.testRepo -> repo.rb.defaults "Adds the repository and decides on signing with"
        repo.rb.nested -> repo.rb.lock "Registers and uses"
        repo.rb.nested -> repo.rb.setsExt "Takes the nested-build task names from"
        repo.rb.publication -> repo.rb.defaults "Applies the defaults of"
        repo.rb.common -> repo.rb.shared "Guards its compilation with"
        repo.rb.mpp -> repo.rb.constants "Takes its floor and Kotlin version from"
        repo.rb.publication -> repo.rb.constants "Takes its task and repository names from"
        repo.rb.root -> repo.rb.buildcat "Reads as buildLibs"
        repo.rb.publication -> central "Uploads the markers to"
        repo.plugins -> central "The latest release uploads the framework's modules to"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Repository build works with." {
            include *
            autoLayout lr
        }
        component repo.rb "Components" "Repository build as built." {
            include *
            autoLayout tb
        }
        dynamic repo.rb "ModuleBuild" "A plugin module is configured, tested and published to the test repository." {
            user -> repo.rb.root "Runs a task of the module"
            repo.rb.root -> repo.plugins "Configures the included module"
            repo.plugins -> repo.rb.plugin "Applies what no release gives, after the release's two plugins"
            repo.plugins -> repo.rb.testRepo "Applies the test repository"
            repo.rb.testRepo -> repo.rb.defaults "Empties the repository first and leaves the publication unsigned"
            repo.plugins -> repo.rb.declared "Names its test sets"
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
