import React, { useState } from 'react';

export default function DiagnosticTools() {
  const [activeCommand, setActiveCommand] = useState('ping');

  const commands = {
    ping: {
      cmd: 'ping -c 3 google.com',
      output: `PING google.com (142.250.190.46): 56 data bytes
64 bytes from 142.250.190.46: icmp_seq=0 ttl=118 time=14.2 ms
64 bytes from 142.250.190.46: icmp_seq=1 ttl=118 time=12.8 ms
64 bytes from 142.250.190.46: icmp_seq=2 ttl=118 time=13.5 ms

--- google.com ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss
rtt min/avg/max/mdev = 12.8/13.5/14.2/0.5 ms`,
      desc: 'PING uses ICMP Echo Request and Echo Reply packets to verify physical host reachability, calculate Round Trip Time (RTT), and audit packet loss.'
    },
    traceroute: {
      cmd: 'traceroute google.com',
      output: `traceroute to google.com (142.250.190.46), 64 hops max
 1  192.168.1.1 (192.168.1.1)  1.42 ms  1.10 ms  0.98 ms
 2  10.0.0.1 (10.0.0.1)  8.40 ms  7.90 ms  8.12 ms
 3  72.14.238.10 (72.14.238.10)  12.50 ms  11.80 ms  12.10 ms
 4  142.250.190.46 (142.250.190.46)  14.10 ms  13.62 ms  13.90 ms`,
      desc: 'TRACEROUTE traces the exact hop-by-hop router path packets travel to reach a destination. It increments the TTL (Time-To-Live) field of packets starting at 1, capturing the ICMP Time Exceeded packets returned by each router.'
    },
    nslookup: {
      cmd: 'nslookup google.com',
      output: `Server:		8.8.8.8
Address:	8.8.8.8#53

Non-authoritative answer:
Name:	google.com
Address: 142.250.190.46`,
      desc: 'NSLOOKUP queries DNS servers directly to inspect active A records, MX records, and reverse domain-to-IP address configurations.'
    }
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 • Complete Guide</span>
        <h1>Hardware Devices &amp; Diagnostic Commands</h1>
        <p className="leadText">
          Networking hardware devices (switches, routers) physicalize data link packets, and command-line interfaces let engineers troubleshoot connectivity drops in real-time.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Network Devices */}
      <section className="tutorialSection">
        <h2>1. Networking Hardware Devices</h2>
        <p>
          Hardware devices operate at distinct layers of the networking reference models, bounding collision and broadcast zones:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Device</th>
              <th>Reference Layer</th>
              <th>Collision Domain?</th>
              <th>Broadcast Domain?</th>
              <th>Routing Strategy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hub</strong></td>
              <td>Physical Layer (L1)</td>
              <td>Single (All ports share one collision zone).</td>
              <td>Single (Broadcasts everything).</td>
              <td>Dumb broadcasting. Floods incoming bits to **all** connected ports, causing collisions.</td>
            </tr>
            <tr>
              <td><strong>Switch</strong></td>
              <td>Data Link Layer (L2)</td>
              <td>Separate (Each physical port is a collision domain).</td>
              <td>Single (Broadcast frames like ARP flood all ports).</td>
              <td>Intelligent forwarding. Learns hardware **MAC addresses** and updates its local CAM table dynamically.</td>
            </tr>
            <tr>
              <td><strong>Router</strong></td>
              <td>Network Layer (L3)</td>
              <td>Separate (Each port is an independent collision domain).</td>
              <td>Separate (Blocks L2 broadcasts; bounds subnet zones).</td>
              <td>Logical forwarding. Traverses **routing tables** to forward IP packets across different subnets.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Mock CLI Diagnostics Console */}
      <section className="tutorialSection">
        <h2>2. Interactive Diagnostics Terminal CLI Console</h2>
        <p>
          Diagnose remote network drops by clicking commands below to execute mock terminal CLI queries and observe real-world console outputs.
        </p>

        <div className="dualPanel">
          {/* Menu */}
          <div className="panelCard">
            <h3>Diagnostic Commands</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: activeCommand === 'ping' ? '#0ea5e9' : 'white', color: activeCommand === 'ping' ? 'white' : '#1e293b' }}
                onClick={() => setActiveCommand('ping')}
              >
                1. ping (Reachability check)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: activeCommand === 'traceroute' ? '#0ea5e9' : 'white', color: activeCommand === 'traceroute' ? 'white' : '#1e293b' }}
                onClick={() => setActiveCommand('traceroute')}
              >
                2. traceroute (Hop-by-hop trace)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: activeCommand === 'nslookup' ? '#0ea5e9' : 'white', color: activeCommand === 'nslookup' ? 'white' : '#1e293b' }}
                onClick={() => setActiveCommand('nslookup')}
              >
                3. nslookup (DNS resolve query)
              </button>
            </div>
          </div>

          {/* Console */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '6px', marginBottom: '8px', fontSize: '11px', color: '#64748b' }}>
              <span>💻 Network Terminal Console</span>
              <span>bash</span>
            </div>
            
            <span style={{ color: '#38bdf8', fontSize: '12px', fontFamily: 'monospace' }}>$ {commands[activeCommand].cmd}</span>
            <pre style={{ margin: '8px 0 0', background: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '6px', fontSize: '12px', color: '#34d399', overflowX: 'auto', fontFamily: 'monospace', lineHeight: '1.4' }}>
              <code>{commands[activeCommand].output}</code>
            </pre>
          </div>
        </div>

        {/* Command Description */}
        <div style={{ marginTop: '4px', background: '#e0f2fe', padding: '12px', borderRadius: '12px', borderLeft: '4px solid #0ea5e9' }}>
          <strong style={{ fontSize: '12px', color: '#0369a1', display: 'block', marginBottom: '4px' }}>COMMAND UTILITY DETAILS:</strong>
          <p style={{ fontSize: '13px', color: '#075985', margin: '0', lineHeight: '1.4' }}>
            {commands[activeCommand].desc}
          </p>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between collision domains and broadcast domains. Explain how L2 Switches partition collision domains while L3 Routers block broadcast storms.</li>
          <li>Detail the mechanics of the `traceroute` command. How does the deliberate manipulation of the IP header\'s Time-To-Live (TTL) field expose intermediate gateway routers?</li>
          <li>Explain the learning process of an L2 Switch CAM table. What happens when a switch receives a frame whose destination MAC address is not registered in its lookup table?</li>
        </ol>
      </section>
    </div>
  );
}
