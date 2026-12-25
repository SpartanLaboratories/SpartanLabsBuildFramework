# As built: CI's builds ask a mirror of Maven Central first

## Deviations

- **The two gating tests of the mirror's wiring assert more than the plan lists** (plan section 4). `WorkflowsGatingTest`
  holds every statement of the init script, in order, not the mirror's address alone, so a change to the script changes
  the test's copy too. `MarkersConsumersGatingTest` holds the whole line that reads the address and adds the repository,
  not the reading alone. A statement that is changed, dropped or commented out then fails before a commit; the
  integration and end-to-end sets, which run later, are not on `check`.
