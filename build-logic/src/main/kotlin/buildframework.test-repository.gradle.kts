//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.addTestRepository
import com.spartanlabs.buildlogic.leaveTestPublicationsUnsigned
//endregion

// The `test` repository of a published module: the file repository in the module's build/test-repo that the tests which
// read published files resolve from. It is emptied before each publication to it. A build that publishes the module
// nowhere else leaves its publications unsigned, at any version and whatever key the machine holds. It applies no
// plugin and needs the `publishing` extension, so a module applies it after the plugin that publishes it: the
// framework's publishing plugin or `buildframework.publication`.
// Security-sensitive: it decides whether a publication is signed.

addTestRepository()
leaveTestPublicationsUnsigned()
