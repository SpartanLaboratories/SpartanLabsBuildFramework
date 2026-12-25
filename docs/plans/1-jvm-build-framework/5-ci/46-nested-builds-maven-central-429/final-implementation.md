# As built: CI's builds ask a mirror of Maven Central first

## Deviations

- **The gating tests of the mirror's wiring assert more than the plan lists** (plan section 4). `WorkflowsGatingTest`
  holds every statement of the init script, in order, not the mirror's address alone, so a change to the script changes
  the test's copy too. `MarkersConsumersGatingTest` holds the whole line that reads the address and adds the repository,
  not the reading alone. A further test of `WorkflowsGatingTest` holds the script's entry in the input list of
  `readsRepositoryFiles()`, without which a change to the script would not rerun the tests that read it. A statement
  that is changed, dropped or commented out then fails before a commit; the integration and end-to-end sets, which run
  later, are not on `check`.
- **Two more texts were updated to stay true** (plan section 3, which does not list them): the comment above the root
  `integrationTest` in the root `build.gradle.kts`, which said that `build-logic`'s integration set starts no nested
  build, and the paragraph on the test sets in the `build-logic` section of `CONTRIBUTING.md`, which described that set
  as the Pages workflow's assembly script alone.
