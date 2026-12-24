# The upload to Maven Central: what is checked, and what each end of the build leaves behind

## Question

What does Maven Central check in a bundle of the framework's five modules, which of those checks can be made before the
upload, and what may have been published after each way the uploading build can end?

An answer must cover a jar module, a `pom` marker, a `toml` catalog and a Kotlin Multiplatform root with its JVM module;
name every deployment state and say which can still publish; cover a build that fails before the upload, during it, on a
failed validation, at the limit of the wait and on a lost connection, and a build that succeeds; and recommend nothing
that drops or releases a deployment on its own. Versions: Gradle 9.7.1, `com.vanniktech.maven.publish` 0.37.0, Kotlin
2.5.0. Sources were read on 2026-12-23.

## Bottom line

- The bundle holds 32 files in nine publications, each with `.asc`, `.md5` and `.sha1`: 128 entries. All of Central's
  documented requirements can be checked on files before the upload; only the upload itself shows that the token may
  publish to the namespace and that Central can fetch the public key.
- The release uploads with `publishingType=AUTOMATIC`: once accepted, a deployment that passes validation is published
  with no further step, and the documented API can stop only a `VALIDATED` or `FAILED` one. The last real check is the
  one made before the upload.
- **The plugin never drops a deployment when something goes wrong.** A wait that reaches its limit, a failed status
  request or a lost connection fails the build while Central carries on and may publish.
- Read the log for `Uploaded bundle to Central Portal as AUTOMATIC, deployment id:`. Present: read that deployment's
  state before anything else. Absent: a failed task means nothing was uploaded, but a failed upload request leaves it
  unknown, so read the Portal's Deployments page.
- A green build means **validated**, not published. Confirm `PUBLISHED` and the files on `repo1.maven.org` afterwards.
- A `-SNAPSHOT` version on either version line is silently left out of the bundle and sent to the snapshot repository
  instead. Check `version` and `markersVersion` first.

## Findings

### 1. What Central requires

Tier: established (Sonatype's specification) unless marked. Source:
[requirements](https://central.sonatype.org/publish/requirements/).

| Publication | Count | Main files of each, named `<artifact>-<version>…` |
|---|---|---|
| Plugin module (`build-base`, `build-jvm-library`, `build-publishing`) | 3 | `.jar`, `-sources.jar`, `-javadoc.jar`, `.pom`, `.module` |
| Plugin marker (`…build.<name>.gradle.plugin`) | 3 | `.pom` |
| `build-catalog` | 1 | `.toml`, `.pom`, `.module` |
| `markers-core` (root) | 1 | `.jar`, `-sources.jar`, `-javadoc.jar`, `-kotlin-tooling-metadata.json`, `.pom`, `.module` |
| `markers-core-jvm` | 1 | `.jar`, `-sources.jar`, `-javadoc.jar`, `.pom`, `.module` |

The file sets match what the modules' `build/test-repo` folders hold from local runs (unsigned snapshots).

| Requirement | Applies to | Check on the files |
|---|---|---|
| `-sources.jar` and `-javadoc.jar` beside a jar; contents are not judged | every jar publication | the file list |
| `.md5` and `.sha1`, hex; `.sha256`/`.sha512` optional | every file except `.asc` | recompute and compare |
| A GPG `.asc` for every file; no `.asc` for checksums | every main file | `gpg --verify x.asc x` |
| Public key on `keyserver.ubuntu.com`, `keys.openpgp.org` or `pgp.mit.edu` | the key | `gpg --keyserver keyserver.ubuntu.com --recv-keys <fingerprint>` into an empty `GNUPGHOME` |
| Signed with the **primary** key, not a subkey ([GPG page](https://central.sonatype.org/publish/requirements/gpg/)) | the key | the fingerprint `gpg --verify` reports is the primary's |
| Coordinates; `packaging` unless `jar`; `name`, `description`, `url`; `licenses`; `developers`; `scm` | every POM | parse each POM |
| Version does not end in `-SNAPSHOT` | every publication | file names and POMs |
| No dependency on a `-SNAPSHOT` (**one report** of the validator's message, [2025-10](https://community.sonatype.com/t/deployment-error-dependencies-to-snapshot-versions-not-allowed/15647)) | every POM | search POMs, `.module` files and the `.toml` for `SNAPSHOT` |

- The POMs the repository generates carry every required element. Their developer entry has `id`, `name` and `url`, no
  e-mail or organization; Sonatype's example shows e-mail and organization, and its text does not list the fields.
- The jar rule's wording ("packaging other than `pom`") would include a `toml` catalog. In practice a catalog with no
  jars is accepted: **common practice**,
  [Ktor 3.6.2](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/) holds only `.toml`, `.pom`, `.module`
  with their `.asc`, `.md5`, `.sha1`.
- A marker on Central holds only the POM and its three companions
  ([vanniktech 0.37.0's](https://repo1.maven.org/maven2/com/vanniktech/maven/publish/com.vanniktech.maven.publish.gradle.plugin/0.37.0/)).
  A multiplatform root also carries `-kotlin-tooling-metadata.json`, signed and checksummed
  ([Okio 3.18.2](https://repo1.maven.org/maven2/com/squareup/okio/okio/3.18.2/)).
- Not checked by Central, so wrong values publish: whether the version is the intended one, what the jars and the catalog
  contain, whether release dependencies are right. (The requirements page only "recommends" correct dependencies.)
- The plugin puts `md5` and `sha1` in the zip by default and leaves out `.asc.*` checksums and `maven-metadata*`
  ([`DeploymentFiles.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/DeploymentFiles.kt)).
  The Gradle property `mavenCentralChecksums` would change the set.
- [Publishing limits](https://central.sonatype.org/publish/maven-central-publishing-limits/), in effect since
  2026-10-01, are monthly and aimed at the top tenth of those who publish; one release of 128 files is far below the
  published percentiles. Artifacts "of commercial nature" need a paid plan regardless of volume.

### 2. Deployment states, and what can be done

Tier: established. Source: [Publisher API](https://central.sonatype.org/publish/publish-portal-api/).

| State | Meaning | Can this version still be published by it? | What a person can do |
|---|---|---|---|
| `PENDING` | waiting for validation | yes, automatically | wait |
| `VALIDATING` | being validated | yes, automatically | wait |
| `VALIDATED` | passed | yes. `AUTOMATIC` proceeds alone; `USER_MANAGED` waits for a person | publish (`USER_MANAGED`) or drop |
| `PUBLISHING` | being uploaded to Maven Central | yes | wait |
| `PUBLISHED` | on Maven Central | already is | nothing; no removal |
| `FAILED` | an error, detailed in `errors` | no | read the errors; drop, or keep for support |

- A release build's deployment is `AUTOMATIC`, so there is no dependable moment to drop it unless it fails.
- **Same version after a failed validation.** The [Portal guide](https://central.sonatype.org/publish/publish-portal-guide/)
  says to fix the build and start a new deployment with the updated zip. A failed validation publishes nothing, so the
  version is still free; no Sonatype sentence says "the same version" in those words. Dropping the failed deployment is
  not stated to be a precondition, and Sonatype asks to keep it when requesting support.
- **A published version cannot be changed, removed or replaced**
  ([FAQ](https://central.sonatype.org/faq/can-i-change-a-component/),
  [immutability](https://central.sonatype.org/publish/requirements/immutability/)). The only remedy is a new version.
- **When files are served.** No Portal page read here gives a time from `PUBLISHED`, or from the start of `PUBLISHING`,
  to the files on `repo1.maven.org`. See Gaps.
- Deployments are removed from the Portal's list after 90 days
  ([guide](https://central.sonatype.org/publish/publish-portal-guide/)).

### 3. What the plugin does at the end of the build (source at tag 0.37.0)

Tier: established (the source). Files:
[`MavenCentralBuildService.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt),
[`SonatypeCentralPortal.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/central-portal/src/main/kotlin/com/vanniktech/maven/publish/portal/SonatypeCentralPortal.kt),
[`Properties.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Properties.kt).
0.37.0 (2026-06-21) is still the newest release.

- **During the tasks** each module writes its files to its own `build/publishing/mavenCentral` (emptied first) and
  registers with one build service. A `-SNAPSHOT` project returns early from registration, and its publish tasks target
  the snapshot repository directly.
- **When it uploads.** In the service's `close()`, after all tasks, and only if no task reported a failure. All
  registered modules are zipped into `<root>/build/publish/<name>-<millis>.zip` and sent as one deployment. `<name>` is
  `io.github.spartanlaboratories-<version>` when both version lines are equal, else
  `io.github.spartanlaboratories-<millis>`. It is `AUTOMATIC` if any module ran the release task.
- "Success" means "no task failed", not "the build succeeded": a failure that is not a task's does not stop the upload.
  Gradle 9.7.1 delivers all task events before `close()`.
- **What it prints.** `Uploaded bundle to Central Portal as AUTOMATIC, deployment id: <id>` (lifecycle), then at warn
  level `Validating deployment <id>...` and one line per new state.
- **When it returns** (with `VALIDATED`, which the repository passes): at the first `VALIDATED`, `PUBLISHING` or
  `PUBLISHED`. A failure during publishing, after that, is never reported to the build.
- **How it fails.** Each is an `IOException` out of `close()`, which Gradle reports as
  `Failed to stop service 'maven-central-build-service'.` with the cause below it:

| Case | Cause printed |
|---|---|
| Upload answered with an error | `Upload failed: <body>` |
| Upload connection lost or timed out | the network exception (for example `timeout`); **no id was printed** |
| Validation failed | `Deployment <id> failed validation:` then `Publication <purl>:` and `* <error>` lines |
| Wait limit | `Deployment validation timed out after 900s. Last known state: <state>` |
| A status request answered with an error | `Failed to check deployment status for <id> code: <n> msg: <body>` |
| A status request lost | the network exception; no retry |

- **It drops nothing** in any of these. The only delete call runs after a build with no failed task in which the drop
  task ran. After a failed task, nothing has been uploaded, so there is no id to drop.
- **Limits** (Gradle properties, seconds): `SONATYPE_CLOSE_TIMEOUT_SECONDS` 900, `SONATYPE_POLL_INTERVAL_SECONDS` 5,
  `SONATYPE_CONNECT_TIMEOUT_SECONDS` 60 (used for connect, read and write). The plugin's
  [`docs/central.md`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/central.md) says the
  wait defaults to 60 minutes; the code says 15.
- **Drop task.** `dropMavenCentralDeployment --deployment-id <id>`
  ([source](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/DropMavenCentralDeploymentTask.kt)),
  registered in every publishing project; name one, such as `:build-base:dropMavenCentralDeployment`. It works only on a
  `VALIDATED` or `FAILED` deployment.

### 4. The ways the build can end

The "published?" column assumes release versions. "Portal" is
`https://central.sonatype.com/publishing/deployments`.

| The build ends | May anything be published? | How to tell | Read first, then |
|---|---|---|---|
| A task fails (before the upload) | No | no `Uploaded bundle` line; a `> Task … FAILED` | the first failed task. Fix, run again, same version |
| The upload request fails | **Unknown.** An error answer probably made no deployment; a lost connection may have | `Upload failed:` or a network error, no id | the Portal's list. A deployment there will publish if valid: treat it as the wait limit below. Upload again only when none exists for these coordinates, or it is `FAILED` |
| Validation fails | No | `failed validation:` with the errors | the errors, also on the Portal card. Fix, upload the same version |
| Wait limit | **Yes, it may, now or later** | id printed, `timed out after` | that id's state. `PENDING`/`VALIDATING`/`PUBLISHING`: wait. `FAILED`: as above. **Do not upload again** |
| Status request fails or connection lost | **Yes, it may** | id printed, then the error | the same as the wait limit |
| Success | Yes: validated, publication under way | `validated successfully` or a later state | the Portal until `PUBLISHED`, then the nine version folders on `repo1.maven.org`. If `FAILED` here, check `repo1` for each coordinate before choosing a version |
| Interrupted (Ctrl+C, daemon or machine lost) | **Unknown** | any | the Portal's list, then as above |

## How comparable projects do it

No common tool or convention exists; each project that checks does it through a repository on disk.

- **kotlinx.coroutines 1.10.2**: `publishToMavenLocal`, then a separate
  [`integration-testing`](https://github.com/Kotlin/kotlinx.coroutines/tree/1.10.2/integration-testing) build whose
  `mavenTest` set resolves the published artifacts and checks their contents (`MavenPublicationMetaInfValidator`,
  `MavenPublicationVersionValidator`).
- **vanniktech plugin 0.37.0**, its own tests
  ([`JavaPluginTest.versionCatalogProject`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/JavaPluginTest.kt)):
  `assertThat(result).artifact("toml").isSigned()`, `.pom().isSigned()`, `.pom().matchesExpectedPom("toml")`.
- **JReleaser** (current guide): `applyMavenCentralRules` checks POMs, signs, and requires `-sources.jar` and
  `-javadoc.jar` in a staging directory before deploying
  ([reference](https://jreleaser.org/guide/latest/reference/deploy/maven/maven-central.html)). It is another release
  tool, useful here only as a list of what is worth checking.
- **Sonatype** offers a `VALIDATED` deployment as a repository to resolve from
  ([API, manual testing](https://central.sonatype.org/publish/publish-portal-api/)). This needs a `USER_MANAGED` upload,
  so it is not part of an `AUTOMATIC` release.
- **This repository** already has the pieces: each module's `test` file repository and gating tests that read the
  generated POMs and module metadata.

## Pitfalls and regrets

- **Treating a red build as "not released".** Reported with Sonatype's API slow: the build failed on `timeout` although
  the upload had arrived and reached `VALIDATED`
  ([#1341](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/1341), open, 2026-03).
- **The 15-minute limit.** Users hit it waiting for `PUBLISHED`
  ([#1206](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/1206), 2025-11); 0.36.0 changed the default to
  wait only for validation. A limit stops the waiting, never the publishing.
- **Running the release again at once** can create a second deployment beside a live one.
- **A test-repository check proves nothing about signatures here**: the repository's convention leaves signing off when
  only the `test` repository is published to.
- **`publishToMavenLocal` leaves a release version in `~/.m2`** that can shadow the real artifact later. Point it at a
  scratch directory with `-Dmaven.repo.local=<dir>`.
- **Missing credentials** end in a confusing service error in some versions
  ([#1116](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/1116)); 0.37.0 checks them in the prepare
  task, which fails before any upload.
- **Windows.** The plugin names zip entries with the platform separator (`toRelativeString`), so a bundle built on
  Windows has backslashes. The same behaviour in Sonatype's Maven plugin is reported as accepted by Central
  ([issue 13](https://github.com/sonatype-nexus-community/central-publishing-maven-plugin/issues/13), 2026-11; **one
  report**). No report either way was found for this plugin.
- **Losing the id.** It is printed once. Keep the release build's whole output.

## Recommendation for this repo

Check the files before the upload, even though a failed validation publishes nothing: a passed one publishes
immediately, and Central judges form, not content.

**Before the upload**, on the release commit, with the signing key available:

1. `version` and `markersVersion` are both the intended release versions, neither a `-SNAPSHOT`.
2. In one build, for the five modules, `publishAllPublicationsToTestRepository publishToMavenLocal
   -Dmaven.repo.local=<empty scratch directory>`. Nothing leaves the machine; because Maven local is also a target, the
   test repositories hold **signed** files with checksums.
3. Over those repositories: the 32 main files above and no others; each with a verifying `.asc` from the primary key and
   matching `.md5` and `.sha1`; every POM with the required elements; the plugin markers' POMs and the root POM
   depending on their module at the release version; the catalog naming the three plugins at it; no `SNAPSHOT` in any POM, `.module` or `.toml`.
4. The public key, fetched from `keyserver.ubuntu.com` into an empty keyring, is unexpired and verifies a signature.
5. None of the nine version folders exists on `repo1.maven.org`, and the Portal lists no live deployment for them.

A scripted form of step 3 is worth more than a checklist. A stronger variant puts it in the release build itself: a
verification task that reads each module's `build/publishing/mavenCentral` and must run after the publish tasks. If it
fails, a task has failed and the service uploads nothing, so it checks the very files that would be sent, with the
release still one build.

**The release build**: the five `publishAndReleaseToMavenCentral` tasks, with
`-PSONATYPE_CLOSE_TIMEOUT_SECONDS=3600 --stacktrace`, output kept. The longer wait is preferable to 15 minutes because
ending the wait early changes nothing on Central and only leaves the outcome unread.

**After a failed build**, neither upload again at once nor freeze: read the id and the state, then follow the table in
section 4. Upload the same version again only when nothing was uploaded, or the deployment is `FAILED` and `repo1` has
none of the files. Publishing and dropping stay manual acts; no script should call either.

## Load-bearing claims

Sonatype pages: read 2026-12-23, undated. Plugin: tag 0.37.0. Gradle: tag v9.7.1.

1. Jar modules need sources and javadoc. "Projects with packaging other than pom have to supply JAR files that contain
   Javadoc and sources." <https://central.sonatype.org/publish/requirements/>
2. Checksums. "All files deployed need to have valid checksum files (containing hex-encoded checksum value): .md5 and
   .sha1 are required, .sha256 and .sha512 are supported but not mandatory." Same page.
3. Signatures. "All files deployed need to be signed with GPG/PGP and a .asc file containing the signature must be
   included for each file." and ".asc files don't need checksum files, nor do checksum files need .asc signature files."
   Same page.
4. POM and version. "We require the presence of name , description and a url", "Developer information is also required",
   "The connection to your source control system is another required element", "The version can be an arbitrary string
   but cannot end in -SNAPSHOT". Same page.
5. Key servers. "Current GPG Keyservers supported by Central Servers are: keyserver.ubuntu.com" (also
   `keys.openpgp.org`, `pgp.mit.edu`); "you must use the primary key to sign".
   <https://central.sonatype.org/publish/requirements/gpg/>
6. Automatic publishing. "AUTOMATIC: a deployment will go through validation and, if it passes, automatically proceed to
   publish to Maven Central". <https://central.sonatype.org/publish/publish-portal-api/>
7. States. "VALIDATED: A deployment has passed validation and is waiting on a user to manually publish via the Central
   Portal UI"; "PUBLISHING: A deployment has been either automatically or manually published and is being uploaded to
   Maven Central"; "FAILED: A deployment has encountered an error". Same page.
8. Drop. "If a deployment is in a VALIDATED or FAILED deployment state, it is possible to drop the deployment" and "If
   you are requesting support for a FAILED build please do not drop them". Same page.
9. New deployment after failure. "Once you address those issues in your local build, you can click "Publish Component"
   again to start a new Deployment where you can submit the updated zip file."
   <https://central.sonatype.org/publish/publish-portal-guide/>
10. Immutability. "Once a component has been released and published to the Central Repository, it cannot be altered."
    <https://central.sonatype.org/faq/can-i-change-a-component/>
11. Upload only without a failed task. `if (event.result is FailureResult) { buildIsSuccess = false }` and
    `runEndOfBuildActions(endOfBuildActions.filter { !it.runAfterFailure })` under `if (buildIsSuccess)`; `Upload` has
    `runAfterFailure = false`.
    [`MavenCentralBuildService.kt`, `EndOfBuildAction.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/tree/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central)
12. Snapshots are left out. `if (version.endsWith("-SNAPSHOT")) { return }` in `registerProject`, same file; and
    `repository.setUrl("https://central.sonatype.com/repository/maven-snapshots/")` in
    [`MavenPublishBaseExtension.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt).
13. Returns at validation. `DeploymentState.PUBLISHING -> { … if (!waitForPublishing) { return } }`, and the same for
    `VALIDATED`. `SonatypeCentralPortal.validateDeployment`.
14. Failures throw and delete nothing. `throw IOException( "Deployment validation timed out after ${closeTimeoutSeconds}s. "`
    and `"Failed to check deployment status for $deploymentId code: …"`; `validateDeployment` and `upload` contain no
    delete call. Same file.
15. Defaults. `.gradleProperty("SONATYPE_CLOSE_TIMEOUT_SECONDS") … .orElse(15.minutes)`; connect `.orElse(60.seconds)`,
    poll `.orElse(5.seconds)`. `Properties.kt`.
16. Drop task. `@get:Option(option = "deployment-id", description = "Specify which deployment to drop.")`,
    `NAME = "dropMavenCentralDeployment"`. `DropMavenCentralDeploymentTask.kt`.
17. Gradle's report. `new ServiceLifecycleException("Failed to stop service '" + getName() + "'.", e)`.
    [`RegisteredBuildServiceProvider.java`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/services/internal/RegisteredBuildServiceProvider.java)
18. Events precede close. `serviceProvider.beforeStopping(this::unsubscribeProvider);`, whose `close()` does
    `events.add(END); executor.stop(60, TimeUnit.SECONDS);`.
    [`DefaultBuildEventsListenerRegistry.java`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/internal/build/event/DefaultBuildEventsListenerRegistry.java)
19. Maven local can be redirected. `String localOverride = system.getProperty("maven.repo.local");`
    [`DefaultLocalMavenRepositoryLocator.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/mvnsettings/DefaultLocalMavenRepositoryLocator.java)

## Gaps

- **Time until the files are served** after publishing is not documented for the Portal on any page read. Plan no fixed
  wait; poll `repo1.maven.org`.
- **A failure while publishing** (`FAILED` after `VALIDATED`): Sonatype does not say whether some files can already be
  public. Check every coordinate on `repo1` before reusing the version.
- **Reuse of the version after a failed validation** rests on "nothing was published" and the guide's "new Deployment";
  no sentence states it outright, nor whether an undropped `FAILED` deployment can ever get in the way.
- **Two live deployments of one version**: Central's behaviour is not documented. Avoid making a second.
- **An interrupted build**: whether a cancelled build can still reach the upload with only some modules registered is
  not established. Do not interrupt a release build; if one is, read the Portal.
- **A token without the namespace** was not traced to whether the upload or the validation refuses it. Either way nothing
  is published.
- **The validator's full rule set** is not published; the `-SNAPSHOT` dependency rule above is one that the requirements
  page does not list. No validate-only call is documented, so a clean local check does not guarantee a pass.
- **The local check in step 2** follows from the repository's signing rule and was not run.
- **A release built on Windows** rests on one report about another plugin that Central accepts its zip entry names.
