//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.configureNestedBuildTests
//endregion

// The convention of a module whose tests start nested builds: its `Test` tasks integrationTest, e2eTest and
// nonfunctionalTest, whichever plugin registers them, share the build's one single-permit TestKit lock, receive the
// TestKit home and the module's projects directory as system properties, and have a timeout. It registers no task and
// applies no plugin: the tasks come from `buildframework.test-sets` or from a release of the framework.

configureNestedBuildTests()
