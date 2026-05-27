import React, { useState, useEffect } from 'react';

export default function InputOutputOrg() {
  const [transferMode, setTransferMode] = useState('burst');
  const [wordCount, setWordCount] = useState(128); // Words to transfer
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [log, setLog] = useState([]);
  const [wordsTransferred, setWordsTransferred] = useState(0);

  // Simulation steps and state handler
  useEffect(() => {
    let timer;
    if (isSimulating) {
      if (simStep === 0) {
        setLog([
          '1. [CPU Normal Execution]: CPU owns the System Bus.',
          '2. [DMA Request]: I/O Peripheral triggers DMA Request (DREQ) to DMA Controller.',
          '3. [Bus Request (BR)]: DMA Controller asserts BR = 1 to the CPU.'
        ]);
        timer = setTimeout(() => setSimStep(1), 1200);
      } else if (simStep === 1) {
        setLog(prev => [
          ...prev,
          '4. [Bus Grant (BG)]: CPU finishes current instruction cycle, floats address/data/control buses, and asserts BG = 1.',
          '5. [DMA Master State]: DMA Controller takes master control of buses and asserts DACK = 1 to device.'
        ]);
        timer = setTimeout(() => setSimStep(2), 1200);
      } else if (simStep === 2) {
        if (transferMode === 'burst') {
          // Burst mode: Transfer all words at once
          setLog(prev => [
            ...prev,
            `6. [Burst Transfer Initiated]: DMA starts streaming all ${wordCount} words continuously. CPU remains idle/suspended.`,
            `7. [Streaming]: Transferring memory blocks from 0x1000 to 0x1F00...`
          ]);
          setWordsTransferred(wordCount);
          timer = setTimeout(() => setSimStep(3), 1500);
        } else {
          // Cycle Stealing: Transfer one word, release bus, then repeat
          setLog(prev => [
            ...prev,
            '6. [Cycle Stealing]: DMA steals 1 CPU bus cycle to transfer 1 word, then releases bus back to CPU.',
            '7. [Alternating]: Interleaving data transfers with normal CPU instructions...'
          ]);
          setWordsTransferred(prev => Math.min(prev + 16, wordCount));
          timer = setTimeout(() => {
            setWordsTransferred(wordCount);
            setSimStep(3);
          }, 1500);
        }
      } else if (simStep === 3) {
        setLog(prev => [
          ...prev,
          '8. [Transfer Complete]: Word Count Register decrements to 0.',
          '9. [Bus Release]: DMA Controller deasserts BR = 0. CPU re-assumes control of buses.',
          '10. [Interrupt Signaled]: DMA Controller asserts Interrupt Request (IRQ) to CPU to signal block transfer completion.'
        ]);
        setIsSimulating(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isSimulating, simStep, transferMode, wordCount]);

  const startSimulation = () => {
    setIsSimulating(true);
    setSimStep(0);
    setWordsTransferred(0);
    setLog([]);
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 • Core Concept</span>
        <h1>I/O Organization &amp; Direct Memory Access (DMA)</h1>
        <p className="leadText">
          I/O Organization governs the communication protocols and physical buses that coordinate data exchange between the high-speed CPU registers and low-speed physical external peripherals.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Programmed, Interrupt, DMA */}
      <section className="tutorialSection">
        <h2>1. CPU Data Transfer Modes</h2>
        <p>
          Processors interact with external hardware devices using three fundamentally different architecture transfer mechanisms:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Programmed vs. Interrupt-Driven I/O</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '8px' }}>
              <strong>1. Programmed I/O (Polling):</strong> The CPU executes an active loop checking the status flag of the I/O interface. 
              <br />
              <span style={{ color: '#ef4444' }}>➜ Disadvantage:</span> Heavy CPU cycle waste. The CPU is trapped polling slow mechanical components.
            </p>
            <p style={{ fontSize: '13.5px' }}>
              <strong>2. Interrupt-Initiated I/O:</strong> Eliminates busy waiting. The CPU issues an I/O command, goes to execute other jobs, and the I/O device asserts a physical **Interrupt Line** when ready.
              <br />
              <span style={{ color: '#10b981' }}>➜ Advantage:</span> Maximizes processor efficiency.
            </p>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #fbbf24' }}>
            <h3>Direct Memory Access (DMA)</h3>
            <p>
              For bulk transfers (like hard disks or network cards), interrupts trigger high register save/restore overheads. **DMA** solves this by routing data directly between RAM and peripherals.
            </p>
            <ul style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li><strong>DMA Controller (DMAC):</strong> A specialized auxiliary hardware processor that temporarily takes master control of System Buses.</li>
              <li><strong>Buses Handover:</strong> Uses hardware signals: **Bus Request (BR)** and **Bus Grant (BG)**.</li>
              <li><strong>Physical Registries:</strong> Holds **Address Register** (current target memory index) and **Word Count Register** (number of remaining elements).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive DMA Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive DMA Bus Transfer Simulator</h2>
        <p>
          Configure DMA block details and transfer modes. Click **Initiate Transfer** to visualize how physical Bus Requests, Bus Grants, memory writes, and completion interrupts are sequenced.
        </p>

        <div className="dualPanel">
          {/* Inputs Panel */}
          <div className="panelCard">
            <h3>DMAC Registers &amp; Mode</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="plannerField">
                <span>DMA Mode Selection</span>
                <select value={transferMode} onChange={(e) => setTransferMode(e.target.value)} disabled={isSimulating}>
                  <option value="burst">Burst Mode (Continuous Streaming)</option>
                  <option value="cycle-steal">Cycle Stealing (Alternates Bus Cycles)</option>
                </select>
              </label>

              <label className="plannerField">
                <span>Word Count (Memory Block size)</span>
                <select value={wordCount} onChange={(e) => setWordCount(parseInt(e.target.value))} disabled={isSimulating}>
                  <option value="64">64 Words</option>
                  <option value="128">128 Words</option>
                  <option value="256">256 Words</option>
                </select>
              </label>

              <button 
                className="learningBackButton"
                style={{ 
                  background: isSimulating ? '#94a3b8' : '#fbbf24', 
                  color: '#1e293b', 
                  fontWeight: 'bold', 
                  borderColor: '#cbd5e1',
                  marginTop: '8px',
                  padding: '8px'
                }}
                onClick={startSimulation}
                disabled={isSimulating}
              >
                {isSimulating ? 'DMA Active...' : 'Initiate DMA Transfer ➜'}
              </button>
            </div>
          </div>

          {/* Trace Output */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', minHeight: '260px' }}>
            <h3 style={{ color: 'white' }}>Live DMA Register &amp; Bus Trace</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'monospace', padding: '6px', background: '#1e293b', borderRadius: '4px', marginBottom: '10px' }}>
              <div><strong>[Address]:</strong> 0x1000</div>
              <div><strong>[Word Count]:</strong> {wordCount - wordsTransferred} / {wordCount}</div>
              <div><strong>[Status]:</strong> {isSimulating ? 'BUSY' : wordsTransferred === wordCount ? 'COMPLETED' : 'IDLE'}</div>
            </div>

            {/* Visual Bus Graphic */}
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-around', alignItems: 'center', margin: '8px 0', border: '1px solid #334155', padding: '8px', borderRadius: '4px' }}>
              <div style={{ padding: '4px', background: simStep === 0 ? '#fbbf24' : '#1e293b', color: simStep === 0 ? 'black' : 'white', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>CPU</div>
              <div style={{ color: '#fbbf24' }}>{simStep === 0 ? '➜ BR' : simStep === 1 ? '← BG' : '◀ BUSY ▶'}</div>
              <div style={{ padding: '4px', background: simStep === 1 || simStep === 2 ? '#34d399' : '#1e293b', color: simStep === 1 || simStep === 2 ? 'black' : 'white', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>DMA</div>
              <div style={{ color: '#38bdf8' }}>➜ RAM</div>
              <div style={{ padding: '4px', background: '#1e293b', color: 'white', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>RAM Block</div>
            </div>

            {/* Event Log Console */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', fontFamily: 'monospace', overflowY: 'auto', flex: 1, maxHeight: '120px' }}>
              {log.length === 0 && <div style={{ color: '#64748b' }}>Waiting for simulation launch...</div>}
              {log.map((stepMsg, i) => (
                <div key={i} style={{ color: i === log.length - 1 ? '#34d399' : '#94a3b8' }}>
                  {stepMsg}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Isolated vs Memory Mapped I/O */}
      <section className="tutorialSection">
        <h2>3. Physical Register Address Mapping</h2>
        <p>
          CPUs reference the control and data registers inside I/O interface chips using two primary physical wiring schemes:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Isolated I/O (I/O Mapped I/O)</h3>
            <p>
              Main Memory (RAM) addresses and physical I/O interface addresses are kept completely separate.
            </p>
            <ul>
              <li><strong>Distinct Control Lines:</strong> Uses separate physical lines (e.g. `MEMRD`/`MEMWR` vs. `IORD`/`IOWR`).</li>
              <li><strong>Instructions:</strong> Employs dedicated hardware assembly commands (like `IN` and `OUT` in x86).</li>
              <li><strong>Pros:</strong> Preserves the full memory address spectrum for operating software.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>Memory-Mapped I/O</h3>
            <p>
              I/O registers are mapped directly into the **main memory address space**.
            </p>
            <ul>
              <li><strong>Unified Control Bus:</strong> Memory read and write signals are shared. Part of RAM range is dedicated to registers.</li>
              <li><strong>Instructions:</strong> Standard assembly commands like load and store (e.g., `MOV`, `LDR`) interact directly with physical peripheral chips.</li>
              <li><strong>Pros:</strong> Hardware control logic is highly simplified; removes dedicated `IN`/`OUT` processor instruction gates.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Compare and contrast Isolated I/O and Memory-Mapped I/O configurations with respect to address ranges, physical control buses, and compiler instruction sets.</li>
          <li>A DMA controller transfers data from a physical disk at `1.2 MB/s` directly into a RAM memory slot. If the processor operates at `10 MHz` and the bus cycle stealing takes `5%` CPU cycles, describe the performance degradation of concurrent processes.</li>
          <li>Define **Vectored and Non-Vectored Interrupts**. Describe how the CPU resolves multiple concurrent device interrupts using a **Priority Interrupt Controller (PIC)** or daisy chaining.</li>
        </ol>
      </section>
    </div>
  );
}
