import React, { useState, useMemo } from 'react';

export default function TransportLayer() {
  const [epoch, setEpoch] = useState(1);
  const [cwnd, setCwnd] = useState(1);
  const [ssthresh, setSsthresh] = useState(16);
  const [phase, setPhase] = useState('Slow Start');
  const [history, setHistory] = useState([
    { epoch: 1, cwnd: 1, ssthresh: 16, phase: 'Slow Start', event: 'Initial Connection' }
  ]);
  const [logs, setLogs] = useState(['TCP Connection Established. Slow Start phase initiated with cwnd = 1 MSS.']);

  function handleAck() {
    const nextEpoch = epoch + 1;
    let nextCwnd = cwnd;
    let nextPhase = phase;
    let logMsg = '';

    if (phase === 'Slow Start') {
      nextCwnd = cwnd * 2;
      logMsg = `Successful transmission! cwnd doubled from ${cwnd} to ${nextCwnd} (Slow Start exponential growth).`;
      
      if (nextCwnd >= ssthresh) {
        nextCwnd = ssthresh;
        nextPhase = 'Congestion Avoidance';
        logMsg += ` Threshold ssthresh (${ssthresh}) reached. Transitioning to Congestion Avoidance linear growth.`;
      }
    } else {
      nextCwnd = cwnd + 1;
      logMsg = `Successful transmission! cwnd increased linearly from ${cwnd} to ${nextCwnd} (Congestion Avoidance growth).`;
    }

    setEpoch(nextEpoch);
    setCwnd(nextCwnd);
    setPhase(nextPhase);
    setLogs(prev => [`[Epoch ${nextEpoch}] ${logMsg}`, ...prev]);
    setHistory(prev => [...prev, { epoch: nextEpoch, cwnd: nextCwnd, ssthresh, phase: nextPhase, event: 'Successful ACK' }]);
  }

  function handleTripleDupAck() {
    const nextEpoch = epoch + 1;
    const nextSsthresh = Math.max(2, Math.floor(cwnd / 2));
    const nextCwnd = nextSsthresh; // TCP Reno Fast Recovery
    const nextPhase = 'Congestion Avoidance';
    const logMsg = `3 Duplicate ACKs received (Packet lost, but subsequent arrived). ssthresh halved to ${nextSsthresh}. cwnd set to ssthresh (Fast Recovery). Transitioned to Congestion Avoidance.`;

    setEpoch(nextEpoch);
    setSsthresh(nextSsthresh);
    setCwnd(nextCwnd);
    setPhase(nextPhase);
    setLogs(prev => [`[Epoch ${nextEpoch}] ${logMsg}`, ...prev]);
    setHistory(prev => [...prev, { epoch: nextEpoch, cwnd: nextCwnd, ssthresh: nextSsthresh, phase: nextPhase, event: '3 Duplicate ACKs' }]);
  }

  function handleTimeout() {
    const nextEpoch = epoch + 1;
    const nextSsthresh = Math.max(2, Math.floor(cwnd / 2));
    const nextCwnd = 1;
    const nextPhase = 'Slow Start';
    const logMsg = `Retransmission Timeout expired! Severe congestion detected. ssthresh halved to ${nextSsthresh}. cwnd reset to 1 (Slow Start initiated).`;

    setEpoch(nextEpoch);
    setSsthresh(nextSsthresh);
    setCwnd(nextCwnd);
    setPhase(nextPhase);
    setLogs(prev => [`[Epoch ${nextEpoch}] ${logMsg}`, ...prev]);
    setHistory(prev => [...prev, { epoch: nextEpoch, cwnd: nextCwnd, ssthresh: nextSsthresh, phase: nextPhase, event: 'Timeout Error' }]);
  }

  function handleReset() {
    setEpoch(1);
    setCwnd(1);
    setSsthresh(16);
    setPhase('Slow Start');
    setLogs(['TCP Connection Established. Slow Start phase initiated with cwnd = 1 MSS.']);
    setHistory([{ epoch: 1, cwnd: 1, ssthresh: 16, phase: 'Slow Start', event: 'Initial Connection' }]);
  }

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 • Complete Guide</span>
        <h1>Transport Layer &amp; TCP Congestion Control</h1>
        <p className="leadText">
          The Transport Layer manages end-to-end, logical process-to-process delivery, port multiplexing, and flow pacing using UDP and TCP connection throttling.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: UDP vs TCP */}
      <section className="tutorialSection">
        <h2>1. Connectionless UDP vs. Connection-Oriented TCP</h2>
        <p>
          The Transport layer provides two primary delivery services:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>UDP (User Datagram Protocol)</h3>
            <p>
              A minimalist, connectionless "best effort" delivery service:
            </p>
            <ul>
              <li><strong>Features:</strong> No handshake setup; zero reliability guarantees; no sequencing or flow throttle controls.</li>
              <li><strong>Header Payload:</strong> Tiny 8-byte header overhead.</li>
              <li><strong>Used By:</strong> Video streaming, DNS, VoIP, online gaming.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>TCP (Transmission Control Protocol)</h3>
            <p>
              A heavy connection-oriented, byte-stream reliability protocol:
            </p>
            <ul>
              <li><strong>Features:</strong> **3-Way Handshake** connection setup; absolute packet sorting and duplicate filtering; flow control limits; congestion controls.</li>
              <li><strong>Header Payload:</strong> Standard 20-byte header overhead.</li>
              <li><strong>Used By:</strong> Web browsing (HTTP), email (SMTP), file transfers (FTP).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: TCP Congestion Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive TCP Congestion Control Simulator</h2>
        <p>
          Simulate standard **TCP Reno Congestion Control** below. Trigger Successful ACKs to watch the Congestion Window (`cwnd`) expand. Trigger Duplicate ACKs or Timeouts to trace how ssthresh limits drop and adjust execution phases.
        </p>

        <div className="dualPanel">
          {/* Controls */}
          <div className="panelCard">
            <h3>Simulation Triggers</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', borderColor: '#10b981', color: '#10b981' }}
                onClick={handleAck}
              >
                Send Successful ACK ✅
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', borderColor: '#fbbf24', color: '#fbbf24' }}
                onClick={handleTripleDupAck}
              >
                Trigger 3 Duplicate ACKs ⚠️
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', borderColor: '#ef4444', color: '#ef4444' }}
                onClick={handleTimeout}
              >
                Trigger Timeout (Loss) ❌
              </button>
              <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px', marginTop: '12px' }} onClick={handleReset}>
                Reset Connection
              </button>
            </div>
          </div>

          {/* Metrics */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>TCP Buffer Registers</h3>
            <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace' }}>
              <div><strong>[Epoch Cycles]:</strong> {epoch}</div>
              <div><strong>[Congestion Window (cwnd)]:</strong> <span style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: '16px' }}>{cwnd} MSS</span></div>
              <div><strong>[Threshold (ssthresh)]:</strong> <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{ssthresh} MSS</span></div>
              <div><strong>[Active Phase]:</strong> <span style={{ color: phase === 'Slow Start' ? '#34d399' : '#fbbf24', fontWeight: 'bold' }}>{phase.toUpperCase()}</span></div>
            </div>
          </div>
        </div>

        {/* History timeline log */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '12px' }}>
          <div className="panelCard" style={{ flex: '1', minWidth: '220px', maxHeight: '180px', overflowY: 'auto' }}>
            <h3>cwnd Growth History</h3>
            <table className="tutorialTable" style={{ fontSize: '11px' }}>
              <thead>
                <tr>
                  <th>Epoch</th>
                  <th>Event</th>
                  <th>cwnd</th>
                  <th>ssthresh</th>
                  <th>Phase</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, idx) => (
                  <tr key={idx}>
                    <td>{h.epoch}</td>
                    <td>{h.event}</td>
                    <td><strong style={{ color: '#3b82f6' }}>{h.cwnd}</strong></td>
                    <td>{h.ssthresh}</td>
                    <td>{h.phase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panelCard" style={{ flex: '1', minWidth: '220px', background: '#f8fafc' }}>
            <h3>Transmission Log</h3>
            <div style={{ maxHeight: '120px', overflowY: 'auto', fontSize: '12px', color: '#475569', fontFamily: 'monospace' }}>
              {logs.map((log, idx) => (
                <div key={idx} style={{ marginTop: '4px' }}>⚙️ {log}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Connection Handshakes */}
      <section className="tutorialSection">
        <h2>3. TCP Connection Handshakes</h2>
        <p>
          TCP establishes and terminates socket connections using strict, multi-segment packet handshakes:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>3-Way Handshake (Establishment)</h3>
            <p>
              Allocates buffer space and syncs sequence numbers between client and server:
            </p>
            <ol>
              <li><strong>Client:</strong> Sends <code>SYN</code> packet (contains initial sequence number <code>seq = x</code>).</li>
              <li><strong>Server:</strong> Sends <code>SYN-ACK</code> packet (contains <code>seq = y</code> and ack number <code>ack = x + 1</code>).</li>
              <li><strong>Client:</strong> Sends <code>ACK</code> packet (contains <code>seq = x + 1</code> and <code>ack = y + 1</code>). Connection is established!</li>
            </ol>
          </div>

          <div className="panelCard">
            <h3>4-Way Handshake (Termination)</h3>
            <p>
              Tears down connections symmetrically, allowing independent, half-closed streams:
            </p>
            <ol>
              <li><strong>Host A:</strong> Sends <code>FIN</code> packet to close its sending stream.</li>
              <li><strong>Host B:</strong> Sends <code>ACK</code>. Host A's side is closed, but Host B can still send data.</li>
              <li><strong>Host B:</strong> Sends <code>FIN</code> when it finishes sending.</li>
              <li><strong>Host A:</strong> Sends <code>ACK</code> and waits for **2 MSL (Maximum Segment Lifetime)** to ensure the ACK arrived safely before final teardown.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Manually trace the TCP Congestion Window size (`cwnd`) from epoch `1` to `12` if the initial `ssthresh` is `8`, and a Retransmission Timeout occurs at epoch `6` when `cwnd` is `16`.</li>
          <li>Draw the 3-Way Handshake sequence. What is the role of Initial Sequence Numbers (ISN) and why must they be randomized instead of starting at `0`?</li>
          <li>Why does the TIME_WAIT socket state during the 4-way termination handshake require waiting for exactly 2 MSL before closing? Explain the risks of premature socket recycling.</li>
        </ol>
      </section>
    </div>
  );
}
