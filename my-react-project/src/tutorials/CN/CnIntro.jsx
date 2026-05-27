import React from 'react';

export default function CnIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 • Complete Guide</span>
        <h1>Introduction to Computer Networks &amp; Reference Models</h1>
        <p className="leadText">
          A computer network is a system of interconnected host devices (like computers, servers, and routers) that share digital resources, data payloads, and communications protocols.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Network Topologies */}
      <section className="tutorialSection">
        <h2>1. Network Topologies</h2>
        <p>
          Topology describes the physical or logical arrangement of cables, nodes, and links inside a local area network:
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #0284c7' }}>
            <h3>Mesh Topology</h3>
            <p>
              Every node is connected to **every other node** via dedicated point-to-point links.
            </p>
            <ul>
              <li><strong>Formula:</strong> For `N` nodes, total physical links = <code>N * (N - 1) / 2</code>.</li>
              <li><strong>Pros:</strong> High redundancy; extremely robust. A single link failure doesn't halt the network.</li>
              <li><strong>Cons:</strong> Immense cabling expenses; high port cost.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #0ea5e9' }}>
            <h3>Star Topology</h3>
            <p>
              Each node connects directly to a **Central Controller (Hub or Switch)**. Nodes do not communicate directly.
            </p>
            <ul>
              <li><strong>Pros:</strong> Easy to expand; cheap installation. If one host link fails, only that host is disconnected.</li>
              <li><strong>Cons:</strong> Single Point of Failure. If the central switch crashes, the entire network dies.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: OSI vs TCP/IP Models */}
      <section className="tutorialSection">
        <h2>2. Reference Models: OSI vs. TCP/IP</h2>
        <p>
          Reference models standardize communication protocols by dividing networking functions into layered abstraction stacks:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>OSI 7-Layer Model</th>
              <th>TCP/IP 4-Layer Model</th>
              <th>Primary Unit</th>
              <th>Core Functional Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>7. Application</strong><br /><strong>6. Presentation</strong><br /><strong>5. Session</strong></td>
              <td><strong>Application Layer</strong></td>
              <td>Data / Payload</td>
              <td>User interaction, data format compressions, encryption, and socket dialogue sessions (HTTP, DNS, TLS).</td>
            </tr>
            <tr>
              <td><strong>4. Transport</strong></td>
              <td><strong>Transport Layer</strong></td>
              <td>Segments (TCP) / Datagrams (UDP)</td>
              <td>Process-to-process delivery, port multiplexing, flow limits, congestion checks, and error recovery (TCP, UDP).</td>
            </tr>
            <tr>
              <td><strong>3. Network</strong></td>
              <td><strong>Internet Layer</strong></td>
              <td>Packets / IP Datagrams</td>
              <td>Host-to-host routing, logical IP addressing, and classless subnet boundaries (IP, ICMP, OSPF).</td>
            </tr>
            <tr>
              <td><strong>2. Data Link</strong><br /><strong>1. Physical</strong></td>
              <td><strong>Network Access Layer</strong></td>
              <td>Frames / Bits</td>
              <td>Hop-to-hop link access, hardware MAC addressing, CRC error checks, and physical bit transmissions.</td>
            </tr>
          </tbody>
        </table>

        <div className="flowchart" style={{ marginTop: '12px' }}>
          Sender: Application ➜ Presentation ➜ Session ➜ Transport ➜ Network ➜ Data Link ➜ Physical Bits ➜ Receiver Stack
        </div>
      </section>

      {/* Section 3: Layer Encapsulation */}
      <section className="tutorialSection">
        <h2>3. Data Encapsulation &amp; De-encapsulation</h2>
        <p>
          As data travels down the sender's network stack, each layer appends administrative headers (and sometimes footers) containing routing metadata. This process is called <strong>Encapsulation</strong>.
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Encapsulation Header Metas</h3>
            <ul>
              <li><strong>Transport Header (L4):</strong> Appends source/destination port numbers to route segments to correct applications.</li>
              <li><strong>Network Header (L3):</strong> Appends source/destination logical IP addresses to route packets across subnets.</li>
              <li><strong>Data Link Header (L2):</strong> Appends physical MAC addresses and calculates trailer checksums (CRC) to guide frames to adjacent hardware interfaces.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍Override Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between the OSI Model and the TCP/IP Model. Focus on their evolution histories and why TCP/IP became the real-world operational stack.</li>
          <li>For a mesh topology containing 12 server hosts, calculate the total number of physical cables and I/O hardware ports required.</li>
          <li>Explain the concept of encapsulation. Detail the specific header components added at the Transport, Network, and Data Link layers during transmission.</li>
        </ol>
      </section>
    </div>
  );
}
