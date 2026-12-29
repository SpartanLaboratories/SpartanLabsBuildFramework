// base-plugin — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Describes a library in the block spartanBuild of its build script."
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            base = container "Base plugin" "The conventions of a library that do not depend on its Kotlin target, and the settings every plugin of the framework reads." "Gradle plugin · framework line" {
                // ---- the settings ----
                ext = component "SpartanBuildExtension" "The extension spartanBuild: the Java floor and toolchain, the Kotlin release a library promises, the Kotlin versions it compiles at, the opt-in marker, and the blocks testSets and staticAnalysis." "abstract class · Gradle extension" "Public"
                sets = component "TestSetsSettings" "The block testSets: the package above every test set's, and the package between a set's and the library's own." "abstract class" "Public"
                analysis = component "StaticAnalysisSettings" "The block staticAnalysis: the library's own detekt configuration file." "abstract class" "Public"
                marker = component "SpartanBuildDsl" "The DSL marker of the settings blocks: a nested block cannot name a setting of an outer one by accident." "annotation" "Public"
                // ---- the target seam ----
                seam = component "Target seam" "registerTestSetTasks and addTestDependencies: what a plugin that brings a Kotlin target calls for the seven set tasks and the test dependencies." "extension functions · experimental" "Public"
                framework = component "SpartanBuildFramework" "The framework version of this build-base, which the other plugins compare with their own." "object · experimental" "Public"
                kotlinFloor = component "kotlinFloorRelease" "The Kotlin release the setting kotlinFloor names, or a failure that names the setting." "function · experimental" "Public"
                optin = component "ExperimentalSpartanBuildApi" "The opt-in marker of the framework's experimental API, most of it what the other plugins call: a use without it does not compile." "annotation" "Public"
                testset = component "TestSet" "The seven named test sets, their task names and the package pattern each selects." "internal enum" "Internal"
                // ---- what the plugin does ----
                plugin = component "BuildBasePlugin" "The plugin's entry: creates the extension, sets the defaults, and reacts to the Java and Kotlin plugins." "internal class · Plugin of Project" "Internal"
                detekt = component "Detekt convention" "Applies detekt and layers three configurations: detekt's own, the framework's, the library's." "internal function" "Internal"
                writer = component "WriteDetektBaselineConfig" "The task that writes the framework's detekt configuration into the build directory." "internal task type" "Internal"
                compilations = component "CompilationAnalysis" "Joins the detekt task that resolves types to check, for each JVM compilation." "internal object" "Internal"
            }
            jvm = container "JVM library plugin" "Brings the Kotlin JVM target and compiles the library by the settings." "Gradle plugin"
            pub = container "Publishing plugin" "Adds its blocks to spartanBuild and publishes the library." "Gradle plugin"
            rb = container "Repository build" "Builds, checks and publishes this module with the framework's latest release, and adds what no release gives it." "Included build"
            cat = container "Version catalog" "Holds the versions this module's constants are generated from." "Gradle version catalog"
            th = container "Test harness" "Runs this module's nested-build tests." "Kotlin/JVM test module"
        }
        user -> repo.base.ext "Sets the values of"
        repo.jvm -> repo.base.plugin "Applies"
        repo.jvm -> repo.base.ext "Reads the compiler settings of"
        repo.jvm -> repo.base.seam "Calls, with the test source set"
        repo.jvm -> repo.base.framework "Compares its version with"
        repo.pub -> repo.base.plugin "Applies"
        repo.pub -> repo.base.ext "Adds five blocks to"
        repo.pub -> repo.base.framework "Compares its version with"
        repo.jvm -> repo.base.kotlinFloor "Reads the floor with"
        repo.pub -> repo.base.kotlinFloor "Reads the floor its checks hold a module to with"
        repo.rb -> repo.base "Configures, and applies the latest release of"
        repo.base.plugin -> repo.base.ext "Creates, with its defaults"
        repo.base.plugin -> repo.base.detekt "Applies, once a Kotlin plugin is there"
        repo.base.plugin -> repo.base.compilations "Joins the analyses to check with"
        repo.base.ext -> repo.base.sets "Holds the block"
        repo.base.ext -> repo.base.analysis "Holds the block"
        repo.base.ext -> repo.base.marker "Is marked with"
        repo.base.detekt -> repo.base.writer "Registers"
        repo.base.detekt -> repo.base.analysis "Takes the library's file from"
        repo.base.seam -> repo.base.testset "Registers one task for each"
        repo.base.seam -> repo.base.sets "Reads the packages of"
        repo.base.seam -> repo.base.optin "Is marked with"
        repo.base.framework -> repo.base.optin "Is marked with"
        repo.base.kotlinFloor -> repo.base.optin "Is marked with"
        repo.base.plugin -> repo.base.kotlinFloor "Takes the language version's default from the floor with"
        repo.base -> repo.cat "Takes its generated version constants from the catalog file"
        repo.base -> repo.th "Tests use"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Base plugin works with." {
            include *
            autoLayout lr
        }
        component repo.base "Components" "Base plugin as built." {
            include *
            autoLayout tb
        }
        dynamic repo.base "ApplyInALibrary" "A library's module applies the JVM library plugin, which brings the base plugin." {
            repo.jvm -> repo.base.framework "Checks the version first"
            repo.jvm -> repo.base.plugin "Applies the base plugin"
            repo.base.plugin -> repo.base.ext "Creates spartanBuild with its defaults"
            repo.base.plugin -> repo.base.detekt "Brings detekt when the Kotlin plugin is applied"
            repo.jvm -> repo.base.seam "Asks for the test sets"
            user -> repo.base.ext "Sets the library's values"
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
