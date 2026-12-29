# As built: the framework's own modules built and published by its latest release

## Deviations

- **The KDoc of `PluginModuleConventionsIntegrationTest` names `buildframework.test-repository`** already in the
  `test-repository` unit (section 6, `test-repository`, which names no edit of that class). Its sample applies the
  convention there, and what the KDoc says of the emptied repository and of signing is that convention's. The KDoc is
  then right on its own when the `four-modules` unit, which rewrites it, is reverted (section 5.10).
- **The contributors' guide says which modules share which values** (`CONTRIBUTING.md`, "The modules the latest release
  builds", the bullet on the constants of `RepositoryBuild`; section 8.2). The plan's text has the four published modules
  share both floors. `build-catalog` publishes no jar and states no Kotlin floor (section 5.4), so the guide gives the
  Java floor and the repository's address to all four and the Kotlin floor to the plugin modules.
