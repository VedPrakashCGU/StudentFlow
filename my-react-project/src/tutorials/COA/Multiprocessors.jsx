import React, { useState } from 'react';

export default function Multiprocessors() {
  const [core1State, setCore1State] = useState('I'); // M, E, S, I
  const [core2State, setCore2State] = useState('I'); // M, E, S, I
  const [log, setLog] = useState(['Simulator initialized. Both cores have Invalid (I) cache lines.']);

  // Handle MESI transitions
  const handleAction = (action) => {
    let nextC1 = core1State;
    let nextC2 = core2State;
    let desc = '';

    if (action === 'c1-read') {
      if (core1State === 'I') {
        if (core2State === 'M') {
          // Core 2 has modified data. Must write-back to RAM first.
          nextC1 = 'S';
          nextC2 = 'S';
          desc = 'Core 1 Read: Core 2 holds Modified (M) data. Core 2 writes block back to Main Memory, and both transition to Shared (S).';
        } else if (core2State === 'E' || core2State === 'S') {
          nextC1 = 'S';
          nextC2 = 'S';
          desc = 'Core 1 Read: Block found in Core 2 L1. Both cache lines transition to Shared (S).';
        } else {
          // Core 2 is Invalid
          nextC1 = 'E';
          desc = 'Core 1 Read: Block not found in any other cache. Fetched from RAM. State becomes Exclusive (E).';
        }
      } else {
        desc = `Core 1 Read: Cache Hit! Core 1 stays in State (${core1State}).`;
      }
    } else if (action === 'c1-write') {
      if (core1State === 'M') {
        desc = 'Core 1 Write: Cache Hit (Modified). Core 1 updates local L1 data. Remains in Modified (M).';
      } else if (core1State === 'E') {
        nextC1 = 'M';
        desc = 'Core 1 Write: Cache Hit (Exclusive). Core 1 updates block and transitions to Modified (M) without needing bus invalidation signals.';
      } else if (core1State === 'S') {
        nextC1 = 'M';
        nextC2 = 'I';
        desc = 'Core 1 Write: Cache Hit (Shared). Core 1 broadcasts invalidation signal on snooping bus. Core 1 becomes Modified (M), Core 2 is invalidated (I).';
      } else {
        // C1 is Invalid
        nextC1 = 'M';
        if (core2State === 'M') {
          nextC2 = 'I';
          desc = 'Core 1 Write: Cache Miss! Core 2 has Modified (M) data. Core 2 writes back, Core 1 loads, updates, becomes Modified (M), and Core 2 is Invalid (I).';
        } else {
          nextC2 = 'I';
          desc = 'Core 1 Write: Cache Miss! Core 1 fetches block from RAM, modifies it, and becomes Modified (M). Core 2 is invalidated (I).';
        }
      }
    } else if (action === 'c2-read') {
      if (core2State === 'I') {
        if (core1State === 'M') {
          nextC1 = 'S';
          nextC2 = 'S';
          desc = 'Core 2 Read: Core 1 holds Modified (M) data. Core 1 writes block back to RAM, and both transition to Shared (S).';
        } else if (core1State === 'E' || core1State === 'S') {
          nextC1 = 'S';
          nextC2 = 'S';
          desc = 'Core 2 Read: Block found in Core 1 L1. Both cache lines transition to Shared (S).';
        } else {
          nextC2 = 'E';
          desc = 'Core 2 Read: Block not found in any other cache. Fetched from RAM. State becomes Exclusive (E).';
        }
      } else {
        desc = `Core 2 Read: Cache Hit! Core 2 stays in State (${core2State}).`;
      }
    } else if (action === 'c2-write') {
      if (core2State === 'M') {
        desc = 'Core 2 Write: Cache Hit (Modified). Core 2 updates local L1 data. Remains in Modified (M).';
      } else if (core2State === 'E') {
        nextC2 = 'M';
        desc = 'Core 2 Write: Cache Hit (Exclusive). Core 2 updates block and transitions to Modified (M).';
      } else if (core2State === 'S') {
        nextC2 = 'M';
        nextC1 = 'I';
        desc = 'Core 2 Write: Cache Hit (Shared). Core 2 broadcasts invalidation signal. Core 2 becomes Modified (M), Core 1 is invalidated (I).';
      } else {
        nextC2 = 'M';
        if (core1State === 'M') {
          nextC1 = 'I';
          desc = 'Core 2 Write: Cache Miss! Core 1 has Modified (M) data. Core 1 writes back, Core 2 loads, updates, becomes Modified (M), and Core 1 is Invalid (I).';
        } else {
          nextC1 = 'I';
          desc = 'Core 2 Write: Cache Miss! Core 2 fetches from RAM, modifies it, and becomes Modified (M). Core 1 is invalidated (I).';
        }
      }
    } else if (action === 'reset') {
      nextC1 = 'I';
      nextC2 = 'I';
      desc = 'Caches reset. All lines are marked Invalid (I).';
    }

    setCore1State(nextC1);
    setCore2State(nextC2);
    setLog(prev => [desc, ...prev.slice(0, 5)]);
  };

  // MESI Color mapping helper
  const getMesiStyles = (state) => {
    switch (state) {
      case 'M': return { bg: '#ef4444', text: 'white', full: 'Modified' };
      case 'E': return { bg: '#fbbf24', text: 'black', full: 'Exclusive' };
      case 'S': return { bg: '#10b981', text: 'white', full: 'Shared' };
      case 'I': default: return { bg: '#6b7280', text: 'white', full: 'Invalid' };
    }
  };

  const c1Style = getMesiStyles(core1State);
  const c2Style = getMesiStyles(core2State);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 • Advanced Systems</span>
        <h1>Multiprocessor Systems &amp; Cache Coherence</h1>
        <p className="leadText">
          Modern compute units stack multiple processing cores onto a single physical silicon die, necessitating cache coherence protocol standards to coordinate overlapping local cache writes.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: CISC vs RISC and Flynn\'s Taxonomy */}
      <section className="tutorialSection">
        <h2>1. CPU Paradigms &amp; Parallel Classifications</h2>
        <p>
          Processors are structurally designed based on instruction complexity, and organized into high-level grids depending on computational resource structures.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>CISC vs. RISC Architecture</h3>
            <table style={{ width: '100%', fontSize: '11px', borderCollapse: 'collapse', marginTop: '6px' }}>
              <thead>
                <tr style={{ background: '#f1f5f9' }}>
                  <th style={{ padding: '6px', textAlign: 'left' }}>Parameter</th>
                  <th style={{ padding: '6px', textAlign: 'left' }}>RISC</th>
                  <th style={{ padding: '6px', textAlign: 'left' }}>CISC</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}><strong>Instruction Size</strong></td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Fixed length (32-bit)</td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Variable length</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}><strong>Addressing Modes</strong></td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Simple (Load/Store only)</td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Complex (Memory-to-Memory)</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}><strong>Registers</strong></td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Large register file</td>
                  <td style={{ padding: '6px', borderBottom: '1px solid #e2e8f0' }}>Few special-purpose</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px' }}><strong>Cycle count</strong></td>
                  <td style={{ padding: '6px' }}>Single-cycle execution</td>
                  <td style={{ padding: '6px' }}>Multi-cycle execution</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Flynn\'s Taxonomy</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '8px' }}>
              Classifies computers based on the number of concurrent **Instruction Streams** and **Data Streams**:
            </p>
            <ul style={{ fontSize: '12.5px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <li><strong>SISD (Single Instruction Single Data):</strong> Classic uniprocessor architectures (like basic 8085 models).</li>
              <li><strong>SIMD (Single Instruction Multiple Data):</strong> Vector processing, GPUs, and multimedia vector extensions (SSE/AVX).</li>
              <li><strong>MISD (Multiple Instruction Single Data):</strong> Redundant fault-tolerant setups (rare space shuttle control systems).</li>
              <li><strong>MIMD (Multiple Instruction Multiple Data):</strong> Modern multi-core Intel, AMD, and ARM silicon chips.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: MESI Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive Cache Coherence MESI Simulator</h2>
        <p>
          In a MIMD system, when two separate processor cores maintain unique private L1 caches referencing a single, shared RAM memory cell, updates can cause stale data reads.
          The <strong>MESI Protocol (Snooping Cache Control)</strong> resolves this via a 4-state transition grid. Trigger Core Reads and Writes below to observe live transitions:
        </p>

        <div className="dualPanel">
          {/* Controls */}
          <div className="panelCard">
            <h3>Multiprocessor Coherence Controller</h3>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>
              Execute read/write operations from independent CPU Core lines to trigger L1 cache address synchronization.
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button className="learningBackButton" style={{ padding: '8px 12px', background: '#3b82f6', color: 'white', fontWeight: 'bold' }} onClick={() => handleAction('c1-read')}>
                Core 1: L1 Read
              </button>
              <button className="learningBackButton" style={{ padding: '8px 12px', background: '#ec4899', color: 'white', fontWeight: 'bold' }} onClick={() => handleAction('c1-write')}>
                Core 1: L1 Write
              </button>
              <button className="learningBackButton" style={{ padding: '8px 12px', background: '#3b82f6', color: 'white', fontWeight: 'bold' }} onClick={() => handleAction('c2-read')}>
                Core 2: L1 Read
              </button>
              <button className="learningBackButton" style={{ padding: '8px 12px', background: '#ec4899', color: 'white', fontWeight: 'bold' }} onClick={() => handleAction('c2-write')}>
                Core 2: L1 Write
              </button>
              <button className="learningBackButton" style={{ padding: '8px 12px', background: '#1e293b', color: 'white', fontWeight: 'bold', border: '1px solid #6b7280' }} onClick={() => handleAction('reset')}>
                Reset Caches
              </button>
            </div>
          </div>

          {/* Visual grid */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>L1 Cache Status &amp; Bus Monitor</h3>

            {/* Core cards */}
            <div style={{ display: 'flex', gap: '16px', margin: '8px 0', justifyContent: 'space-around' }}>
              {/* Core 1 */}
              <div style={{ flex: 1, padding: '12px', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold', marginBottom: '6px' }}>CORE 1 L1 CACHE</div>
                <div style={{ display: 'inline-block', padding: '6px 12px', background: c1Style.bg, color: c1Style.text, fontWeight: 'bold', borderRadius: '4px', fontSize: '14px' }}>
                  {core1State} ({c1Style.full})
                </div>
              </div>

              {/* Core 2 */}
              <div style={{ flex: 1, padding: '12px', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold', marginBottom: '6px' }}>CORE 2 L1 CACHE</div>
                <div style={{ display: 'inline-block', padding: '6px 12px', background: c2Style.bg, color: c2Style.text, fontWeight: 'bold', borderRadius: '4px', fontSize: '14px' }}>
                  {core2State} ({c2Style.full})
                </div>
              </div>
            </div>

            <hr style={{ border: '0', borderTop: '1px dashed #334155', margin: '8px 0' }} />

            {/* Snooping Bus Log */}
            <div style={{ fontSize: '11.5px', fontFamily: 'monospace', maxHeight: '110px', overflowY: 'auto' }}>
              <div style={{ color: '#38bdf8', fontWeight: 'bold', marginBottom: '4px' }}>[Snooping Bus Events]:</div>
              {log.map((entry, idx) => (
                <div key={idx} style={{ color: idx === 0 ? '#34d399' : '#64748b', marginBottom: '3px' }}>
                  ➜ {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Detailed MESI Definitions */}
      <section className="tutorialSection">
        <h2>3. Detailed MESI Protocol State Architecture</h2>
        <p>
          Each L1 cache line allocates 2 additional physical hardware status bits to tag memory blocks under one of four distinct active state conditions:
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #ef4444' }}>
            <h3>Modified (M) &amp; Exclusive (E)</h3>
            <p style={{ fontSize: '13px' }}>
              <strong>1. Modified (M) [Dirty]:</strong> The target block is present *only* in the current private cache, and its data is **modified (different)** relative to main memory RAM. The current core is obligated to write back these updates to RAM upon block eviction.
            </p>
            <p style={{ fontSize: '13px', marginTop: '8px' }}>
              <strong>2. Exclusive (E) [Clean]:</strong> The target block is present *only* in the current private cache, and matches the value stored in main memory. If the local core decides to write/modify this block, it transitions straight to **Modified** without needing to broadcast bus signals.
            </p>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Shared (S) &amp; Invalid (I)</h3>
            <p style={{ fontSize: '13px' }}>
              <strong>3. Shared (S) [Clean]:</strong> The target block is present in multiple cores\' private L1 caches, and matches the main memory RAM block. Any write attempt on a Shared block requires sending an invalidation signal across the snooping bus to convert other caches to Invalid.
            </p>
            <p style={{ fontSize: '13px', marginTop: '8px' }}>
              <strong>4. Invalid (I):</strong> The target cache line holds stale or empty bytes. It has no valid data and triggers a cache miss upon read operations.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between RISC and CISC design architectures using Register Files, Instruction Pipelines, and compilers.</li>
          <li>For the interactive MESI simulator above, map out the step-by-step state transition stages if **Core 1 reads**, followed by **Core 2 reading**, followed by **Core 1 writing**, followed by **Core 2 writing**.</li>
          <li>Define **Uniform Memory Access (UMA)** and **Non-Uniform Memory Access (NUMA)** shared-memory multiprocessor grids. Explain why NUMA scales to massive amounts of cores compared to UMA.</li>
        </ol>
      </section>
    </div>
  );
}
