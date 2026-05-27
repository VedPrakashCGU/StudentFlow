import React, { useState } from 'react';

export default function Deadlocks() {
  const [coffman, setCoffman] = useState({
    mutualExclusion: true,
    holdAndWait: true,
    noPreemption: true,
    circularWait: false
  });

  const [available, setAvailable] = useState([3, 3, 2]);
  const [allocation, setAllocation] = useState([
    [0, 1, 0], // P0
    [2, 0, 0], // P1
    [3, 0, 2]  // P2
  ]);
  const [maxNeed, setMaxNeed] = useState([
    [7, 5, 3], // P0
    [3, 2, 2], // P1
    [9, 0, 2]  // P2
  ]);

  // Calculate remaining need
  const remainingNeed = allocation.map((allocRow, pIdx) => {
    return allocRow.map((allocVal, rIdx) => {
      return maxNeed[pIdx][rIdx] - allocVal;
    });
  });

  // Calculate if Coffman conditions trigger a Deadlock
  const allCoffmanActive = coffman.mutualExclusion && coffman.holdAndWait && coffman.noPreemption && coffman.circularWait;

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 • Complete Guide</span>
        <h1>Deadlocks</h1>
        <p className="leadText">
          A Deadlock occurs when a set of processes are blocked because each process is holding a resource and waiting for another resource held by some other process in the same cycle.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Coffman Conditions */}
      <section className="tutorialSection">
        <h2>1. The Four Coffman Conditions</h2>
        <p>
          A deadlock state can arise **if and only if** all four of the following conditions hold simultaneously in a system:
        </p>

        <div className="dualPanel">
          {/* Interactive Checklist */}
          <div className="panelCard">
            <h3>Interactive Conditions Toggler</h3>
            <p className="subtitle" style={{ fontSize: '13px', color: '#64748b' }}>
              Toggle the conditions below to analyze if a system deadlock is theoretically possible:
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input 
                  type="checkbox" 
                  checked={coffman.mutualExclusion} 
                  onChange={(e) => setCoffman(prev => ({ ...prev, mutualExclusion: e.target.checked }))} 
                />
                <strong>1. Mutual Exclusion:</strong> At least one resource must be held in a non-shareable mode.
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input 
                  type="checkbox" 
                  checked={coffman.holdAndWait} 
                  onChange={(e) => setCoffman(prev => ({ ...prev, holdAndWait: e.target.checked }))} 
                />
                <strong>2. Hold and Wait:</strong> A process must be holding resources while waiting for others.
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input 
                  type="checkbox" 
                  checked={coffman.noPreemption} 
                  onChange={(e) => setCoffman(prev => ({ ...prev, noPreemption: e.target.checked }))} 
                />
                <strong>3. No Preemption:</strong> Resources cannot be taken from a process unless released voluntarily.
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
                <input 
                  type="checkbox" 
                  checked={coffman.circularWait} 
                  onChange={(e) => setCoffman(prev => ({ ...prev, circularWait: e.target.checked }))} 
                />
                <strong>4. Circular Wait:</strong> A closed chain of processes exists where each process waits for resources held by the next.
              </label>
            </div>
          </div>

          {/* Theoretical Analysis result */}
          <div 
            className="panelCard" 
            style={{ 
              background: allCoffmanActive ? '#fef2f2' : '#f0fdf4', 
              borderColor: allCoffmanActive ? '#fca5a5' : '#86efac',
              justifyContent: 'center',
              textAlign: 'center',
              transition: 'all 0.3s'
            }}
          >
            <h3>Deadlock Threat Analysis</h3>
            <div style={{ padding: '8px 16px' }}>
              <h2 style={{ fontSize: '48px', margin: '4px 0' }}>
                {allCoffmanActive ? '⚠️ DEADLOCK' : '✅ SAFE'}
              </h2>
              <p style={{ color: allCoffmanActive ? '#ef4444' : '#10b981', fontWeight: 'bold', fontSize: '14px' }}>
                {allCoffmanActive 
                  ? 'All 4 conditions met! System is vulnerable to a deadlock lockup.' 
                  : 'At least one prerequisite is disabled. System deadlock is impossible.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Banker's Algorithm */}
      <section className="tutorialSection">
        <h2>2. Deadlock Avoidance: Banker's Algorithm</h2>
        <p>
          Instead of waiting for deadlocks to happen and recovering, the OS can run safety checks on every request. **Banker's Algorithm** allocates resources only if the resulting system state is **Safe** (i.e. there exists an execution sequence that allows all processes to finish without deadlock).
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Calculated Safe Paths &amp; Need Matrix</h3>
            <p style={{ fontSize: '13px', color: '#526077', margin: '0 0 10px' }}>
              Given processes P0, P1, P2 and Resource Types A, B, C. Remaining Need is calculated as <strong>Need = Max - Allocation</strong>.
            </p>

            <table className="tutorialTable">
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Allocation (A B C)</th>
                  <th>Max Need (A B C)</th>
                  <th>Remaining Need (A B C)</th>
                </tr>
              </thead>
              <tbody>
                {allocation.map((allocRow, pIdx) => (
                  <tr key={pIdx}>
                    <td><strong>P{pIdx}</strong></td>
                    <td>{allocRow.join(' ')}</td>
                    <td>{maxNeed[pIdx].join(' ')}</td>
                    <td><strong style={{ color: '#4f46e5' }}>{remainingNeed[pIdx].join(' ')}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '12px', background: '#e0e7ff', padding: '12px', borderRadius: '8px', fontSize: '13px' }}>
              <strong>Current Available Resources (A B C):</strong> <strong style={{ color: '#4f46e5' }}>{available.join(' ')}</strong>
              <div style={{ marginTop: '6px', color: '#3730a3' }}>
                👉 <strong>Safe Sequence:</strong> P1 ➜ P0 ➜ P2. Since P1's remaining need (1 2 2) is less than available (3 3 2), P1 can run to completion and return its allocated resources (2 0 0), increasing available resources to (5 3 2), which satisfies the remaining processes!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Deadlock Strategies */}
      <section className="tutorialSection">
        <h2>3. Deadlock Handling Strategies</h2>
        <p>
          Modern operating systems handle deadlock risks in one of four ways:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Prevention &amp; Avoidance</h3>
            <p>
              <strong>Prevention:</strong> Intentionally design systems to eliminate at least one Coffman condition (e.g., forcing processes to request all resources at start). <br />
              <strong>Avoidance:</strong> Dynamic Banker's checks that refuse allocations leading to unsafe states.
            </p>
          </div>

          <div className="panelCard">
            <h3>2. Ignorance (Ostrich Algorithm)</h3>
            <p>
              Pretend that deadlocks never happen. Because deadlocks are extremely rare in standard consumer environments, it is cheaper to ignore them and force a manual system reboot than to suffer constant algorithm latency overhead. Used by Unix/Linux.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>State the four Coffman Conditions. Explain how preventing the Circular Wait condition can be practically implemented in software.</li>
          <li>For Banker's Algorithm, if the Allocation matrix is `P0(0 1 0), P1(2 0 0)` and Available is `(3 0 2)`, is the system in a safe state? Detail the sequence validation steps.</li>
          <li>What is the difference between Deadlock Prevention and Deadlock Avoidance? Contrast Banker's Algorithm with resource ordering schemes.</li>
        </ol>
      </section>
    </div>
  );
}
