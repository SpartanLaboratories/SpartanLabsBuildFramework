# What the POM says by default

Read on 2026-12-14. Maven POM reference and Maven SCM pages, and Sonatype's Central requirements, as served that day;
Gradle 9.7.1; `com.vanniktech.maven.publish` 0.37.0 (docs at tag `0.37.0`); the artifacts of section 4 at the versions
named there, from `https://repo.maven.apache.org/maven2`. "Observed" marks what was fetched or run on 2026-12-14; the
rest is what a document or a source file states.

## 1. Question

Which defaults should the settings `pom.license { name; url }` and `pom.developer { id; name; url }` take, should the
POM carry a licence `distribution`, and which `scm` strings derive from `https://github.com/<owner>/<repository>`? An
answer has to meet these requirements:

- Maven Central accepts the POM.
- Every SCM value derives from `https://github.com/<owner>/<repository>` alone, and a reader can use it today.
- A library that sets nothing publishes a correct entry, and the default holds through `1.x`.
- Every library is under the Apache License 2.0; a library can override every value or reach Gradle's `MavenPom`.

## 2. Bottom line

- **Licence: name `Apache-2.0`, address `https://www.apache.org/licenses/LICENSE-2.0.txt`, distribution `repo`.** Maven
  recommends an SPDX identifier as the name (F1), the Apache parent POM uses it (F7), and deps.dev, CycloneDX and the
  Gradle licence-report plugin map it with no table (F5). `repo` is a value Maven documents; an address, today's
  `distribution`, is not (F1).
- **`https`, not `http`, for the licence address.** Apache answers `http` with a 301 to `https` (observed); Maven's own
  example and ten of thirteen sampled Apache-licensed POMs use `https` (section 4); every tool read matches both schemes
  (F5).
- **SCM: `connection` `scm:git:https://github.com/<o>/<r>.git`, `developerConnection`
  `scm:git:ssh://git@github.com/<o>/<r>.git`, `url` `https://github.com/<o>/<r>`, no `tag`.** GitHub removed `git://`
  for good on 2022-03-15, so today's `connection` cannot be used (F3); Central names no protocol check (F2).
- **Developer: `id`, `name`, GitHub profile `url`, no e-mail.** Central requires developer information and accepts a
  GitHub profile in place of a website, without saying which sub-element is mandatory; POMs with only those three are on
  Central (F2, section 4).
- **Against today's values:** the licence name (long form), the licence address (`http`), `distribution` (an address)
  and `scm.connection` (`git://`, dead). `developerConnection` is unchanged; `scm.url` loses a cosmetic trailing slash.

## 3. Findings

Tiers: **Consensus** (a specification or several independent sources), **Practice** (what mature libraries visibly do),
**Observed** (fetched or run on 2026-12-14).

### F1. Maven's text on licence and SCM (Consensus; Maven POM reference)

- "Using an SPDX identifier as the license `<name>` is recommended." `distribution`: "The two stated methods are repo
  (they may be downloaded from a Maven repository) or manual (they must be manually installed)." Its example is
  `Apache-2.0`, `https://www.apache.org/licenses/LICENSE-2.0.txt`, `repo`. [pom.html](https://maven.apache.org/pom.html)
- `connection` is read access, `developerConnection` write access; `tag` defaults to `HEAD`; `url` is "A publicly
  browsable repository". Maven SCM's Git forms are `scm:git:` plus `git://`, `http://`, `https://`, `ssh://` or
  `file://`. [git.html](https://maven.apache.org/scm/git.html)

### F2. What Central requires (Consensus; Sonatype, plus Observed)

- Required: `name`, `description`, `url`, a licence, developer information and SCM. The SCM URL "does not need to be
  public". A GitHub profile is acceptable instead of a website. The page names no check of the licence name's format, of
  the SCM protocol, or of which developer sub-element is mandatory.
  [requirements](https://central.sonatype.org/publish/requirements/)
- Observed: Central holds POMs with three licence-name forms, both address schemes, `distribution` present and absent,
  and `git://` connections (section 4). `kotlinx-coroutines-core` 1.11.0, `kotlinx-serialization-core` 1.13.0,
  `ktor-server-core` 3.6.2 and `detekt-gradle-plugin` 2.0.0-alpha.7 carry an `scm` with only a `url`, though the page
  calls `connection` required. So the Portal checks less than the page says; Sonatype publishes no rule list.
- The page's examples are dated: the licence is `The Apache License, Version 2.0` with an `http` address, the GitHub
  `connection` is `git://`, and the `developerConnection`, `scm:git:ssh://github.com:simpligility/ossrh-demo.git`, mixes
  `ssh://` with a `host:path` colon, which is not a valid URL.

### F3. `git://` is gone from GitHub (Consensus; GitHub, 2021 and 2022)

- GitHub announced that "unencrypted git:// offers no integrity or authentication, making it subject to tampering" and
  disabled it for good on 2022-03-15: "removed the unencrypted Git protocol".
  [blog](https://github.blog/security/application-security/improving-git-protocol-security-github/),
  [changelog](https://github.blog/changelog/2022-03-15-removed-unencrypted-git-protocol-and-certain-ssh-keys/)
- Observed: `git ls-remote git://github.com/git/git.git HEAD` (a public repository, not one of the organization's) timed
  out connecting.
- Replacements: GitHub documents `https://github.com/user/repo.git` and `git@github.com:user/repo.git`, and
  `ssh://git@ssh.github.com:443/<user>/<repo>.git` over the HTTPS port.
  [remotes](https://docs.github.com/en/get-started/getting-started-with-git/about-remote-repositories), [port
  443](https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port)
- `ssh://git@github.com/<o>/<r>.git` is not GitHub's literal form. It is Git's own syntax,
  `ssh://[<user>@]<host>[:<port>]/<path-to-git-repo>` ([git-clone](https://git-scm.com/docs/git-clone#_git_urls)), as in
  GitHub's port-443 example, and `okhttp` 5.5.1 and `okio` 3.18.2 publish it. Not tested with a login (Gaps).

### F4. Where today's values come from (Observed; vanniktech docs, tag `0.37.0`)

`docs/central.md` shows, in its Kotlin example, the long name, `http` for both `url` and `distribution`, and a `git://`
`connection`; in its `gradle.properties` example it shows `Apache-2.0`, `https`, `repo`. One document gives both forms.
[central.md](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/central.md)

### F5. How tools read the licence (Practice; source at the commits named)

- **deps.dev**, and with it GitHub's dependency graph (its changelog of 2026-08-13 lists Maven as deps.dev): "license
  information is read from the package metadata" as "SPDX 2.1 expressions"; with no SPDX identifier a licence is
  "non-standard". [docs](https://docs.deps.dev/api/v3/),
  [changelog](https://github.blog/changelog/2026-08-13-license-data-quality-improvements/). Observed: its API returned
  `Apache-2.0` for all nine of okio-jvm, kotlin-stdlib, guava, spring-core, jackson-core, the vanniktech plugin,
  coroutines, okhttp and ktor of section 4, long names and SPDX alike.
- **CycloneDX** (`cyclonedx-core-java` `LicenseResolver.resolve`, commit `e591b11`; the Gradle plugin tries the name,
  then the URL): an SPDX id matches directly; a long name needs `license-mapping.json`, which lists `The Apache License,
  Version 2.0` and 23 other spellings.
- **Gradle licence-report plugin** (`jk1/Gradle-License-Report`, commit `747501e`): name patterns `.*Apache (Software
  )?License.*2.*` and `.*?Apache[- _]2.*`, URL pattern `.*www\.apache\.org/licenses/LICENSE-2\.0.*`.
- **Licensee** (`cashapp/licensee`, commit `1e00d5e`): "Only fallback to name-based matching if the URL is null", and
  then only an exact SPDX id. Its table holds the `http` and `https` `LICENSE-2.0.txt`, so the address decides there.
- So `Apache-2.0` maps directly in all four; the long name needs a table in two and is never read by Licensee.

### F6. Evidence against each option (Practice)

- *Against `Apache-2.0`:* a tool that lists only the long name breaks. HBASE-28718: "Starting from v29 of apache parent
  pom, the license name was changed from 'Apache License, Version 2.0' to 'Apache-2.0'", and the project's licence
  aggregation needed a fix. [HBASE-28718](https://issues.apache.org/jira/browse/HBASE-28718)
- *For the long name:* continuity with the organization's published POMs. Against: it is free text that every consumer
  maps by table.
- *For `http`:* continuity, and Central's example. Against: the 301, and Maven's and the Apache parent's `https`.
- *For an address as `distribution`:* only the vanniktech example. Omitting it is also seen (kotlin-stdlib,
  junit-jupiter-api); `repo` is what Maven documents.
- *For `git://`:* four of nine sampled libraries still publish it, and Central does not reject it. Against: F3.

### F7. The ASF's own move (Consensus; MPOM-378, December 2022)

"Using an SPDX identifier as the license name is recommended by Maven", fixed in ASF parent 29; apache-40 (observed) has
`Apache-2.0`, `https://www.apache.org/licenses/LICENSE-2.0.txt`, `repo`.
[MPOM-378](https://issues.apache.org/jira/browse/MPOM-378)

## 4. How comparable projects do it

Observed: each POM downloaded from Central and parsed, nothing run. Name: S `Apache-2.0`; A `The Apache Software
License, Version 2.0`; B `Apache License, Version 2.0`. Address: `s` https, `h` http, all ending `.txt` unless noted.
Connections: `h` https, `g` git://, `s` ssh://git@, `p` scp form, `-` none.

| Artifact and version | Name | Address | dist | connection | developerConnection |
|---|---|---|---|---|---|
| org.apache:apache 40 | S | s | repo | h | h |
| kotlin-stdlib 2.5.0 | S | h | none | h | h |
| kotlinx-coroutines-core-jvm 1.11.0 | S | s | repo | - | - |
| kotlinx-serialization-core-jvm 1.13.0 | S | s | repo | - | - |
| ktor-server-core-jvm 3.6.2 | A | s | repo | - | - |
| okio-jvm 3.18.2 | A | h | repo | g | s |
| okhttp 5.5.1 | A | s | repo | h | s |
| guava 33.8.0-jre (via guava-parent) | B | h | repo | h | p |
| jackson-core 2.23.1 | A | s | repo | p | p |
| spring-core 7.1.0 | B | s, no `.txt` | repo | g | g |
| com.vanniktech gradle-maven-publish-plugin 0.37.0 | S | s | repo | g | s |
| dokka-gradle-plugin 2.3.0 | A | s | repo | g | - |
| detekt-gradle-plugin 2.0.0-alpha.7 | A | s | repo | - | - |

Also read: slf4j-api 2.0.20 (MIT; `connection` `h`, no `developerConnection`) and junit-jupiter-api 6.1.3 (Eclipse
Public License v2.0, no `distribution`, both connections `g`). Counts over the thirteen Apache-licensed POMs: name
`Apache-2.0` 5, long form 8; `https` 10; `distribution` `repo` 12, absent 1, never an address. Of the nine with a
`connection`: `g` 4, `h` 4, `p` 1; of the eight with a `developerConnection`: `s` 3, `h` 2, `p` 2, `g` 1. Thirteen of
fifteen `scm.url` values (all fifteen POMs) have no trailing slash. Developers: only vanniktech carries a `url`
(`https://github.com/vanniktech/`); `okhttp` lists a `name` only; e-mails appear in guava, jackson, spring, slf4j,
detekt.

- **Apache parent 40** is the nearest to a stated standard: `Apache-2.0`, `https`, `.txt`, `repo`.
- **okhttp 5.5.1** has the SCM pair recommended here: `scm:git:https://github.com/lysine-dev/okhttp.git` and
  `scm:git:ssh://git@github.com/lysine-dev/okhttp.git`.
- **Gradle's `MavenPom`** takes `licenses { license { name; url; distribution } }`, `developers { developer { id; name;
  url } }` and `scm { url; connection; developerConnection; tag }`.

## 5. Pitfalls

1. **Copying Central's examples** gives a `git://` connection GitHub no longer serves and an invalid `ssh://host:path`.
2. **A URL in `distribution`** is outside Maven's two values; a tool that validates against them rejects it.
3. **Renaming to `Apache-2.0` breaks a consumer's name-only allow-list** (HBASE-28718); the fix there was one more
   accepted name. Licensee consumers are unaffected, because they read the address.
4. **Licensee needs the address in its table.** `https://www.apache.org/licenses/LICENSE-2.0.txt` is in it; any other
   file name makes the licence "unknown" there, whatever the name says.
5. **A derived `tag`** cannot come from the repository address: libraries share no tag naming (jackson's is
   `jackson-core-2.23.1`), and Maven's default is `HEAD`.
6. **The scp form** (`scm:git:git@github.com:<o>/<r>.git`) is GitHub's literal syntax, but `ssh://git@` is Git's
   documented URL form and the one okhttp and okio publish; one form keeps readers on one grammar.

## 6. Recommendation for this repository

With `<o>` and `<r>` the owner and repository of `https://github.com/<o>/<r>`:

| Setting | Default |
|---|---|
| `license.name` | `Apache-2.0` |
| `license.url` | `https://www.apache.org/licenses/LICENSE-2.0.txt` |
| licence `distribution` | `repo`, fixed, not a setting |
| `scm.url` | `https://github.com/<o>/<r>` |
| `scm.connection` | `scm:git:https://github.com/<o>/<r>.git` |
| `scm.developerConnection` | `scm:git:ssh://git@github.com/<o>/<r>.git` |
| `scm.tag` | not set (Maven's default is `HEAD`) |
| `developer` | the organization's entry: `id`, `name`, GitHub profile `url`; no e-mail |

Take the SPDX name because Maven recommends it, the Apache parent has used it since 2022, and every tool read maps it
without a table. Take `https` because Apache redirects `http` and no tool read needs `http`. Replace `git://` because
GitHub serves nothing on it; keep `ssh://git@` for the write connection, as today. Reject keeping today's values: four
of the six differ from what Maven documents or GitHub serves, and each costs a major release to repair after `1.0.0`.
Reject a configurable `distribution`: the licence is fixed, `repo` is true of every library on Central, and a library
that needs another value reaches `MavenPom`.

## 7. Load-bearing claims

1. **Maven recommends an SPDX name; `distribution` is `repo` or `manual`.** "Using an SPDX identifier as the license
   `<name>` is recommended." and "The two stated methods are repo (they may be downloaded from a Maven repository) or
   manual (they must be manually installed)." <https://maven.apache.org/pom.html>, read 2026-12-14.
2. **Maven's SCM elements.** "Where connection requires read access for Maven to be able to find the source code (for
   example, an update), developerConnection requires a connection that will give write access." and "`<tag>`: Specifies
   the tag that this project lives under. HEAD (meaning, the SCM root) is the default."
   <https://maven.apache.org/pom.html>, read 2026-12-14.
3. **Maven SCM's Git forms.** "scm:git:https://server_name[:port]/path_to_repository" and
   "scm:git:ssh://server_name[:port]/path_to_repository". <https://maven.apache.org/scm/git.html>, read 2026-12-14.
4. **Central's requirements and its example.** "You need to declare the license(s) used for distributing your
   components." and "It is acceptable to link to your profile on GitHub or other repository hosting providers if you do
   not have a website." and "While these elements are required, the URL itself does not need to be public." and the
   example `<developerConnection>scm:git:ssh://github.com:simpligility/ossrh-demo.git</developerConnection>`.
   <https://central.sonatype.org/publish/requirements/>, read 2026-12-14.
5. **GitHub removed `git://`.** "The deprecated MACs, ciphers, and unencrypted Git protocol will be permanently
   disabled." (row 2022-03-15),
   <https://github.blog/security/application-security/improving-git-protocol-security-github/>, 2021-09-01; "GitHub
   changed which keys are supported in SSH and removed the unencrypted Git protocol.",
   <https://github.blog/changelog/2022-03-15-removed-unencrypted-git-protocol-and-certain-ssh-keys/>, 2022-03-15.
6. **GitHub's documented forms; Git's `ssh://` syntax.** "An HTTPS URL like https://github.com/user/repo.git An SSH URL,
   like git@github.com:user/repo.git",
   <https://docs.github.com/en/get-started/getting-started-with-git/about-remote-repositories>;
   "ssh://[<user>@]<host>[:<port>]/<path-to-git-repo>", <https://git-scm.com/docs/git-clone#_git_urls>; both read
   2026-12-14.
7. **deps.dev reads the metadata; GitHub's graph takes Maven from deps.dev.** "For Cargo, Maven, npm, NuGet, PyPI, and
   RubyGems, license information is read from the package metadata." <https://docs.deps.dev/api/v3/>; "the dependency
   graph service now uses metadata from the canonical registry for a given package ecosystem" (table row Maven,
   deps.dev), <https://github.blog/changelog/2026-08-13-license-data-quality-improvements/>; both read 2026-12-14.
8. **Licensee reads the address first.** `// Only fallback to name-based matching if the URL is null.`
   (`PomLicense.toSpdx` in `src/main/kotlin/app/cash/licensee/licenses.kt`) and
   `add("https://www.apache.org/licenses/LICENSE-2.0.txt")` under `putLicense("Apache-2.0")` in
   `build-logic/src/main/kotlin/app/cash/licensee/defaultFallbackUrls.kt`,
   <https://github.com/cashapp/licensee/tree/1e00d5e>, commit `1e00d5e`.
9. **The licence-report plugin matches both name forms and both schemes.** `"licenseNamePattern": ".*?Apache[- _]2.*"`
   and `"licenseUrlPattern": ".*www\\.apache\\.org/licenses/LICENSE-2\\.0.*"` in
   `src/main/resources/default-license-normalizer-bundle.json`,
   <https://github.com/jk1/Gradle-License-Report/tree/747501e>, commit `747501e`.
10. **CycloneDX matches an SPDX id directly and the long name through a table.** `if
    (licenseString.trim().equalsIgnoreCase(licenseDetail.licenseId))` in `LicenseResolver.java`, and `"exp":
    "Apache-2.0"` with `"The Apache License, Version 2.0"` among its `names` in `license-mapping.json`,
    <https://github.com/CycloneDX/cyclonedx-core-java/tree/e591b11>, commit `e591b11`.
11. **The ASF moved to the SPDX name, and one project needed a fix.** "Using an SPDX identifier as the license name is
    recommended by Maven" (fix version ASF-29), <https://issues.apache.org/jira/browse/MPOM-378>; "Starting from v29 of
    apache parent pom, the license name was changed from 'Apache License, Version 2.0' to 'Apache-2.0'.",
    <https://issues.apache.org/jira/browse/HBASE-28718>, July 2024.

## 8. Gaps

- **Central's validator is not published.** The page lists what is required, with no rule list; that the name's format
  and the protocol are unchecked rests on the POMs of section 4, which show those combinations passed, not that every
  one does. No upload was made.
- **`ssh://git@github.com/<o>/<r>.git` was not tried against GitHub.** It is Git's documented syntax and two libraries
  publish it; a login needs a credential, which this work does not use.
- **ClearlyDefined was not read**, and GitHub's graph was not queried directly; its Maven data is deps.dev's by GitHub's
  statement. Other name-only allow-lists (WildFly, ProGet) appeared in search summaries only; HBASE-28718's page names
  no tool.
- **Developer fields:** the organization's existing entry is used as it stands and was not looked up. Whether Central
  needs an `email` is not stated; POMs without one exist (vanniktech plugin 0.37.0, okhttp 5.5.1).
- **The trailing slash on `scm.url`** is cosmetic; no source gives a rule, only the sample's majority.
- **The tools' behaviour** is read from source at the commits named, not run.

