# As built: CI's builds ask a mirror of Maven Central first

## Deviations

- **`MavenCentralMirrorIntegrationTest` starts two offline nested builds, not one** (plan section 3, item 3). Section 4
  asks for two samples with different settings, and a build has one settings file, so each sample is a build of its own.
  The comment above the test sets in `build-logic/build.gradle.kts` says one nested build a test.
