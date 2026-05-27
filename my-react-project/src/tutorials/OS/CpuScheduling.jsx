import React, { useState, useMemo } from 'react';

export default function CpuScheduling() {
  const [processes, setProcesses] = useState([
    { id: 'P1', arrival: 0, burst: 5 },
    { id: 'P2', arrival: 1, burst: 3 },
    { id: 'P3', arrival: 2, burst: 8 },
    { id: 'P4', arrival: 4, burst: 2 }
  ]);

  const [newPid, setNewPid] = useState('P5');
  const [newArrival, setNewArrival] = useState(0);
  const [newBurst, setNewBurst] = useState(4);
  const [algo, setAlgo] = useState('FCFS');

  function handleAddProcess() {
    if (!newPid) return;
    setProcesses((prev) => [
      ...prev,
      { id: newPid, arrival: parseInt(newArrival) || 0, burst: parseInt(newBurst) || 1 }
    ]);
    setNewPid('P' + (processes.length + 2));
  }

  function handleRemove(id) {
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  }

  // Calculate schedules
  const results = useMemo(() => {
    // Clone processes
    const jobs = processes.map(p => ({ ...p })).sort((a, b) => a.arrival - b.arrival);
    if (!jobs.length) return { list: [], avgTat: 0, avgWt: 0, gantt: [] };

    let currentTime = 0;
    const gantt = [];
    const completedList = [];

    if (algo === 'FCFS') {
      jobs.forEach((job) => {
        if (currentTime < job.arrival) {
          // CPU is Idle
          gantt.push({ id: 'IDLE', start: currentTime, end: job.arrival });
          currentTime = job.arrival;
        }
        const start = currentTime;
        currentTime += job.burst;
        gantt.push({ id: job.id, start, end: currentTime });

        const ct = currentTime;
        const tat = ct - job.arrival;
        const wt = tat - job.burst;

        completedList.push({
          ...job,
          ct,
          tat,
          wt
        });
      });
    } else {
      // SJF (Non-preemptive)
      const remainingJobs = [...jobs];
      
      while (remainingJobs.length > 0) {
        // Find jobs that have arrived at or before currentTime
        const available = remainingJobs.filter(j => j.arrival <= currentTime);
        
        if (available.length === 0) {
          // Jump to next arriving job
          const nextArrival = Math.min(...remainingJobs.map(j => j.arrival));
          gantt.push({ id: 'IDLE', start: currentTime, end: nextArrival });
          currentTime = nextArrival;
          continue;
        }

        // Pick the one with the smallest burst time
        available.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
        const selected = available[0];

        // Process selected job
        const start = currentTime;
        currentTime += selected.burst;
        gantt.push({ id: selected.id, start, end: currentTime });

        const ct = currentTime;
        const tat = ct - selected.arrival;
        const wt = tat - selected.burst;

        completedList.push({
          ...selected,
          ct,
          tat,
          wt
        });

        // Remove from remaining
        const idx = remainingJobs.findIndex(j => j.id === selected.id);
        remainingJobs.splice(idx, 1);
      }
    }

    const totalTat = completedList.reduce((acc, curr) => acc + curr.tat, 0);
    const totalWt = completedList.reduce((acc, curr) => acc + curr.wt, 0);

    return {
      list: completedList.sort((a, b) => a.id.localeCompare(b.id)),
      avgTat: (totalTat / completedList.length).toFixed(2),
      avgWt: (totalWt / completedList.length).toFixed(2),
      gantt
    };
  }, [processes, algo]);

  const colors = {
    P1: '#3b82f6',
    P2: '#6366f1',
    P3: '#10b981',
    P4: '#f59e0b',
    P5: '#ef4444',
    P6: '#ec4899',
    P7: '#8b5cf6',
    P8: '#14b8a6',
    P9: '#f97316',
    IDLE: '#e2e8f0'
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 • Complete Guide</span>
        <h1>CPU Scheduling Algorithms</h1>
        <p className="leadText">
          CPU Scheduling is the process by which the OS kernel assigns executing jobs to the processor. Learn to compute scheduling metrics like waiting times, turnaround times, and construct Gantt charts.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Scheduler Concepts */}
      <section className="tutorialSection">
        <h2>1. CPU Scheduling Metrics</h2>
        <p>
          The performance of a CPU scheduling algorithm is measured across five primary dimensions:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Key Scheduling Formulations</h3>
            <ul>
              <li><strong>Arrival Time (AT):</strong> The timestamp when a process enters the Ready Queue.</li>
              <li><strong>Burst Time (BT):</strong> The active CPU execution duration required by the process.</li>
              <li><strong>Completion Time (CT):</strong> The final timestamp when the process finishes execution.</li>
              <li><strong>Turnaround Time (TAT):</strong> Total duration elapsed from arrival to completion. <br /><strong><code>TAT = CT - AT</code></strong></li>
              <li><strong>Waiting Time (WT):</strong> Total duration a process spent waiting in the Ready Queue. <br /><strong><code>WT = TAT - BT</code></strong></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Gantt Chart Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive Gantt Chart Simulator</h2>
        <p>
          Input process variables below and toggle scheduling algorithms to instantly compare timelines, check waiting matrices, and observe CPU idle zones.
        </p>

        <div className="panelCard">
          <h3>Simulation Setup</h3>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '12px' }}>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Process ID</span>
              <input type="text" value={newPid} onChange={(e) => setNewPid(e.target.value)} />
            </label>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Arrival Time</span>
              <input type="number" min="0" value={newArrival} onChange={(e) => setNewArrival(e.target.value)} />
            </label>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Burst Time</span>
              <input type="number" min="1" value={newBurst} onChange={(e) => setNewBurst(e.target.value)} />
            </label>
            <button className="learningBackButton" onClick={handleAddProcess} style={{ height: '36px', alignSelf: 'flex-end' }}>
              Add Process
            </button>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
            <strong>Select Algorithm:</strong>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input type="radio" checked={algo === 'FCFS'} onChange={() => setAlgo('FCFS')} /> FCFS (First Come First Served)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input type="radio" checked={algo === 'SJF'} onChange={() => setAlgo('SJF')} /> SJF (Shortest Job First - Non-preemptive)
            </label>
          </div>
        </div>

        {/* Process Table & Results */}
        <div className="dualPanel">
          <div className="panelCard">
            <h3>Ready States &amp; Metrics</h3>
            <table className="tutorialTable">
              <thead>
                <tr>
                  <th>Job</th>
                  <th>AT</th>
                  <th>BT</th>
                  <th>CT</th>
                  <th>TAT</th>
                  <th>WT</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {results.list.map((p) => (
                  <tr key={p.id}>
                    <td><strong style={{ color: colors[p.id] || '#000000' }}>{p.id}</strong></td>
                    <td>{p.arrival}</td>
                    <td>{p.burst}</td>
                    <td>{p.ct}</td>
                    <td>{p.tat}</td>
                    <td>{p.wt}</td>
                    <td>
                      <button 
                        style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }} 
                        onClick={() => handleRemove(p.id)}
                      >
                        ❌ Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panelCard" style={{ background: '#f8fafc', justifyContent: 'center' }}>
            <h3>Average Performance Metrics</h3>
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'center' }}>
              <div>
                <span style={{ fontSize: '13px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Average Turnaround Time</span>
                <h2 style={{ fontSize: '32px', margin: '4px 0', color: '#1e293b' }}>{results.avgTat} ms</h2>
              </div>
              <hr style={{ border: '0', borderTop: '1px solid #cbd5e1', margin: '4px 0' }} />
              <div>
                <span style={{ fontSize: '13px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Average Waiting Time</span>
                <h2 style={{ fontSize: '32px', margin: '4px 0', color: '#4f46e5' }}>{results.avgWt} ms</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Gantt Chart Rendering */}
        <div className="panelCard">
          <h3>Gantt Chart Timeline</h3>
          <div style={{ display: 'flex', marginTop: '12px', border: '1px solid #cbd5e1', borderRadius: '8px', overflow: 'hidden' }}>
            {results.gantt.map((block, idx) => {
              const span = block.end - block.start;
              const percent = (span / results.gantt[results.gantt.length - 1].end) * 100;
              const blockColor = colors[block.id] || '#cbd5e1';
              
              return (
                <div 
                  key={idx}
                  style={{
                    width: `${percent}%`,
                    background: blockColor,
                    color: block.id === 'IDLE' ? '#64748b' : 'white',
                    padding: '12px 4px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    borderRight: idx < results.gantt.length - 1 ? '1px solid #ffffff' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minWidth: '32px'
                  }}
                >
                  <div>{block.id}</div>
                  <div style={{ fontSize: '10px', opacity: '0.8' }}>{block.start} - {block.end}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Scheduling Philosophies */}
      <section className="tutorialSection">
        <h2>3. Scheduling Philosophies: Preemptive vs Non-Preemptive</h2>
        <p>
          Schedules operate under one of two execution rules:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Non-Preemptive Scheduling</h3>
            <p>
              Once a process receives CPU allocation, it retains lock control until it completes or voluntarily surrenders CPU control (like requesting I/O).
            </p>
            <ul>
              <li><strong>Pros</strong>: Low context-switch overhead; simple design.</li>
              <li><strong>Cons</strong>: A long process blocks all subsequent tasks (Convoy Effect).</li>
              <li><strong>Algorithms</strong>: FCFS, SJF (Non-preemptive).</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Preemptive Scheduling</h3>
            <p>
              The OS can interrupt a running process and swap it back to the Ready queue based on system priorities or time limits.
            </p>
            <ul>
              <li><strong>Pros</strong>: Fast response; prevents CPU hogging.</li>
              <li><strong>Cons</strong>: High context-switching performance costs.</li>
              <li><strong>Algorithms</strong>: Round Robin, SRTF (Preemptive SJF), Priority (Preemptive).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>What is the Convoy Effect? Provide an example of how a long process arriving first at time `0` under FCFS degrades system performance.</li>
          <li>For processes `P1 (AT=0, BT=8)`, `P2 (AT=1, BT=4)`, `P3 (AT=2, BT=9)`, compute the scheduling metrics and Gantt charts under Non-preemptive Shortest Job First (SJF). Find the average waiting time.</li>
          <li>Why does the preemptive scheduling model require active hardware support (like programmable interval timers) to interrupt executing processes safely?</li>
        </ol>
      </section>
    </div>
  );
}
