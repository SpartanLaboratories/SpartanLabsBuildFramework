val reportedConfigurations: List<String> = (extra["resolutionReport.configurations"] as List<*>).map { it.toString() }

tasks.register("resolutionReport") {
    val outputDirectory = layout.buildDirectory.dir("reports/resolution")
    val reports: Map<String, Provider<List<String>>> = reportedConfigurations.associateWith { name ->
        val incoming = configurations.getByName(name).incoming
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
        variants.zip(files) { v, f -> v + f }
    }
    reports.forEach { (name, lines) -> inputs.property("lines-$name", lines) }
    outputs.dir(outputDirectory)
    doLast {
        val directory = outputDirectory.get().asFile.apply { mkdirs() }
        reports.forEach { (name, lines) -> directory.resolve("$name.tsv").writeText(lines.get().joinToString("\n") + "\n") }
    }
}
