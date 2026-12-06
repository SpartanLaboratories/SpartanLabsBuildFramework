// SpartanLabsBuildFramework — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at SpartanLabsBuildFramework docs/issue-1-jvm-build-framework 3cc91df (2026-12-06). Every system is planned: nothing is built yet. Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries, planned." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Applies the framework to a JVM library of the organization at one pinned version."
        central = softwareSystem "Maven Central" "Where the framework's modules are published." "External"
        github = softwareSystem "GitHub" "Runs the workflows and serves the project site." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            rb = container "Repository build" "Configures this repository's own modules from one source of versions, without the framework's plugins: the included, unpublished build-logic and the root scripts." "Included build · Gradle Kotlin DSL" "Planned"
            cat = container "Version catalog" "The single source of every version the conventions use, published as a Gradle version catalog with the framework's three plugins at the release version." "Gradle version catalog · framework line" "Planned"
            base = container "Base plugin" "Holds the settings that describe a library (spartanBuild) and applies the conventions that do not depend on the Kotlin target." "Gradle plugin · framework line" "Planned"
            jvm = container "JVM library plugin" "Makes a module a Kotlin/JVM library of the organization, on the base plugin." "Gradle plugin · framework line" "Planned"
            pub = container "Publishing plugin" "Publishes a library module to Maven Central with its API documentation, on the base plugin." "Gradle plugin · framework line" "Planned"
            chk = container "Published-output checks" "Fails a build whose published output breaks an organization rule; registered by the publishing plugin in its module." "Checks in build-publishing · framework line" "Planned"
            mk = container "Markers" "Gives every library one @SupportedExtension, on a version line of its own." "Kotlin Multiplatform library · markers line" "Planned"
            th = container "Test harness" "Lets a test describe a sample build, run it as a nested build and read what it produced; unpublished." "Kotlin/JVM test module · unpublished" "Planned"
            at = container "Acceptance tests" "Proves the framework as a library consumes it, from published files alone; unpublished." "Kotlin/JVM test module · unpublished" "Planned"
            ci = container "Continuous integration" "Runs the build, the API documentation job and the nested-build tests on every push and pull request to main." "GitHub Actions workflow" "Planned"
            site = container "Project site" "Publishes the landing page and the aggregated API reference at /api/." "Static site · GitHub Pages" "Planned"
        }
        user -> repo.cat "Pins the framework's version through (planned)"
        user -> repo.jvm "Applies (planned)"
        user -> repo.pub "Applies (planned)"
        user -> repo.mk "Annotates its seams with (planned)"
        repo.jvm -> repo.base "Depends on and applies (planned)"
        repo.pub -> repo.base "Depends on and applies (planned)"
        repo.pub -> repo.chk "Registers (planned)"
        repo.base -> repo.cat "Generates its constants from the catalog file (planned)"
        repo.rb -> repo.cat "Reads the catalog file as libs (planned)"
        repo.rb -> repo.base "Configures (planned)"
        repo.rb -> repo.mk "Configures (planned)"
        repo.base -> repo.th "Tests use (planned)"
        repo.mk -> repo.th "Tests use (planned)"
        repo.at -> repo.pub "Resolves the framework line from a file repository (planned)"
        repo.at -> repo.th "Uses (planned)"
        repo.ci -> repo.rb "Runs the build and the tests (planned)"
        repo.site -> repo.rb "Publishes the Dokka aggregate of (planned)"
        repo.pub -> central "Publishes a library's modules to (planned)"
        repo.ci -> github "Runs on (planned)"
        repo.site -> github "Is served by (planned)"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository, all planned." {
            include *
            autoLayout lr
        }
        dynamic repo "LibraryBuild" "A library's build with the framework, as planned." {
            user -> repo.jvm "Applies the JVM library plugin (planned)"
            repo.jvm -> repo.base "Applies the base plugin (planned)"
            user -> repo.pub "Applies the publishing plugin (planned)"
            repo.pub -> repo.chk "Registers the checks (planned)"
            repo.pub -> central "Publishes (planned)"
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
