import React, { useState } from 'react';

export default function ProcessSync() {
  const [mutexLocked, setMutexLocked] = useState(false);
  const [holder, setHolder] = useState(null);
  const [waitingQueue, setWaitingQueue] = useState([]);
  const [sharedVariable, setSharedVariable] = useState(100);
  const [logs, setLogs] = useState(['Mutex initialized to UNLOCKED.', 'Shared Database Balance = 100 USD.']);

  function handleAcquire(processId) {
    if (mutexLocked) {
      if (waitingQueue.includes(processId) || holder === processId) return;
      setWaitingQueue((prev) => [...prev, processId]);
      setLogs((prev) => [`[Block] ${processId} tried to enter critical section, but Mutex is locked. Sent to Waiting Queue.`, ...prev]);
    } else {
      setMutexLocked(true);
      setHolder(processId);
      setLogs((prev) => [`[Lock acquired] ${processId} successfully locked the Mutex. Entered Critical Section.`, ...prev]);
    }
  }

  function handleRelease(processId) {
    if (holder !== processId) return;
    
    if (waitingQueue.length > 0) {
      const nextInLine = waitingQueue[0];
      setHolder(nextInLine);
      setWaitingQueue((prev) => prev.slice(1));
      setLogs((prev) => [
        `[Lock transferred] ${processId} released the lock. Shared Balance updated to ${sharedVariable + 10} USD.`,
        `[Lock acquired] ${nextInLine} was popped from Waiting Queue and granted Mutex lock control.`,
        ...prev
      ]);
      setSharedVariable((prev) => prev + 10);
    } else {
      setMutexLocked(false);
      setHolder(null);
      setLogs((prev) => [
        `[Lock released] ${processId} released the lock. Shared Balance updated to ${sharedVariable + 10} USD. Mutex state is now UNLOCKED.`,
        ...prev
      ]);
      setSharedVariable((prev) => prev + 10);
    }
  }

  function handleReset() {
    setMutexLocked(false);
    setHolder(null);
    setWaitingQueue([]);
    setSharedVariable(100);
    setLogs(['Simulation reset. Shared Database Balance = 100 USD.']);
  }

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 • Complete Guide</span>
        <h1>Process Synchronization</h1>
        <p className="leadText">
          Process Synchronization handles coordination between concurrent processes that share memory resources. Learn how to prevent Race Conditions, protect Critical Sections, and utilize Mutexes and Semaphores.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Race Conditions */}
      <section className="tutorialSection">
        <h2>1. The Critical Section &amp; Race Conditions</h2>
        <p>
          When multiple threads read and write to the **same shared variable** concurrently, the final output depends on the precise order of CPU execution schedules. This hazard is called a <strong>Race Condition</strong>.
        </p>
        <p>
          The code block that modifies shared memory is called the <strong>Critical Section</strong>. To prevent race conditions, the system must enforce three criteria inside this region:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Three Rules of Critical Sections</h3>
            <ul>
              <li><strong>Mutual Exclusion:</strong> If process `P1` is executing in its critical section, no other processes can execute in their critical sections for that resource.</li>
              <li><strong>Progress:</strong> If no process is executing, only processes that wish to enter the critical section can participate in deciding which process enters next, without indefinite delay.</li>
              <li><strong>Bounded Waiting:</strong> There must be a limit on the number of times other processes can enter their critical sections after a process has requested entry, to prevent starvation.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Mutex Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive Mutex &amp; Critical Section Simulator</h2>
        <p>
          Simulate a concurrent database transaction below. The Shared Resource is a **Database Balance** (starts at 100 USD). If a process enters the Critical Section, it modifies the balance (+10 USD) upon releasing the lock.
        </p>

        <div className="dualPanel">
          {/* Controls Card */}
          <div className="panelCard">
            <h3>Locks &amp; Transactions</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Process A Controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '10px', borderRadius: '8px' }}>
                <strong>Thread A</strong>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '4px 10px', fontSize: '12px' }} 
                    disabled={holder === 'Thread A'} 
                    onClick={() => handleAcquire('Thread A')}
                  >
                    Acquire Mutex
                  </button>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '4px 10px', fontSize: '12px', borderColor: '#ef4444', color: '#ef4444' }} 
                    disabled={holder !== 'Thread A'} 
                    onClick={() => handleRelease('Thread A')}
                  >
                    Release &amp; Commit
                  </button>
                </div>
              </div>

              {/* Process B Controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '10px', borderRadius: '8px' }}>
                <strong>Thread B</strong>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '4px 10px', fontSize: '12px' }} 
                    disabled={holder === 'Thread B'} 
                    onClick={() => handleAcquire('Thread B')}
                  >
                    Acquire Mutex
                  </button>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '4px 10px', fontSize: '12px', borderColor: '#ef4444', color: '#ef4444' }} 
                    disabled={holder !== 'Thread B'} 
                    onClick={() => handleRelease('Thread B')}
                  >
                    Release &amp; Commit
                  </button>
                </div>
              </div>
            </div>

            <button className="learningBackButton" style={{ marginTop: '12px' }} onClick={handleReset}>
              Reset Simulation
            </button>
          </div>

          {/* Visual State Card */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1' }}>
            <h3 style={{ color: 'white' }}>Lock &amp; Shared Database State</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', fontFamily: 'monospace' }}>
              <div><strong>[Mutex Lock]:</strong> <span style={{ color: mutexLocked ? '#f59e0b' : '#34d399' }}>{mutexLocked ? 'LOCKED 🔒' : 'UNLOCKED 🔓'}</span></div>
              <div><strong>[Lock Holder]:</strong> {holder || 'NONE'}</div>
              <div><strong>[Waiting Queue]:</strong> {waitingQueue.length > 0 ? waitingQueue.join(', ') : 'EMPTY'}</div>
              <div><strong>[Database Balance]:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>{sharedVariable} USD</span></div>
            </div>
          </div>
        </div>

        {/* Transition Logs */}
        <div style={{ marginTop: '12px', background: '#f1f5f9', padding: '12px', borderRadius: '12px' }}>
          <strong style={{ fontSize: '12px', color: '#475569', display: 'block', marginBottom: '4px' }}>SYNCHRONIZER LOG OUTPUT:</strong>
          <div style={{ maxHeight: '90px', overflowY: 'auto', fontSize: '13px', color: '#334155', fontFamily: 'monospace' }}>
            {logs.map((log, idx) => (
              <div key={idx}>🔒 {log}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Mutex vs Semaphore */}
      <section className="tutorialSection">
        <h2>3. Mutex vs Semaphores</h2>
        <p>
          Operating Systems use two principal kernel abstractions to synchronize execution streams:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Mutex (Mutual Exclusion)</h3>
            <p>
              A **locking mechanism** used to synchronize access to a resource. It is binary (0 or 1).
            </p>
            <ul>
              <li><strong>Ownership:</strong> Yes. Only the specific thread that acquired/locked the Mutex is allowed to release it.</li>
              <li><strong>Purpose:</strong> Enforces strict critical section protection.</li>
              <li><strong>Type:</strong> Lock mechanism.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Semaphore</h3>
            <p>
              A **signaling mechanism** using an integer counter value representing the count of available resources.
            </p>
            <ul>
              <li><strong>Ownership:</strong> No. Any thread can signal (increment) or wait (decrement) a semaphore.</li>
              <li><strong>Binary Semaphore:</strong> Counter is restricted to `0` or `1` (behaves similarly to a Mutex, but has no ownership).</li>
              <li><strong>Counting Semaphore:</strong> Value ranges over an unrestricted domain, representing physical resource availability.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Explain the fundamental difference between a Mutex and a Binary Semaphore. Focus on the concept of lock ownership.</li>
          <li>What is a Race Condition? Write a pseudocode example where two threads executing `count++` concurrently on a shared variable evaluate to an incorrect final value.</li>
          <li>Describe the Producer-Consumer classical synchronization problem. Show how empty and full semaphores coordinate buffering.</li>
        </ol>
      </section>
    </div>
  );
}
