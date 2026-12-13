package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.security.SecureRandom
import java.time.Instant
import java.util.Date
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.bouncycastle.bcpg.HashAlgorithmTags
import org.bouncycastle.bcpg.SymmetricKeyAlgorithmTags
import org.bouncycastle.jce.provider.BouncyCastleProvider
import org.bouncycastle.openpgp.PGPException
import org.bouncycastle.openpgp.PGPPublicKey
import org.bouncycastle.openpgp.PGPSecretKeyRing
import org.bouncycastle.openpgp.PGPSignature
import org.bouncycastle.openpgp.PGPUtil
import org.bouncycastle.openpgp.operator.PBESecretKeyDecryptor
import org.bouncycastle.openpgp.operator.jcajce.JcaKeyFingerprintCalculator
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPContentVerifierBuilderProvider
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPDigestCalculatorProviderBuilder
import org.bouncycastle.openpgp.operator.jcajce.JcePBESecretKeyDecryptorBuilder
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [ThrowawayPgpKey.generate] from a fixed time and a seeded random source: the key is one armoured
 * secret key ring that BouncyCastle reads back, encrypted with AES-256, whose secret key opens with the passphrase and
 * with no other; it is RSA 2048 with the throwaway user id and a positive self-certification hashed with SHA-256 that
 * verifies; the key and the certification are dated the time given; the same time and seed give the same key and
 * another seed another; a passphrase that cannot be encoded is a failure; generating logs one line and a failure its
 * exception; and the `.properties` form holds no line break and unescapes to the armour.
 */
class ThrowawayPgpKeyComponentTest {

    private fun ring(armoured: String): PGPSecretKeyRing =
        PGPSecretKeyRing(PGPUtil.getDecoderStream(armoured.byteInputStream(Charsets.US_ASCII)), JcaKeyFingerprintCalculator())

    private fun decryptor(passphrase: String): PBESecretKeyDecryptor =
        JcePBESecretKeyDecryptorBuilder(JcaPGPDigestCalculatorProviderBuilder().build())
            .setProvider(BouncyCastleProvider())
            .build(passphrase.toCharArray())

    // A key generated at CREATED from a SHA1PRNG seeded before its first use, so the same seed gives the same key.
    private fun generated(seed: Byte = 1, passphrase: String = PASSPHRASE): Result<String> =
        ThrowawayPgpKey.generate(passphrase, CREATED, SecureRandom.getInstance("SHA1PRNG").apply { setSeed(byteArrayOf(seed)) })

    @JUnitTest
    fun `a generated key is one armoured private key block`() {
        val armoured = generated().getOrThrow()

        assertTrue(armoured.startsWith("-----BEGIN PGP PRIVATE KEY BLOCK-----"), armoured.lineSequence().first())
        assertTrue(armoured.trimEnd().endsWith("-----END PGP PRIVATE KEY BLOCK-----"), armoured.trimEnd().lines().last())
    }

    @JUnitTest
    fun `the secret key is encrypted with AES-256 and opens with the passphrase and with no other`() {
        val secretKey = ring(generated().getOrThrow()).secretKey

        assertEquals(SymmetricKeyAlgorithmTags.AES_256, secretKey.keyEncryptionAlgorithm)
        assertNotNull(secretKey.extractPrivateKey(decryptor(PASSPHRASE)))
        assertFailsWith<PGPException> { secretKey.extractPrivateKey(decryptor("another passphrase")) }
    }

    @JUnitTest
    fun `the key is RSA with 2048 bits and the throwaway user id`() {
        val publicKey = ring(generated().getOrThrow()).publicKey

        assertEquals(PGPPublicKey.RSA_GENERAL, publicKey.algorithm)
        assertEquals(2048, publicKey.bitStrength)
        assertEquals(listOf(USER_ID), publicKey.userIDs.asSequence().toList())
    }

    @JUnitTest
    fun `the user id carries a positive self-certification hashed with SHA-256 that verifies`() {
        val publicKey = ring(generated().getOrThrow()).publicKey
        val certification = publicKey.getSignaturesForID(USER_ID).asSequence().single()

        assertEquals(PGPSignature.POSITIVE_CERTIFICATION, certification.signatureType)
        assertEquals(HashAlgorithmTags.SHA256, certification.hashAlgorithm)
        certification.init(JcaPGPContentVerifierBuilderProvider().setProvider(BouncyCastleProvider()), publicKey)
        assertTrue(certification.verifyCertification(USER_ID, publicKey))
    }

    @JUnitTest
    fun `the key and its self-certification are dated the time given`() {
        val publicKey = ring(generated().getOrThrow()).publicKey

        assertEquals(Date.from(CREATED), publicKey.creationTime)
        assertEquals(Date.from(CREATED), publicKey.getSignaturesForID(USER_ID).asSequence().single().creationTime)
    }

    @JUnitTest
    fun `the same time and seed give the same key and another seed another`() {
        val first = generated(seed = 1).getOrThrow()
        val other = generated(seed = 2).getOrThrow()

        assertEquals(first, generated(seed = 1).getOrThrow())
        assertNotEquals(first, other)
        assertNotEquals(ring(first).publicKey.keyID, ring(other).publicKey.keyID)
    }

    @JUnitTest
    fun `a passphrase that cannot be encoded is a failure`() {
        val failure = assertIs<PGPException>(generated(passphrase = "\uD800").exceptionOrNull())

        assertIs<IllegalStateException>(failure.cause)
    }

    @JUnitTest
    fun `generating logs one line and a failure with its exception`() {
        val (_, generatedEvents) = recordingHarnessLogs { generated().getOrThrow() }
        val (_, failedEvents) = recordingHarnessLogs { generated(passphrase = "\uD800") }

        assertEquals(
            listOf(Level.DEBUG to "generated a throwaway OpenPGP key (RSA 2048)"),
            generatedEvents.levelsAndMessages(),
        )
        assertEquals(listOf(Level.WARN to "could not generate a throwaway OpenPGP key"), failedEvents.levelsAndMessages())
        assertNotNull(failedEvents.single().throwableProxy)
    }

    @JUnitTest
    fun `the property value holds no line break and unescapes to the armour`() {
        val armoured = generated().getOrThrow()

        val value = ThrowawayPgpKey.asPropertyValue(armoured)

        assertFalse('\r' in value)
        assertFalse('\n' in value)
        assertEquals(armoured.replace("\r\n", "\n"), value.replace("\\n", "\n"))
    }

    private companion object {
        const val PASSPHRASE = "passphrase"
        const val USER_ID = "throwaway <throwaway@example.invalid>"
        val CREATED: Instant = Instant.parse("2026-01-01T00:00:00Z")
    }
}
