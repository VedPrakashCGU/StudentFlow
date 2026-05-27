import React from 'react';

export default function ApplicationLayer() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 • Complete Guide</span>
        <h1>Application Layer &amp; Protocols</h1>
        <p className="leadText">
          The Application Layer resides at the highest level of network stacks, presenting standardized protocols (HTTP, DNS, SMTP) that user-facing application programs call to fetch network resources.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: DNS Resolution */}
      <section className="tutorialSection">
        <h2>1. DNS: Domain Name System Resolution</h2>
        <p>
          Computers communicate via binary IP addresses, which are difficult for humans to remember. The **Domain Name System (DNS)** acts as the global internet phonebook, translating alphanumeric domain names (e.g. <code>google.com</code>) into logical IP addresses.
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Recursive DNS Lookup Hierarchy</h3>
            <p className="subtitle" style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px' }}>
              When your browser queries <code>example.com</code>, it resolves domain paths in the following sequence:
            </p>
            <ol>
              <li><strong>Local Host Cache:</strong> Browser and OS check their internal local caches for recent records. If missing, they query the **Local DNS Recursive Resolver** (provided by your ISP or Public DNS like `8.8.8.8`).</li>
              <li><strong>Root Nameserver (.):</strong> The recursive resolver queries the global Root Nameserver. The Root identifies the Top-Level Domain (TLD) and directs the resolver to the **.com TLD Nameserver**.</li>
              <li><strong>TLD Nameserver (.com):</strong> The resolver queries the .com TLD Nameserver. The TLD identifies the specific domain authority and directs the resolver to the domain\'s **Authoritative Nameserver**.</li>
              <li><strong>Authoritative Nameserver:</strong> The recursive resolver queries the Authoritative Nameserver. This server holds the actual DNS maps, reads the **A Record**, and returns the exact physical IP address (e.g., `93.184.216.34`) back to the resolver and host!</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 2: HTTP vs HTTPS */}
      <section className="tutorialSection">
        <h2>2. HTTP vs. HTTPS (SSL/TLS Security)</h2>
        <p>
          The Hypertext Transfer Protocol (HTTP) coordinates resource fetching:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard HTTP (Port 80)</h3>
            <p>
              Transmits data payloads in clear, unencrypted **Plain Text**.
            </p>
            <ul>
              <li><strong>Vulnerability:</strong> High risk of **Man-in-the-Middle (MITM)** packet sniffing attacks. Passwords and credit cards are sent in clear text.</li>
              <li><strong>State:</strong> Statelass protocol. Relies on HTTP Cookies or JWT headers to maintain session states.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Secure HTTPS (Port 443)</h3>
            <p>
              Wraps standard HTTP requests inside an encrypted **SSL/TLS (Secure Sockets Layer / Transport Layer Security)** tunnel.
            </p>
            <ul>
              <li><strong>Certificate Handshake:</strong> Server presents an SSL Certificate signed by a trusted **Certificate Authority (CA)** to verify domain authenticity.</li>
              <li><strong>Session Encryption:</strong> Client uses Asymmetric Cryptography to exchange a temporary **Symmetric Session Key**. All subsequent HTTP payloads are encrypted using this symmetric key.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Core Application Protocols */}
      <section className="tutorialSection">
        <h2>3. Core Protocols Summary</h2>
        <p>
          The Application layer standardized several background utilities:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Protocol</th>
              <th>Transport Port</th>
              <th>State Type</th>
              <th>Operational Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>DNS</strong></td>
              <td>UDP 53</td>
              <td>Stateless</td>
              <td>Translates domain names to IP addresses. Runs over fast UDP.</td>
            </tr>
            <tr>
              <td><strong>DHCP</strong></td>
              <td>UDP 67 / 68</td>
              <td>Stateless</td>
              <td>**Dynamic Host Configuration Protocol**. Dynamically leases IP addresses to newly connected network clients.</td>
            </tr>
            <tr>
              <td><strong>SMTP</strong></td>
              <td>TCP 25</td>
              <td>Stateful</td>
              <td>**Simple Mail Transfer Protocol**. Pushes outgoing emails from local clients to target mail servers.</td>
            </tr>
            <tr>
              <td><strong>FTP</strong></td>
              <td>TCP 20 / 21</td>
              <td>Stateful</td>
              <td>**File Transfer Protocol**. Port 21 manages control connection instructions; Port 20 coordinates actual data transfers.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between Recursive DNS resolution and Iterative DNS resolution. Explain the overhead tradeoffs on recursive resolvers.</li>
          <li>Detail the steps of an SSL/TLS handshake. How do asymmetric public keys coordinate to securely establish a symmetric session encryption key?</li>
          <li>Explain why DNS uses UDP for query/response lookups, but uses TCP port 53 for Zone Transfers between primary and secondary DNS servers.</li>
        </ol>
      </section>
    </div>
  );
}
