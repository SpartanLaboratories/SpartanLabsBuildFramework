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

## Verification results

The 19 load-bearing claims at the end of the findings file, and six statements of its body that a release rests on, were
re-checked against their sources on 2026-12-23. Every one holds. None fails and none is unclear. 0.37.0 is still the
newest release of the publish plugin.

### Holds, with a narrower reading

None of these changes a recommendation.

- **"It drops nothing" ([section 3](central-upload-and-its-outcomes.md#3-what-the-plugin-does-at-the-end-of-the-build-source-at-tag-0370),
  claim 14).** True of a build that does not run the drop task. In a build in which `dropMavenCentralDeployment` ran and
  another task then failed, the plugin still deletes the deployment that was named; and in a build that both drops and
  uploads, the new upload's id takes the place of the one that was named. So the drop task never runs in one build with a
  publish task.
- **Claim 11, no upload after a failure.** Only a task's failure counts. A failure outside a task does not stop the
  upload.
- **Claim 18, events before the close.** Gradle waits at most 60 seconds for the task events to be delivered before it
  closes the service.
- **Claim 4, the POM.** The page also requires the licence's entry, which the claim's quotes leave out and the table in
  section 1 has.
- **`AUTOMATIC` (section 3).** The Gradle properties `mavenCentralAutomaticPublishing` and `SONATYPE_AUTOMATIC_RELEASE`
  would also make an upload automatic. The repository's convention passes `automaticRelease = false`, so neither is read.
- **[#1341](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/1341) (Pitfalls).** The timeout there was on
  the upload request, 60 seconds after the bundle was sent, so no id was printed. It is the case "the upload request
  fails" of section 4, not the wait limit.
- **The publishing limits (section 1).** What a namespace has used, and the threshold that applies to it, are shown only
  in the Portal's Usage Center, behind a sign-in.

### Measured in trial builds

Run on 2026-12-23 on Gradle 9.7.1, outside this repository's checkout.

- **The release's files, signed.** In a copy of this repository with both version lines at `1.0.0`, one build of the five
  modules' `publishToMavenLocal`, into an empty folder and with a throwaway key, writes the 32 files of
  [section 1](central-upload-and-its-outcomes.md#1-what-central-requires) in nine version folders and nothing else. Each
  has an `.asc` that `gpg --verify` accepts. Every POM has a name, a description, an address, the licence, the developer
  and the source repository, and no POM, module metadata file or catalog names a snapshot. This closes the findings' gap
  on their step 2.
- **A library as the README will describe it.** A library of two modules, written from a settings file, a root script and
  a module script, passes `apiDump` and then `build dokkaGeneratePublicationHtml`, and the root's API reference has pages
  for both modules. The plugins and the catalog came from the modules' test publications.
- **A plugin the framework does not carry.** `kotlin("plugin.serialization") version spartan.versions.kotlin`, with
  `apply false` in the root script and without a version in the module, compiles a `@Serializable` class. In a library of
  one module the same line with its version stands in the module's own script. The parent's findings read this shape from
  source and built none
  ([`plugin-distribution-and-consumer-setup.md`](../../research/plugin-distribution-and-consumer-setup.md), Gaps).

### Claims about this repository and the organization's releases

- The file list of section 1 equals what the five modules publish to their `test` repositories, by name, at `1.0.0`.
- The convention signs a publication only in a build that also publishes the module somewhere other than its `test`
  repository (`leaveTestPublicationsUnsigned()` in `build-logic`), so the files of a build that publishes to Maven Local
  are signed as a release's are.
- The gap on a release built on Windows is closed by a release of this organization. `webtools-http` 1.0.0a was uploaded
  from a Windows machine on 2026-12-22 with the plugin's 0.36.0, which names the entries of the zip the same way. Central
  accepted it and serves [every file with its signature](https://repo1.maven.org/maven2/io/github/spartanlaboratories/webtools-http/1.0.0a/).

## Summary

### What has to hold before the upload

**Found** ([`central-upload-and-its-outcomes.md`](central-upload-and-its-outcomes.md), sections 1 and 2).

- The bundle holds 32 files in nine publications, each with a signature and two checksums.
- Central checks form: the sources and javadoc jars beside a jar, a signature and checksums for each file, the entries of
  each POM, and a version that is no snapshot. It does not check that the version is the intended one, what the jars and
  the catalog hold, or that the dependencies are right.
- The release uploads as `AUTOMATIC`, so a deployment that passes the validation is published with no further step, and a
  published version can never be changed, removed or replaced.
- Two requirements show only at the upload: that the credentials may publish to the namespace, and that Central can fetch
  the public key.

**Recommended approach.**

- **Everything Central does not check is held before the landing**, by the repository's own tests at version `1.0.0`: the
  files of each publication, the contents of the jars, the module metadata, the dependencies of the POMs and the
  catalog's versions.
- **The form is rehearsed before the landing**: the five modules published to an empty local folder with a throwaway key,
  and compared with the 32 files.
- **The release step checks what only it can**: that the versions are the intended ones and not on Central yet, that the
  signing key and the credentials are there, and that the public key is on a key server Central reads.

**Not taken.**

- A verification task inside the release build, which would read the very files the upload sends. Central's validation
  covers their form, a failed validation publishes nothing, and the tests cover their contents, so the task would repeat
  both and be one more way for the release build to fail. It becomes worth its cost if a release ever publishes a file
  the tests did not see.
- An upload that waits for a person to publish it. It would give one more look at the files, and it would leave a
  deployment on the Portal that a later step has to publish or drop.

### How long the release waits

**Found** (sections 3 and 4). The plugin stops waiting for the validation after 15 minutes, although its documentation
says 60. The end of the wait changes nothing at Central: the deployment goes on and can still be published. Only the
build's own report of the outcome is lost.

**Recommended approach.** `SONATYPE_CLOSE_TIMEOUT_SECONDS=3600` in the repository's `gradle.properties`, which every
release then uses, whoever starts it.

**Where sources disagreed.** The plugin's documentation says 60 minutes and its code says 15. The code is what runs.

### What each end of the release build means

**Found** (section 4). The line `Uploaded bundle to Central Portal as AUTOMATIC, deployment id: <id>` divides the cases.

- **No such line, and a task failed.** Nothing was uploaded.
- **No such line, and the upload request failed.** It is unknown whether Central has the bundle.
- **The line, and a failed validation.** Nothing is published, and the version is still free.
- **The line, and any other failure.** The deployment may be published now or later.
- **A green build.** The upload is validated, and its publication is under way but not confirmed.

**Recommended approach.**

- After a failed build the deployment's state on the Portal is read before anything else. The same version is uploaded
  again only when nothing was uploaded, or when the deployment is `FAILED` and Maven Central has none of its files.
- After a green build the publication is confirmed when the Portal says `PUBLISHED` and the nine version folders are
  served.
- The build's whole output is kept, since the id is printed once.

**Not taken.** Uploading again at once, which can make a second deployment beside a live one. A script that drops or
publishes a deployment on its own.

### What stays unknown

- How long after the publication the files are served: Sonatype gives no figure, so nothing here states one.
- Whether a failure after the validation can leave some files public: each of the nine folders is looked at before the
  version is used again.
- The validator's full rules, which are not published. A clean rehearsal makes a failed validation unlikely, and a failed
  one costs a correction and a new upload of the same version, not the version.
