# Changelog

All notable changes to `markers-core`, the organization's markers, are documented in this file. The markers have their
own version line, `markersVersion` in the root `gradle.properties`; the framework's changes are in the root
[`CHANGELOG.md`](../CHANGELOG.md).

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This module follows the
organization's [versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md):
`Major.Feature.MinorChange`, with an optional trailing letter for a bug fix.

## [Unreleased]

### Added

- `markers-core`, a Kotlin Multiplatform library at `io.github.spartanlaboratories:markers-core`, on the markers' own
  version line.
- `@SupportedExtension` (package `com.spartanlabs.annotation`), which marks a seam of the Supported Extension tier: an
  extension point for a likely but non-core need, which consumers may implement or call, with the same
  semantic-versioning guarantee as Stable Core and no opt-in. Its name, package, targets (class, function, property,
  constructor, type alias), binary retention and binary shape are Stable Core.
- One target, the JVM, published as `io.github.spartanlaboratories:markers-core-jvm`. The root module's Gradle module
  metadata sends a Gradle consumer to it, and the root POM depends on it at scope `compile`, so a Maven build or a build
  that reads only POMs gets the same classes.
- Two floors: the classes are Java 11 bytecode and the JVM variants declare Java 11; and a Kotlin 2.2.0 compiler reads
  them (language and API version 2.3, with `kotlin-stdlib` 2.3.0 as their one dependency). Raising either floor is a
  major release of the markers line.

### Fixed

- The POMs of `markers-core` and `markers-core-jvm` state an SCM connection over `https`, where they stated a `git://`
  address that GitHub no longer serves, and the licence as `Apache-2.0`, with the `https` address of its text and `repo`
  as its distribution (#33).
