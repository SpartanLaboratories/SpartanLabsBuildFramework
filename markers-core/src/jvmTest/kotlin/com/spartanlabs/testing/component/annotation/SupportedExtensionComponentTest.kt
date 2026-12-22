package com.spartanlabs.testing.component.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.annotation.SupportedExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.annotation.Documented
import java.lang.annotation.ElementType
import java.lang.annotation.Retention as JvmRetention
import java.lang.annotation.RetentionPolicy
import java.lang.annotation.Target as JvmTarget
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [SupportedExtension] in isolation: the targets it applies to, its meta-annotations as the JVM sees
 * them, its lack of members and of an opt-in gate, and the two floors its class file holds: Java 11 bytecode and the
 * Kotlin metadata 2.3.0 that a Kotlin 2.2.0 compiler reads.
 */
class SupportedExtensionComponentTest {

    private val marker: Class<SupportedExtension> = SupportedExtension::class.java

    @Test
    fun `applies to a class, a function, a property, a constructor and a type alias`() {
        val marked: MarkedName = "probe"
        val probe = MarkedProbe()

        assertEquals(1, probe.marked())
        assertEquals(2, probe.markedProperty)
        assertEquals("probe", marked)
    }

    @Test
    fun `carries MustBeDocumented`() {
        assertTrue(marker.isAnnotationPresent(Documented::class.java))
    }

    @Test
    fun `has binary retention, so a use is invisible at run time`() {
        val retention = assertNotNull(marker.getAnnotation(JvmRetention::class.java))

        assertEquals(RetentionPolicy.CLASS, retention.value)
        assertNull(MarkedProbe::class.java.getAnnotation(marker))
    }

    @Test
    fun `declares no members`() {
        assertTrue(marker.declaredMethods.isEmpty())
    }

    @Test
    fun `has no opt-in gate`() {
        assertFalse("kotlin/RequiresOptIn" in classFileText(marker))
    }

    @Test
    fun `its targets are exactly class, function, property, constructor and type alias`() {
        val target = assertNotNull(marker.getAnnotation(Target::class.java))

        assertEquals(
            setOf(
                AnnotationTarget.CLASS,
                AnnotationTarget.FUNCTION,
                AnnotationTarget.PROPERTY,
                AnnotationTarget.CONSTRUCTOR,
                AnnotationTarget.TYPEALIAS,
            ),
            target.allowedTargets.toSet(),
        )
    }

    @Test
    fun `its JVM targets are exactly types, methods and constructors`() {
        val target = assertNotNull(marker.getAnnotation(JvmTarget::class.java))

        // Java has no target for a Kotlin property or a type alias.
        assertEquals(setOf(ElementType.TYPE, ElementType.METHOD, ElementType.CONSTRUCTOR), target.value.toSet())
    }

    @Test
    fun `its class file is Java 11 bytecode`() {
        // ISO-8859-1 maps each byte to one character and back, so these are the class file's own bytes.
        val bytes = classFileText(marker).toByteArray(Charsets.ISO_8859_1)
        // Bytes 6 and 7 of a class file hold its major version, big-endian; 55 is Java 11's.
        val major = (bytes[6].toInt() and 0xFF shl 8) or (bytes[7].toInt() and 0xFF)

        assertEquals(55, major)
    }

    @Test
    fun `its Kotlin metadata is version 2_3_0, which a Kotlin 2_2_0 compiler reads`() {
        val metadata = assertNotNull(marker.getAnnotation(Metadata::class.java))

        assertContentEquals(intArrayOf(2, 3, 0), metadata.metadataVersion)
    }

    private companion object {
        // The class file's bytes as text, so its constant pool can be searched for names that reflection does not show.
        // ISO-8859-1 maps each byte to one character, so no byte is lost.
        fun classFileText(type: Class<*>): String =
            assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
                .use { String(it.readBytes(), Charsets.ISO_8859_1) }
    }
}

@SupportedExtension
private typealias MarkedName = String

@SupportedExtension
private class MarkedProbe @SupportedExtension constructor() {
    @SupportedExtension
    val markedProperty: Int = 2

    @SupportedExtension
    fun marked(): Int = markedProperty - 1
}
