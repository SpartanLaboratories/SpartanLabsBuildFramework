@file:OptIn(ExperimentalSpartanBuildApi::class)

package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildFramework
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the framework's version as a plugin of another release reads it: through a getter whose name and
 * type never change, and from no field, whose value a compiler could copy into the caller. The API dump leaves this
 * class out, so the names are written out here.
 */
class SpartanBuildFrameworkComponentTest {

    @JUnitTest
    fun `the version is read through a getter of a fixed name and type, and no field holds it`() {
        val type = Class.forName("com.spartanlabs.build.SpartanBuildFramework")
        val version = type.getMethod("getVersion")

        assertEquals(String::class.java, version.returnType)
        assertEquals(BuildVersions.FRAMEWORK, version.invoke(SpartanBuildFramework))
        assertEquals(listOf("INSTANCE"), type.declaredFields.map { it.name })
    }
}
