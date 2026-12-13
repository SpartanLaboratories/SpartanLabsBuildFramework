package com.spartanlabs.testing.support.build

//region 2. Intended Function
import org.bouncycastle.bcpg.ArmoredOutputStream
import org.bouncycastle.bcpg.HashAlgorithmTags
import org.bouncycastle.bcpg.PublicKeyPacket
import org.bouncycastle.bcpg.SymmetricKeyAlgorithmTags
import org.bouncycastle.jce.provider.BouncyCastleProvider
import org.bouncycastle.openpgp.PGPKeyRingGenerator
import org.bouncycastle.openpgp.PGPPublicKey
import org.bouncycastle.openpgp.PGPSignature
import org.bouncycastle.openpgp.PGPSignatureSubpacketGenerator
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPContentSignerBuilder
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPDigestCalculatorProviderBuilder
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPKeyPair
import org.bouncycastle.openpgp.operator.jcajce.JcePBESecretKeyEncryptorBuilder
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.ByteArrayOutputStream
import java.security.KeyPairGenerator
import java.security.SecureRandom
import java.time.Instant
import java.util.Date
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * A throwaway OpenPGP signing key for one test run, so a nested build can sign a publication at a release version and a
 * test can assert the signatures.
 *
 * How the key is handled: it is written only into a generated project's `gradle.properties` inside the workspace
 * ([SampleProject.withGradleProperty] with [asPropertyValue]); it is never logged, never passed as a command-line
 * argument and never committed. [ProjectWorkspace.close] deletes the workspace on a best-effort basis only: a
 * `gradle.properties` that a daemon still holds on Windows can remain under the module's `build/testkit/projects/`
 * until `clean`. Stateless.
 */
public object ThrowawayPgpKey {

    /**
     * Generates an ASCII-armoured RSA-2048 OpenPGP secret key ring protected by [passphrase] on the calling thread:
     * encrypted with AES-256, self-certified with SHA-256, with the user id `throwaway <throwaway@example.invalid>`. It
     * is meant for the run that made it and is stored nowhere. The key and its self-certification are dated
     * [creationTime] and every random value is drawn from [random], so the same time and a source seeded the same way
     * give the same text.
     *
     * @param passphrase the passphrase that protects the secret key.
     * @param creationTime the time the key and its self-certification are dated, from 1970 to 2106 and in whole
     *   seconds: OpenPGP holds it as an unsigned 32-bit count of seconds, so the key carries no part of a second and no
     *   time outside that range. Now by default.
     * @param random the source of the key's primes and of the encryption's salt and initialisation vector; a new
     *   [SecureRandom] by default.
     * @return the armoured secret key ring, or a failure holding the generation error, such as the one of a [passphrase]
     *   that holds an unpaired surrogate and so cannot be encoded.
     */
    public fun generate(
        passphrase: String,
        creationTime: Instant = Instant.now(),
        random: SecureRandom = SecureRandom(),
    ): Result<String> =
        runCatching {
            val created = Date.from(creationTime)
            val generator = KeyPairGenerator.getInstance("RSA").apply { initialize(KEY_BITS, random) }
            val keyPair = JcaPGPKeyPair(PublicKeyPacket.VERSION_4, PGPPublicKey.RSA_GENERAL, generator.generateKeyPair(), created)
            // The hashed subpackets carry the self-certification's creation time, which would otherwise be the clock's.
            // No unhashed subpacket is given; the generator adds one itself, the issuer's key id. The user id's TLD is
            // reserved (RFC 2606), so the key can never name a real address.
            val hashed = PGPSignatureSubpacketGenerator().apply { setSignatureCreationTime(true, created) }.generate()
            val ring = PGPKeyRingGenerator(
                PGPSignature.POSITIVE_CERTIFICATION, keyPair, USER_ID,
                // SHA-1 is the secret-key checksum digest the OpenPGP format fixes, not the signature hash: the
                // self-certification signs with SHA-256.
                JcaPGPDigestCalculatorProviderBuilder().build().get(HashAlgorithmTags.SHA1), hashed, null,
                JcaPGPContentSignerBuilder(keyPair.publicKey.algorithm, HashAlgorithmTags.SHA256).setProvider(BouncyCastleProvider()),
                // The ring is encrypted with AES-256 under the passphrase.
                JcePBESecretKeyEncryptorBuilder(SymmetricKeyAlgorithmTags.AES_256).setProvider(BouncyCastleProvider())
                    .setSecureRandom(random)
                    .build(passphrase.toCharArray()),
            )
            val out = ByteArrayOutputStream()
            ArmoredOutputStream(out).use { ring.generateSecretKeyRing().encode(it) }
            out.toString(Charsets.US_ASCII)
        }
            .onSuccess { log.debug { "generated a throwaway OpenPGP key (RSA $KEY_BITS)" } }
            .onFailure { log.warn(it) { "could not generate a throwaway OpenPGP key" } }

    /**
     * The armoured key as a one-line `.properties` value: every carriage return removed and each line feed written as
     * the two characters `\n`, which a `.properties` reader turns back into a line feed. Pure.
     *
     * @param armoured the armoured key ring, as [generate] returns it.
     * @return the escaped value, without a line break.
     */
    public fun asPropertyValue(armoured: String): String = armoured.replace("\r", "").replace("\n", "\\n")

    private const val KEY_BITS = 2048

    private const val USER_ID = "throwaway <throwaway@example.invalid>"
}
