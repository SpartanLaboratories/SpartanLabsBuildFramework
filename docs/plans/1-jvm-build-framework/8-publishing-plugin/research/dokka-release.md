# The Dokka release the publishing plugin carries

Read on 2026-12-14. Dokka 2.3.0 and 2.3.1, Gradle 9.7.1, Kotlin Gradle plugin 2.5.0, `com.vanniktech.maven.publish`
0.37.0. "Observed" below means an HTTP or API answer, or a file listing, that I fetched on that date; everything else
is what a document states. Nothing was built or run: the Dokka jars were downloaded and listed, never executed.

## 1. Question

Which Dokka release should the publishing plugin carry as its own dependency, so that every library builds its API
reference with `failOnWarning` and `reportUndocumented` on? An answer has to meet these requirements:

- It is a stable release on Maven Central, and it carries the fix for Dokka issue 4620 (a documented class that
  inherits a private member whose type comes from another module's `implementation` dependency).
- It documents Kotlin 2.5.0 sources on Gradle 9.7.1 with Java 21, beside the Kotlin Gradle plugin 2.5.0 and vanniktech
  0.37.0.
- It brings nothing else that makes a library fail under `failOnWarning` or changes what a library's script can set.

## 2. Bottom line

- **Carry Dokka 2.3.1.** It is the only release since 2.3.0, it is stable, and it is on Maven Central (2026-12-08,
  about 17:00 GMT; GitHub release 2026-12-08T17:48:07Z). On 2026-12-06 no release carried the fix for issue 4620;
  2.3.1 does (F1).
- **Proof.** The fix commit `6e6af47e6e` is an ancestor of the `v2.3.1` tag (`behind_by` 0), and the published
  `dokka-base-2.3.1.jar` contains `ReportUnresolvedTypesTransformer`, which the 2.3.0 jar lacks (F2).
- **The fix moves the report; it does not widen the filter.** Unresolved-type warnings now come after the visibility
  and suppression filters, so a type seen only in an undocumented member (private, or protected under the default
  `Public` visibility) is no longer reported. A type in any documented member, supertype, receiver, bound or context
  parameter still is (F3).
- **2.3.1 also removes 2.3.0 failures that need no unusual shape:** Java sources that refer to Kotlin classes on the
  classpath (4618, a `failOnWarning` failure for a mixed module), a crash on a Java constant with a nested call
  (4621), and Gradle 9.8's `Configuration.setVisible` deprecation message (4600) (F4).
- **Cost of moving:** one new warning (unresolved types in property context parameters), and an embedded `2.5.0-RC`
  compiler, not the 2.5.0 final of 2026-12-02. 2.3.0 embeds `2.5.0-dev-3229`, so neither is on the final compiler and
  2.3.1 is nearer (F3, F5). No issue was opened against 2.3.1 after its release (F8).
- vanniktech 0.37.0 states no Dokka version, was built against 2.2.0, and touches Dokka only by task name (F7).

## 3. Findings

### F1. Releases since 2.3.0 (observed 2026-12-14; established, two primary sources agree)

| Release | Tag commit | GitHub published (UTC) | Maven Central marker POM, `Last-Modified` | Kind |
|---|---|---|---|---|
| 2.3.0-Beta | `fe916ab2a5` | 2026-09-15 14:21:58 | not read | pre-release |
| 2.3.0 | `c6cd48aeb4` | 2026-11-05 17:15:03 | Thu, 05 Nov 2026 14:05:05 GMT | stable |
| 2.3.1 | `f2ceafb1da` | 2026-12-08 17:48:07 | Tue, 08 Dec 2026 17:00:00 GMT | stable |

- `maven-metadata.xml` of `org.jetbrains.dokka:org.jetbrains.dokka.gradle.plugin` lists `2.3.0-Beta`, `2.3.0`,
  `2.3.1`, with `<latest>2.3.1</latest>`, `<release>2.3.1</release>` and `<lastUpdated>20261208170256</lastUpdated>`.
  The `dokka-gradle-plugin` directory shows the same list and `20261208170250`. No 2.3.2, no 2.4 line, no 2.3.1
  pre-release.
- The `v2.3.1` tag is a documentation-only commit made about 35 minutes after Central's copy: the code in the
  artefacts is older than the tag's commit. The artefact content is therefore checked directly (F2).

### F2. The fix for issue 4620 is in 2.3.1 (observed 2026-12-14; established)

- Issue 4620 is closed (2026-11-20); pull request 4628, "Do not warn about unresolved types of private declarations
  (with transformer)", merged into `master` as `6e6af47e6e2dd413968f7f6f5def425a64b8bc91` at 2026-11-20T14:38:37Z.
- `gh api repos/Kotlin/dokka/compare/6e6af47e6e...v2.3.1` answers `status: ahead`, `ahead_by: 10`, `behind_by: 0`: the
  fix is an ancestor of the tag. The same comparison against `v2.3.0` answers `diverged`, so 2.3.0 does not contain
  it. The `v2.3.1` release notes list it under "Bug Fixes".
- The files `ReportUnresolvedTypesTransformer.kt` and `UnresolvedPrivateMemberTypeTest.kt` exist at `v2.3.1` and
  answer HTTP 404 at `v2.3.0`.
- The published artefacts agree: `unzip -l dokka-base-2.3.1.jar` shows three `ReportUnresolvedTypesTransformer*.class`
  entries and `dokka-core-2.3.1.jar` holds `UnresolvedTypeExtra`; both are absent (0 entries) from the 2.3.0 jars.

### F3. What the fix changes and what stays a warning (source at `v2.3.1`; mechanism established, shapes derived)

- Before: `TypeTranslator.logErrorType` warned while the Analysis API model was being translated, before the
  visibility filter, so private members of a library supertype were reported. After: the translator attaches an
  `UnresolvedTypeExtra` to the `UnresolvedBound` and a new pre-merge transformer, `ReportUnresolvedTypesTransformer`,
  warns. `DokkaBase` orders the transformer after the filters for deprecated, suppressed, annotation-suppressed,
  visibility, `@suppress`-tag, obvious functions and inherited entries. The class comment says it "does not report
  unresolved types of declarations that are not documented (e.g. private members)".
- Pull request 4628's own test data (`UnresolvedPrivateMemberTypeTest`): `Base` in a jar has `private val logger:
  repro.hidden.Logger`; `repro.hidden` is not on the classpath; `class Derived : Base()` gives no warning. The second
  test sets `documentedVisibilities = {PUBLIC, PRIVATE}` and expects both `` `repro.hidden.Logger` is unresolved in
  repro.lib/Base//#/PointingToDeclaration/ `` and the one for `Base/logger`. So the filter is the
  documented-visibility set.
- Dokka's default `documentedVisibilities` is `VisibilityModifier.Public`, so `protected`, `internal` and `private`
  members inherited from a library class are all filtered. A library that documents `protected` and inherits a
  protected member with an unresolved type still gets the warning.
- Still a warning: an unresolved type in a documented declaration's type, supertypes, typealias target, receiver,
  generic bounds, accessors, or (new in 2.3.1) a property's context parameters. For a multi-module library this means
  a public or documented member whose signature names a type from another module's `implementation` dependency still
  fails the module that inherits it. That is correct: the reader would see an unresolvable type.
- Warnings are now de-duplicated per module by message text (`reported` set), so a repeated warning appears once.
- Possible new warning, derived from source and not run: the transformer also reports an `UnresolvedBound` that
  carries no extra, which is how Java documentables arrive ("for backends that do not attach the extra, e.g. Java").
  The 2.3.0 `analysis-java-psi` sources contain no "is unresolved" warning, so a Java source file in a library whose
  public signature names a type absent from Dokka's classpath may warn in 2.3.1 where 2.3.0 stayed silent. I did not
  run it.

### F4. Every other change from 2.3.0 to 2.3.1 (release notes and diff; established)

The `compare/v2.3.0...v2.3.1` diff has 23 commits and 109 files; most are version references in examples, workflows
and docs.

- Unresolved types of private declarations not reported (4628): fewer warnings (F3).
- Unresolved types in property context parameters reported (4639): a new failure, but only for a property whose
  context type is unresolved.
- Java sources resolve Kotlin classes on the classpath (4618, "regression in 2.3.0"): 2.3.0 fails a mixed Java and
  Kotlin module under `failOnWarning`; 2.3.1 does not. A Java constant with a nested call no longer crashes, and
  missing Java PSI extension points are declared (4621, 4625).
- Kotlin Analysis API updated to 2.5.0-RC (4624), which also ends the `java.io.Serializable` warnings of issue 4554: a
  newer compiler (F5).
- Constructor-parameter KDoc links (4604), top-level callable external links (4605, 4607) and `@inheritDoc` (4633):
  output only; some links that were unresolved now resolve.
- `Configuration.isVisible` no longer set on Gradle 9+ (4601), `suppressedFiles` resolved once (4650), a false error
  in the attribute workaround fixed (4648): Gradle's log and speed only; the first removes the Gradle 9.8 deprecation
  message.
- Jackson 2.22.2 to 2.22.4 (4654, a CVE fix per the notes): a transitive dependency of the plugin; the POMs show only
  Jackson changed. FreeMarker and jsoup were raised in 2.3.0 and are unchanged.
- The Analysis API packaging "restored" to the old classpath (4649): internal to the generator; no published POM
  changes.

No default, DSL property, task name (`dokkaGeneratePublicationHtml`), or output layout changed in the diff of
`dokka-runners/dokka-gradle-plugin/src/main`; only `DokkaSourceSetSpec.inputSourceFiles` (an input calculation) and
`gradleUtils.kt` changed there. 2.3.0 itself removed the K1 analysis and enabled the new KDoc link resolution; that is
behind the version the framework already carries.

### F5. Embedded compiler and supported versions (observed in the jars; documented for the support lines)

- The jar's own marker `META-INF/compiler.version` reads `2.5.0-dev-3229` in `analysis-kotlin-symbols-2.3.0.jar` and
  `2.5.0-RC` in the 2.3.1 jar. `gradle/libs.versions.toml` agrees (`kotlin-compiler-k2`). The POMs of
  `analysis-kotlin-symbols` list no dependencies (a shaded jar), so the POM cannot show the compiler.
- Kotlin 2.5.0 final was released 2026-12-02T11:33:06Z (RC 2026-11-11, RC2 2026-11-25). Both Dokka releases are behind
  it. `master` still reads `kotlin-compiler-k2 = "2.5.0-RC"` on 2026-12-14. For Kotlin 2.5 sources this means Dokka
  analyses with a pre-release 2.5 compiler: the language version is 2.5 in both. Dokka's option documentation: "By
  default, the latest language version available to Dokka's embedded compiler is used."
- Dokka states a minimum, not a maximum: Gradle 7.6, Android Gradle plugin 7.0 and Kotlin Gradle plugin 1.9 (migration
  guide at `v2.3.1`). It builds with a Java 8 toolchain (`gradle.properties`: `javaToolchain.mainCompiler=8`), on
  Kotlin Gradle plugin 2.4.0, and a commit of 2.3.1 updated its examples to Gradle 9.8.2. I found no Dokka statement
  of a supported maximum Kotlin, Gradle or Java version.

### F6. Dokka 2.3.1 in other builds (observed 2026-12-14; common practice)

- ktlint `master` has `kotlin = "2.5.0"` and moved to Dokka 2.3.1 on 2026-12-11 (commit `a883d2ba`); arrow-kt `master`
  has `kotlin = "2.5.0"` and `dokka = "2.3.1"`; vanniktech's own `master` moved to 2.3.1 on 2026-12-08; coil has
  `dokka = "2.3.1"`. okhttp and ktor still sit on 2.3.0 and kotlinx.serialization on 2.3.0-Beta. None of these runs
  the exact stack (Gradle 9.7.1, `failOnWarning`, Kotlin 2.5.0, vanniktech 0.37.0) and I did not establish which set
  `failOnWarning`.

### F7. vanniktech 0.37.0 and Dokka (source at tag `0.37.0`; established)

- It states no supported Dokka version: its `CHANGELOG.md` for 0.37.0 lists minimum JDK 17, Gradle 9.0.0, Android
  Gradle plugin 8.13.0, Kotlin Gradle plugin 2.2.0, and "Compatibility tested up to" JDK 26, Gradle 9.6.0, Android
  Gradle plugin 9.2.1 and Kotlin Gradle plugin 2.4.0; no Dokka line.
- Its `libs.versions.toml` has `dokka = "2.2.0"` and `plugin/build.gradle.kts` declares `compileOnly(libs.dokka)`: it
  compiles against Dokka and does not ship it. `JavadocJar.Dokka(taskName)` stores a task name, and `dokkaJavadocJar`
  does `dependsOn(dokkaTask)` and `from(dokkaTask)`. The task name `dokkaGeneratePublicationHtml` and the output
  directory are unchanged in 2.3.1, so nothing in the integration touches a changed part. Its one Dokka test,
  `DokkaPluginTest.dokka`, runs a Kotlin/JVM project.

### F8. Evidence against moving (observed 2026-12-14)

- Issues opened in `Kotlin/dokka` since 2.3.0 (2026-11-05): 4618, 4620, 4621, 4638 (closed, fixed in 2.3.1) and open
  4631 (feature), 4640, 4641, 4644, 4661. None was opened after the 2.3.1 release of 2026-12-08: the newest number,
  4663, is that release's documentation pull request, and 4664 and up do not exist.
- Open and relevant to `failOnWarning`: 4644, with `-Xcontext-sensitive-resolution` enabled, annotation arguments such
  as `@PathSensitive(NONE)` produce "Unsupported annotation value" warnings (reported on 2.3.0, same project clean on
  2.2.0; pull request 4660 is open). Only a library that sets that compiler flag is affected; Kotlin 2.5.0's "what's
  new" page does not list the feature as stable, so I take it to stay opt-in. Open, present in both releases: 4599,
  4565 and 4560 (KDoc and Javadoc links that give "Couldn't resolve link" warnings for particular shapes), none new in
  2.3.1. 4640 and 4641 are broken links without a warning.
- Not against moving, but against staying: 4618 fails a mixed Java and Kotlin module on 2.3.0 under `failOnWarning`.

## 4. How comparable projects do it

- **vanniktech/gradle-maven-publish-plugin** pins Dokka in its own catalog, compiles against it only, and follows
  Dokka's releases by dependency-update pull request (2.2.0 at tag 0.37.0; 2.3.1 on `master` from 2026-12-08, pull
  request 1484).
- **ktlint, arrow and coil** (F6) take Dokka patch releases within days, on Kotlin 2.5.0 or close to it.
- Dokka publishes `x.y.z` releases and `-Beta` pre-releases; 2.3.1 came from a branch holding `master`'s commits plus
  a commit that restored the old Analysis API classpath (4649).

## 5. Pitfalls

- **Dokka's embedded compiler lags Kotlin.** 2.3.1 reads Kotlin 2.5.0 sources with a 2.5.0-RC compiler, and `master`
  has not moved; a change between the RC and the final would first show as a Dokka failure, not a compiler one.
- **`documentedVisibilities` governs what the fix hides.** A library that adds `protected` or `private` to it gets the
  warnings back for those members (second test of pull request 4628).
- **`failOnWarning` turns every new report into a possible failure.** The property-context-parameter warning (4639) is
  one; it fires only for a genuinely unresolved type.
- **The tag is not the build.** `v2.3.1` points at a documentation-only commit made after the artefacts; prove content
  from the artefact.

## 6. Recommendation for this repository

Pin Dokka 2.3.1 in `gradle/libs.versions.toml` and carry it as the plugin's dependency. It is the only release newer
than 2.3.0 and the only one that carries the fix for 4620, so a library of several modules with a private logger in a
base class passes without a per-module workaround; it also fixes 4618, 4621 and 4600. Reject 2.3.0 with a documented
failure: it fails that shape and mixed Java and Kotlin modules for nothing the framework can set. Reject waiting for a
release on the final 2.5.0 compiler: none exists, `master` is still on the RC, and the RC-based 2.3.1 is already in
use on Kotlin 2.5.0 builds. Pin the shape of 4620 (two modules, private `implementation`-typed member in a base class,
`failOnWarning` on) as a TestKit scenario so that a later Dokka move that regresses it shows at once.

## 7. Load-bearing claims

1. **2.3.1 is the only release since 2.3.0, stable, on Central, published 2026-12-08.** Observed 2026-12-14. Quote
   (`maven-metadata.xml`): `<latest>2.3.1</latest>` `<release>2.3.1</release>` ...
   `<lastUpdated>20261208170256</lastUpdated>`; GitHub API `repos/Kotlin/dokka/releases` row: `v2.3.1
   2026-12-08T17:48:07Z false`.
   <https://repo1.maven.org/maven2/org/jetbrains/dokka/org.jetbrains.dokka.gradle.plugin/maven-metadata.xml>,
   <https://github.com/Kotlin/dokka/releases/tag/v2.3.1>. Applies to 2.3.1.
2. **The fix commit is an ancestor of `v2.3.1` and not of `v2.3.0`.** Observed. Command: `gh api
   repos/Kotlin/dokka/compare/6e6af47e6e2dd413968f7f6f5def425a64b8bc91...v2.3.1 --jq '[.status,.ahead_by,.behind_by]'`
   answers `ahead 10 0`; the same against `v2.3.0` answers `diverged`. Release notes: "Do not warn about unresolved
   types of private declarations (https://github.com/Kotlin/dokka/pull/4628)".
   <https://github.com/Kotlin/dokka/pull/4628>.
3. **The published jars differ on the fix.** Observed. `unzip -l dokka-base-2.3.1.jar | grep -c
   ReportUnresolvedTypesTransformer` answers `3`; for `dokka-base-2.3.0.jar` it answers `0`.
   <https://repo1.maven.org/maven2/org/jetbrains/dokka/dokka-base/2.3.1/dokka-base-2.3.1.jar>.
4. **What the fix does.** Quote (`ReportUnresolvedTypesTransformer.kt`, `v2.3.1`): "it does not report unresolved
   types of declarations that are not documented (e.g. private members)"; and `UnresolvedPrivateMemberTypeTest`
   expects the warning again when `documentedVisibilities = setOf(DokkaConfiguration.Visibility.PUBLIC,
   DokkaConfiguration.Visibility.PRIVATE)`.
   <https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/plugin-base/src/test/kotlin/translators/UnresolvedPrivateMemberTypeTest.kt>.
5. **Default documented visibility is public only.** Quote (`dokka-gradle-configuration-options.md`, `v2.3.1`):
   "Default: <code>VisibilityModifier.Public</code>" (the file is Markdown with HTML tags).
   <https://github.com/Kotlin/dokka/blob/v2.3.1/docs/topics/dokka-gradle-configuration-options.md>.
6. **2.3.1 adds the property-context-parameter warning and fixes the other items of F4.** Quote (release notes,
   v2.3.1): "Report unresolved types in property context parameters (https://github.com/Kotlin/dokka/pull/4639)" and
   "Resolve Kotlin classes from the classpath in Java (regression in 2.3.0) (#4618)".
   <https://github.com/Kotlin/dokka/releases/tag/v2.3.1>.
7. **The embedded compilers.** Observed. `unzip -p analysis-kotlin-symbols-2.3.0.jar META-INF/compiler.version`
   answers `2.5.0-dev-3229`; for 2.3.1 it answers `2.5.0-RC`. Also `gradle/libs.versions.toml` at `v2.3.1`:
   `kotlin-compiler-k2 = "2.5.0-RC"`.
   <https://repo1.maven.org/maven2/org/jetbrains/dokka/analysis-kotlin-symbols/2.3.1/>,
   <https://github.com/Kotlin/dokka/blob/v2.3.1/gradle/libs.versions.toml>.
8. **Kotlin 2.5.0 final is later than both.** Observed. `gh api repos/JetBrains/kotlin/releases` row: `v2.5.0
   2026-12-02T11:33:06Z false`; `v2.5.0-RC 2026-11-11T10:19:34Z true`.
   <https://github.com/JetBrains/kotlin/releases/tag/v2.5.0>.
9. **Dokka's language version follows its embedded compiler.** Quote (`dokka-gradle-configuration-options.md`,
   `v2.3.1`): "By default, the latest language version available to Dokka's embedded compiler is used."
   <https://github.com/Kotlin/dokka/blob/v2.3.1/docs/topics/dokka-gradle-configuration-options.md>.
10. **Dokka's stated minimums.** Quote (`dokka-migration.md`, `v2.3.1`): a table row for Gradle ending "7.6 or higher"
    and one for the Kotlin Gradle plugin ending "1.9 or higher".
    <https://github.com/Kotlin/dokka/blob/v2.3.1/docs/topics/dokka-migration.md>.
11. **vanniktech 0.37.0 is built against Dokka 2.2.0 and uses only a task name.** Quote (`gradle/libs.versions.toml`,
    0.37.0): `dokka = "2.2.0"`; (`plugin/build.gradle.kts`) `compileOnly(libs.dokka)`; (`JavadocJar.kt`) `val
    dokkaTask = dokkaTaskWrapper.asProvider(project)` / `it.dependsOn(dokkaTask)` / `it.from(dokkaTask)`.
    <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/gradle/libs.versions.toml>. `master` moved
    to 2.3.1 on 2026-12-08 (commit `e68458a4`, observed).
12. **2.3.0 fails a mixed module under `failOnWarning`; one open issue remains.** Quote (issue 4618): "With
    `failOnWarning = true`, the build fails: ... `KotlinBase` is unresolved in
    file:///.../b/src/main/kotlin/b/Impl.kt:6:7"; (issue 4644, open 2026-12-14): "With `failOnWarning = true`, the
    build then fails". <https://github.com/Kotlin/dokka/issues/4618>, <https://github.com/Kotlin/dokka/issues/4644>.

## 8. Gaps

- **Nothing was executed.** I did not run Dokka 2.3.1 on a Kotlin 2.5.0 library with `failOnWarning` and
  `reportUndocumented`, nor on the issue's two-module shape. The TestKit scenario in section 6 is the run that settles
  it. The claim that 2.3.1 passes the 4620 shape rests on the fix's mechanism, its unit test, and the jar contents.
- **Java-source unresolved-type warnings in 2.3.1** (F3, last bullet) are derived from reading the transformer and the
  2.3.0 Java module; I did not run a Java case, and I found no Dokka test for it.
- **Which of the projects in F6 set `failOnWarning`** is not established; the code search for it returned nothing for
  ktlint and arrow, which may be an index gap.
- **No Dokka statement of a supported maximum** Kotlin, Gradle or Java version was found; Gradle 9.7.1 and Java 21 are
  covered only by the minimums, Dokka's own use of Gradle 9.8.2 in examples (a commit title), and the 2.3.1 note on
  Gradle 9+.
- **Context-sensitive resolution's status in 2.5.0** is inferred from its absence on the "what's new" page; the Kotlin
  documentation page for the feature gave HTTP 404.
- **Whether 2.3.1 changes warnings a library's real KDoc triggers** (links, `@inheritDoc`) cannot be known without
  building the framework's libraries; the repository's own build is the check.
