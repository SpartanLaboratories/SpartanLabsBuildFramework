# Research: the publishing plugin

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#8](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8)

The module `build-publishing` publishes a Kotlin/JVM library to Maven Central with its API reference
([architecture section 6.5](../../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing)).
Three of its values rest on facts outside this repository: what the POM says by default, where the source links of the
API reference point, and which Dokka release the plugin carries. Each has one question below and one findings file. The
verification results and the summary of the findings follow the questions.

## What the questions take as given

- **The parent research, where it is still current.**
  - [`publishing-plugin-shape.md`](../../research/publishing-plugin-shape.md) answers, for `com.vanniktech.maven.publish`
    0.37.0: how the platform is detected, why the detection runs once after every plugin is applied, the base plugin
    against the main plugin, and Dokka's task for the javadoc jar.
  - [`settings-dsl-shape.md`](../../research/settings-dsl-shape.md) answers the shape of the settings: abstract types,
    nested blocks with an `Action` method, and what a published settings type may gain later.
  - [`plugin-testing-harness.md`](../../research/plugin-testing-harness.md) answers how a nested build signs, and that
    TestKit reads no user-level `gradle.properties`.
- **The versions.** Gradle 9.7.1, the Kotlin Gradle plugin 2.5.0, `com.vanniktech.maven.publish` 0.37.0, and Dokka 2.3.0
  in `gradle/libs.versions.toml`.
- **The libraries.** The organization's libraries are on GitHub, under two owners. The default branch is `main` in some
  repositories and `master` in others. Every library is under the Apache License 2.0.
- **The rules.**
  - R-104: the javadoc jar is Dokka's output, and every Dokka configuration fails on a warning.
  - No library's own value and no constant year becomes a default, and from `1.0.0` a changed default is a major release
    of the framework ([architecture sections 6.3](../../architecture.md#63-the-base-plugin-build-base) and
    [9](../../architecture.md#9-extension-and-stability)).

Each question is examined from three sides wherever they bear on it: established practice, the conventions a consumer of
a JVM library expects and this organization's repositories follow, and idiomatic Kotlin.

## Questions

### 1. What the POM says by default

What should a library's POM say by default about its licence, its source repository and its developer, so that Maven
Central accepts it and the tools that read it understand it?

- **Options.**
  - **The licence's name.** The SPDX identifier `Apache-2.0`, or "The Apache License, Version 2.0", which every library of
    the organization publishes today.
  - **The licence's address and distribution.** The `https` or the `http` address of Apache's text; `distribution` as
    `repo`, as the licence's address again (today's form), or left out.
  - **The source repository.** `scm:git:https://…`, `scm:git:git://…` or `scm:git:ssh://git@…` for `connection` and for
    `developerConnection`, and `url` with or without a trailing slash.
  - **The developer.** `id`, `name` and `url`, with or without an e-mail address.
- **Requirements an answer must meet.**
  - Central's validation accepts the POM.
  - Every SCM value derives from `https://github.com/<owner>/<repository>` alone, and a reader can use it today.
  - A library that sets nothing publishes a correct entry, and the default holds through `1.x`.
- **Evidence that would settle it.**
  - Maven's POM reference and its page on SCM URLs; Sonatype's requirements for a POM on Central.
  - GitHub's announcements on the protocols it serves.
  - What current releases of widely used JVM libraries publish: their POMs on Maven Central.
- **Findings:** [`pom-entries.md`](pom-entries.md)

### 2. Where the source links point

Which address on GitHub should the source links of the API reference use when a library names no branch?

- **Options.**
  - `https://github.com/<owner>/<repository>/blob/HEAD/<path>`, which names no branch.
  - A named branch, `main` or `master`, which each library then sets.
  - The tag or the commit the documentation was built from.
- **Requirements an answer must meet.**
  - It works for a repository whose default branch is `main` and for one whose default branch is `master`, with no setting.
  - The build needs no `git` command and no network for it.
  - It works for a build at a `-SNAPSHOT` version, which has no tag.
  - A link with a line number, `#L12`, still lands on the line.
- **Evidence that would settle it.**
  - GitHub's documentation of `HEAD` and of permanent links to files, and what the address answers over HTTP, on
    repositories with either default branch.
  - Widely used tools that build such addresses, in their source.
  - Dokka's documentation of `remoteUrl`, and the addresses comparable libraries give it.
- **Findings:** [`source-link-address.md`](source-link-address.md)

### 3. Which Dokka release the plugin carries

Which Dokka release lets a library of several modules pass with `failOnWarning` when a documented class inherits a private
member whose type comes from another module's `implementation` dependency (Dokka issue 4620)?

With Dokka 2.3.0, module `b` fails in this library, and with 2.3.1 it passes:

```kotlin
// Module a, with implementation("org.slf4j:slf4j-api:2.0.20")
public abstract class Base protected constructor() {
    private val logger: Logger = LoggerFactory.getLogger(Base::class.java)
}

// Module b, with api(project(":a"))
public abstract class Derived protected constructor() : Base()
```

- **Options.**
  - 2.3.0, with that library shape documented as a known failure.
  - 2.3.1.
  - A later release.
- **Requirements an answer must meet.**
  - The release is a stable one on Maven Central, and it carries the fix.
  - It documents Kotlin 2.5.0 sources, on Gradle 9.7.1, beside the Kotlin Gradle plugin 2.5.0 and
    `com.vanniktech.maven.publish` 0.37.0.
  - It brings nothing else that makes a library fail or changes what a library's script can set.
- **Evidence that would settle it.**
  - The release's notes and date in Dokka's repository, the commits between the two tags, and the fix's commit among them.
  - Maven Central's record of the plugin marker.
  - The compiler version Dokka embeds in each release, and Dokka's statement of the Kotlin and Gradle versions it supports.
  - The issues opened against the release since it came out.
- **Findings:** [`dokka-release.md`](dokka-release.md)

## Verification results

The load-bearing claims at the end of the three findings files were re-checked against their sources on 2026-12-14: 35
claims, 11 in [`pom-entries.md`](pom-entries.md), 12 in [`source-link-address.md`](source-link-address.md) and 12 in
[`dokka-release.md`](dokka-release.md). Each document was re-opened, each source file was read at the tag or commit the
claim names, each request to GitHub was sent again, and the published jars were downloaded and listed again. Every claim
holds. None fails and none is unclear.

Three statements outside the claims lists were checked the same way, and hold: the four POMs whose `scm` carries only a
`url` (`pom-entries.md`, F2); no changed default, setting or task name in the Dokka Gradle plugin between 2.3.0 and 2.3.1
(`dokka-release.md`, F4); and no issue opened against 2.3.1 since its release (`dokka-release.md`, F8).

### Holds, with a narrower reading

None of these changes a recommendation.

- **[`pom-entries.md`](pom-entries.md), claim 5.** That GitHub serves nothing on `git://` rests on GitHub's own
  announcement. The connection that timed out shows only that this machine reached no such service.
- **[`dokka-release.md`](dokka-release.md), claim 6 and F4.** The release notes name the fix, the new warning on property
  context parameters and the mixed Java and Kotlin regression. The move to the 2.5.0-RC compiler and the restored
  Analysis API class path are in the commits between the tags, not in the notes.
- **[`dokka-release.md`](dokka-release.md), F1.** The tag's commit is 38 minutes younger than the marker on Maven Central
  and 35 minutes younger than its metadata.
- **[`source-link-address.md`](source-link-address.md), claim 10.** Dokka's documentation page is not versioned. The quote
  is from the page as served on 2026-12-14.

### Measured in trial builds

Run on 2026-12-14 on Gradle 9.7.1 with the JDK 21, outside this repository's checkout, with the three plugins published
to a file repository. They settle the first gap of [`dokka-release.md`](dokka-release.md#8-gaps).

- **The two modules of question 3.** With Dokka 2.3.0, `:b:dokkaGeneratePublicationHtml` fails with two warnings about the
  unresolved type of the private logger. With 2.3.1 the same library passes, with `failOnWarning` and `reportUndocumented`
  on.
- **This repository on 2.3.1.** With `dokka = "2.3.1"` in the catalog as the only change to the landed modules, the API
  reference builds without a warning. The tests of `build-base`, `build-jvm-library` and `test-harness` pass: 354 tests
  of the `test` tasks and 101 that start nested builds. Of `build-logic`'s 119 tests two fail, the two that list the
  repository's modules, because the trial copy has one more.

### Claims about the organization's repositories

The findings' statements about this organization's builds hold against the checkouts:

- The source links name `main` in this repository and in KotlinBottools (`d08368e`), and `master` in WebTools (`3cbbd37`)
  and in MyGameTools' module scripts (`93ac6fa`).
- The POMs of this repository, KotlinBottools, WebTools, MyGameTools, GeneralTools (`56d93e9`) and MyGameServer
  (`ac3135e`) have the long licence name, the `http` address, the address again as the `distribution`, and a `git://`
  connection.

## Summary

### The POM's defaults

**Found** ([`pom-entries.md`](pom-entries.md), F1 to F7).

- Maven recommends an SPDX identifier as the licence's name, and documents two values for `distribution`, `repo` and
  `manual`. The Apache parent POM carries `Apache-2.0`, the `https` address and `repo`.
- deps.dev, CycloneDX, the licence-report plugin for Gradle and Licensee all understand that form as it is. Two of them
  know the long name only through a mapping table.
- GitHub turned `git://` off on 2022-03-15.
- Maven Central names the elements it requires, and no rule about the licence name's form or the SCM protocol.

**Recommended approach** ([section 6](pom-entries.md#6-recommendation-for-this-repository)).

- Licence: `Apache-2.0`, `https://www.apache.org/licenses/LICENSE-2.0.txt`, `distribution` `repo`.
- SCM, from `https://github.com/<owner>/<repository>` alone:
  - `url`, the address itself, with no trailing slash;
  - `connection`, `scm:git:https://github.com/<owner>/<repository>.git`;
  - `developerConnection`, `scm:git:ssh://git@github.com/<owner>/<repository>.git`.
- Developer: the organization's entry with its id, its name and its GitHub profile, and no e-mail address.
- `distribution` and `tag` are not settings. `repo` is true of every library on Maven Central, and no tag follows from the
  repository's address.

**What follows from it.** A library that moves to the plugin publishes another licence name than before. A consumer's
list of allowed licences that knows only the long name, and reads the name rather than the address, needs one more entry.

**Where sources disagreed.** Maven Central's own example shows the long name, the `http` address and a `git://`
connection. The example is older than what it describes: Maven's reference gives the SPDX form, and GitHub no longer
serves the protocol.

### The source links' address

**Found** ([`source-link-address.md`](source-link-address.md), F1 to F5).

- `https://github.com/<owner>/<repository>/blob/HEAD/<path>` answers with the file at the tip of the repository's default
  branch, whatever that branch is called, and with no redirect.
- A link to a branch the repository does not have is dead. So is a link to a tag at a `-SNAPSHOT` version.
- npm's `hosted-git-info` and crates.io build the same address. GitHub's documentation does not mention it.

**Recommended approach** ([section 6](source-link-address.md#6-recommendation-for-this-repository)). The address names
`HEAD` by default, and the setting takes a branch, a tag or a commit instead. Its documentation says what the default
costs: the links follow the branch and not the released version, so a line can move and a moved file is not found.

**Not taken.**

- A named branch. No single name is right for every repository, and a wrong one breaks every link without a message.
- The release's tag. It needs a convention for the tag's name and fails at every snapshot.
- The commit. It needs `git` in the build.

### The Dokka release

**Found** ([`dokka-release.md`](dokka-release.md), F1 to F8).

- Dokka 2.3.1 came out on 2026-12-08. It is the only release since 2.3.0 and it carries the fix for issue 4620. The
  parent's research ([`publishing-plugin-shape.md`](../../research/publishing-plugin-shape.md), F5 and claim 17) was read
  two days earlier and found the fix in no release.
- The fix reports unresolved types after the filters, so a type that only an undocumented member names is no longer
  reported. A type that a documented member names still is.
- 2.3.1 also ends a failure of 2.3.0 on modules that mix Java and Kotlin sources. No default, setting or task name of the
  Gradle plugin changed.
- Both releases embed a compiler from before Kotlin 2.5.0's final release: 2.3.0 a development build, 2.3.1 the release
  candidate.

**Recommended approach** ([section 6](dokka-release.md#6-recommendation-for-this-repository)). The catalog moves to 2.3.1,
for the plugin and for this repository's own build alike, and a test with the two modules of question 3 fails if a later
Dokka brings the warning back.

**What follows from it.**

- One warning is new in 2.3.1: an unresolved type in the context parameters of a documented property. Under
  `failOnWarning` it fails the library that has one, as every other unresolved type in a documented signature already does.
- Dokka's compiler lags Kotlin's. A language feature that changed between the release candidate and 2.5.0 would show in
  the API reference first.

**Not taken.** Staying on 2.3.0 and documenting the failure: the library could only give up a private member or widen a
dependency to `api`. Waiting for a release on the final compiler: there is none, and Dokka's main branch is still on the
release candidate.
