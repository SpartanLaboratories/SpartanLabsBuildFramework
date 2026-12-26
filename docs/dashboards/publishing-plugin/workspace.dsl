// publishing-plugin — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework fix/issue-63-umbrella-missing-module-folder 99fd868 (2026-12-26). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Applies the plugin beside the JVM library plugin, and publishes the library."
        central = softwareSystem "Maven Central" "Validates and serves a library's releases." "External"
        github = softwareSystem "GitHub" "Holds a library's sources, which its API reference links to." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            pub = container "Publishing plugin" "Publishes a Kotlin/JVM library signed to Maven Central, with its sources, its POM and its API reference." "Gradle plugin · framework line" {
                // ---- the settings ----
                repository = component "RepositorySettings" "The block repository: the library's address on GitHub, and the branch, tag or commit its source links lead to." "abstract class" "Public"
                pom = component "PomSettings" "The block pom: the description, the name, the licence, the developer, the organization, and customize for the rest." "abstract class with three nested blocks' types" "Public"
                apiDocs = component "ApiDocsSettings" "The block apiDocs: the style sheets, their assets and the footer of the API reference." "abstract class" "Public"
                // ---- the publication ----
                id = component "Plugin id" "io.github.spartanlaboratories.build.publishing: what a library names to publish." "Gradle plugin id" "Public"
                plugin = component "BuildPublishingPlugin" "The entry: checks the framework version, applies three plugins, adds the four blocks and configures the rest around them." "internal class · Plugin of Project" "Internal"
                publication = component "Publication" "The publication maven: jar, sources jar, javadoc jar, POM, signatures, and the guard of an upload that must not be released." "internal functions" "Internal"
                supported = component "Module check" "Fails a module that is not a Kotlin/JVM library, or whose Kotlin plugin Dokka cannot see." "internal function" "Internal"
                // ---- the API reference ----
                docs = component "API reference" "Dokka with the library's theme, footer and Kotlin versions, failing on a warning and reporting what is undocumented." "internal functions" "Internal"
                links = component "GitHub addresses" "Reads the repository's address once for the POM's SCM entries and the source links." "internal type" "Internal"
            }
            base = container "Base plugin" "The settings spartanBuild, which this plugin adds its blocks to." "Gradle plugin"
            jvm = container "JVM library plugin" "Makes the library this plugin publishes; applied beside it, in either order." "Gradle plugin"
            chk = container "Published-output checks" "Check what the library publishes; in the same module." "Checks in build-publishing"
            rb = container "Repository build" "Builds, tests and publishes this module." "Included build"
            cat = container "Version catalog" "Names the plugin under the alias build-publishing." "Gradle version catalog"
            th = container "Test harness" "Runs this module's nested-build tests." "Kotlin/JVM test module"
        }
        user -> repo.pub.id "Applies"
        user -> repo.pub.repository "Sets"
        user -> repo.pub.pom "Sets"
        user -> repo.pub.apiDocs "Sets"
        repo.cat -> repo.pub.id "Names, at the framework's version"
        repo.rb -> repo.pub "Configures"
        repo.pub.id -> repo.pub.plugin "Is implemented by"
        repo.pub.plugin -> repo.base "Applies, and adds its blocks to the settings of"
        repo.pub.plugin -> repo.chk "Registers, with the settings of the block checks"
        repo.pub.plugin -> repo.pub.supported "Checks the module with, once its script has run"
        repo.pub.plugin -> repo.pub.publication "Configures"
        repo.pub.plugin -> repo.pub.docs "Configures"
        repo.pub.publication -> repo.pub.pom "Fills the POM from"
        repo.pub.publication -> repo.pub.links "Takes the SCM entries from"
        repo.pub.publication -> repo.pub.docs "Publishes as the javadoc jar"
        repo.pub.publication -> central "Uploads to, and releases on"
        repo.pub.links -> repo.pub.repository "Reads"
        repo.pub.docs -> repo.pub.apiDocs "Takes the theme and the footer from"
        repo.pub.docs -> repo.pub.links "Links the sources with"
        repo.pub.docs -> github "Links each declaration to its source on"
        repo.pub -> repo.th "Tests use"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Publishing plugin works with." {
            include *
            autoLayout lr
        }
        component repo.pub "Components" "Publishing plugin as built." {
            include *
            autoLayout tb
        }
        dynamic repo.pub "PublishALibrary" "A library is released to Maven Central." {
            user -> repo.pub.id "Applies the plugin and sets three values"
            repo.pub.id -> repo.pub.plugin "Runs its entry"
            repo.pub.plugin -> repo.pub.supported "Checks the module once its script has run"
            repo.pub.plugin -> repo.pub.publication "Makes the publication maven"
            repo.pub.publication -> repo.pub.docs "Packs the API reference as the javadoc jar"
            repo.pub.publication -> central "Uploads, validates and releases"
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
