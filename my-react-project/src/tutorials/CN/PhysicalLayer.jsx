import React from 'react';

export default function PhysicalLayer() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 • Complete Guide</span>
        <h1>Physical Layer &amp; Switching Systems</h1>
        <p className="leadText">
          The Physical Layer represents the hardware foundation of network stacks, converting abstract data link frames into physical analog/digital voltage spikes or light waves across cables.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Guided vs Unguided Media */}
      <section className="tutorialSection">
        <h2>1. Transmission Media</h2>
        <p>
          Physical mediums are categorized based on whether signals are confined within boundaries:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Guided (Wired) Media</h3>
            <ul>
              <li><strong>Twisted-Pair (Copper):</strong> Standard LAN cable (UTP/STP). Shielding prevents electromagnetic crosstalk. Cheap, but suffers from high attenuation.</li>
              <li><strong>Coaxial Cable:</strong> Core copper wire surrounded by insulation and metallic braid. Used in cable TV.</li>
              <li><strong>Fiber-Optic Cable:</strong> Core glass/plastic fiber transmitting light pulses using **Total Internal Reflection**. High bandwidth, zero electromagnetic noise, and low attenuation over long distances.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Unguided (Wireless) Media</h3>
            <ul>
              <li><strong>Radio Waves:</strong> Omnidirectional electromagnetic waves (3 kHz to 1 GHz). Penetrates walls easily.</li>
              <li><strong>Microwaves:</strong> Unidirectional line-of-sight waves (1 GHz to 300 GHz). Used in satellite systems and cell towers.</li>
              <li><strong>Infrared:</strong> Short-range, line-of-sight waves that cannot penetrate solid obstacles (e.g. TV remotes).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Circuit Switching vs Packet Switching */}
      <section className="tutorialSection">
        <h2>2. Switching Systems</h2>
        <p>
          Switching directs data payloads across multiple node channels to connect endpoints. The two primary paradigms are:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Circuit Switching</th>
              <th>Packet Switching</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Resource Allocation</strong></td>
              <td>Dedicated path is pre-reserved between endpoints (e.g. Phone lines).</td>
              <td>Dynamic routing on-demand; no path pre-reservation.</td>
              
            </tr>
            <tr>
              <td><strong>Bandwidth Waste</strong></td>
              <td>High (If path is idle, the reserved bandwidth is wasted).</td>
              <td>Low (Bandwidth is dynamically shared via statistical multiplexing).</td>
            </tr>
            <tr>
              <td><strong>Store-and-Forward</strong></td>
              <td>No (Analog data flows continuously).</td>
              <td>Yes (Nodes buffer packets before forwarding to next hop).</td>
            </tr>
            <tr>
              <td><strong>Congestion Impact</strong></td>
              <td>Call gets blocked at setup phase if resources are unavailable.</td>
              <td>Packets suffer delay or get dropped during buffer overflows.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: Performance Metrics */}
      <section className="tutorialSection">
        <h2>3. Physical Layer Network Metrics</h2>
        <p>
          The performance and throughput speed of physical channels are determined by three main equations:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Core Engineering Formulations</h3>
            <ul>
              <li><strong>Bandwidth:</strong> The frequency width of a channel (in Hertz) or its maximum bit rate throughput capacity (in Bits Per Second).</li>
              <li><strong>Bit Rate vs. Baud Rate:</strong> Bit Rate represents the number of binary bits sent per second. Baud Rate represents the number of signal state transitions per second. <br /><code>Bit Rate = Baud Rate * log2(L)</code> where `L` represents signal voltage levels.</li>
              <li><strong>Nyquist Theorem (Noiseless Channel):</strong> Defines maximum capacity: <br /><code>Max Bit Rate = 2 * Bandwidth * log2(L)</code>.</li>
              <li><strong>Shannon Capacity (Noisy Channel):</strong> Defines absolute ceiling: <br /><code>Capacity = Bandwidth * log2(1 + SNR)</code> where `SNR` is the Signal-to-Noise ratio.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For a noisy physical channel with a bandwidth of 3000 Hz and a Signal-to-Noise Ratio (SNR) of 30 dB (which represents `SNR = 1000`), calculate the maximum Shannon channel capacity.</li>
          <li>Contrast Circuit Switching and Packet Switching. Detail why packet switching is far more efficient for bursty internet traffic.</li>
          <li>Explain the principle of Total Internal Reflection in Fiber-Optic cables. Why are optical fibers completely immune to electromagnetic interference (EMI)?</li>
        </ol>
      </section>
    </div>
  );
}
