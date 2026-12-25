// continuous-integration — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework fix/issue-46-testkit-maven-central-429 00c77a6 (2026-12-25). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        user = person "Contributor" "Opens a pull request to main, or runs the workflow by hand."
        github = softwareSystem "GitHub" "Starts the workflow, runs its jobs and holds the ruleset that requires them." "External"
        central = softwareSystem "Maven Central and the Gradle Plugin Portal" "Where the jobs' builds resolve what the mirror does not have." "External"
        mirror = softwareSystem "Google's mirror of Maven Central" "Where the jobs' builds and nested builds look first." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            ci = container "Continuous integration" "Runs the build, the API reference and the nested-build tests on every push and pull request to main." "GitHub Actions workflow" {
                // ---- the workflow ----
                workflow = component "CI workflow" "The triggers, the grouping that ends an older run of a pull request, and the read-only token." "ci.yml" "Public"
                // ---- the jobs ----
                build = component "Build (gradlew build)" "Builds every module and runs its checks, with build-logic's own tests." "job · 30 minutes" "Public"
                docs = component "API docs (Dokka)" "Renders the aggregated API reference, where a warning fails." "job · 30 minutes" "Public"
                sets = component "Nested builds (set)" "Runs one nested-build test set in each of its three jobs, in every module that declares it; two of them also run a set of build-logic, the checks of the project site." "matrix job · 60 minutes" "Public"
                tests = component "Plugin tests (TestKit)" "Starts no build: passes only when the job of every nested-build set did." "job · 5 minutes" "Public"
                // ---- their steps ----
                setup = component "Runner set-up" "Checkout without a stored token, a Temurin JDK 21 and Gradle's caching action." "steps of each Gradle job" "Internal"
                mirror = component "Mirror of Maven Central first" "An init script, copied into the job's two Gradle homes directly before its Gradle command: puts Google's mirror before Maven Central and the Plugin Portal in every build's settings." "Gradle init script · step of each Gradle job" "Internal"
                reports = component "Report upload" "Keeps the reports of a job that failed." "step of build and set jobs" "Internal"
            }
            rb = container "Repository build" "What the jobs run; its gating and integration sets hold the workflow's own tests." "Included build"
            th = container "Test harness" "Runs the nested builds of the sets' jobs." "Kotlin/JVM test module"
            modules = container "Framework modules" "The plugins, the checks, the catalog and the markers." "Gradle plugins and libraries"
            site = container "Project site" "The landing page and the API reference, published by a workflow of its own that no merge waits on." "Static site · GitHub Actions workflow"
        }
        user -> github "Pushes, or opens a pull request, to"
        github -> repo.ci.workflow "Starts"
        repo.ci.workflow -> repo.ci.build "Runs"
        repo.ci.workflow -> repo.ci.docs "Runs"
        repo.ci.workflow -> repo.ci.sets "Runs once for each set"
        repo.ci.workflow -> repo.ci.tests "Runs after the sets"
        repo.ci.tests -> repo.ci.sets "Reads the result of"
        repo.ci.build -> repo.ci.setup "Begins with"
        repo.ci.docs -> repo.ci.setup "Begins with"
        repo.ci.sets -> repo.ci.setup "Begins with"
        repo.ci.build -> repo.ci.mirror "Installs"
        repo.ci.docs -> repo.ci.mirror "Installs"
        repo.ci.sets -> repo.ci.mirror "Installs"
        repo.ci.build -> repo.ci.reports "Ends with, when it fails"
        repo.ci.sets -> repo.ci.reports "Ends with, when it fails"
        repo.ci.build -> repo.rb "Runs the root build and the checks of"
        repo.ci.docs -> repo.rb "Runs the API reference aggregate of"
        repo.ci.sets -> repo.th "Runs the nested-build sets of"
        repo.ci.sets -> repo.modules "Runs the nested-build sets of"
        repo.ci.build -> repo.modules "Builds and checks"
        repo.ci.build -> repo.site "Runs the link and workflow checks of"
        repo.ci.sets -> repo.site "Runs the assembly, accessibility and origin checks of"
        repo.rb -> repo.ci.workflow "Checks the names, the commands and the pins of"
        repo.rb -> repo.ci.mirror "Holds the statements of, and tests in nested builds"
        repo.modules -> repo.ci.mirror "The markers' consumer sample takes the mirror's address from"
        repo.ci.mirror -> mirror "Sends each build first to"
        repo.ci -> github "Reports each job's check to"
        repo.ci -> central "Its builds resolve from, for what the mirror does not have,"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Continuous integration works with." {
            include *
            autoLayout lr
        }
        component repo.ci "Components" "Continuous integration as built." {
            include *
            autoLayout tb
        }
        dynamic repo.ci "PullRequest" "A pull request to main is checked." {
            user -> github "Pushes a commit to a pull request"
            github -> repo.ci.workflow "Starts a run, and ends the older one"
            repo.ci.workflow -> repo.ci.build "Builds and checks"
            repo.ci.workflow -> repo.ci.docs "Renders the API reference"
            repo.ci.workflow -> repo.ci.sets "Runs each nested-build set"
            repo.ci.tests -> repo.ci.sets "Reads the sets' result"
            repo.ci -> github "Reports the required checks"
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
