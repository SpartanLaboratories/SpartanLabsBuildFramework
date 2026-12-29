# As built: the framework's own modules built and published by its latest release

## Deviations

- **The KDoc of `PluginModuleConventionsIntegrationTest` names `buildframework.test-repository`** already in the
  `test-repository` unit (section 6, `test-repository`, which names no edit of that class). Its sample applies the
  convention there, and what the KDoc says of the emptied repository and of signing is that convention's. The KDoc is
  then right on its own when the `four-modules` unit, which rewrites it, is reverted (section 5.10).
