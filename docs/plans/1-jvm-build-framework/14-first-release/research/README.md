# Research: the first release

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#14](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14)

The first release uploads five modules to Maven Central in one build, and a published version can never be changed or
taken back. What the repository's own tests cannot show is what Central checks and what is left behind when the upload's
build fails. That is the one question here that rests on facts outside this repository. It has one findings file. The
verification results and the summary of the findings follow the question.

## What the question takes as given

- **The parent research, where it is still current.**
  - [`plugin-distribution-and-consumer-setup.md`](../../research/plugin-distribution-and-consumer-setup.md), F7: a
    verified namespace covers every group below it, so the three plugin markers publish under
    `io.github.spartanlaboratories.build.*`; a marker has `pom` packaging and needs POM metadata and a signature, and no
    jars; Central takes no `-SNAPSHOT`.
  - [`version-catalog-publication.md`](../../research/version-catalog-publication.md), 3.3: a catalog with `toml`
    packaging is on Central with no jar of any kind, as Ktor's and Kotlin Wrappers' are.
  - [`markers-multiplatform-publication.md`](../../research/markers-multiplatform-publication.md), F1, F10 and F11: what
    the root publication of a Kotlin Multiplatform library holds, the Dokka javadoc jar on each of its publications, and
    the one deployment a build uploads for all its modules.
  - [`publishing-plugin-shape.md`](../../research/publishing-plugin-shape.md): how `com.vanniktech.maven.publish` 0.37.0
    prepares a module's files.
- **The versions.** Gradle 9.7.1, `com.vanniktech.maven.publish` 0.37.0 and the Kotlin Gradle plugin 2.5.0.
- **The release.** One Gradle build names `publishAndReleaseToMavenCentral` for each of `build-base`,
  `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`. It uploads nine publications: the three
  plugin modules, their three markers, the catalog, and the root and JVM publications of the markers.
- **The repository's setting.** Its publication convention calls
  `publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)`, so a release
  waits until Central has validated the upload, and an upload without the release task is never released.

The question is examined from three sides wherever they bear on it: established practice, the conventions a consumer of a
library on Maven Central relies on and this organization's repositories follow, and idiomatic Kotlin.

## Question

### 1. What has to hold before the upload, and what each way it can end means

What does Maven Central check in a bundle of these five modules, which of its checks can be made before the upload, and
what may have been published after each way the uploading build can end?

- **Options.**
  - **The checks before the upload.** Every requirement checked on the files before the upload, or the ones Central's
    validation covers left to it, since a deployment that fails validation publishes nothing.
  - **The wait.** The plugin's own limit on the wait for the validation, 15 minutes, or a longer one for a bundle of nine
    publications.
  - **After a failed build.** The same version uploaded again at once; the deployment's state read first and then dropped,
    left to finish or uploaded again; or nothing done until a person has looked.
- **Requirements an answer must meet.**
  - It names what Central requires for each kind of module in the release: a jar module, a marker with `pom` packaging, a
    `toml` catalog, and a Kotlin Multiplatform root with its JVM module.
  - It names every state a deployment can be in, and says in which of them a version can still be published.
  - It says, for each way the Gradle build can end, whether something may have been published and what to read first: the
    build fails before the upload, during the upload, on a failed validation, at the limit of the wait, or on a lost
    connection while it waits; and the build succeeds.
  - Nothing it recommends drops or releases a deployment on its own.
- **Evidence that would settle it.**
  - Sonatype's documentation of the requirements, of the Portal's deployment states and of what can be done in each, and
    its statements on changing or removing a published version.
  - The publish plugin's source at its tag 0.37.0: the end of its build service, its wait for the validation, its limits,
    and any task it has for a deployment that is left over.
  - The files of comparable artifacts on Maven Central.
- **Findings:** [`central-upload-and-its-outcomes.md`](central-upload-and-its-outcomes.md)
