# As built: CI's builds ask a mirror of Maven Central first

## Deviations

- **The two gating tests of the mirror's wiring assert more than the plan lists** (plan section 4). `WorkflowsGatingTest`
  holds, beside the mirror's address, the init script's `behindTheMirror` and `System.setProperty` statements and its
  whole `settingsEvaluated` block. `MarkersConsumersGatingTest` holds the whole line that reads the address and adds the
  repository, not the reading alone. A statement that is dropped or commented out then fails before a commit; the
  integration and end-to-end sets, which run later, are not on `check`.
