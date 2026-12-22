// The JavaScript compile check of markers-core: it compiles markers-core/src/commonMain/kotlin for a JavaScript target and
// runs nothing, so the markers' shared sources stay free of JVM-only API while markers-core has the JVM as its one
// target. It has no sources of its own, publishes nothing and has no API reference.

plugins {
    id("buildframework.common-check")
}
