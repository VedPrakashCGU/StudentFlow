import React from 'react';

export default function DataLinkLayer() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 • Complete Guide</span>
        <h1>Data Link Layer &amp; Access Control</h1>
        <p className="leadText">
          The Data Link Layer (DLL) is responsible for hop-to-hop frame delivery, physical MAC address resolution, framing boundaries, error detection, flow limitations, and medium access.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Error Control */}
      <section className="tutorialSection">
        <h2>1. Error Control: Detection &amp; Correction</h2>
        <p>
          Electrical interferences can flip physical bits (`0` to `1` or vice versa) during transmission. The Data Link Layer introduces mathematical redundances to detect and correct these flips:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>CRC (Cyclic Redundancy Check)</h3>
            <p>
              An extremely powerful hardware-friendly **error detection** scheme utilizing binary polynomial division.
            </p>
            <ul>
              <li><strong>Process:</strong> The sender appends `k` zero bits to the payload and divides the message by a predefined divisor polynomial of degree `k` using **XOR division**.</li>
              <li><strong>Transmission:</strong> The resulting remainder is appended to the message. The receiver divides the frame by the same divisor. If the remainder is not zero, an error is caught!</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Hamming Code</h3>
            <p>
              An **error correction** code that appends redundant parity bits at specific power-of-two index locations (`1, 2, 4, 8...`) to locate and flip corrupted bits.
            </p>
            <ul>
              <li><strong>Formula:</strong> Redundant bits `r` for data bits `m` must satisfy: <code>2^r &gt;= m + r + 1</code>.</li>
              <li><strong>Syndrome:</strong> Calculating parities at the receiver yields a binary value called the **Syndrome**, pointing directly to the corrupted bit index!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Flow Control Protocols */}
      <section className="tutorialSection">
        <h2>2. Flow Control Protocols</h2>
        <p>
          Prevents a fast sender from overwhelming a slow receiver's buffer space. The protocols operate under sliding window boundaries:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Protocol</th>
              <th>Sender Window Size (Ws)</th>
              <th>Receiver Window (Wr)</th>
              <th>Efficiency Formula</th>
              <th>Out-of-Order Frames?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Stop-and-Wait</strong></td>
              <td>1</td>
              <td>1</td>
              <td><code>1 / (1 + 2a)</code></td>
              <td>No (Discarded).</td>
            </tr>
            <tr>
              <td><strong>Go-Back-N (GBN)</strong></td>
              <td><code>2^k - 1</code></td>
              <td>1</td>
              <td><code>Ws / (1 + 2a)</code></td>
              <td>No (Discarded; forces retransmissions of all frames in the current window).</td>
            </tr>
            <tr>
              <td><strong>Selective Repeat (SR)</strong></td>
              <td><code>2^(k - 1)</code></td>
              <td><code>2^(k - 1)</code></td>
              <td><code>Ws / (1 + 2a)</code></td>
              <td>Yes (Buffered in receiver; only the specific dropped frame is retransmitted).</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>💡 The "a" Variable in Efficiency</h4>
          <p>
            The ratio factor <strong><code>a = Tp / Tt</code></strong> compares propagation time (time spent traveling down wires, <code>Tp = Distance / Speed</code>) to transmission time (time spent pushing bits onto cards, <code>Tt = Frame Size / Bandwidth</code>). In high propagation latency environments (like satellite links), sliding windows must be wide to maintain high efficiencies.
          </p>
        </div>
      </section>

      {/* Section 3: MAC Protocols */}
      <section className="tutorialSection">
        <h2>3. Medium Access Control (MAC)</h2>
        <p>
          Coordinates access to shared channels to prevent packet collisions:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Random Access ALOHA</h3>
            <p>
              <strong>Pure ALOHA:</strong> Nodes transmit frames whenever they have data. Collision interval is `2 * Tt`. Max efficiency = <code>18.4%</code>. <br />
              <strong>Slotted ALOHA:</strong> Time is divided into discrete slots. Nodes can transmit only at slot boundaries. Collision interval is reduced to `Tt`. Max efficiency doubles to <code>36.8%</code>.
            </p>
          </div>

          <div className="panelCard">
            <h3>Carrier Sense Protocols</h3>
            <p>
              <strong>CSMA/CD (Wired Ethernet):</strong> "Sense before talk". If the channel is busy, defer. If a collision occurs, halt immediately, send a jam signal, and wait using **Binary Exponential Backoff**. <br />
              <strong>CSMA/CA (Wireless Wi-Fi):</strong> Since wireless nodes cannot sense collisions while transmitting, they use **RTS/CTS (Request/Clear to Send)** frame handshakes to reserve the channel in advance.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For a data payload message `100100` and divisor generator polynomial `G(x) = x^3 + x^2 + 1` (binary `1101`), calculate the k-bit CRC remainder and the final transmitted frame.</li>
          <li>For a channel with a propagation delay of 20 ms and a bandwidth of 1 Mbps, if frame size is 1000 Bytes, calculate the efficiency of Stop-and-Wait and the minimum sender window size to achieve 100% sliding window efficiency.</li>
          <li>Why does wireless Wi-Fi (802.11) implement CSMA/CA (Collision Avoidance) instead of CSMA/CD (Collision Detection)? Focus on the Hidden Terminal Problem.</li>
        </ol>
      </section>
    </div>
  );
}
