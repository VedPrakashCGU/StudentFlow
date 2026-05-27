import React, { useState, useMemo } from 'react';

export default function NetworkLayer() {
  const [ipInput, setIpInput] = useState('192.168.1.50');
  const [cidr, setCidr] = useState(26);

  const subnetDetails = useMemo(() => {
    // Parse IP
    const octets = ipInput.split('.').map(x => parseInt(x));
    if (octets.length !== 4 || octets.some(o => isNaN(o) || o < 0 || o > 255)) {
      return { error: true, message: 'Invalid IPv4 address format. Must be 4 octets (0-255).' };
    }

    const [o1, o2, o3, o4] = octets;
    const cidrVal = parseInt(cidr);

    if (isNaN(cidrVal) || cidrVal < 1 || cidrVal > 30) {
      return { error: true, message: 'CIDR must be between 1 and 30.' };
    }

    // 1. Calculate Mask
    const maskInt = (0xFFFFFFFF << (32 - cidrVal)) >>> 0;
    const m1 = (maskInt >>> 24) & 255;
    const m2 = (maskInt >>> 16) & 255;
    const m3 = (maskInt >>> 8) & 255;
    const m4 = maskInt & 255;
    const mask = [m1, m2, m3, m4];

    // 2. Calculate Network Address
    const net = [o1 & m1, o2 & m2, o3 & m3, o4 & m4];

    // 3. Calculate Broadcast Address
    const wildcard = (~maskInt) >>> 0;
    const b1 = net[0] | ((wildcard >>> 24) & 255);
    const b2 = net[1] | ((wildcard >>> 16) & 255);
    const b3 = net[2] | ((wildcard >>> 8) & 255);
    const b4 = net[3] | (wildcard & 255);
    const bcast = [b1, b2, b3, b4];

    // 4. Calculate Host Ranges
    const minHost = [...net];
    minHost[3] += 1;

    const maxHost = [...bcast];
    maxHost[3] -= 1;

    const usableHosts = Math.pow(2, 32 - cidrVal) - 2;

    // Convert to Binary representations
    const toBin = (num) => num.toString(2).padStart(8, '0');
    const ipBin = octets.map(toBin).join('.');
    const maskBin = mask.map(toBin).join('.');
    const netBin = net.map(toBin).join('.');
    const bcastBin = bcast.map(toBin).join('.');

    return {
      error: false,
      ip: octets.join('.'),
      cidr: cidrVal,
      mask: mask.join('.'),
      net: net.join('.'),
      bcast: bcast.join('.'),
      minHost: minHost.join('.'),
      maxHost: maxHost.join('.'),
      usableHosts,
      ipBin,
      maskBin,
      netBin,
      bcastBin
    };
  }, [ipInput, cidr]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 • Complete Guide</span>
        <h1>Network Layer &amp; IP Subnetting</h1>
        <p className="leadText">
          The Network Layer governs host-to-host packet routing across classless boundaries using logical IPv4/IPv6 addressing and routing paths.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: IP Addressing Classes */}
      <section className="tutorialSection">
        <h2>1. Classful IP Addressing</h2>
        <p>
          Legacy IPv4 divides the 32-bit address space into five distinct Classes determined by the leading bit combinations of the first octet:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Class</th>
              <th>Leading Bits</th>
              <th>First Octet Range</th>
              <th>Default Subnet Mask</th>
              <th>Purpose / Density</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Class A</strong></td>
              <td><code>0</code></td>
              <td>1 – 126</td>
              <td>255.0.0.0 (/8)</td>
              <td>Large networks (few networks, millions of hosts).</td>
            </tr>
            <tr>
              <td><strong>Class B</strong></td>
              <td><code>10</code></td>
              <td>128 – 191</td>
              <td>255.255.0.0 (/16)</td>
              <td>Medium networks (thousands of networks, 65k hosts).</td>
            </tr>
            <tr>
              <td><strong>Class C</strong></td>
              <td><code>110</code></td>
              <td>192 – 223</td>
              <td>255.255.255.0 (/24)</td>
              <td>Small networks (millions of networks, 254 hosts).</td>
            </tr>
            <tr>
              <td><strong>Class D</strong></td>
              <td><code>1110</code></td>
              <td>224 – 239</td>
              <td>None</td>
              <td>Reserved exclusively for Multicasting.</td>
            </tr>
          </tbody>
        </table>

        <p style={{ fontSize: '12px', color: '#64748b', marginTop: '6px' }}>
          ⚠️ <strong>Note:</strong> Octet <code>127</code> is reserved for loopback testing (e.g., <code>127.0.0.1</code>) and is not assignable to host nodes.
        </p>
      </section>

      {/* Section 2: IP Subnet Calculator */}
      <section className="tutorialSection">
        <h2>2. Interactive IP Subnet Calculator (CIDR)</h2>
        <p>
          Classless Inter-Domain Routing (CIDR) eliminates classful waste by allowing masks to split at arbitrary bit boundaries. Input an IP and select a mask below to execute subnet boundary calculations.
        </p>

        <div className="dualPanel">
          {/* Inputs Card */}
          <div className="panelCard">
            <h3>Subnet Variables</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="plannerField">
                <span>IPv4 Address</span>
                <input 
                  type="text" 
                  value={ipInput} 
                  onChange={(e) => setIpInput(e.target.value)} 
                  placeholder="192.168.1.50" 
                />
              </label>

              <label className="plannerField">
                <span>CIDR Prefix Mask</span>
                <select value={cidr} onChange={(e) => setCidr(parseInt(e.target.value))}>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map(c => (
                    <option key={c} value={c}>/{c} ({Math.pow(2, 32 - c) - 2 < 0 ? 0 : Math.pow(2, 32 - c) - 2} Hosts)</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Results Card */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>Calculated Network Details</h3>
            
            {subnetDetails.error ? (
              <div style={{ padding: '8px', color: '#fca5a5', fontFamily: 'monospace' }}>
                <strong>[ERROR DETECTED]:</strong> <br />
                {subnetDetails.message}
              </div>
            ) : (
              <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'monospace' }}>
                <div><strong>[IP Address]:</strong> {subnetDetails.ip}</div>
                <div style={{ color: '#64748b' }}>Bin: {subnetDetails.ipBin}</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Subnet Netmask]:</strong> {subnetDetails.mask}</div>
                <div style={{ color: '#64748b' }}>Bin: {subnetDetails.maskBin}</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Network Address]:</strong> <span style={{ color: '#34d399', fontWeight: 'bold' }}>{subnetDetails.net}</span></div>
                <div><strong>[Broadcast Address]:</strong> <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{subnetDetails.bcast}</span></div>
                <div><strong>[Host Address Range]:</strong> <br />
                  <span style={{ color: '#38bdf8' }}>{subnetDetails.minHost}</span> ➜ <span style={{ color: '#38bdf8' }}>{subnetDetails.maxHost}</span>
                </div>
                <div><strong>[Total Usable Hosts]:</strong> <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{subnetDetails.usableHosts}</span></div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Routing Protocols */}
      <section className="tutorialSection">
        <h2>3. Routing Protocols</h2>
        <p>
          Routers maintain routing tables to dynamically forward packets across subnets:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Intra-Domain Routing (IGP)</h3>
            <p>
              Used to route packets inside a single Autonomous System (AS):
            </p>
            <ul>
              <li><strong>Distance Vector (RIP):</strong> Nodes share their entire routing table periodically with direct neighbors. Uses Hop Count metric (max 15 hops, 16 is infinite/unreachable). Uses **Bellman-Ford Algorithm**.</li>
              <li><strong>Link State (OSPF):</strong> Nodes flood the AS with individual link states. Every router builds a complete network map and calculates shortest paths using **Dijkstra\'s Algorithm**.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Inter-Domain Routing (EGP)</h3>
            <p>
              Used to route packets across separate Autonomous Systems:
            </p>
            <ul>
              <li><strong>Border Gateway Protocol (BGP):</strong> A **Path Vector Protocol** that manages routing policies and hop lists across Autonomous Systems. The backbone protocol coordinating global internet routing.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For the IP address `172.16.50.90/26`, manually calculate the Network Address, Broadcast Address, Subnet Mask, and total usable host addresses. Show binary bit calculations.</li>
          <li>Contrast Distance Vector Routing (RIP) and Link State Routing (OSPF) regarding metric measurements, routing table updates, and convergence speeds.</li>
          <li>What is the Count-to-Infinity problem in RIP routing? Explain how Split Horizon and Route Poisoning help prevent it.</li>
        </ol>
      </section>
    </div>
  );
}
