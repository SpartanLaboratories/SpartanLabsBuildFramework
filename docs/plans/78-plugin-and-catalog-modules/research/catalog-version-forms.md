# The forms of a version in a published catalog, and how a check reads them

Read 2026-12-27. Trial builds ran on Gradle 9.7.1 and JDK 21. Source was compared at `v9.7.1`, `v9.9.4` (the latest
release), `v9.10.0-M3` and `master` at `992b192`.

## 1. Question

In which forms does Gradle write a version into a published catalog, and how does `verifyReleasableMetadata` read them?
An answer has to meet these requirements:

- At a release version, a `-SNAPSHOT` version in any entry fails the check: a version alias, a version written on a
  library or on a plugin, and each part of a rich version. A library with no version is no fault.
- A finding names the table and the alias. Nothing else is reported: no comment, alias, group, module or plugin id,
  rejected version or bundle.
- A form the check does not know makes it fail, and never passes unread.
- A Boolean setting of the consumer's build turns the rule off. It is on by default and reaches catalogs only. A
  library's release always fails on a snapshot dependency.
- The published POM of `build-publishing` gains no dependency, and no class internal to Gradle is used.

## 2. Bottom line

- **The forms are few and regular.** A plain version is a quoted string. A rich one is
  `{ strictly = "..", prefer = "..", require = "..", reject = [".."] }` or with `rejectAll = true`. A missing version is
  `""`. Code, `from(files(..))` and `from("g:n:v")` come out in the same forms.
- **Gradle escapes nothing.** A quote, backslash or line break in a value is written as it is, so a file can be invalid
  TOML, take more than one line for an entry, or read differently from its text.
- **Two forms hide a snapshot from a search for `-SNAPSHOT"`:** a TOML escape (`"1.0-\u0053NAPSHOT"`) and Gradle's
  shorthand (`"1.0-SNAPSHOT!!"`, which a consumer reads as `strictly` `1.0-SNAPSHOT`). Both were reproduced.
- **Use a small strict reader of the generated lines** (option a): whole-line patterns, any other line fails, a
  backslash inside a string does not match, and a plain string is split at `!!`.
- **The other options fail.** Gradle's `tomlj` is hidden from a plugin at compile time and at run time, and no public
  Gradle API hands out the catalog a project publishes. A parser of the plugin's own would add to the POM or need
  shading.
- **Name the switch `failOnCatalogSnapshots`**, a `Property<Boolean>` that is `true` by default.

## 3. Findings

### 3.1 The writer (Established consensus: source and trial builds; Gradle 9.7.1 to `master`)

`TomlWriter` ([v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/internal/TomlWriter.java))
writes the file. It is byte for byte the same at `v9.9.4` and on `master`, and its last commit is of 2023-12-11
([history](https://github.com/gradle/gradle/commits/master/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/internal/TomlWriter.java)).

- It writes only three comment lines, table headers, one `format.version` line, entries and blank lines. The catalog's
  `description` is not written.
- `versionString` writes a bare quoted `require` when `strictly`, `prefer` and `reject` are all empty, so no version at
  all is `""`. Otherwise it writes `{ .. }` with the parts present in the order `strictly`, `prefer`, `require`,
  `reject` or `rejectAll`. `require` is left out when `strictly` is set. A branch is not written.
- `quoted` puts a quote before and after the string and does nothing else.

The earlier account of the header, table order and `version.ref`, in
[section 3.4 of the catalog generation findings](../../1-jvm-build-framework/10-published-version-catalog/research/catalog-generation.md),
holds. Its "one entry per line" holds only while no value has a line break (3.3).

### 3.2 Every form, as a trial build wrote it (Observed; Gradle 9.7.1)

The script called, among others:

```kotlin
version("v-strict-prefer") { strictly("[1.0, 2.0["); prefer("1.5-SNAPSHOT") }
version("v-reject-plus") { require("1.0-SNAPSHOT"); reject("+") }
library("lib-none", "g", "e").withoutVersion()
library("lib-ref", "g", "a").versionRef("v_strict.prefer")
plugin("p-rich", "p.rich").version { require("1.0-SNAPSHOT"); prefer("1.0"); reject("0.9") }
bundle("bun", listOf("lib-ref", "lib_lit"))
bundle("bun-empty", listOf())
```

`[versions]`, one line per case:

| Call | Line written |
|---|---|
| `version(a, "1.0-SNAPSHOT")`; `require("1.3-SNAPSHOT")` | `v-plain = "1.0-SNAPSHOT"` |
| `strictly("1.1-SNAPSHOT")` | `v-strictly = { strictly = "1.1-SNAPSHOT" }` |
| `prefer("1.2-SNAPSHOT")` | `v-prefer = { prefer = "1.2-SNAPSHOT" }` |
| `reject("1.4-SNAPSHOT", "1.5")` | `v-reject = { reject = ["1.4-SNAPSHOT", "1.5"] }` |
| `rejectAll()` | `v-rejectall = { rejectAll = true }` |
| `strictly`, `prefer`, `reject` | `.. = { strictly = "[1.0, 2.0[", prefer = "1.5", reject = ["1.6"] }` |
| `require`, `prefer`, `reject` | `.. = { prefer = "1.5", require = "[1.0, 2.0[", reject = ["1.6", "1.7"] }` |
| `require`, `reject("+")` | `v-reject-plus = { require = "1.0-SNAPSHOT", rejectAll = true }` |
| `strictly`, then `rejectAll` | `v-strict-rejectall = { rejectAll = true }` |
| `rejectAll`, then `prefer` | `v-rejectall-prefer = { prefer = "1.0-SNAPSHOT" }` |
| `reject`, then `require` | `v-reject-then-require = "1.0"` |
| `"1.0!!1.1-SNAPSHOT"` | `v-bang = { strictly = "1.0", prefer = "1.1-SNAPSHOT" }` |
| `""`, an empty block, or `branch` alone | `v-empty = ""` |

`require`, `strictly`, `prefer` and `rejectAll` each clear what was rejected before them, which explains the three rows
where an earlier call leaves no trace.

The other tables:

```toml
[libraries]
lib-gav = {group = "g", name = "h", version = "2.0-SNAPSHOT" }
lib-none = {group = "g", name = "e", version = "" }
lib-ref = {group = "g", name = "a", version.ref = "v-strict-prefer" }
lib-rich = {group = "g", name = "c", version = { strictly = "[1.0, 2.0[", prefer = "1.5-SNAPSHOT", reject = ["1.6"] } }

[bundles]
bun = ["lib-ref", "lib-lit"]
bun-empty = []

[plugins]
p-empty = {id = "p.empty", version = "" }
p-ref = {id = "p.ref", version.ref = "v-plain" }
p-rich = {id = "p.rich", version = { prefer = "1.0", require = "1.0-SNAPSHOT", reject = ["0.9"] } }
```

- `withoutVersion()`, `version("")`, `{ module = "g:y" }` in a file and a plugin with no version all give
  `version = ""`.
- `from(files("in.toml"))` rewrote every source spelling (string notation, `module`, dotted `u.version`, comments, a
  multi-line string) to the forms above.
- `from("g:code:1-SNAPSHOT")`, a published catalog plus one added library, wrote the same forms again. It turned
  `{ require = .., rejectAll = true }` into `{ rejectAll = true }`.
- An empty version **alias** is written but cannot be consumed: the import fails with
  `Version for 'v-empty' must not be empty`. An empty version on a library or a plugin is read back.

### 3.3 Strings: no escaping (Established consensus: source and trial builds; Gradle 9.7.1)

| Value given | Written | Consequence |
|---|---|---|
| `é中😀` | the same, UTF-8 | none |
| `1.0"-SNAPSHOT` | `"1.0"-SNAPSHOT"` | invalid TOML |
| `1.0\b-SNAPSHOT` | `"1.0\b-SNAPSHOT"` | a consumer decodes `\b` |
| `1.0`, line feed, `-SNAPSHOT` | two lines | invalid TOML |
| `1"`, line feed, `hidden = "2` | two valid entries | the file holds an entry the script never declared |
| group `g"x`, plugin id with a line feed | raw | the same for every string |

So an entry can take more than one line, and only through a line break inside a value. A basic string in TOML may hold
neither a quote, a backslash nor a control character unescaped, and any character may be written as `\uXXXX` or
`\UXXXXXXXX` ([TOML 1.0.0](https://github.com/toml-lang/toml/blob/1.0.0/toml.md#string)).

### 3.4 A snapshot that the text does not show (Observed; Gradle 9.7.1)

- **Escape.** `version("aa", "1.0-\\u0053NAPSHOT")` published `aa = "1.0-\u0053NAPSHOT"`. A consuming build that
  imported it got `aa = "1.0-SNAPSHOT"`. Of Gradle's open-source releases, 8.14.7 and 9.9.1 onwards reject `\u`; so do
  some that only subscribers get, 9.7.3 among them
  ([advisory](https://github.com/gradle/gradle/security/advisories/GHSA-3cfg-jpcr-gfp3)). 9.7.1 does not. Their check
  names `\u` and `*/`, not `\U` (Established consensus for `\u`; that `\U` passes is read from the source, not run).
- **Shorthand.** `require("1.0-SNAPSHOT!!")` inside a block published `aa = "1.0-SNAPSHOT!!"`, and
  `require("2.0-SNAPSHOT!!2.1")` on a library published `version = "2.0-SNAPSHOT!!2.1"`. The consuming build got
  `{ strictly = "1.0-SNAPSHOT" }` and `{ strictly = "2.0-SNAPSHOT", prefer = "2.1" }`.
  `TomlCatalogFileParser` splits every plain string at `!!`, fails on one that begins with it, and takes the parts of
  a rich table as they are
  ([v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/internal/catalog/parser/TomlCatalogFileParser.java)).

### 3.5 Parsers and models a plugin can reach (Observed; Gradle 9.7.1)

A trial plugin in an included build tried to load classes and to compile against `tomlj`.

| What | Result |
|---|---|
| `org.tomlj.Toml`, at run time and at compile time | hidden; `package org.tomlj does not exist` |
| `groovy.toml.TomlSlurper` | absent |
| `groovy.json.JsonSlurper` | visible |
| `VersionCatalogsExtension` in the catalog's project | present, `getCatalogNames()` is empty |
| `CatalogPluginExtension` | only `versionCatalog(Action)` and `configureExplicitAlias` |
| `VersionCatalogBuilder` | declares entries; no method returns them |

`VersionCatalogsExtension` lists the catalogs a build consumes, not the one a project publishes
([source](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/VersionCatalogsExtension.java)).
The model behind `generateCatalogAsToml` is `DefaultVersionCatalog`, an internal class. Option d is closed.

### 3.6 Later Gradle releases (Established consensus: source and release documents; 9.9.4, `master`)

- The latest release is 9.9.4 ([version service](https://services.gradle.org/versions/current)). The writer is
  unchanged, and `TomlCatalogFileParser.CURRENT_VERSION` is `"1.1"` there and on `master`.
- From 9.9.0, a plugin version with `strictly`, `prefer` or `reject` is deprecated, and it becomes an error in Gradle 10
  ([upgrade guide](https://docs.gradle.org/9.9.4/userguide/upgrading_version_9.html#version_catalog_plugin_non_required_versions));
  `master` already fails it. A plugin's `version.ref` to such a version counts too. The reader still has to accept the
  rich form on a plugin for earlier releases.
- `master` also refuses `/`, `\` and control characters in a version that a library or plugin uses
  (`validateEntry` in
  [DefaultVersionCatalogBuilder](https://github.com/gradle/gradle/blob/992b192517026bf1986e916823109c25fc98118e/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/catalog/DefaultVersionCatalogBuilder.java)).
  A quote is still allowed.
- Searches of Gradle's tracker for `TomlWriter`, for open `format.version` issues and for open pull requests on the
  generated catalog found nothing that changes the writer or the format.

## 4. How comparable projects do it

### 4.1 Reading Gradle's generated catalog

Gradle's own test of the writer compares models after re-parsing with its internal parser
([TomlWriterTest](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/integTest/groovy/org/gradle/api/plugins/catalog/internal/TomlWriterTest.groovy)),
which a plugin cannot do. This repository's
[CatalogToml](../../../../test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/CatalogToml.kt) reads by
lines and refuses a rich version, so it is not the reader for this check.

### 4.2 The setting that allows snapshot dependencies (Common practice; each at the version named)

| Tool | Setting | Type and default | What the default does |
|---|---|---|---|
| [gradle-release 4.0.0](https://github.com/researchgate/gradle-release/blob/4.0.0/src/main/groovy/net/researchgate/release/ReleaseExtension.groovy) | `failOnSnapshotDependencies`; `ignoredSnapshotDependencies` | `Property<Boolean>`, `true`; list | fails |
| [axion-release 1.21.5](https://github.com/allegro/axion-release-plugin/blob/v1.21.5/src/main/java/pl/allegro/tech/build/axion/release/domain/ChecksConfig.java) | `checks.snapshotDependencies`; `-Prelease.disableSnapshotsCheck` | `Property<Boolean>`, `true` | fails |
| [Maven Release 3.3.1](https://maven.apache.org/maven-release/maven-release-plugin/prepare-mojo.html) | `allowTimestampedSnapshots` (property `ignoreSnapshots`) | `boolean`, `false` | fails |
| [Maven Enforcer 3.8.0](https://maven.apache.org/enforcer/enforcer-rules/requireReleaseDeps.html) `requireReleaseDeps` | no switch: the rule is listed or not; `excludes`, `onlyWhenRelease` | `false` for `onlyWhenRelease` | fails |
| [nebula publishing 24.1.0](https://github.com/nebula-plugins/nebula-publishing-plugin/blob/v24.1.0/src/main/groovy/nebula/plugin/publishing/verification/PublishVerificationExtension.groovy) | `nebulaPublishVerification.ignore(..)`, `ignoreGroup(..)` | per dependency | fails |
| [sbt-release 1.6.0](https://github.com/sbt/sbt-release/blob/v1.6.0/README.md) | a prompt | answer defaults to no | stops |

Every one refuses by default. The Gradle plugins name a Boolean positively, with `true` meaning the check runs.
`ReleaseCheck` of `nebula.release` itself has no dependency check.

## 5. Pitfalls and regrets

- **A search for `-SNAPSHOT"`** (option b) misses both cases of 3.4, needs to know the table to name it, would take a
  `version.ref` to an alias ending in `-SNAPSHOT` for a version, and lets a new form pass unread.
- **A tolerant parser** would read a new form and skip it. A parser-based check is only as strict as its walk over the
  parsed tables, which must reject every unknown key and type itself.
- **Rejected versions look like versions.** They must be removed by their full form, `reject = [".."]`: a range such as
  `[1.0, 2.0[` puts brackets inside the strings, so cutting at the next `]` is wrong.
- **The existing metadata scan reads library variants only.** A catalog's one variant has the category `platform`, so
  the scan as it stands would report "no library variant to check" for every catalog.
- **A strict reader can stop a release** when Gradle changes a line. That is the intended failure; the switch is the way
  out, which is why switched off the file should not be read at all.
- **Gradle's own values can be unusable.** The check is about snapshots. It does not prove the file is valid for a
  consumer: an empty version alias passes it and fails at import.

## 6. Recommendation for this repo

Write option a: a pure object beside
[ReleasableMetadataScan](../../../../build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt),
with no Gradle type, that returns `Result`. It is the only option that needs no dependency and no internal class and
that fails on what it does not know. A shaded TOML parser is the second choice: it would survive a change of layout, but
adds a shading step and a parser with its runtime to the plugin's jar for a format of five line shapes.

The shape below read every file of the trial builds, and the published catalogs of Ktor 3.6.2, Micronaut Platform
5.2.10 and Kotlin Wrappers 2026.12.0 with no unknown line. It failed on each file with a backslash or a quote in a
string. It ran as script code in a trial build, not as a module of this repository.

```kotlin
internal data class CatalogVersion(val table: String, val alias: String, val version: String)

internal object CatalogReader {
    // A string as Gradle writes it, unescaped. One that TOML would read differently from its text does not match.
    private const val TEXT = """"[^"\\\u0000-\u001F\u007F]*""""
    private const val LIST = """\[$TEXT(?:, $TEXT)*]"""
    private const val PART = """(?:(?:strictly|prefer|require) = $TEXT|reject = $LIST|rejectAll = true)"""
    private const val VERSION = """(?<version>$TEXT|\{ $PART(?:, $PART)* })"""
    private const val ALIAS = """(?<alias>[A-Za-z0-9-]+)"""
    private const val TAIL = """(?:version\.ref = $TEXT|version = $VERSION) }"""
    private const val METADATA = "metadata"

    private val LINES = mapOf(
        METADATA to Regex("""format\.version = "1\.1""""),
        "versions" to Regex("""$ALIAS = $VERSION"""),
        "libraries" to Regex("""$ALIAS = \{group = $TEXT, name = $TEXT, $TAIL"""),
        "bundles" to Regex("""[A-Za-z0-9-]+ = \[(?:$TEXT(?:, $TEXT)*)?]"""),
        "plugins" to Regex("""$ALIAS = \{id = $TEXT, $TAIL"""),
    )
    private val REJECTED = Regex("""reject = $LIST""")
    private val QUOTED = Regex(""""([^"]*)"""")

    fun read(text: String): Result<List<CatalogVersion>> = runCatching {
        var table: String? = null
        var formatSeen = false
        val versions = text.split('\n').flatMapIndexed { index, line ->
            fun unknown(): Nothing = throw IllegalArgumentException("line ${index + 1}: unknown form: $line")
            when {
                line.isEmpty() || line.startsWith("#") -> emptyList()
                line.startsWith("[") -> {
                    table = LINES.keys.firstOrNull { line == "[$it]" } ?: unknown()
                    emptyList()
                }
                else -> {
                    val name = table ?: unknown()
                    val match = LINES.getValue(name).matchEntire(line) ?: unknown()
                    if (name == METADATA) formatSeen = true
                    if (name == METADATA || name == "bundles") emptyList() else versionsOf(name, match)
                }
            }
        }
        require(formatSeen) { "no format.version under [metadata]" }
        versions
    }

    private fun versionsOf(table: String, match: MatchResult): List<CatalogVersion> {
        val written = match.groups["version"]?.value ?: return emptyList()
        val alias = requireNotNull(match.groups["alias"]).value
        val asked = QUOTED.findAll(written.replace(REJECTED, "")).map { it.groupValues[1] }
        // A consumer reads a plain string a!!b as strictly a, prefer b; a rich version's parts it takes as written.
        val parts = if (written.startsWith("{")) asked else asked.flatMap { it.split("!!").asSequence() }
        return parts.distinct().map { CatalogVersion(table, alias, it) }.toList()
    }
}
```

- **Accepts:** `\n` line ends, empty lines, `#` lines, the five headers, `format.version = "1.1"`, and one whole-line
  pattern per table.
- **Reports:** at a release, each `version` that ends in `-SNAPSHOT`, as the metadata scan means it, for example
  `[libraries] lib-lit asks for 1.0-SNAPSHOT, a snapshot, for the release 1.0`. A `version.ref` is not followed: its
  target is reported under `[versions]`.
- **Fails on:** any other line, an unknown table or format version, a missing format line, and a string with a quote,
  backslash or control character. The failure gives the line number and the line. A later Gradle that writes another
  form therefore stops the check with that line, and passes nothing unread.
- **Input:** the output of `generateCatalogAsToml`, taken through the task's name, never through its internal class.
- **Switch:** `checks { releaseMetadata { failOnCatalogSnapshots.set(false) } }`, a
  `public abstract val failOnCatalogSnapshots: Property<Boolean>` on `ReleaseMetadataSettings`, default `true`.
  `failOn..` follows gradle-release and Dokka's `failOnWarning`, `Catalog` says what it reaches, and `true` means the
  check runs, as with `loggingBackend.enabled`. `allowCatalogSnapshots` would invert the default.
  `failOnSnapshots` would read as if it reached a library's dependencies too. Its documentation should say that a
  library's release always fails on a snapshot dependency. Switched off, leave the catalog file unread.

## 7. Load-bearing claims

1. **Versions are written plain or as a table.** `if (rejectedVersions.isEmpty() && strictVersion.isEmpty() &&
   preferredVersion.isEmpty()) {` `// typical shortcut case, "foo='1.2'"`
   ([TomlWriter.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/internal/TomlWriter.java), v9.7.1).
2. **Nothing is escaped, also at the latest release.** `return "\"" + string + "\"";`
   ([TomlWriter.java](https://github.com/gradle/gradle/blob/v9.9.4/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/internal/TomlWriter.java), v9.9.4).
3. **The format version is unchanged.** `public static final String CURRENT_VERSION = "1.1";`
   ([TomlCatalogFileParser.java](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/core/src/main/java/org/gradle/api/internal/catalog/parser/TomlCatalogFileParser.java), v9.9.4).
4. **The latest release.** `"version" : "9.9.4",`
   ([version service](https://services.gradle.org/versions/current), read 2026-12-27).
5. **A plain string is split at `!!`.** `int idx = version.indexOf("!!");`
   ([StrictVersionParser.java](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/internal/catalog/parser/StrictVersionParser.java), v9.7.1),
   called from `parseVersion`: `StrictVersionParser.RichVersion richVersion = strictVersionParser.parse(require);`
   ([TomlCatalogFileParser.java](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/internal/catalog/parser/TomlCatalogFileParser.java), v9.7.1).
6. **TOML decodes escapes.** "Any Unicode character may be escaped with the `\uXXXX` or `\UXXXXXXXX` forms."
   ([TOML 1.0.0](https://github.com/toml-lang/toml/blob/1.0.0/toml.md#string)). TOML 1.1.0 adds `\xHH`, which begins
   with a backslash too.
7. **Later releases reject some sequences only.** "Gradle now rejects version catalog entries that contain `*/` or
   `\u`." ([GHSA-3cfg-jpcr-gfp3](https://github.com/gradle/gradle/security/advisories/GHSA-3cfg-jpcr-gfp3), also
   [OSV](https://osv.dev/vulnerability/GRADLE-2026-0008); published 2026-11-10). It is patched in the open-source
   releases 8.14.7 and 9.9.1, and for subscribers in 7.6.8, 9.2.3, 9.3.3, 9.4.3, 9.5.3, 9.6.3, 9.7.3 and 9.8.3.
8. **Rich plugin versions are on the way out.** "Declaring a plugin version in a version catalog with constraints other
   than a required version is now deprecated and will become an error in Gradle 10."
   ([upgrade guide](https://docs.gradle.org/9.9.4/userguide/upgrading_version_9.html#version_catalog_plugin_non_required_versions), 9.9.4).
9. **The extension is write-only.** `void versionCatalog(Action<? super VersionCatalogBuilder> spec);`
   ([CatalogPluginExtension.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/CatalogPluginExtension.java), v9.7.1).
10. **gradle-release's switch and default.**
    `final Property<Boolean> failOnSnapshotDependencies = project.objects.property(Boolean.class).convention(true)`
    ([ReleaseExtension.groovy](https://github.com/researchgate/gradle-release/blob/4.0.0/src/main/groovy/net/researchgate/release/ReleaseExtension.groovy), 4.0.0).
11. **axion-release's.** `getSnapshotDependencies().convention(true);`
    ([ChecksConfig.java](https://github.com/allegro/axion-release-plugin/blob/v1.21.5/src/main/java/pl/allegro/tech/build/axion/release/domain/ChecksConfig.java), 1.21.5).
12. **Maven Release's.** "Whether to allow timestamped SNAPSHOT dependencies. Default is to fail when finding any
    SNAPSHOT." ([prepare goal](https://maven.apache.org/maven-release/maven-release-plugin/prepare-mojo.html), 3.3.1).

## 8. Gaps

- **Only Gradle 9.7.1 was run.** For later releases the writer is compared by source, not by a build.
- **The advisory page** was read through a page-to-text reader, and its two quoted sentences match the OSV record.
- **The tracker search** covered issue and pull request pages by a few queries. A planned change under other words
  would not have been found.
- **The shorthand in a library's module metadata** was not tried here. A later trial shows that Gradle splits it there,
  so that the metadata scan reads it ([`README.md`](README.md#tried-beside-the-findings)).
- **An empty catalog** (header and metadata only) gives the reader no versions. Whether the check passes it, as it
  would with the shape above, or calls it nothing to check, as the library rule does, is open.
- **What the switch turns off** could be read two ways: the findings only, or the reading as well. The recommendation
  takes the second, so that a change of form cannot stop a release for a rule the build has switched off.
- **The size of a shaded parser** was not measured. `org.tomlj:tomlj` 2.2.0 is 687 KB and depends on
  `antlr4-runtime` and `jsr305`.
