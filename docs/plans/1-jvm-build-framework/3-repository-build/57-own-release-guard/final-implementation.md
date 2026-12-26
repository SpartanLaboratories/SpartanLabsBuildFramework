# This repository's build refuses a release of one module beside an upload of another (as built)

- **Plan:** [`plan.md`](plan.md).

## Deviations

1. **`InjectedBuildFeatures` carries KDoc where the plan has a line comment** ([`plan.md`](plan.md#3-fix) section 3,
   `PublicationDefaults.kt`). The interface and its property `buildFeatures` are `internal`, and the documentation
   standard asks for KDoc on every `internal` declaration. The KDoc says what the plan's comment says: a precompiled
   script plugin has no constructor to inject into, so the service comes through `ObjectFactory`.
2. **The test commands took the repository's mirror of Maven Central** ([`plan.md`](plan.md#4-regression-test)
   section 4, **Run**). Maven Central answered HTTP 429 ("too many requests"), so each command ran with
   `-I .github/gradle/maven-central-mirror.init.gradle.kts`, and the nested builds had the same script in
   `build/testkit/home/init.d`, as CI's have. The tasks and the test filters are the plan's.
3. **`PublicationConventionComponentTest` has one more test**, which the plan does not list
   ([`plan.md`](plan.md#4-regression-test) section 4):
   `release - an upload has the two tasks and the version that the check of an upload reads`. On a version-catalog module
   at `1.0.0`, `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing` are registered, and the
   first's input `version` is `1.0.0`. The check finds all three by name, so `check` notices when a later Maven publish
   plugin renames one.
4. **`UploadWithoutReleaseGatingTest` is a further new class**, which the plan does not list
   ([`plan.md`](plan.md#4-regression-test) section 4), in `build-logic`'s gating set, whose task description names it.
   Beside another module's release, `checkUploadWithoutRelease` passes an upload at `1.0-SNAPSHOT` and fails one at
   `1.0`. The decision stands between a build and a release, which cannot be undone, so the pre-commit set covers it, as
   `build-publishing`'s does for its own.
