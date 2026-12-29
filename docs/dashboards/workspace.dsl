// SpartanLabsBuildFramework — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). The repository build, the version catalog, the test harness, continuous integration, the base plugin, the JVM library plugin, the publishing plugin, the published-output checks, the markers, the acceptance tests and the project site are built. Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries: the repository's own build, the version catalog, the test harness, continuous integration, the base plugin, the JVM library plugin, the publishing plugin and its published-output checks, the markers, the acceptance tests and the project site are built." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Applies the framework to a JVM library, a Gradle plugin or a version catalog of the organization at one pinned version."
        central = softwareSystem "Maven Central" "Where the framework's modules are published." "External"
        mirror = softwareSystem "Google's mirror of Maven Central" "Where CI's builds and nested builds look for plugins and dependencies before Maven Central." "External"
        github = softwareSystem "GitHub" "Runs the workflows and serves the project site." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            rb = container "Repository build" "Configures this repository's own modules from one source of versions: the included, unpublished build-logic with its eight conventions, which build the markers and add what no release gives, the task that generates a plugin module's version constants, the guard of a check module's shared sources and the catalog helpers, and the root scripts, which take the framework's latest release from Maven Central to build the four modules it publishes, the test harness and the acceptance tests." "Included build · Gradle Kotlin DSL"
            cat = container "Version catalog" "The single source of every version the conventions use, and its publication: the catalog file, read as libs, and the module build-catalog, which publishes it as a Gradle version catalog with the framework's three plugins. Last released at 1.2.0." "Gradle version catalog · framework line" {
                file = component "Catalog file" "gradle/libs.versions.toml: the versions of the Kotlin JVM plugin, Dokka, detekt, the validator, the publishing plugin, the JUnit BOM, kotlin-test-junit5 and logback." "TOML" "Internal"
                module = component "Catalog module" "build-catalog: publishes the file as a Gradle version catalog, a .toml with no jar, with the framework's three plugins added at the framework's version under the aliases build-base, build-jvm-library and build-publishing; its tests pin the plugin entries and the alias set. Last released at 1.2.0." "Gradle version catalog · framework line" "Public"
            }
            base = container "Base plugin" "build-base, the plugin io.github.spartanlaboratories.build.base: the settings spartanBuild, a library's Java and Kotlin floors among them, the Java toolchain's default and detekt for a Kotlin module; the target seam, behind its opt-in marker, gives the plugins that bring a Kotlin target the named test sets and the test dependencies. Last released at 1.2.0." "Gradle plugin · framework line"
            jvm = container "JVM library plugin" "build-jvm-library, the plugin io.github.spartanlaboratories.build.jvm-library: applies the base plugin, java-library, the Kotlin JVM plugin and the binary-compatibility validator, hands the settings spartanBuild to the compilers and the validator, makes the Kotlin floor the default version of the standard library a library publishes, turns explicit API mode on and gives the test source set the named test sets through the base plugin's target seam. Last released at 1.2.0." "Gradle plugin · framework line"
            pub = container "Publishing plugin" "build-publishing, the plugin io.github.spartanlaboratories.build.publishing: applies the base plugin, Dokka and the base of the Maven publish plugin, adds the blocks repository, pom, apiDocs, checks and testFixtures to spartanBuild, and publishes a Kotlin/JVM library, a Gradle plugin module with a marker for each plugin or a version catalog, signed, to Maven Central, each with its POM, the first two with their sources and their API reference as the javadoc jar; check generates the POMs and the API reference, the block testFixtures keeps a module's test fixtures out of what it publishes or publishes them on purpose, and the plugin registers the published-output checks. Last released at 1.2.0." "Gradle plugin · framework line"
            chk = container "Published-output checks" "Fails a build whose published output breaks an organization rule: verifyJavaFloor, verifyKotlinFloor, verifyNoLoggingBackend, verifyReleasableMetadata, verifyTestFixturesPublication and the two umbrella-jar checks, each a scan with no Gradle type and a task around it, set in the block checks of spartanBuild and joined to check; the release-metadata check and, in a module with a jar, the test-fixtures check also run before every publication, and the first holds the entries of a version catalog too. Registered by the publishing plugin: that check in every module it publishes, the five of the jar and the test-fixtures check once the Kotlin JVM plugin is applied. Last released at 1.2.0." "Checks in build-publishing · framework line"
            mk = container "Markers" "Gives every library one @SupportedExtension, on a version line of its own: markers-core, a Kotlin Multiplatform library with one target, the JVM, with two publications, markers-core and markers-core-jvm, Java 11 bytecode that a Kotlin 2.2.0 compiler reads; and markers-core-commoncheck, unpublished, which compiles the shared sources for JavaScript. Released at 1.0.0." "Kotlin Multiplatform library · markers line"
            th = container "Test harness" "Lets a test describe a sample build, run it as a nested build through Gradle TestKit and read what it produced, the catalogs and published files among it, and build what a Markdown document shows; unpublished. Its tests also put build-logic's conventions under nested builds." "Kotlin/JVM test module · unpublished"
            at = container "Acceptance tests" "Proves the framework as a library, a Gradle plugin and a version catalog of the organization use it, from the files its modules publish: nested builds of sample modules, the library the README describes among them, that take the catalog and the plugins from file repositories, and tests that read the published files themselves; unpublished." "Kotlin/JVM test module · unpublished"
            ci = container "Continuous integration" "Runs the build, the API documentation job and the nested-build tests on every push and pull request to main." "GitHub Actions workflow"
            site = container "Project site" "Publishes the framework's landing page, with the aggregated API reference at /api/, on each push to main: the hand-written pages, and the workflow that renders, assembles and deploys them. Built, and live on GitHub Pages." "Static site · GitHub Actions workflow"
        }
        user -> repo.cat.module "Pins the framework's version through"
        user -> repo.jvm "Applies"
        user -> repo.pub "Applies"
        user -> repo.mk "Annotates its seams with"
        repo.jvm -> repo.base "Depends on (api) and applies"
        repo.pub -> repo.base "Depends on (api) and applies"
        repo.pub -> repo.chk "Registers, with the settings of its blocks checks and testFixtures"
        repo.base -> repo.cat.file "Takes its generated version constants from the catalog file"
        repo.rb -> repo.cat.file "Reads the catalog file as libs"
        repo.rb -> repo.th "Gives the nested-build tasks their lock, directories and timeout in"
        repo.cat.module -> repo.cat.file "Publishes the catalog file, with the three plugins added"
        repo.rb -> repo.cat.module "Configures, and imports the latest release of"
        repo.rb -> repo.base "Configures"
        repo.rb -> repo.jvm "Configures, and builds six modules with the latest release of"
        repo.rb -> repo.pub "Configures, and publishes four modules with the latest release of"
        repo.rb -> repo.mk "Configures"
        repo.rb -> repo.at "Gives the nested-build tasks their lock, directories and timeout in"
        repo.cat.module -> repo.th "Tests use"
        repo.base -> repo.th "Tests use"
        repo.jvm -> repo.th "Tests use"
        repo.pub -> repo.th "Tests use"
        repo.chk -> repo.th "Tests use"
        repo.mk -> repo.th "Tests use"
        repo.at -> repo.base "Tests, from its published files"
        repo.th -> repo.jvm "Is built by the latest release of"
        repo.at -> repo.jvm "Tests, from its published files, and is built by the latest release of"
        repo.at -> repo.pub "Tests, from its published files"
        repo.at -> repo.chk "Tests in a library's build"
        repo.at -> repo.cat.module "Imports the published catalog of"
        repo.at -> repo.th "Uses"
        repo.ci -> repo.rb "Runs the build, the API reference and the root set tasks of"
        repo.ci -> repo.th "Runs the nested-build test sets of"
        repo.ci -> repo.cat.module "Runs the build of"
        repo.ci -> repo.base "Runs the build, the API reference and the nested-build test sets of"
        repo.ci -> repo.jvm "Runs the build, the API reference and the nested-build test sets of"
        repo.ci -> repo.pub "Runs the build, the API reference and the nested-build test sets of"
        repo.ci -> repo.chk "Runs the build and the nested-build test sets of"
        repo.ci -> repo.mk "Runs the build, the API reference and the nested-build test sets of"
        repo.ci -> repo.at "Runs the build and the nested-build test sets of"
        repo.site -> repo.rb "Publishes the API reference aggregate of"
        repo.rb -> repo.site "Checks the pages and the workflow of"
        repo.ci -> repo.site "Runs the checks of"
        repo.pub -> central "Uploads a build's signed modules to, and releases them on"
        repo.rb -> repo.ci "Checks the workflow and tests the mirror's init script of"
        repo.ci -> mirror "Its builds resolve first from"
        repo.ci -> github "Runs on"
        repo.site -> github "Runs on, and is served by"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository: the repository build, the version catalog, the test harness, continuous integration, the base plugin, the JVM library plugin, the publishing plugin, the published-output checks, the markers, the acceptance tests and the project site, all built." {
            include *
            autoLayout lr
        }
        component repo.cat "Catalog" "The version catalog: its file, and the module that publishes it." {
            include *
            autoLayout lr
        }
        dynamic repo "LibraryBuild" "A library's build with the framework: the version catalog, the JVM library plugin, the base plugin, the publishing plugin and its checks, built." {
            user -> repo.cat "Pins the framework through the catalog"
            user -> repo.jvm "Applies the JVM library plugin"
            repo.jvm -> repo.base "Applies the base plugin"
            user -> repo.pub "Applies the publishing plugin"
            repo.pub -> repo.chk "Registers the checks and joins them to check"
            repo.pub -> central "Uploads and releases"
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
