// published-output-checks — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Sets the block checks, and reads a failure's findings."
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            chk = container "Published-output checks" "Fails a build whose published output breaks an organization rule." "Checks in build-publishing · framework line" {
                // ---- the settings ----
                settings = component "ChecksSettings" "The block checks and its three blocks: loggingBackend, releaseMetadata and umbrellaJars." "abstract classes" "Public"
                // ---- the tasks ----
                register = component "Registration" "Registers the metadata check in a module of any kind, before every publication, and, once the Kotlin JVM plugin is applied, the five checks of the jar and the test-fixtures check, which every publication of a jar waits for too; and joins them to check." "internal functions" "Internal"
                outputs = component "PublishedOutputs" "What a module publishes, looked up only when a task needs it: the module metadata and the version of any kind, and a module with a jar's jar, class path, sources, sources jar and javadoc jar." "internal interfaces" "Internal"
                floorTask = component "verifyJavaFloor" "Holds the jar, the module metadata and the runtime class path to the Java floor." "cacheable task" "Internal"
                logTask = component "verifyNoLoggingBackend" "Finds a logging backend on the runtime class path." "cacheable task" "Internal"
                metaTask = component "verifyReleasableMetadata" "Checks the version, the pins, the snapshots and the release tag before every publication, and a version catalog's entries for snapshots." "cacheable task" "Internal"
                kotlinTask = component "verifyKotlinFloor" "Holds the jar, the module metadata and what a consumer compiles against to the Kotlin floor, while one is set." "cacheable task" "Internal"
                consumer = component "Consumer class path" "The configuration kotlinFloorClasspath, what a consumer compiles against through the module, and the records of its graph: the Kotlin standard libraries and who asks for them." "internal types" "Internal"
                fixturesTask = component "verifyTestFixturesPublication" "Fails when the module's publication does not do with its test fixtures what the setting says, before every publication; skipped while the setting is unset." "cacheable task" "Internal"
                fixturesOutputs = component "TestFixturesOutputs" "The jar of a module's test fixtures and the libraries they bring a consumer's tests, for the checks that read them while the module publishes them on purpose." "internal class" "Internal"
                jarTask = component "verifyUmbrellaSourcesJar and verifyUmbrellaJavadocJar" "Check that each listed module has a folder and that an umbrella's jars hold the modules' sources and pages." "two cacheable tasks" "Internal"
                results = component "Check results" "The report line of a pass and the failure of a finding, the same for every check." "internal functions" "Internal"
                // ---- the scans ----
                floorScan = component "JavaFloorScan" "Reads class files, the versioned ones the release loads among them, and module metadata against a Java release." "internal object" "Internal"
                logScan = component "LoggingBackendScan" "Knows a backend by its module or by the files slf4j looks for." "internal object" "Internal"
                metaScan = component "ReleasableMetadataScan" "Reads a module metadata file against a version, pins and a tag." "internal object" "Internal"
                catScan = component "ReleasableCatalogScan" "Finds each entry of a published version catalog that asks for a snapshot at a release version." "internal object" "Internal"
                catReader = component "CatalogReader" "Reads the versions of a catalog's published file line by line, in the forms Gradle writes, and fails on any other." "internal object" "Internal"
                kotlinScan = component "KotlinFloorScan" "Reads the metadata version of classes and module files, and the standard library the module metadata publishes." "internal object" "Internal"
                classFile = component "KotlinClassFile and KotlinLine" "Read what a Kotlin compiler states in a class of itself, and compare two versions by their major and minor number." "internal types" "Internal"
                fixturesScan = component "TestFixturesScan" "Tells which variants of a module metadata file are test fixtures, and which of them hold sources alone." "internal object" "Internal"
                jarScan = component "UmbrellaJarScan" "Compares a jar's entries with the modules' own source files, and finds the listed modules with no folder." "internal object" "Internal"
            }
            pub = container "Publishing plugin" "Adds the blocks checks and testFixtures to spartanBuild and registers these checks." "Gradle plugin"
            base = container "Base plugin" "Holds the Java floor and the Kotlin floor two of the checks read." "Gradle plugin"
            rb = container "Repository build" "Builds and tests the module these are in, and puts the framework's published modules under its latest release's checks." "Included build"
            th = container "Test harness" "Runs these checks in nested builds, in their tests." "Kotlin/JVM test module"
        }
        user -> repo.chk.settings "Sets"
        repo.pub -> repo.chk.register "Registers, with the settings of its blocks checks and testFixtures"
        repo.pub -> repo.chk.settings "Holds as the block checks"
        repo.rb -> repo.chk "Builds and tests, and runs the latest release of"
        repo.chk.register -> repo.chk.settings "Reads what is on from"
        repo.chk.register -> repo.chk.outputs "Gives the tasks their inputs from"
        repo.chk.register -> repo.chk.floorTask "Registers"
        repo.chk.register -> repo.chk.kotlinTask "Registers"
        repo.chk.register -> repo.chk.consumer "Registers"
        repo.chk.register -> repo.chk.logTask "Registers"
        repo.chk.register -> repo.chk.metaTask "Registers"
        repo.chk.register -> repo.chk.fixturesTask "Registers"
        repo.chk.register -> repo.chk.fixturesOutputs "Hands to three checks"
        repo.chk.register -> repo.chk.jarTask "Registers"
        repo.chk.floorTask -> repo.base "Takes the floor from"
        repo.chk.floorTask -> repo.chk.floorScan "Scans with"
        repo.chk.kotlinTask -> repo.base "Takes the floor from, and reads it with"
        repo.chk.kotlinTask -> repo.chk.consumer "Takes the jars and the graph from"
        repo.chk.kotlinTask -> repo.chk.kotlinScan "Scans with"
        repo.chk.kotlinScan -> repo.chk.classFile "Reads a class and compares its version with"
        repo.chk.logTask -> repo.chk.logScan "Scans with"
        repo.chk.metaTask -> repo.chk.metaScan "Scans with"
        repo.chk.metaTask -> repo.chk.catScan "Scans a version catalog with"
        repo.chk.catScan -> repo.chk.catReader "Reads the file with"
        repo.chk.fixturesTask -> repo.chk.fixturesScan "Scans with"
        repo.chk.floorTask -> repo.chk.fixturesOutputs "Reads published test fixtures from"
        repo.chk.kotlinTask -> repo.chk.fixturesOutputs "Reads published test fixtures from"
        repo.chk.logTask -> repo.chk.fixturesOutputs "Reads the libraries of published test fixtures from"
        repo.chk.fixturesOutputs -> repo.chk.consumer "Takes a class path and its graph from"
        repo.chk.jarTask -> repo.chk.jarScan "Scans with"
        repo.chk.floorTask -> repo.chk.results "Reports with"
        repo.chk.kotlinTask -> repo.chk.results "Reports with"
        repo.chk.logTask -> repo.chk.results "Reports with"
        repo.chk.metaTask -> repo.chk.results "Reports with"
        repo.chk.fixturesTask -> repo.chk.results "Reports with"
        repo.chk.jarTask -> repo.chk.results "Reports with"
        repo.chk -> repo.th "Tests use"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Published-output checks works with." {
            include *
            autoLayout lr
        }
        component repo.chk "Components" "Published-output checks as built." {
            include *
            autoLayout tb
        }
        dynamic repo.chk "BeforeAPublication" "The release-metadata check and, in a module with a jar, the test-fixtures check run before a module is published." {
            repo.pub -> repo.chk.register "Registers the checks while the module is configured"
            repo.chk.register -> repo.chk.metaTask "Makes every publish task wait for it"
            repo.chk.metaTask -> repo.chk.metaScan "Reads the module metadata"
            repo.chk.metaTask -> repo.chk.results "Writes the report line, or fails with the findings"
            repo.chk.register -> repo.chk.fixturesTask "Makes every publish task of a module with a jar wait for it"
            repo.chk.fixturesTask -> repo.chk.fixturesScan "Reads which variants are test fixtures"
            repo.chk.fixturesTask -> repo.chk.results "Writes the report line, or fails with the findings"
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
