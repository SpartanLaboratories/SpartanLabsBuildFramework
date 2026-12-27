// project-site — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanLabsBuildFramework feat/issue-78-plugin-and-catalog-modules c73a36b (2026-12-27). Code is authoritative on any conflict.
workspace "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {

    !identifiers hierarchical

    model {
        visitor = person "Visitor" "Reads about the framework and its API reference in a browser."
        user = person "Contributor" "Merges to main, or starts the publication by hand."
        github = softwareSystem "GitHub" "Starts the workflow, runs its jobs and holds the setting that lets it publish." "External"
        pages = softwareSystem "GitHub Pages" "Serves the published site over HTTPS." "External"
        central = softwareSystem "Maven Central and the Gradle Plugin Portal" "Where the build of the API reference resolves from." "External"
        repo = softwareSystem "SpartanLabsBuildFramework" "The organization's build logic for JVM libraries." {
            site = container "Project site" "Publishes the landing page, with the aggregated API reference at /api/, on each push to main." "Static site · GitHub Actions workflow" {
                // ---- the workflow ----
                workflow = component "Pages workflow" "The triggers, the queue of runs and the read-only token." "pages.yml" "Public"
                build = component "Build site" "Renders the API reference, assembles the site and uploads it." "job · 30 minutes" "Public"
                assembly = component "Assembly script" "Puts the pages, the brand files and the API reference together, and fails when the reference lacks pages." "bash · step of Build site" "Internal"
                deploy = component "Deploy to GitHub Pages" "Publishes what Build site uploaded; the one job that may." "job · 15 minutes" "Public"
                // ---- the pages ----
                landing = component "Landing page" "The modules, the build's status and the way to the API reference." "index.html" "Public"
                notfound = component "Not-found page" "What an address with no page shows, with links by absolute path." "404.html" "Public"
                assets = component "Assets" "The stylesheet, the script for the theme and the menu, and the icon." "CSS, JavaScript and SVG" "Internal"
                crawl = component "Crawler files" "The addresses a search engine may read." "robots.txt and sitemap.xml" "Public"
                // ---- the checks ----
                checks = component "The site's checks" "Six test classes in build-logic: the links, the workflow, the assembly, accessibility and origins." "Kotlin tests" "Internal"
            }
            rb = container "Repository build" "Renders the API reference and runs the site's checks." "Included build and root scripts"
            ci = container "Continuous integration" "Runs the site's checks for every pull request." "GitHub Actions workflow"
            modules = container "Framework modules" "The plugins, the checks, the catalog and the markers." "Gradle plugins and libraries"
        }
        user -> github "Pushes to main, or starts the publication on"
        github -> repo.site.workflow "Starts"
        repo.site.workflow -> repo.site.build "Runs"
        repo.site.workflow -> repo.site.deploy "Runs after Build site"
        repo.site.build -> repo.rb "Runs the API reference aggregate of"
        repo.site.build -> repo.site.assembly "Runs"
        repo.site.build -> github "Uploads the site to"
        repo.site.assembly -> repo.site.landing "Copies"
        repo.site.assembly -> repo.site.notfound "Copies"
        repo.site.assembly -> repo.site.assets "Copies"
        repo.site.assembly -> repo.site.crawl "Copies"
        repo.site.deploy -> pages "Publishes the site to"
        repo.site.landing -> repo.site.assets "Loads"
        repo.site.notfound -> repo.site.assets "Loads the stylesheet of"
        repo.site.landing -> repo.modules "Describes and links the API reference of"
        repo.site.checks -> repo.site.landing "Checks the links and the access of"
        repo.site.checks -> repo.site.notfound "Checks the links and the access of"
        repo.site.checks -> repo.site.workflow "Checks the text of"
        repo.site.checks -> repo.site.assembly "Runs a copy of"
        repo.rb -> repo.site.checks "Compiles and runs"
        repo.ci -> repo.rb "Runs the root build and the test sets of"
        repo.ci -> repo.site.checks "Runs, in its build and set jobs"
        repo.rb -> repo.modules "Renders the API reference of"
        repo.rb -> central "Resolves from"
        visitor -> pages "Opens the site on"
    }

    views {
        systemContext repo "Context" "SpartanLabsBuildFramework and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems Project site works with." {
            include *
            autoLayout lr
        }
        component repo.site "Components" "Project site as built." {
            include *
            autoLayout tb
        }
        dynamic repo.site "Publication" "A push to main publishes the site." {
            user -> github "Pushes to main"
            github -> repo.site.workflow "Starts a run"
            repo.site.workflow -> repo.site.build "Runs"
            repo.site.build -> repo.rb "Renders the API reference"
            repo.site.build -> repo.site.assembly "Assembles the site"
            repo.site.build -> github "Uploads the site"
            repo.site.workflow -> repo.site.deploy "Runs, once Build site has passed"
            repo.site.deploy -> pages "Publishes the site"
            visitor -> pages "Opens the site"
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
