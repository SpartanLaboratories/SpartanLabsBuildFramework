val reportedConfigurations: List<String> = (extra["resolutionReport.configurations"] as List<*>).map { it.toString() }

tasks.register("resolutionReport") {
    val outputDirectory = layout.buildDirectory.dir("reports/resolution")
    val reports: Map<String, Provider<List<String>>> = reportedConfigurations.associateWith { name ->
        val incoming = configurations.getByName(name).incoming
        // A breadth-first walk from the root along the selected dependencies. Each selected component is visited once,
        // so each of its variants is listed once.
        val variants = incoming.resolutionResult.rootComponent.map { root ->
            val seen = LinkedHashSet<ResolvedComponentResult>()
            val queue = ArrayDeque(listOf(root))
            while (queue.isNotEmpty()) {
                val next = queue.removeFirst()
                if (seen.add(next)) queue.addAll(next.dependencies.filterIsInstance<ResolvedDependencyResult>().map { it.selected })
            }
            seen.flatMap { component ->
                val source = if (component.id is ProjectComponentIdentifier) "project" else "module"
                val module = component.moduleVersion?.let { "${it.group}:${it.name}:${it.version}" }.orEmpty()
                component.variants.map { variant ->
                    val attributes = variant.attributes.keySet().sortedBy { it.name }
                        .joinToString(";") { key -> "${key.name}=${variant.attributes.getAttribute(key)}" }
                    val capabilities = variant.capabilities.joinToString(";") { "${it.group}:${it.name}:${it.version}" }
                    listOf("variant", source, module, variant.displayName, capabilities, attributes).joinToString("\t")
                }
            }
        }
        val files = incoming.artifacts.resolvedArtifacts.map { artifacts -> artifacts.map { "file\t${it.file.name}" }.sorted() }
        // One report per configuration: its variant lines, then its file lines.
        variants.zip(files) { v, f -> v + f }
    }
    // Each configuration's lines are a task input, so the report runs after the tasks that produce what it resolves.
    reports.forEach { (name, lines) -> inputs.property("lines-$name", lines) }
    outputs.dir(outputDirectory)
    doLast {
        val directory = outputDirectory.get().asFile.apply { mkdirs() }
        reports.forEach { (name, lines) -> directory.resolve("$name.tsv").writeText(lines.get().joinToString("\n") + "\n") }
    }
}
