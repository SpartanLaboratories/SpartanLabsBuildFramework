// markers — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-79-self-publication 27f9e06 (2026-12-29). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Library author" "Puts the annotation on a library's seams."
        reader = person "Library consumer" "Compiles against a library whose public API carries the annotation."
        central = softwareSystem "Maven Central" "Where both publications are served from." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            mk = container "Markers" "Gives every library one @SupportedExtension, on a version line of its own." "Kotlin Multiplatform library · markers line" {
                // ---- the shared sources ----
                annotation = component "SupportedExtension" "Marks an extension point consumers may implement or call: it changes incompatibly only in a major release and needs no opt-in." "annotation class" "Public"
                // ---- the publications ----
                root = component "markers-core" "The root publication: module metadata that sends a Gradle build to the JVM variants, and a POM with one dependency, the JVM artifact." "Maven publication" "Public"
                jvm = component "markers-core-jvm" "The JVM publication: the Java 11 classes, with kotlin-stdlib 2.3.0 as their one dependency." "Maven publication" "Public"
                // ---- the proofs ----
                common = component "markers-core-commoncheck" "Compiles the shared sources for JavaScript, so they stay free of JVM-only API; runs and publishes nothing." "unpublished check module" "Internal"
                consumers = component "Consumer proof" "Two Kotlin 2.2.0 modules in one nested build compile against the published files, one by the metadata and one by the POMs alone; on CI they ask the workflow's mirror of Maven Central first." "end-to-end test" "Internal"
                files = component "Published-file test" "Reads the files both publications wrote, their checksums, sources, API pages and POM entries; it starts no build." "end-to-end test" "Internal"
            }
            rb = container "Repository build" "Configures both modules, the only ones no release of the framework builds: the version line, the floors, the publications and the test repository." "Included build"
            th = container "Test harness" "Runs the consumer proof and reads what it resolved." "Kotlin/JVM test module"
        }
        user -> repo.mk.annotation "Annotates its seams with"
        reader -> repo.mk.jvm "Compiles against, through a library's api dependency"
        repo.rb -> repo.mk "Configures"
        repo.mk.root -> repo.mk.jvm "Sends a consumer to"
        repo.mk.jvm -> repo.mk.annotation "Holds the classes of"
        repo.mk.common -> repo.mk.annotation "Compiles for JavaScript"
        repo.mk.consumers -> repo.mk.root "Resolves, from the test repository"
        repo.mk.consumers -> repo.th "Runs its nested build with"
        repo.mk.files -> repo.mk.root "Reads the files of"
        repo.mk.files -> repo.mk.jvm "Reads the files of"
        repo.mk.files -> repo.th "Reads jars and POMs with"
        repo.mk.root -> central "Is published to"
        repo.mk.jvm -> central "Is published to"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Markers works with." {
            include *
            autoLayout lr
        }
        component repo.mk "Components" "Markers as built." {
            include *
            autoLayout tb
        }
        dynamic repo.mk "ConsumerResolution" "A library depends on the markers and its consumer compiles." {
            user -> repo.mk.annotation "Marks a seam"
            repo.mk.root -> repo.mk.jvm "Points the build to the JVM artifact"
            repo.mk.jvm -> repo.mk.annotation "Brings the annotation's class"
            reader -> repo.mk.jvm "Finds it on the compile class path"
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
