# Research: this repository's build on its own releases

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#65](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65)

The roadmap has this repository build itself with the framework's releases as far as a release can. Three questions
decide how far that is, what the framework needs for it, and what happens when the release that builds this repository
is at fault. Two have a findings file each. The third is answered by findings the framework's own design rests on. The
verification results and the summary of the findings follow the questions.

## What the questions take as given

- **The research of the framework's design, where it is still current.**
  - [`self-hosting-gradle-mechanics.md`](../../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md): how a
    build of several modules takes an earlier release of itself (F1 to F4), what each module could take at the first
    release (section 3.3), where the version can stand and what moves it (F8), and a defective release and its own fix
    (F9).
  - [`self-hosting-prior-art.md`](../../1-jvm-build-framework/research/self-hosting-prior-art.md): how other plugin
    projects build themselves.
  - [`central-upload-and-its-outcomes.md`](../../1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md):
    what Maven Central checks and what each end of an upload leaves behind.
- **The versions.** The framework's `1.0.0` as Maven Central serves it, Gradle 9.7.1, the Kotlin Gradle plugin 2.5.0 and
  `com.vanniktech.maven.publish` 0.37.0.
- **A build uses only what is already published.** The release that first holds a capability is built without it.

## Questions

### 1. Which of this repository's conventions can a release take over?

- **Options.** For each convention of `build-logic`: it stays; a release takes part of it, such as the base plugin alone
  or everything but the publication; or a release takes all of it. For the version of the release: the import of the
  released catalog in the settings, an entry in a catalog file of this repository, or the root script.
- **Requirements an answer must meet.**
  - What a module publishes is the same as before, byte for byte, or each difference is named.
  - The module passes the checks a library's module passes, or the ones it leaves out are named.
  - The release comes from Maven Central at one exact version, and a bot can move that version.
  - This repository can still be built when no release can build it.
- **Evidence that would settle it.** This repository's own modules built by the release, and by a release that has what
  `1.0.0` lacks; the published files compared; Dependabot's source, and what it did in projects of the same form.
- **Findings:** [`own-build-on-a-release.md`](own-build-on-a-release.md)

### 2. What does publishing a Gradle plugin module and a version catalog take, and in what form?

- **Options.** Both kinds of module in the publishing plugin; a plugin of its own for each; or both left on
  `build-logic`'s convention.
- **Requirements an answer must meet.**
  - The published files are those of today.
  - Each check of the publishing plugin either applies to the kind or is left out for a reason.
  - A library that publishes today sees no change.
  - A new plugin id is a name to keep through every `1.x` release, so it has to hold more than a few lines and have a
    user besides this repository.
- **Evidence that would settle it.** The source of the Maven publish plugin and of Gradle's own plugin development
  plugin at the versions in use; the publishing plugin's source; a trial; the builds of the organization's other
  repositories.
- **Findings:** [`publishing-a-plugin-and-a-catalog.md`](publishing-a-plugin-and-a-catalog.md)

### 3. How is a fix released when the release that builds this repository is at fault?

- **Options.** The version moved back to an earlier release; the faulty part overridden in the module's script; the
  module put back on `build-logic`'s convention; or the build made from its own current source in place of a release.
- **Requirements an answer must meet.**
  - The fix can be built and published with what is on Maven Central or in this repository's history.
  - Nothing rests on changing or withdrawing a published version.
  - It covers the first release after a module has moved, for which no earlier release publishes the module's kind.
- **Evidence that would settle it.** Maven Central's rules on published versions and on failed uploads; how a build of
  several modules resolves an earlier release of itself.
- **Findings:** F9 of
  [`self-hosting-gradle-mechanics.md`](../../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md), sections 1
  to 4 of
  [`central-upload-and-its-outcomes.md`](../../1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md),
  and section 4 of [`own-build-on-a-release.md`](own-build-on-a-release.md). The summary below puts them together.

## Verification results

The load-bearing claims of both findings files, and the two rules of Maven Central that question 3 rests on, were
re-checked against their sources on 2026-12-25. Every one holds. None fails and none is unclear.

### Holds, with a narrower reading

None of these changes a recommendation.

- **Dependabot on a settings script** ([`own-build-on-a-release.md`](own-build-on-a-release.md), claims 2 and 3). The
  version has to stand as a literal on one line with its coordinates, and the repository needs a root build script,
  which this one has.
- **The order in which the Maven publish plugin recognises a module**
  ([`publishing-a-plugin-and-a-catalog.md`](publishing-a-plugin-and-a-catalog.md), claim 1). It holds only where the
  build states no kind itself: a stated kind ends the search.
- **Gradle's publications for a plugin module** (the same file, claim 2). Gradle makes them once the script has run, and
  only while its own switch for them, `automatedPublishing`, is on, which is its default.
- **A plugin marker's name and description** (the same file, claim 3). Where the plugin's declaration states none,
  Gradle sets the default to nothing, which clears an earlier default. A value that was set, and not given as a
  default, stays.
- **What Maven Central requires of a POM.** A name, a description and an address
  (<https://central.sonatype.org/publish/requirements/>). The page names no exception for a component without a jar and
  does not say that there is none.
- **A failed upload publishes nothing.** This follows from the order of the steps: an upload is published only after its
  validation has passed (<https://central.sonatype.org/publish/publish-portal-api/>). It covers a failed validation. No
  page says what a failure during the publishing itself leaves behind.

### Measured in trial builds

Sections 1 and 2 of [`own-build-on-a-release.md`](own-build-on-a-release.md): the two test modules on `1.0.0`, named in
the settings and in a catalog file; the four published modules on a trial release; the 21 published files and the 124
files of the API reference, compared with those of today's build.

### Claims about this repository

Every line cited was read at `988ddea`. No commit since the tag `1.0.0` changes a source file of the plugins or the
catalog.

## Summary

**How far a release can build this repository.** All of it but `build-logic`, one step behind each capability.

| Module | The first release that can build it | What that needs |
|---|---|---|
| `test-harness`, `acceptance-tests` | `1.0.0` | Nothing |
| `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` | The release whose publishing plugin takes a Gradle plugin module and a version catalog | Two more kinds of module in that plugin |
| `markers-core` | The release that holds the multiplatform plugin and the Kotlin floor for consumers | [#68](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68) and [#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) |

**What it gains.**

- **The framework's releases pass the checks a library's do.** `1.0.0` was published by `build-logic`'s own convention
  and ran none of the publishing plugin's checks
  ([`14-first-release/consequences.md`](../../1-jvm-build-framework/14-first-release/consequences.md), line 185).
- **A fault in a release, or in the way a library takes one, is met here first.** The next release of the framework is
  then also the first upload through the publishing plugin.
- **About two thirds of `build-logic` goes,** with most of the 2,000 lines of tests that hold its conventions. What
  stays is how this repository's tests run, and what `build-base` generates.
- **The published files do not change,** so nobody who uses them sees the move.

**What it costs.** Each plugin module's script is 13 lines longer. A new setting, a newer carried tool and a new check
reach this repository's own modules one release late. Until the markers move, two sources of conventions stand in one
build.

**What the publishing plugin needs.** Two more kinds of module, and no plugin id
([`publishing-a-plugin-and-a-catalog.md`](publishing-a-plugin-and-a-catalog.md), sections 2 and 3). The Maven publish
plugin it carries publishes both already. A plugin for Gradle plugin modules would hold two lines, one for a catalog
none, and no other repository of the organization publishes a module of either kind.

**What names the release.** The import of the released catalog in the settings, the way the README gives a library
([`own-build-on-a-release.md`](own-build-on-a-release.md), section 5).

**When the release that builds this repository is at fault:**

| When | The way back |
|---|---|
| The release fails this repository's checks | The change that would take it up fails and is not made. The fix is built with the release already in use |
| The fault shows later | The version goes back to the last good release in the change that fixes it. That release published the faulty one, so it can publish the fix. A setting only the newer release has goes back with it |
| No earlier release publishes the module's kind, which is so until one release was made through the plugin | The change that moved the modules is reverted, and `build-logic`'s convention publishes the fix as it published `1.0.0` |
| Maven Central refuses the upload | Nothing was published and the version is free. The module's script can set what is missing, or one of the ways above |
| The fault is in files already published | They cannot be changed. The fix is a new version, by one of the ways above |

`build-logic` takes nothing from a release, so it always builds.

**Where sources disagreed.** The framework's design puts the release's version in a catalog file of this repository, on
the reading of Dependabot's source that it moves such an entry. GitHub refuses that change today, and what Dependabot
did in other projects decides it: the import in the settings is moved. Section 6 of the
[superseded architecture](../superseded/architecture-2026-12-25.md) reads that the harness's in-memory project tests
need a test JVM without logback, which the JVM library plugin brings. With logback on the class path they pass, and
what stops them is the harness's own binding of it.

**What does not fit.**

- A plugin of its own for either kind: a name to keep, with next to nothing behind it and one user.
- The base plugin alone on a module: 17 lines leave a convention that goes as a whole one step later.
- `build-logic` on a release: it is the way back when no release works.
- The build made from its own current source: a fault then stops the build that has to make its fix, and nothing here
  meets the files as Maven Central serves them.

**What stays uncertain.** No upload was made, no build ran on this repository's CI, none ran on a newer Gradle or Kotlin
than the release was built against, and Dependabot has not run on this repository.
