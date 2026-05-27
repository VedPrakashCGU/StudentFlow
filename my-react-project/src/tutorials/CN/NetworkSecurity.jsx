import React from 'react';

export default function NetworkSecurity() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 • Complete Guide</span>
        <h1>Network Security &amp; Cryptography</h1>
        <p className="leadText">
          Network Security safeguards data payloads, prevents unauthorized packet eavesdropping, and verifies communication endpoints using mathematically secure cryptography.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Symmetric vs Asymmetric */}
      <section className="tutorialSection">
        <h2>1. Cryptographic Architectures</h2>
        <p>
          Encryption converts readable **Plaintext** into unreadable **Ciphertext** using mathematical keys:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Symmetric (Secret Key) Encryption</h3>
            <p>
              Uses the **same single secret key** for both encryption and decryption. E.g. **AES**, **DES**, **3DES**.
            </p>
            <ul>
              <li><strong>Pros:</strong> Extremely fast execution speeds. High throughput. Optimized for bulk data transfers.</li>
              <li><strong>Cons:</strong> Key Distribution Problem. How do you securely share the single secret key over an insecure network in the first place?</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Asymmetric (Public Key) Encryption</h3>
            <p>
              Uses a mathematically linked **Key Pair**: a **Public Key** (distributed openly) and a **Private Key** (kept strictly secret). E.g. **RSA**, **Diffie-Hellman**.
            </p>
            <ul>
              <li><strong>Operational Law:</strong> If data is encrypted using the Public Key, it can **only** be decrypted using the corresponding Private Key.</li>
              <li><strong>Pros:</strong> Resolves the key distribution problem.</li>
              <li><strong>Cons:</strong> Slower computational execution due to complex modular exponentiations.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: RSA Mathematics */}
      <section className="tutorialSection">
        <h2>2. Mathematical Mechanics: The RSA Algorithm</h2>
        <p>
          RSA is the foundational public-key cryptosystem named after Rivest, Shamir, and Adleman. Its security rests on the computational difficulty of **factoring large prime numbers**:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Step-by-Step RSA Formulation</h3>
            <ol>
              <li><strong>Choose Primes:</strong> Select two large, distinct prime numbers, <code>p</code> and <code>q</code>.</li>
              <li><strong>Calculate Modulus n:</strong> Compute <code>n = p * q</code>. The modulus value <code>n</code> is shared openly as part of the public key.</li>
              <li><strong>Calculate Totient Φ(n):</strong> Compute Euler\'s totient: <code>Φ(n) = (p - 1) * (q - 1)</code>.</li>
              <li><strong>Select Public Exponent e:</strong> Choose an integer <code>e</code> such that <code>1 &lt; e &lt; Φ(n)</code> and <code>gcd(e, Φ(n)) = 1</code> (meaning <code>e</code> and <code>Φ(n)</code> are co-prime).</li>
              <li><strong>Calculate Private Exponent d:</strong> Compute the modular multiplicative inverse <code>d</code> such that: <br /><strong><code>(d * e) % Φ(n) = 1</code></strong>.</li>
              <li><strong>Keys:</strong> Public Key = <code>(e, n)</code> | Private Key = <code>(d, n)</code>.</li>
              <li><strong>Encryption Formula:</strong> <code>C = (M^e) % n</code> where `M` is the plaintext message.</li>
              <li><strong>Decryption Formula:</strong> <code>M = (C^d) % n</code> where `C` is the ciphertext.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 3: Digital Signatures */}
      <section className="tutorialSection">
        <h2>3. Digital Signatures</h2>
        <p>
          Digital signatures guarantee **Authenticity**, **Non-Repudiation**, and **Integrity** for transmissions:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Signature Generation</h3>
            <p>
              To sign a document, the sender runs the payload through a hash function (e.g. SHA-256) to generate a digest, and **encrypts the digest using their own Private Key** to create the Digital Signature.
            </p>
          </div>

          <div className="panelCard">
            <h3>Signature Verification</h3>
            <p>
              The receiver **decrypts the signature using the sender\'s Public Key** to reveal the original digest, hashes the received document, and compares the two digests. If they match, authenticity and integrity are verified!
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For the prime numbers `p = 3` and `q = 11`, manually calculate modulus `n`, totient `Φ(n)`, a valid public exponent `e`, the private exponent `d`, and encrypt message `M = 7`.</li>
          <li>Contrast Symmetric and Asymmetric cryptography. Explain how secure web communication (HTTPS) uses both models in hybrid combination during SSL handshakes.</li>
          <li>Explain the concept of Non-Repudiation. Detail exactly how Digital Signatures prevent a sender from denying they sent a specific message transaction.</li>
        </ol>
      </section>
    </div>
  );
}
