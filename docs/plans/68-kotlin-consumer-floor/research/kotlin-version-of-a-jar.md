# What in a jar tells which Kotlin compiler can read it, and how a check reads it

**Question.** Which parts of a jar or a folder of classes decide whether a Kotlin/JVM compiler of a given release reads
it, and how does a Gradle task read them? An answer must let nothing pass that a compiler of the promised release
refuses, report nothing a JVM compiler never tests, compare by major and minor version (one line stricter than the
compiler), fail on what it cannot read, work on classes newer than the JVM it runs on, add no POM dependency unless a
reader without one is unsafe, and have a known cost.

Applies to Kotlin 2.2.0 to 2.5.0 (2.5.0, released 2 December 2026, is the newest listed on
[kotlinlang.org](https://kotlinlang.org/docs/releases.html)).

## Bottom line

- **Read both places.** A compiler refuses a module file of every jar on its class path, used or not, and a class only
  when source code uses it. Each can exceed the other: published libraries compiled at language version 2.0 hold 2.0.0
  in their classes and **1.9.9999** in their module file, so module files alone understate them.
- **The rule.** A compiler of release X at language version Y reads up to `max(X+1, Y)`, or `max(X, Y)` for metadata
  with the strict flag; only major and minor count. A release compiler also refuses a class flagged pre-release,
  whatever its version.
- **Which entries.** `@kotlin.Metadata` (exactly `Lkotlin/Metadata;`) of kind class, file facade or multifile part,
  outside `META-INF/`; and the head of `META-INF/*.kotlin_module`. Synthetic classes and multifile facades are not
  version-tested, so they are no findings.
- **Reader.** A small one in the publishing plugin, after the one in the test harness. No candidate dependency avoids
  it safely: `kotlin-metadata-jvm` parses no class file, and ASM rejects class files newer than it knows.
- **Cost.** Every class of `kotlin-stdlib` takes about 0.05-0.13 s, of a 59 MB jar with 26,424 classes about 1.4 s;
  module files alone take milliseconds. Affordable in a cacheable task.

## Findings

The comparison and the module-file reader work the same at `v2.2.0`, where
[`MetadataVersion`](https://github.com/JetBrains/kotlin/blob/v2.2.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt)
differs only in the constant `INSTANCE`. "Trial" means small libraries built with the 2.5.0 compiler (2.4.0 and 2.2.0
for language versions 2.0 and 1.9), their jars recombined where needed, compiled against with a 2.2.0 compiler.

### 1. The rule

| # | Finding | Tier, source |
|---|---|---|
| 1.1 | The limit is `max(X+1, Y)`: X the compiler's release, Y its language version. With strict semantics it is `max(X, Y)`. Lowering `-language-version` never lowers it below X+1 | established: [`MetadataVersion`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt) |
| 1.2 | Only major and minor are compared. Major 0 and version 1.0 are always refused | established: same, `isCompatibleInternal` |
| 1.3 | Strict flag: bit 3 (8) of the annotation's `xi`, bit 0 of the module file's flags. Set by `-Xgenerate-strict-metadata-version` | established: [`ReadKotlinClassHeaderAnnotationVisitor`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/deserialization.common.jvm/src/org/jetbrains/kotlin/load/kotlin/header/ReadKotlinClassHeaderAnnotationVisitor.java), [`ModuleMapping`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/metadata.jvm/src/org/jetbrains/kotlin/metadata/jvm/deserialization/ModuleMapping.kt) |
| 1.4 | Pre-release flag: bit 1 (2) of `xi`. A release compiler hides such a class at any version. The module file has no such flag | established: [`Metadata` KDoc](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/jvm/runtime/kotlin/Metadata.kt), [`JvmClassFileBasedSymbolProvider`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/fir-jvm/src/org/jetbrains/kotlin/fir/java/deserialization/JvmClassFileBasedSymbolProvider.kt) |
| 1.5 | `-Xskip-metadata-version-check` skips the version test and the pre-release test; `-Xskip-prerelease-check` skips the latter. Both are the consumer's choice and promise nothing | established: [compiler arguments](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/arguments/src/org/jetbrains/kotlin/arguments/description/CommonCompilerArguments.kt); `CommonCompilerArgumentsConfigurator` in `kotlin-compiler-2.5.0-sources.jar` |

### 2. The two places

| # | Finding | Tier, source |
|---|---|---|
| 2.1 | Module files: the compiler loads each direct child of `META-INF/` ending in `kotlin_module`, from every class path root, and an incompatible one is an error even if nothing of the jar is used | [`JvmPackagePartProvider.addRoots`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/cli/cli-base/src/org/jetbrains/kotlin/cli/jvm/compiler/JvmPackagePartProvider.kt); trial |
| 2.2 | Classes: the annotation is judged when source code uses the declaration ("class X was compiled with an incompatible version"). A jar of 2.4 classes without a module file passed a 2.2.0 consumer that used none of them, and failed one that did | trial, consumer 2.2.0 |
| 2.3 | Kinds read for declarations: class (1), file facade (2), multifile part (5). Synthetic (3) and multifile facade (4) give the compiler no declarations. Unknown kinds are treated as non-Kotlin | [`JvmClassFileBasedSymbolProvider`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/fir-jvm/src/org/jetbrains/kotlin/fir/java/deserialization/JvmClassFileBasedSymbolProvider.kt) (K2), [`DeserializedDescriptorResolver`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/descriptors.jvm/src/org/jetbrains/kotlin/load/kotlin/DeserializedDescriptorResolver.kt) (the older front end), `Metadata` KDoc |
| 2.4 | Module file head: big-endian `int32` count `n`, `n` `int32` version numbers, then `int32` flags when the version is 1.4 or newer; protobuf follows. A count below 0 or above 1024, or a file too short for the numbers, is "corrupted" and the compiler **silently** drops it | `ModuleMapping.readVersionNumber`, `loadModuleMapping` |
| 2.5 | At language version 2.0 the classes hold 2.0.0 and the module file 1.9.9999, on purpose. Seen in `kotlin-logging-jvm` 8.0.7 and `kotlinx-html-jvm` 0.12.0 | [`ClassFileFactory`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/backend/src/org/jetbrains/kotlin/codegen/ClassFileFactory.kt); trial; jar files |
| 2.6 | One jar can mix versions: `kotlin-metadata-jvm` 2.5.0 holds classes at 2.5 and 2.2; `kotlin-reflect` 2.3.0 holds module files at 2.3.0, 2.2.0 and 1.9.9999 | observed in the jars |
| 2.7 | Compiler output carries a module file even for a module of one class and no top-level declaration. Of 127 published jars holding Kotlin, none had annotated classes without a module file or the reverse. Shrinking, excluding or merging resources can still remove or overwrite one; then each place misses what the other holds | trial (2.5.0); observed; the last sentence is inference |

### 3. When the metadata version is not the language version

| # | Finding | Tier, source |
|---|---|---|
| 3.1 | Normally class metadata equals the language version (markers research [F7](../../1-jvm-build-framework/research/markers-multiplatform-publication.md)). Compilers before 1.4 wrote 1.1.x | [`JvmMetadataVersion` KDoc](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/kotlinx-metadata/jvm/src/kotlin/metadata/jvm/JvmMetadataVersion.kt) |
| 3.2 | `-Xmetadata-version` overrides it, in classes and module file alike. `2.1.0` gave 2.1.0; `2` gave the one-element `[2]`, which a 2.2.0 consumer read; `2.1.0.7` gave four elements | trial, 2.5.0 |
| 3.3 | An absent `mv` makes the class a Java class to the compiler. An empty `mv` compares as compatible | `ReadKotlinClassHeaderAnnotationVisitor.createHeader`; `BinaryVersion` (missing numbers are -1) |
| 3.4 | An experimental language version (2.6 on compiler 2.5.0) sets the pre-release flag (`xi` 50 in place of 48), and a 2.2.0 consumer reports both the version and the pre-release error | trial |
| 3.5 | Every annotated class of `kotlin-stdlib` 2.2.0, 2.3.0, 2.4.0 and 2.5.0 holds that release (926, 934, 946, 989 classes), 2.4.21 holds 2.4.0 (951), 44 classes in each have no annotation, and the three module files match. None is flagged strict or pre-release | observed in the jars |

### 4. Entries a JVM compiler never reads, or reads without the test

| Entry | What happens | Tier |
|---|---|---|
| `META-INF/versions/<n>/*.class` | Not read. With a 2.2 class at the root and a 2.5 copy under `versions/17` of a `Multi-Release` jar, a 2.2.0 consumer compiled; with the copy alone, the class was unresolved | trial (JDK 21) |
| Synthetic classes (kind 3) | No version test, even on the inliner's path: a 2.2.0 consumer inlined a function whose anonymous-object class was 2.5 | trial |
| Nested jars | Not class path roots, so neither their classes nor their module files are reached | inference from 2.1 |
| A relocated copy of the annotation | Another descriptor, so the class is a Java class | `JvmAnnotationNames.METADATA_FQ_NAME` |
| `*.kotlin_builtins` | Versioned by its own `BuiltInsBinaryVersion` (1.0.7), unrelated to releases | [`BuiltInsBinaryVersion`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/metadata/src/org/jetbrains/kotlin/metadata/builtins/BuiltInsBinaryVersion.kt) |
| `*.kotlin_metadata`, klib entries | For metadata and non-JVM compilations | one source's reading; not tried |

A synthetic class above the line is not a finding. Ordinary compiler output gives it the same version as its module's
other classes, so it changes no verdict there; in a mixed jar it would be a false one.

## How comparable projects do it

| Project | What it reads | How |
|---|---|---|
| [Tapmoc](https://github.com/GradleUp/tapmoc) 0.5.0 | module files only; no annotation | `KotlinModuleMetadata.read(bytes)` of `kotlin-metadata-jvm`, on entries matching `META-INF/.*\.kotlin_module`: [`tapmocCheckKotlinMetadataVersions`](https://github.com/GradleUp/tapmoc/blob/v0.5.0/tapmoc-tasks/src/main/kotlin/com/gradleup/tapmoc/task/checkKotlinMetadataVersions.kt) |
| Binary-compatibility validator 0.18.2 | class annotations, for visibility, not versions | ASM for the class, then `KotlinClassMetadata.readLenient`: [`KotlinMetadataVisibilities`](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/api/KotlinMetadataVisibilities.kt) |
| Kotlin Gradle plugin ABI validation (`abi-tools` 2.5.0) | the same | [`KotlinMetadataVisibilities`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/abi-validation/abi-tools/src/main/kotlin/org/jetbrains/kotlin/abi/tools/impl/jvm/KotlinMetadataVisibilities.kt) |

Tapmoc's verdict differs from what is needed here in four ways, all from its source:

- It allows the target's minor plus one (`supportedMinor += 1`, with 1.9 mapped to 2.0), the compiler's own limit, not
  the promised line.
- It sees no class, so a jar without a module file, or one whose classes are above its module file, passes.
- Its `read` is the strict one, so a module file two or more lines above the bundled library should throw from the
  library rather than produce Tapmoc's message (inference; not tried).
- Its [documentation](https://gradleup.com/tapmoc/) says `checkDependencies()` covers the standard library; in 0.5.0
  [`TapmocExtensionImpl.checkDependencies`](https://github.com/GradleUp/tapmoc/blob/v0.5.0/tapmoc-gradle-plugin/src/main/kotlin/com/gradleup/tapmoc/internal/TapmocExtensionImpl.kt)
  calls the class-file and metadata checks only.

Its class-file check skips `META-INF/versions` entries, and its findings name the file, the entry, the found and the
expected version, plus how to investigate (`./gradlew dependencies`).

### The candidate readers

| Reader | Parses class files | Assessment |
|---|---|---|
| Own, about 140 lines (the harness's `ClassFileMetadata`) | yes | No dependency, no class-file version limit. Parsed all 41,659 classes of three jars |
| ASM 9.11.1 | yes | `ClassReader` throws above the newest version it knows (`V28`), so a plugin release would gate each new JDK. About 124 KB (9.6), and one version per build-script class path |
| `kotlin-metadata-jvm` 2.5.0 | **no** | Takes a `Metadata` instance, or module-file bytes. Module reading is `@UnstableMetadataApi`; strict reading throws above its own release plus one; 918 KB. Still needs a class-file reader |
| The compiler in a worker | yes | The consumer's own verdict on module files, but silent on unused classes (2.2), so it needs probe sources naming every declaration, a resolved compiler of about 60 MB, and message parsing |

The harness reader as the base of a published check:

- Sound: reads UTF-8 constants as the format defines them, gives `long` and `double` two pool slots, skips members and
  unknown attributes by length, and fails on a wrong magic number, an unknown tag, an unknown element kind or a short
  file.
- Missing: it returns `mv` alone (no `xi`, no `k`); it includes `META-INF/versions/`; it reads jars but no folders and
  no module files; an out-of-range constant-pool index for an attribute name is passed over silently.
- Fit: it lives in the unpublished test harness, which a published plugin cannot depend on. Keeping it separate also
  leaves the tests an oracle that does not share the check's code.

### Cost

One thread, JDK 21, a 4-core Linux machine with other load; the harness reader compiled unchanged with Kotlin 2.5.0.
"First" is the first pass in a fresh JVM, "warm" the median of nine later ones.

| Jar | Size | Classes (annotated) | All classes, first / warm | Module files, first / warm |
|---|---|---|---|---|
| `kotlin-stdlib` 2.5.0 | 1.9 MB | 1,033 (989) | 125 / 52 ms | 20 / 0.4 ms (3 files) |
| `kotlin-gradle-plugin` 2.5.0 | 30 MB | 14,202 (8,683) | 962 / 629 ms | 64 / 3.4 ms (9) |
| `kotlin-compiler-embeddable` 2.5.0 | 59 MB | 26,424 (18,011) | 1,423 / 1,286 ms | 50 / 6.5 ms (145) |

## Pitfalls and regrets

- **The module file of language version 2.0 says 1.9.** The compiler team's workaround for old compilers that
  misread the 2.0 form ([`ClassFileFactory`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/backend/src/org/jetbrains/kotlin/codegen/ClassFileFactory.kt)).
- **`@CompileClasspath` hides module files.** It ignores changes to resources, so the task would stay up to date while a
  module file changed. Use `@Classpath`.
- **One finding per class floods.** A standard library above the line has about a thousand, and the repository's
  failure lists 20. Report one line per jar and version, naming an entry and counting the rest.
- **The compiler's "expected version" is not the limit.** Its module-file error says "expected version is 2.2.0" while
  2.3 passes. A finding here should name the floor.
- **Corrupt module files pass the compiler silently** (2.4). The check must treat them as unreadable.
- **A custom reader meets a new class-file format** only through a new constant-pool tag, which cannot be skipped
  because its length depends on the tag. Failing on it is right; the fix is one line. New attributes are skipped safely.
- **`check` is stricter than compilers** by design: a 2.4 jar under a floor of 2.3 compiles for a 2.3.x consumer today
  and still fails. The message should say so, or it reads as a false alarm.

## Recommendation for this repository

Write the reader in `build-publishing`, beside `JavaFloorScan`, and add no dependency. Read **both** the class
annotations and the module files.

Per jar or folder:

1. Each `*.class` outside `META-INF/`: find `Lkotlin/Metadata;` in the class's `RuntimeVisibleAnnotations`; take `k`
   (absent: 1), `mv` and `xi` (absent: 0). Judge kinds 1, 2 and 5 that have an `mv`.
2. Each `META-INF/<name>.kotlin_module`, one level only: read count and version; nothing after it is needed, since the
   strict flag does not change a comparison against the floor.
3. A finding when `(major, minor)` is above the floor's, or when a judged class has `xi and 2 != 0`. A missing minor
   counts as 0 and an empty `mv` passes, as for the compiler. 1.9.9999 compares as 1.9; its classes carry the 2.0.
4. A failure, never a pass, for a `.class` that does not parse or a module file whose head is short or has an impossible
   count.

```kotlin
/** A metadata version's first two numbers, all a compiler compares. */
internal data class KotlinLine(val major: Int, val minor: Int) : Comparable<KotlinLine> {
    override fun compareTo(other: KotlinLine): Int = compareValuesBy(this, other, KotlinLine::major, KotlinLine::minor)
    override fun toString(): String = "$major.$minor"
}

internal object KotlinFloorScan {
    /** A jar or a folder of classes and module files; a failure when an entry cannot be read. */
    fun entries(root: File, floor: KotlinLine): Result<FloorScan>
}
```

Idiom that fits: the repository's shape of an `internal object` returning `Result`, a value type for the line, sequences
over zip entries that open one entry at a time, and a scan value with `plus`. A sealed hierarchy of metadata kinds, a
general class-file model, or a parser for the protobuf payload would be weight with no reader. `FloorScan` is
`JavaFloorScan`'s type; its count and violations suit this check too.

A finding, one per jar and version:

```text
widget-2.0.jar!com/example/Widget.class: Kotlin metadata 2.5.0, above the floor 2.3 (and 41 more entries of this jar)
widget-2.0.jar!META-INF/widget.kotlin_module: Kotlin metadata 2.5.0, above the floor 2.3
```

Reading only module files, as Tapmoc does, is rejected despite being over a hundred times faster: it misses language version
2.0 and jars with mixed versions. Reading classes only is rejected because the module file is what breaks a consumer
that uses nothing of the jar.

## Load-bearing claims

1. The limit. "Compiler of deployVersion X (INSTANCE) with LV Y (metadataVersionFromLanguageVersion) / can read
   metadata with version <= max(X+1, Y)", followed by
   `val forwardCompatibility = if (isStrictSemantics) INSTANCE else INSTANCE_NEXT`.
   [`MetadataVersion` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt).
2. Module files read. `for (moduleFile in metaInf.children) {`
   `if (!moduleFile.name.endsWith(ModuleMapping.MAPPING_FILE_EXT)) continue`.
   [`JvmPackagePartProvider` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/cli/cli-base/src/org/jetbrains/kotlin/cli/jvm/compiler/JvmPackagePartProvider.kt).
3. Module head. `val size = stream.readInt()` ... `IntArray(size) { stream.readInt() }`, and
   `val flags = if (isKotlin1Dot4OrLater(preVersion)) stream.readInt() else 0`.
   [`ModuleMapping` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/metadata.jvm/src/org/jetbrains/kotlin/metadata/jvm/deserialization/ModuleMapping.kt).
4. Language version 2.0. "If language version is >= 2.0, we're using metadata version 1.9.*.", above
   `return MetadataVersion(1, 9, 9999)`, under a condition that matches 2.0 exactly.
   [`ClassFileFactory` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/backend/src/org/jetbrains/kotlin/codegen/ClassFileFactory.kt).
5. Flags. "1 - this class file is compiled by a pre-release version of Kotlin and is not visible to release versions."
   and "3 - \"strict metadata version semantics\"."
   [`Metadata` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/jvm/runtime/kotlin/Metadata.kt).
6. Unknown attributes. "Java Virtual Machine implementations are required to silently ignore attributes they do not
   recognize." [JVMS 25, chapter 4](https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-4.html).
7. Constant-pool tags. "Each tag byte must be followed by two or more bytes giving information about the specific
   constant. The format of the additional information depends on the tag byte". Same chapter.
8. ASM's ceiling. `((major = readShort(classFileOffset + 6)) > Opcodes.V28` ... `throw new IllegalArgumentException(`
   `"Unsupported class file version "`.
   [`asm` 9.11.1 sources](https://repo1.maven.org/maven2/org/ow2/asm/asm/9.11.1/asm-9.11.1-sources.jar),
   `org/objectweb/asm/ClassReader.java`.
9. `kotlin-metadata-jvm` strict reading. "It will throw an exception if the metadata version is greater than what
   kotlin-metadata-jvm understands."
   [`KotlinModuleMetadata.readStrict` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/kotlinx-metadata/jvm/src/kotlin/metadata/jvm/KotlinModuleMetadata.kt).
10. `@CompileClasspath`. "Changes to resources and Jar manifests, including adding or removing resources." is among the
    changes it ignores.
    [Gradle 9.7.1 javadoc](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/tasks/CompileClasspath.html).
11. Kinds read for declarations.
    `KotlinClassHeader.Kind.FILE_FACADE, KotlinClassHeader.Kind.MULTIFILE_CLASS_PART -> {}`, and
    `if (kotlinClass.classHeader.kind != KotlinClassHeader.Kind.CLASS || kotlinClass.classId != classId) return null`.
    [`JvmClassFileBasedSymbolProvider` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/fir-jvm/src/org/jetbrains/kotlin/fir/java/deserialization/JvmClassFileBasedSymbolProvider.kt).
    The older front end reads the same kinds:
    [`DeserializedDescriptorResolver` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/descriptors.jvm/src/org/jetbrains/kotlin/load/kotlin/DeserializedDescriptorResolver.kt).
12. Pre-release classes. `!getFlag(AnalysisFlags.skipPrereleaseCheck) && !isPreRelease() &&
    !KotlinCompilerVersion.isPreRelease()`, and
    `get() = reportErrorsOnPreReleaseDependencies && classHeader.isPreRelease`.
    [`JvmClassFileBasedSymbolProvider` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/fir/fir-jvm/src/org/jetbrains/kotlin/fir/java/deserialization/JvmClassFileBasedSymbolProvider.kt); the same two lines stand at v2.2.0.

## Gaps

- **Unstable-ABI classes.** A compiler also refuses a use of a class with the JVM IR bit (`xi` 16) and without the
  stable-ABI bit (32), unless given `-Xallow-unstable-dependencies`. Released compilers set both by default, and this
  was not tried. Including it in step 3 costs one bit test.
- **Kind 4 and `.kotlin_metadata`** rest on reading the source; no trial.
- **Multi-release jars** were tried on JDK 21 with the 2.2.0 compiler only.
- **Older consumers.** The trials used a 2.2.0 consumer. Consumers on 2.1.20 and 1.9.24 rest on the rule in claim 1,
  which stands the same in their sources
  ([`MetadataVersion` at v2.1.20](https://github.com/JetBrains/kotlin/blob/v2.1.20/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt),
  [`JvmMetadataVersion` at v1.9.24](https://github.com/JetBrains/kotlin/blob/v1.9.24/core/metadata.jvm/src/org/jetbrains/kotlin/metadata/jvm/deserialization/JvmMetadataVersion.kt)).
- **Script and local classes** were not examined; neither is expected in a library's jar.
- **Timings** are one machine under load and measure the reader alone, without Gradle's input fingerprinting.
