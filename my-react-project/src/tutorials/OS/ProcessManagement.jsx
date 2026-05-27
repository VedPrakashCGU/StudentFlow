import React, { useState } from 'react';

export default function ProcessManagement() {
  const [processState, setProcessState] = useState('New');
  const [pid, setPid] = useState(1024);
  const [cpuRegisters, setCpuRegisters] = useState({ EAX: '0x0000', EBX: '0x0F20', EIP: '0x011A' });
  const [logs, setLogs] = useState(['Process created with PID 1024.']);

  function transitionTo(nextState, actionName) {
    let newRegs = { ...cpuRegisters };
    if (nextState === 'Running') {
      newRegs.EIP = '0x' + (parseInt(newRegs.EIP, 16) + 32).toString(16).toUpperCase();
    }
    setCpuRegisters(newRegs);
    setProcessState(nextState);
    setLogs((prev) => [`[Action: ${actionName}] State transitioned to ${nextState}.`, ...prev]);
  }

  function handleReset() {
    setProcessState('New');
    setCpuRegisters({ EAX: '0x0000', EBX: '0x0F20', EIP: '0x011A' });
    setLogs(['Process reset to New state with PID 1024.']);
  }

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 • Complete Guide</span>
        <h1>Process &amp; Thread Management</h1>
        <p className="leadText">
          A process is a program in execution—the core scheduling unit of the operating system. Learn the mechanics of Process Control Blocks, context switches, thread boundaries, and interactive execution states.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is a Process */}
      <section className="tutorialSection">
        <h2>1. The Process Concept &amp; Memory Layout</h2>
        <p>
          A static binary program stored on disk becomes an active **Process** when it is loaded into memory. In RAM, a process is allocated a contiguous or virtualized layout consisting of four distinct segments:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Anatomy of a Process's Address Space</h3>
            <ul>
              <li><strong>Stack:</strong> Stores temporary function parameters, return addresses, and local variables. Grows downward.</li>
              <li><strong>Heap:</strong> Dynamically allocated memory during runtime (via <code>malloc()</code> or <code>new</code>). Grows upward.</li>
              <li><strong>Data:</strong> Stores initialized and uninitialized global and static variables. Static footprint.</li>
              <li><strong>Text (Code):</strong> Stores the raw compiled assembly instructions executed by the CPU. Read-only.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Process State Machine */}
      <section className="tutorialSection">
        <h2>2. Interactive Process State Machine</h2>
        <p>
          As a process runs, its scheduling status shifts between execution states. Use the interactive controls below to guide Process **PID {pid}** through the operating system's lifecycle and watch its registers and PCB update.
        </p>

        <div className="dualPanel">
          {/* Visual Machine Panel */}
          <div className="panelCard" style={{ background: '#f8fafc', border: '1px solid #cbd5e1' }}>
            <h3>Process Controller</h3>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', margin: '12px 0' }}>
              <div 
                style={{
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  background: processState === 'New' ? '#3b82f6' : '#e2e8f0',
                  color: processState === 'New' ? 'white' : '#64748b',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.2s'
                }}
              >
                NEW
              </div>
              <div 
                style={{
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  background: processState === 'Ready' ? '#6366f1' : '#e2e8f0',
                  color: processState === 'Ready' ? 'white' : '#64748b',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.2s'
                }}
              >
                READY
              </div>
              <div 
                style={{
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  background: processState === 'Running' ? '#10b981' : '#e2e8f0',
                  color: processState === 'Running' ? 'white' : '#64748b',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.2s'
                }}
              >
                RUNNING
              </div>
              <div 
                style={{
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  background: processState === 'Waiting' ? '#f59e0b' : '#e2e8f0',
                  color: processState === 'Waiting' ? 'white' : '#64748b',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.2s'
                }}
              >
                WAITING
              </div>
              <div 
                style={{
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  background: processState === 'Terminated' ? '#ef4444' : '#e2e8f0',
                  color: processState === 'Terminated' ? 'white' : '#64748b',
                  border: '1px solid #cbd5e1',
                  transition: 'all 0.2s'
                }}
              >
                TERMINATED
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
              {processState === 'New' && (
                <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => transitionTo('Ready', 'Admit Process')}>
                  Admit to Ready Queue
                </button>
              )}
              {processState === 'Ready' && (
                <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px', borderColor: '#10b981', color: '#10b981' }} onClick={() => transitionTo('Running', 'Scheduler Dispatch')}>
                  Dispatch CPU Scheduling
                </button>
              )}
              {processState === 'Running' && (
                <>
                  <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px', borderColor: '#f59e0b', color: '#f59e0b' }} onClick={() => transitionTo('Waiting', 'I/O or Event Block')}>
                    I/O Event Call
                  </button>
                  <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px', borderColor: '#6366f1', color: '#6366f1' }} onClick={() => transitionTo('Ready', 'Time Slice Interrupt')}>
                    CPU Time-Out Interrupt
                  </button>
                  <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => transitionTo('Terminated', 'Exit Thread')}>
                    Complete &amp; Terminate
                  </button>
                </>
              )}
              {processState === 'Waiting' && (
                <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => transitionTo('Ready', 'I/O Completion')}>
                  I/O Signal Completed
                </button>
              )}
              {processState === 'Terminated' && (
                <button className="learningBackButton" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={handleReset}>
                  Re-instantiate (Reset)
                </button>
              )}
            </div>
          </div>

          {/* PCB State Panel */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1' }}>
            <h3 style={{ color: '#ffffff' }}>Active PCB (Process Control Block)</h3>
            <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'monospace' }}>
              <div><strong>[Process ID]:</strong> {pid}</div>
              <div><strong>[State ID]:</strong> <span style={{ color: processState === 'Running' ? '#34d399' : processState === 'Waiting' ? '#fbbf24' : '#cbd5e1' }}>{processState.toUpperCase()}</span></div>
              <div><strong>[Program Counter]:</strong> {cpuRegisters.EIP}</div>
              <div><strong>[Context Registers]:</strong> EAX: {cpuRegisters.EAX} | EBX: {cpuRegisters.EBX}</div>
              <div><strong>[Memory Allocation]:</strong> Base: 0x400000 | Limit: 0x8FFFFFF</div>
            </div>
          </div>
        </div>

        {/* Transition Logs */}
        <div style={{ marginTop: '12px', background: '#f1f5f9', padding: '12px', borderRadius: '12px' }}>
          <strong style={{ fontSize: '12px', color: '#475569', display: 'block', marginBottom: '4px' }}>SCHEDULER LOG OUTPUT:</strong>
          <div style={{ maxHeight: '80px', overflowY: 'auto', fontSize: '13px', color: '#334155', fontFamily: 'monospace' }}>
            {logs.map((log, idx) => (
              <div key={idx}>⚙️ {log}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: PCB & Context Switching */}
      <section className="tutorialSection">
        <h2>3. PCB &amp; Context Switching Mechanics</h2>
        <p>
          An OS manages dozens of processes concurrently on a single CPU core by switching between them rapidly. This action is known as a <strong>Context Switch</strong>.
        </p>
        <p>
          To context-switch, the kernel must:
        </p>
        <ol>
          <li>Save the execution registers, Program Counter (EIP), and stack frame details of the current process into its <strong>PCB</strong> in memory.</li>
          <li>Update that process's scheduling state to `Ready` or `Waiting`.</li>
          <li>Load the registers, state, and Program Counter of the next ready process from its **PCB** back into physical CPU hardware registers.</li>
        </ol>

        <div className="infoBox warning">
          <h4>⚠️ Context Switching Overhead</h4>
          <p>
            Context switching is **pure administrative overhead**. No real application computational instructions are processed while the CPU is copying PCB registers in/out of RAM. Excessive context switching degrades performance and is called thrashing or high latency.
          </p>
        </div>
      </section>

      {/* Section 4: Processes vs Threads */}
      <section className="tutorialSection">
        <h2>4. Threads: Lightweight Processes (LWP)</h2>
        <p>
          Creating and context-switching full processes is heavy because of independent page tables and memory boundaries. A **Thread** is a lightweight execution stream inside a parent process.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Process Characteristics</h3>
            <ul>
              <li>Heavyweight instantiation bounds.</li>
              <li>Unique, isolated virtual address spaces.</li>
              <li>Inter-process communication requires kernel structures (IPC, sockets, pipes).</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Thread Characteristics</h3>
            <ul>
              <li>Belongs to a parent process.</li>
              <li>Shares the parent's Data, Heap, and Code segments.</li>
              <li>Possesses its **own unique Stack, registers, and Program Counter (PC)**.</li>
              <li>Extremely cheap context-switch times.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between a process and a thread. Why are thread context switches much faster than process context switches?</li>
          <li>Explain the role of the Program Counter (PC) register during a context switch. What would happen if the CPU failed to save the Program Counter during an I/O interrupt?</li>
          <li>Define what a Process Control Block (PCB) is, list at least five unique fields stored inside a PCB, and explain where in memory PCBs are located (User Space or Kernel Space).</li>
        </ol>
      </section>
    </div>
  );
}
