// version-catalog — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Imports the catalog in a library's settings and applies the framework's plugins by alias."
        central = softwareSystem "Maven Central" "Where the catalog is published." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            cat = container "Version catalog" "The single source of every version the conventions use, and its publication." "Gradle version catalog · framework line" {
                // ---- the catalog file ----
                file = component "Catalog file" "gradle/libs.versions.toml: seven versions, five plugins and three libraries." "TOML" "Public"
                // ---- the module ----
                module = component "Catalog module" "build-catalog: imports the file, adds the framework's three plugins at the build's version and publishes the result." "Gradle version-catalog module" "Internal"
                // ---- the published catalog ----
                published = component "Published catalog" "The .toml a library imports: the file's entries and the three plugins, under alias names that are part of the framework's surface." "Maven artifact, toml packaging" "Public"
                // ---- the module ----
                guard = component "Alias and entry tests" "Compare the generated catalog, its POM and its metadata with the file and the plugin modules, and pin every alias name." "gating tests" "Internal"
            }
            rb = container "Repository build" "Reads the file as libs, imports the framework's latest release as spartan and publishes the module with it." "Included build"
            base = container "Base plugin" "Generates its version constants from the file; published under the alias build-base." "Gradle plugin"
            jvm = container "JVM library plugin" "Published under the alias build-jvm-library." "Gradle plugin"
            pub = container "Publishing plugin" "Published under the alias build-publishing." "Gradle plugin"
            th = container "Test harness" "Gives the module's tests the repository's files and a catalog reader." "Kotlin/JVM test module"
            at = container "Acceptance tests" "Import the published catalog in a library and read its files." "Kotlin/JVM test module"
        }
        user -> repo.cat.published "Pins the framework's version through"
        repo.rb -> repo.cat.file "Reads the catalog file as libs"
        repo.rb -> repo.cat.module "Checks and publishes, with the framework's latest release,"
        repo.rb -> repo.cat.published "Imports the latest release of, as spartan"
        repo.base -> repo.cat.file "Takes its generated version constants from the catalog file"
        repo.cat.module -> repo.cat.file "Imports"
        repo.cat.module -> repo.cat.published "Generates and publishes"
        repo.cat.module -> central "Publishes the catalog to"
        repo.cat.module -> repo.base "Names the plugin id of"
        repo.cat.module -> repo.jvm "Names the plugin id of"
        repo.cat.module -> repo.pub "Names the plugin id of"
        repo.cat.guard -> repo.cat.file "Reads"
        repo.cat.guard -> repo.cat.published "Checks, as generated"
        repo.cat.guard -> repo.th "Uses"
        repo.at -> repo.cat.published "Imports by its coordinates, and reads"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Version catalog works with." {
            include *
            autoLayout lr
        }
        component repo.cat "Components" "Version catalog as built." {
            include *
            autoLayout tb
        }
        dynamic repo.cat "PublishTheCatalog" "A change of the file reaches the published catalog." {
            repo.rb -> repo.cat.file "Reads the changed file as libs"
            repo.cat.module -> repo.cat.file "Imports the file and adds the three plugins"
            repo.cat.module -> repo.cat.published "Generates the catalog, its POM and its metadata"
            repo.cat.guard -> repo.cat.published "Compares it with the file and the pinned aliases"
            user -> repo.cat.published "Imports the released catalog"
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
