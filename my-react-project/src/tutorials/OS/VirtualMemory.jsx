import React, { useState, useMemo } from 'react';

export default function VirtualMemory() {
  const [refString, setRefString] = useState('7, 0, 1, 2, 0, 3, 0, 4');
  const [framesCount, setFramesCount] = useState(3);
  const [algo, setAlgo] = useState('FIFO');

  const simulation = useMemo(() => {
    // Parse reference string
    const refs = refString
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '')
      .map((s) => parseInt(s))
      .filter((num) => !isNaN(num));

    if (!refs.length) return { steps: [], faults: 0, hits: 0, rate: 0 };

    const fCount = parseInt(framesCount) || 3;
    const steps = [];
    let currentFrames = [];
    let faults = 0;
    let hits = 0;

    // For LRU tracking (history of usage)
    let usageHistory = [];

    // For FIFO tracking (insertion queue)
    let fifoQueue = [];

    refs.forEach((ref) => {
      let isHit = false;
      let evicted = null;

      // Check if page exists in current frames
      if (currentFrames.includes(ref)) {
        isHit = true;
        hits++;
        
        // Update LRU history: move this ref to the end of the history
        usageHistory = usageHistory.filter(h => h !== ref);
        usageHistory.push(ref);
      } else {
        faults++;
        
        // Check if there is free frame space
        if (currentFrames.length < fCount) {
          currentFrames.push(ref);
          fifoQueue.push(ref);
          usageHistory.push(ref);
        } else {
          // Eviction needed
          if (algo === 'FIFO') {
            const pageToEvict = fifoQueue[0];
            evicted = pageToEvict;
            
            // Remove from frames & queue
            currentFrames = currentFrames.filter((f) => f !== pageToEvict);
            fifoQueue = fifoQueue.slice(1);

            // Add new page
            currentFrames.push(ref);
            fifoQueue.push(ref);
          } else {
            // LRU: Find the page in currentFrames that was used least recently
            // This is the page at the very beginning of our usageHistory
            const pageToEvict = usageHistory.find(page => currentFrames.includes(page));
            evicted = pageToEvict;

            // Remove from frames & history
            currentFrames = currentFrames.filter((f) => f !== pageToEvict);
            usageHistory = usageHistory.filter(h => h !== pageToEvict);

            // Add new page
            currentFrames.push(ref);
            usageHistory.push(ref);
          }
        }
      }

      steps.push({
        ref,
        frames: [...currentFrames],
        isHit,
        evicted
      });
    });

    const rate = ((faults / refs.length) * 100).toFixed(1);

    return {
      steps,
      faults,
      hits,
      rate
    };
  }, [refString, framesCount, algo]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 • Complete Guide</span>
        <h1>Virtual Memory</h1>
        <p className="leadText">
          Virtual Memory simulates larger contiguous memory layouts than physical RAM capacity. It swaps pages between physical frames and hard disk partitions based on demand.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Demand Paging */}
      <section className="tutorialSection">
        <h2>1. Demand Paging &amp; Page Faults</h2>
        <p>
          Instead of loading a process's entire space into RAM initially, the OS uses <strong>Demand Paging</strong>—loading pages into RAM frames **only when they are referenced**.
        </p>
        <p>
          If a process tries to read a virtual address on a page that is marked invalid in the Page Table, the hardware CPU triggers a <strong>Page Fault (Interrupt)</strong>:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Page Fault Handling Steps</h3>
            <ol>
              <li>Process accesses a logical memory page marked **invalid** in its Page Table.</li>
              <li>MMU triggers a hardware Trap to the Kernel.</li>
              <li>Kernel handles the trap, finds the page in physical disk swap space, and allocates a free RAM frame.</li>
              <li>If no RAM frames are free, the **Page Replacement Algorithm** evicts an active page from memory.</li>
              <li>Kernel loads the disk data into the free frame, updates the Page Table, and restarts the faulted instruction.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Page Fault Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive Page Fault Simulator</h2>
        <p>
          Enter a page reference string (comma-separated integers), set frame sizes, and switch algorithms to compare memory eviction tables.
        </p>

        <div className="panelCard">
          <h3>Simulator Setup</h3>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '12px' }}>
            <label className="plannerField" style={{ flex: '2', minWidth: '220px' }}>
              <span>Page Reference String</span>
              <input type="text" value={refString} onChange={(e) => setRefString(e.target.value)} placeholder="7, 0, 1, 2, 0, 3, 0, 4" />
            </label>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>RAM Frame Count</span>
              <input type="number" min="1" max="6" value={framesCount} onChange={(e) => setFramesCount(e.target.value)} />
            </label>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <strong>Replacement Logic:</strong>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input type="radio" checked={algo === 'FIFO'} onChange={() => setAlgo('FIFO')} /> FIFO (First In First Out)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input type="radio" checked={algo === 'LRU'} onChange={() => setAlgo('LRU')} /> LRU (Least Recently Used)
            </label>
          </div>
        </div>

        {/* Outputs Grid */}
        <div className="dualPanel">
          {/* Performance Card */}
          <div className="panelCard" style={{ background: '#f8fafc', justifyContent: 'center' }}>
            <h3>Eviction Analysis</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', textAlign: 'center', padding: '8px' }}>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Faults (Miss)</span>
                <h2 style={{ color: '#ef4444', margin: '4px 0', fontSize: '32px' }}>{simulation.faults} ❌</h2>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Hits</span>
                <h2 style={{ color: '#10b981', margin: '4px 0', fontSize: '32px' }}>{simulation.hits} ✅</h2>
              </div>
            </div>
            <hr style={{ border: '0', borderTop: '1px solid #cbd5e1', margin: '8px 0' }} />
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Page Fault Rate</span>
              <h2 style={{ fontSize: '36px', color: '#4f46e5', margin: '4px 0' }}>{simulation.rate}%</h2>
            </div>
          </div>

          {/* Stepper Table */}
          <div className="panelCard" style={{ overflowX: 'auto' }}>
            <h3>Frame Allocation Steps</h3>
            <table className="tutorialTable" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Memory Frame Slots</th>
                  <th>Status</th>
                  <th>Evicted</th>
                </tr>
              </thead>
              <tbody>
                {simulation.steps.map((step, idx) => (
                  <tr key={idx} style={{ background: step.isHit ? '#f0fdf4' : '#fffbeb' }}>
                    <td><strong>{step.ref}</strong></td>
                    <td style={{ fontFamily: 'monospace', fontWeight: 'bold', letterSpacing: '2px' }}>
                      [ {step.frames.join(' | ')} ]
                    </td>
                    <td>
                      <span style={{ color: step.isHit ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                        {step.isHit ? '✅ HIT' : '❌ FAULT'}
                      </span>
                    </td>
                    <td style={{ color: '#94a3b8' }}>
                      {step.evicted !== null ? `Page ${step.evicted}` : 'None'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Thrashing */}
      <section className="tutorialSection">
        <h2>3. Thrashing &amp; The Working Set Model</h2>
        <p>
          If a process does not have enough pages allocated to it in RAM to satisfy its core execution loops, it will continuously fault. The OS will spend all its time context switching and writing pages in/out of the disk.
        </p>
        <p>
          This failure mode is called <strong>Thrashing</strong>. During thrashing, CPU utilization drops, and the system freezes as the disk queue bottlenecks.
        </p>

        <div className="infoBox warning">
          <h4>💡 The Working Set Model</h4>
          <p>
            To prevent thrashing, the OS tracks the **Working Set** of each process—the set of pages actively used by a process in its most recent delta execution steps. If the sum of all working sets exceeds the physical RAM frame count, the OS halts one or more processes to free up frames and safeguard performance.
          </p>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Explain the concept of Thrashing. How can an operating system dynamically detect and prevent thrashing under active memory loads?</li>
          <li>For the reference string `1, 3, 0, 3, 5, 6` with `3` page frames, evaluate the step-by-step frame state tables and count page faults under FIFO and LRU.</li>
          <li>What is Belady's Anomaly? Name the algorithm that is immune to Belady's Anomaly and explain why.</li>
        </ol>
      </section>
    </div>
  );
}
