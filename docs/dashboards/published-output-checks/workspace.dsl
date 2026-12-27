// published-output-checks — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-78-plugin-and-catalog-modules c73a36b (2026-12-27). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Sets the block checks, and reads a failure's findings."
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            chk = container "Published-output checks" "Fails a build whose published output breaks an organization rule." "Checks in build-publishing · framework line" {
                // ---- the settings ----
                settings = component "ChecksSettings" "The block checks and its three blocks: loggingBackend, releaseMetadata and umbrellaJars." "abstract classes" "Public"
                // ---- the tasks ----
                register = component "Registration" "Registers the metadata check in a module of any kind, before every publication, and the four checks of the jar once the Kotlin JVM plugin is applied, and joins them to check." "internal functions" "Internal"
                outputs = component "PublishedOutputs" "What a module publishes, looked up only when a task needs it: the module metadata and the version of any kind, and a module with a jar's jar, class path, sources, sources jar and javadoc jar." "internal interfaces" "Internal"
                floorTask = component "verifyJavaFloor" "Holds the jar, the module metadata and the runtime class path to the Java floor." "cacheable task" "Internal"
                logTask = component "verifyNoLoggingBackend" "Finds a logging backend on the runtime class path." "cacheable task" "Internal"
                metaTask = component "verifyReleasableMetadata" "Checks the version, the pins, the snapshots and the release tag before every publication, and a version catalog's entries for snapshots." "cacheable task" "Internal"
                jarTask = component "verifyUmbrellaSourcesJar and verifyUmbrellaJavadocJar" "Check that each listed module has a folder and that an umbrella's jars hold the modules' sources and pages." "two cacheable tasks" "Internal"
                results = component "Check results" "The report line of a pass and the failure of a finding, the same for every check." "internal functions" "Internal"
                // ---- the scans ----
                floorScan = component "JavaFloorScan" "Reads class files, the versioned ones the release loads among them, and module metadata against a Java release." "internal object" "Internal"
                logScan = component "LoggingBackendScan" "Knows a backend by its module or by the files slf4j looks for." "internal object" "Internal"
                metaScan = component "ReleasableMetadataScan" "Reads a module metadata file against a version, pins and a tag." "internal object" "Internal"
                catScan = component "ReleasableCatalogScan" "Finds each entry of a published version catalog that asks for a snapshot at a release version." "internal object" "Internal"
                catReader = component "CatalogReader" "Reads the versions of a catalog's published file line by line, in the forms Gradle writes, and fails on any other." "internal object" "Internal"
                jarScan = component "UmbrellaJarScan" "Compares a jar's entries with the modules' own source files, and finds the listed modules with no folder." "internal object" "Internal"
            }
            pub = container "Publishing plugin" "Adds the block checks to spartanBuild and registers these checks." "Gradle plugin"
            base = container "Base plugin" "Holds the Java floor the first check reads." "Gradle plugin"
            rb = container "Repository build" "Builds, tests and publishes the module these are in." "Included build"
            th = container "Test harness" "Runs these checks in nested builds, in their tests." "Kotlin/JVM test module"
        }
        user -> repo.chk.settings "Sets"
        repo.pub -> repo.chk.register "Registers, with the settings of its block checks"
        repo.pub -> repo.chk.settings "Holds as the block checks"
        repo.rb -> repo.chk "Builds and tests"
        repo.chk.register -> repo.chk.settings "Reads what is on from"
        repo.chk.register -> repo.chk.outputs "Gives the tasks their inputs from"
        repo.chk.register -> repo.chk.floorTask "Registers"
        repo.chk.register -> repo.chk.logTask "Registers"
        repo.chk.register -> repo.chk.metaTask "Registers"
        repo.chk.register -> repo.chk.jarTask "Registers"
        repo.chk.floorTask -> repo.base "Takes the floor from"
        repo.chk.floorTask -> repo.chk.floorScan "Scans with"
        repo.chk.logTask -> repo.chk.logScan "Scans with"
        repo.chk.metaTask -> repo.chk.metaScan "Scans with"
        repo.chk.metaTask -> repo.chk.catScan "Scans a version catalog with"
        repo.chk.catScan -> repo.chk.catReader "Reads the file with"
        repo.chk.jarTask -> repo.chk.jarScan "Scans with"
        repo.chk.floorTask -> repo.chk.results "Reports with"
        repo.chk.logTask -> repo.chk.results "Reports with"
        repo.chk.metaTask -> repo.chk.results "Reports with"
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
        dynamic repo.chk "BeforeAPublication" "The release-metadata check runs before a module is published." {
            repo.pub -> repo.chk.register "Registers the checks while the module is configured"
            repo.chk.register -> repo.chk.metaTask "Makes every publish task wait for it"
            repo.chk.metaTask -> repo.chk.metaScan "Reads the module metadata"
            repo.chk.metaTask -> repo.chk.results "Writes the report line, or fails with the findings"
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
