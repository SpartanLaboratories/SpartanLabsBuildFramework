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
