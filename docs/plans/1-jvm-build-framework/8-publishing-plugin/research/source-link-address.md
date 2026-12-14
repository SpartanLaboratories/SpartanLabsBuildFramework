# The address the API reference's source links point to

Read on 2026-12-14. Dokka 2.3.0 (source at tag `v2.3.0`), Gradle 9.7.1 as the repository's pinned build. GitHub's HTTP
answers were observed on 2026-12-14 with `curl` 8.21.0 and a generic user agent; documents and code are cited at a
commit or tag. "Observed" marks what a request answered, "stated" what a document says. No Gradle build was run.

## 1. Question

Which address should the source links of a library's API reference use when the library names no branch, tag or commit,
so that the link works for a repository whose default branch is `main` and for one whose is `master`, needs no `git`
command and no network in the build, works at a `-SNAPSHOT` version (which has no tag), and lands on the line with
`#L<line>`? The value freezes at the framework's `1.0.0`.

## 2. Bottom line

- **Default to `https://github.com/<owner>/<repository>/blob/HEAD`.** Observed on nine public repositories (default
  branches `main`, `master`, `trunk`, `4.x`, `3.x`), `blob/HEAD/<path>` answers 200 with no redirect and shows the
  default branch's current tip. It needs nothing from the build but the repository's address (F1).
- **GitHub does not document the `HEAD` form.** Its pages on permanent links and on renaming a branch never mention it.
  The form is established by what mature tools build: npm's `hosted-git-info` and crates.io both emit `blob/HEAD` (F3,
  F4).
- **A named branch cannot be the default.** `blob/main` is 404 on `google/guava`, `ReactiveX/RxJava` and `square/moshi`;
  Moshi's own Dokka configuration names `main` while its default branch is `master`, so its links are dead today (F5).
- **A tag cannot be the default either.** It needs the version, and the tag name is a convention (`3.3.0` in Ktor,
  `v1.2.3` in Parameterize). At `-SNAPSHOT` the address is 404 (observed on Ktor) (F6).
- **`HEAD` is as drift-prone as a branch.** A reference built for `1.0.0` links to the tip, not to `1.0.0`. The
  setting's documentation has to say so and name the tag as the way to pin a release (F7).

## 3. Findings

### F1. `blob/HEAD` answers 200 and shows the default branch's tip (observed 2026-12-14)

`GET https://github.com/<owner>/<repo>/blob/HEAD/README.md`, no redirect followed, then the page's embedded `refName`
compared with `gh api repos/<owner>/<repo>/commits/HEAD`:

- `google/gson` (default `main`), `google/guava` (`master`), `ktorio/ktor` (`main`), `Kotlin/dokka` (`master`),
  `ReactiveX/RxJava` (`4.x`), `FasterXML/jackson-databind` (`3.x`): 200, 0 redirects, `refName` = tip (gson: `b222bd6`).
- `square/retrofit` (`trunk`, now `lysine-dev/retrofit`): 301 to the new owner's `blob/HEAD`, then 200, `refName` = tip.
- `junit-team/junit5` (`main`, now `junit-team/junit-framework`): 301 to the new name, then 200.
- `google/iosched` (`main`, archived): 200.

The page's title and `refName` carry the commit hash, never the branch name. So `HEAD` is resolved by the server per
request.

### F2. The other forms, the fragment, and failures (observed 2026-12-14)

- `tree/HEAD/<file>` answers `301` with `Location: …/blob/<tip sha>/<file>` (gson, guava, Ktor, Dokka, RxJava, Jackson).
  `tree/HEAD/<directory>` answers 200 (`square/moshi`, `moshi/src`).
- `raw.githubusercontent.com/<owner>/<repo>/HEAD/<path>` answers 200 `text/plain` with no redirect; across a transfer it
  answers 200 under the old owner (retrofit, okhttp, junit5).
- A missing file answers 404 for `blob/HEAD`, `tree/HEAD` and `raw/HEAD`. A repository that does not exist answers 404.
- `#L12`: a fragment is never sent in a request. The `blob/HEAD` page for `Gson.java` and the `blob/<sha>` page of the
  same commit embed identical `rawLines` (1288 lines, line 12 present), so nothing differs between them for the page's
  script to act on. A 3xx `Location` without a fragment inherits the request's fragment (RFC 9110 section 10.2.2), so
  the `tree` redirect keeps `#L12`. Not run in a browser (Gaps).
- Named refs that do not exist answer 404: `blob/main` on guava, RxJava, moshi (`master`) and `lysine-dev/retrofit`
  (`trunk`). `blob/master` on gson answers 302 to `blob/main` and on retrofit to `blob/trunk`: a renamed branch
  redirects.

### F3. GitHub's documentation does not describe `HEAD` (stated; `github/docs` at `8dc65f3`)

- The permanent-link page says that file views show "the version at the current head of a branch", that "You can put any
  identifier that can be resolved to a commit in the URL, including branch names, specific commit SHAs, or tags!", and
  recommends a commit ID (the `y` key) for a link that does not change. The word `HEAD` is absent: `grep -c HEAD` on the
  page's source returns 0, and a code search of `github/docs` for `blob/HEAD` and for `tree/HEAD` returns 0 matches.
- Renaming a branch: "any URLs that contain the old branch name are automatically redirected to the equivalent URL for
  the renamed branch", but "raw file URLs are not redirected". Links to a deleted branch were redirected to the default
  branch from 2020 and "This behavior conflicted with other GitHub URL patterns, so we removed it" (7 February 2023).
- The form is documented outside GitHub: rOpenSci's post of 2022-04-29 advises `tree/HEAD/<path>` and `raw/HEAD/<path>`
  "will always point to the latest version of the path in the default branch" (one source's opinion).

### F4. Widely used tools build `HEAD` addresses (common practice)

- `hosted-git-info` v10.1.1 (commit `d4cadbc`), `lib/hosts.js`, `browseblobtemplate`: the ref is
  `maybeEncode(committish || 'HEAD')` for GitHub's `blob` path, with `#` and the line fragment after the path. Its pull
  request #142 (2022) changed the default ref from `master` to `HEAD`, and added `browseFile` because `tree/HEAD/<file>`
  redirects to a commit-specific `blob` URL.
- crates.io (commit `c60f4e7`), `SanitizeUrl::new` in `crates_io_markdown`: `"github.com" | "gitlab.com" => "blob/HEAD"`
  and `"bitbucket.org" => "src/HEAD"`; a crate README's relative links become `…/blob/HEAD/<path>` and images
  `…/raw/HEAD/…`.
- pkg.go.dev (`golang/pkgsite` v0.8.0, `githubURLTemplates`) uses `{repo}/blob/{commit}/{file}#L{line}` with a tag or a
  commit hash from the module version: the pinned form, which needs the version.
- pub.dev's issue 5068 (2021) called `HEAD` "a cheap workaround"; pub.dev instead reads the verified default branch.

### F5. How Dokka builds the link, and what its documentation says (stated; Dokka `v2.3.0`)

- `SourceLinksTransformer.toLink` returns `sourceLink.url + sourcePath.split(sourceLinkPath)[1] + sourceLink.lineSuffix
  + "${lineNumber ?: 1}"`: the address is the prefix, the file's path follows, the line is appended after `#L`.
- The documentation of `remoteUrl`: "The URL of the source code hosting service that can be accessed by documentation
  readers, like GitHub, GitLab, Bitbucket, or any hosting service that provides stable URLs for source files." Its
  example is `https://github.com/your-repo`; it says nothing on branch, tag or commit. `remoteLineSuffix` defaults to
  `#L`.

## 4. How comparable projects do it

Dokka's `remoteUrl` today, each at a commit, with the repository's default branch from `gh api` (2026-12-14):

- `Kotlin/kotlinx.coroutines` `8de702c`, `dokka-conventions.gradle.kts`: `…/tree/master` (default `master`).
- `Kotlin/kotlinx.serialization` `99172ab`, `dokka-conventions.gradle.kts`: `…/tree/master` (`master`).
- `mockk/mockk` `49fd9d5`, `dokka.gradle.kts`: `…/tree/master` (`master`).
- `arrow-kt/arrow` `cf59339`, `arrow.kotlin.gradle.kts`: `…/blob/main/<srcDir>` (`main`).
- `cashapp/zipline` `c6c8b65`, `build.gradle.kts`: `…/tree/trunk/` (`trunk`); `cashapp/burst` `9f98526`: `…/tree/main/`.
- `square/moshi` `fda59ac`, `build.gradle.kts`: `…/tree/main/$relPath/src` while the default branch is `master`: dead
  links.
- `ktorio/ktor` `7f34281`, `ktorbuild.dokka.gradle.kts`: `…/blob/$version`, a tag with no prefix (`blob/3.3.0` answers
  200).
- `BenWoodworth/Parameterize` `5e95c8e`, `dokka-conventions.gradle.kts`: `…/tree/v$version`, set only when the version
  matches `\d+\.\d+\.\d+`; otherwise the build declares no source link at all.
- `freya022/BotCommands` `55dc011`: `…/tree/${effectiveTag}`, where `effectiveTag` is `"v${version.get()}"` when it can
  publish and the branch name `"3.X"` otherwise.

Ten of ten name a branch or a tag; none uses `HEAD`. Three searches of GitHub code for `remoteUrl` beside `HEAD`
returned nothing, which does not prove none exists. Dokka's own CLI page uses `…/tree/master/src/main/kotlin`.

This organization's builds name a branch today: the framework's `RepositoryBuild.SOURCE_BRANCH` and KotlinBottools use
`blob/main`, WebTools and MyGameTools use `blob/master`; each matches its repository's default branch (`gh api`).

## 5. Pitfalls

1. **Drift on a released reference.** `HEAD` and a branch both follow the tip. A reference published for `1.0.0` and
   read a year later links to the file as it is then: `#L12` may sit on another declaration, and a moved or deleted file
   is a 404 (GitHub redirects renamed branches, not renamed files). Only a tag or a commit holds the line still.
2. **A tag in the build needs the version, and the tag's name.** Ktor's `$version` has no prefix, Parameterize's has
   `v`; a `-SNAPSHOT` version has no tag (`blob/3.5.0-SNAPSHOT` on Ktor answers 404). Libraries either skip the link
   (Parameterize), fall back to a branch (BotCommands), or accept dead snapshot links (Ktor).
3. **A hard-coded branch rots with the repository.** Moshi's `main` against `master`; a renamed branch redirects on
   `github.com` but "raw file URLs are not redirected". `HEAD` survives a branch rename and a change of default branch.
4. **A branch literally named `HEAD`** was served instead of the default on `raw.githubusercontent.com/…/HEAD/…` (one
   report, Launchpad bug 1920026, March 2021; not reproduced here).
5. **Private repositories and GitHub Enterprise Server** were not tested (Gaps). A repository that does not exist
   answers 404 whatever the ref.
6. **The address is GitHub's.** GitLab (`/-/blob/HEAD/`) and Bitbucket (`/src/HEAD/`) answered 200 for `HEAD` and
   Codeberg's `/src/HEAD/` redirected to its default branch, but the prefixes differ from GitHub's.
7. **Naming.** A setting called `defaultBranch` that holds `HEAD`, a tag or a commit says less than it does.

## 6. Recommendation for this repository

Give `repository.defaultBranch` the default `HEAD`, so the plugin builds `remoteUrl` as
`https://github.com/<owner>/<repository>/blob/<value>/<module path>` with `<value>` = `HEAD` when the library sets
nothing. It is the only option that meets all four requirements with no setting: no `git`, no network, no tag, and a
branch name that is neither `main` nor `master`. Reject a branch default (cannot be right for both groups of
repositories), a tag default (fails at `-SNAPSHOT`, and the tag's name is a convention the plugin cannot know), and a
commit (needs `git`).

The setting's documentation must say:

- the default is `HEAD`, which GitHub resolves on each request to the current tip of the repository's default branch, so
  a library needs to name no branch and keeps working after a rename;
- GitHub does not document the `HEAD` form; it is long-established in practice (npm, crates.io) and was observed to
  answer 200 on 2026-12-14;
- the links follow the tip, not the released version: line numbers drift and a moved file is a 404; to pin a release,
  set the value to the release's tag (for example `v1.2.3`) or commit, which the library must create or supply itself;
- the value is placed between `blob/` and the path, so it is a branch, tag, commit or `HEAD`, with no `/blob/`, `?` or
  `#`;
- the address is GitHub's `blob` form; the value is a ref, not a host.

Consider naming the setting for what it holds (a ref) before `1.0.0`; the name cannot change afterwards without a major
release. The default value stays safe to freeze: `HEAD` is Git's own name for the default branch's tip, and a library
that wants anything else sets the ref.

## 7. Load-bearing claims

1. **`blob/HEAD` answers 200 and shows the default branch's tip.** Observed 2026-12-14: `curl -s -o f.html -w
   "%{http_code}" https://github.com/google/guava/blob/HEAD/README.md` answers `200`; the page's `"refName"` equals `gh
   api repos/google/guava/commits/HEAD --jq .sha` (`62c2282ddf27fddc394edda171c5ca3674b1d9e6`). Same for `google/gson`,
   `ktorio/ktor`, `Kotlin/dokka`, `ReactiveX/RxJava`, `FasterXML/jackson-databind` (default branches `main`, `main`,
   `master`, `4.x`, `3.x`). Applies on 2026-12-14.
2. **`tree/HEAD/<file>` redirects to `blob/<sha>`; `raw/HEAD` answers 200.** Observed 2026-12-14: `curl -sI
   https://github.com/google/gson/tree/HEAD/README.md` answers `301`, `Location:
   https://github.com/google/gson/blob/b222bd63834fe33649c621ecf25b8b1d1f9b0640/README.md`;
   `https://raw.githubusercontent.com/google/gson/HEAD/README.md` answers `200 text/plain`.
3. **Missing files and non-existent branches are 404.** Observed 2026-12-14: `https://github.com/google/gson/blob/HEAD/does/not/exist.kt`
   answers `404`; `https://github.com/square/moshi/tree/main/moshi/src` answers `404` while
   `https://github.com/square/moshi/tree/HEAD/moshi/src` answers `200`; `gh api repos/square/moshi --jq .default_branch`
   answers `master`.
4. **GitHub documents branch, commit and tag refs, not `HEAD`.** "You can put any identifier that can be resolved to a
   commit in the URL, including branch names, specific commit SHAs, or tags!" and "The version of a file at the head of
   branch can change as new commits are made, so if you were to copy the normal URL, the file contents might not be the
   same when someone looks at it later."
   [getting-permanent-links-to-files.md](https://github.com/github/docs/blob/8dc65f37a98202fd4663ad90e33c7c0272369520/content/repositories/working-with-files/using-files/getting-permanent-links-to-files.md),
   `github/docs` at `8dc65f3`.
5. **A renamed branch redirects, raw URLs do not.** "any URLs that contain the old branch name are automatically
   redirected to the equivalent URL for the renamed branch" and "Although file URLs are automatically redirected, raw
   file URLs are not redirected."
   [renaming-a-branch.md](https://github.com/github/docs/blob/8dc65f37a98202fd4663ad90e33c7c0272369520/content/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/renaming-a-branch.md),
   `github/docs` at `8dc65f3`.
6. **Links to a deleted branch no longer redirect.** "This behavior conflicted with other GitHub URL patterns, so we
   removed it." [GitHub changelog, 17 July 2020, updated 7 February
   2023](https://blog.github.com/changelog/2020-07-17-links-to-deleted-branches-now-redirect-to-the-default-branch/).
7. **`hosted-git-info` builds `HEAD` addresses.** In `browseblobtemplate`:
   `${blobpath}/${maybeEncode(committish || 'HEAD')}/${path}${maybeJoin('#', hashformat(fragment || ''))}`.
   [lib/hosts.js](https://github.com/npm/hosted-git-info/blob/d4cadbcb6743a605a7e77998f826cc917033507a/lib/hosts.js),
   v10.1.1.
8. **crates.io builds `HEAD` addresses.** `"github.com" | "gitlab.com" => "blob/HEAD",` and `"bitbucket.org" =>
   "src/HEAD",`.
   [crates_io_markdown/src/lib.rs](https://github.com/rust-lang/crates.io/blob/c60f4e7fd702d06061cc6e858e8aaf3296b2c8d3/crates/crates_io_markdown/src/lib.rs),
   commit `c60f4e7`.
9. **Dokka appends the path and the line to `remoteUrl`.** `return sourceLink.url + sourcePath.split(sourceLinkPath)[1]
   + sourceLink.lineSuffix + "${lineNumber ?: 1}"`.
   [SourceLinksTransformer.kt](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/transformers/pages/sourcelinks/SourceLinksTransformer.kt),
   Dokka v2.3.0.
10. **Dokka's documentation of `remoteUrl` names no ref.** "The URL of the source code hosting service that can be
    accessed by documentation readers, like GitHub, GitLab, Bitbucket, or any hosting service that provides stable URLs
    for source files." [Dokka Gradle configuration
    options](https://kotlinlang.org/docs/dokka-gradle-configuration-options.html), read 2026-12-14 (Dokka 2.x).
11. **A redirect without a fragment inherits the request's fragment.** "a user agent MUST process the redirection as if
    the value inherits the fragment component of the URI reference used to generate the target URI". [RFC 9110,
    10.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2).
12. **Tag-based libraries need the version, and a snapshot has no tag.** Ktor:
    `remoteUrl("https://github.com/ktorio/ktor/blob/$version")`
    ([ktorbuild.dokka.gradle.kts](https://github.com/ktorio/ktor/blob/7f34281b5777d137ec319a2b73a800ade35a8326/build-logic/src/main/kotlin/ktorbuild.dokka.gradle.kts));
    observed 2026-12-14: `…/ktorio/ktor/blob/3.3.0/README.md` answers `200`, `…/blob/3.5.0-SNAPSHOT/README.md` answers
    `404`. Parameterize: `.takeIf { version -> version.matches(Regex("""\d+\.\d+\.\d+""")) }` before `if
    (releaseVersionRef != null) { sourceLink {`
    ([dokka-conventions.gradle.kts](https://github.com/BenWoodworth/Parameterize/blob/5e95c8e6fbeb71e5c079134d0b98452e4c394f41/buildSrc/src/main/kotlin/dokka-conventions.gradle.kts),
    `5e95c8e`).

## 8. Gaps

- **`#L12` was not exercised in a browser.** The server-side evidence is that a `blob/HEAD` page and a `blob/<sha>` page
  carry identical file lines and that a fragment is client-side; that the page scrolls to the line was not watched.
- **GitHub does not document `HEAD`.** The form can change without notice; the evidence for its stability is use by
  `hosted-git-info` since 2022 and by crates.io, not a commitment.
- **Private repositories and GitHub Enterprise Server were not tested.** Whether a server's `blob/HEAD` answers as
  `github.com`'s does is unestablished.
- **A branch named `HEAD`** was not reproduced (it needs a repository to push to); the report is one bug of 2021.
- **No Dokka user of `HEAD` was found**, in ten sampled configurations and three code searches; code search cannot show
  that none exists.
- **Drift was argued, not measured.** No tag and tip versions of a file were compared.
- **Other hosts** were checked only for `HEAD` answering 200 on one repository each, not for fragments or line anchors.
