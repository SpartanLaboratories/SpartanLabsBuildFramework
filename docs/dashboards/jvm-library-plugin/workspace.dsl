// jvm-library-plugin — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Applies the plugin to a Kotlin/JVM module."
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            jvm = container "JVM library plugin" "Makes a module a Kotlin/JVM library of the organization, from the settings spartanBuild." "Gradle plugin · framework line" {
                // ---- the plugin ----
                id = component "Plugin id" "io.github.spartanlaboratories.build.jvm-library: all a library names of this module." "Gradle plugin id" "Public"
                plugin = component "BuildJvmLibraryPlugin" "The entry: checks the framework version, applies four plugins in order, explains the validator's failure under isolated projects and configures them from the settings." "internal class · Plugin of Project" "Internal"
                explain = component "Validator failure message" "Says why the validator cannot be applied to a project that has projects below it with isolated projects, and the ways out; gives any other failure back as it is." "internal function" "Internal"
                // ---- the value checks ----
                version = component "Framework version check" "Fails when the build-base beside this module is of another framework version, naming both." "internal function" "Internal"
                values = component "Setting values" "Turns the Java floor, the Kotlin versions and the marker's name into the tools' own values, or a failure that names the setting." "internal functions" "Internal"
                // ---- what it configures ----
                compilers = component "Compiler configuration" "Explicit API mode, the Kotlin versions, the bytecode level and the Java API limit of each compile task, which fails on a Kotlin floor that is no release." "part of the plugin" "Internal"
                stdlib = component "Published standard library" "Makes the Kotlin floor the version of the standard library the library publishes, unless the script states one." "internal functions" "Internal"
                api = component "API check configuration" "Leaves what carries the library's opt-in marker out of the API dump." "part of the plugin" "Internal"
                tests = component "Test set wiring" "Gives the base plugin's target seam the test source set and its configurations." "part of the plugin" "Internal"
            }
            base = container "Base plugin" "The settings spartanBuild, detekt and the target seam." "Gradle plugin"
            pub = container "Publishing plugin" "Publishes a library this plugin has made; applied beside it, in either order." "Gradle plugin"
            rb = container "Repository build" "Builds, checks and publishes this module with the framework's latest release, and adds what no release gives it." "Included build"
            cat = container "Version catalog" "Names the plugin under the alias build-jvm-library." "Gradle version catalog"
            th = container "Test harness" "Runs this module's nested-build tests; the latest release of the plugin builds it." "Kotlin/JVM test module"
            at = container "Acceptance tests" "Test this module from its published files; the latest release of the plugin builds them." "Kotlin/JVM test module"
        }
        user -> repo.jvm.id "Applies"
        repo.cat -> repo.jvm.id "Names, at the framework's version"
        repo.rb -> repo.jvm "Configures"
        repo.rb -> repo.jvm.id "Applies the latest release of, to the modules of the framework's line"
        repo.jvm.id -> repo.jvm.plugin "Is implemented by"
        repo.jvm.plugin -> repo.jvm.version "Checks first"
        repo.jvm.plugin -> repo.jvm.explain "Explains the validator's failure with"
        repo.jvm.plugin -> repo.base "Depends on (api) and applies"
        repo.jvm.plugin -> repo.jvm.compilers "Sets up"
        repo.jvm.plugin -> repo.jvm.stdlib "Sets up"
        repo.jvm.plugin -> repo.jvm.api "Sets up"
        repo.jvm.plugin -> repo.jvm.tests "Sets up"
        repo.jvm.version -> repo.base "Reads the framework version of"
        repo.jvm.compilers -> repo.jvm.values "Checks the floor and the versions with"
        repo.jvm.compilers -> repo.base "Reads the settings of"
        repo.jvm.stdlib -> repo.base "Reads the Kotlin floor of"
        repo.jvm.api -> repo.jvm.values "Checks the marker's name with"
        repo.jvm.tests -> repo.base "Calls the target seam of"
        repo.jvm -> repo.th "Tests use"
        repo.th -> repo.jvm.id "Applies the latest release of"
        repo.at -> repo.jvm.id "Tests, from its published files, and applies the latest release of"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems JVM library plugin works with." {
            include *
            autoLayout lr
        }
        component repo.jvm "Components" "JVM library plugin as built." {
            include *
            autoLayout tb
        }
        dynamic repo.jvm "ApplyToAModule" "A module applies the plugin and compiles." {
            user -> repo.jvm.id "Applies the plugin"
            repo.jvm.id -> repo.jvm.plugin "Runs its entry"
            repo.jvm.plugin -> repo.jvm.version "Checks the framework version"
            repo.jvm.plugin -> repo.base "Applies the base plugin, then Kotlin and the validator"
            repo.jvm.plugin -> repo.jvm.compilers "Hands the settings to the compilers"
            repo.jvm.compilers -> repo.jvm.values "Checks a value when a task needs it"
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
