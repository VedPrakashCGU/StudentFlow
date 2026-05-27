import React, { useState } from 'react';

export default function Pipelining() {
  const [activeSequence, setActiveSequence] = useState('no-hazard');
  const [useForwarding, setUseForwarding] = useState(false);

  // Define instruction execution cycles based on sequence & forwarding config
  const getPipelineGrid = () => {
    if (activeSequence === 'no-hazard') {
      // Ideal case: 3 instructions, 5 stages (IF, ID, EX, MEM, WB)
      return [
        {
          id: 'I1',
          name: 'ADD R1, R2, R3',
          cycles: ['IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-', '-'],
          desc: 'Independent instruction starts executing immediately.'
        },
        {
          id: 'I2',
          name: 'SUB R4, R5, R6',
          cycles: ['-', 'IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-'],
          desc: 'Independent instruction starts in Cycle 2.'
        },
        {
          id: 'I3',
          name: 'AND R7, R8, R9',
          cycles: ['-', '-', 'IF', 'ID', 'EX', 'MEM', 'WB', '-', '-'],
          desc: 'Independent instruction starts in Cycle 3.'
        }
      ];
    } else if (activeSequence === 'data-hazard') {
      if (useForwarding) {
        // With forwarding: ADD writes R1 in MEM stage and forwards to EX stage of SUB.
        // So SUB can start EX in Cycle 4 (immediately after ADD's EX in Cycle 3).
        // I1: IF(1), ID(2), EX(3), MEM(4), WB(5)
        // I2 (SUB R4, R1, R5): Reads R1. Without forwarding it stalls. With forwarding, it gets R1 from EX/MEM buffer.
        // So I2 runs: IF(2), ID(3), EX(4), MEM(5), WB(6) - No stall needed!
        // I3 (OR R6, R1, R7): Runs: IF(3), ID(4), EX(5), MEM(6), WB(7)
        return [
          {
            id: 'I1',
            name: 'ADD R1, R2, R3',
            cycles: ['IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-', '-'],
            desc: 'Writes register R1. Data available in EX/MEM buffer at Cycle 3.'
          },
          {
            id: 'I2',
            name: 'SUB R4, R1, R5',
            cycles: ['-', 'IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-'],
            desc: 'Reads R1. Bypass logic forwards R1 from I1\'s EX stage directly to EX.'
          },
          {
            id: 'I3',
            name: 'OR R6, R1, R7',
            cycles: ['-', '-', 'IF', 'ID', 'EX', 'MEM', 'WB', '-', '-'],
            desc: 'Reads R1. Data is successfully bypassed from I2 or fetched normally.'
          }
        ];
      } else {
        // Without forwarding: SUB reads R1 in ID stage.
        // ADD writes R1 in WB stage (Cycle 5).
        // So SUB's ID stage must wait until Cycle 5 to read register R1.
        // I1: IF(1), ID(2), EX(3), MEM(4), WB(5)
        // I2: IF(2), ID(3) - stalls for 2 cycles until R1 is written in WB at Cycle 5.
        // So I2: IF(2), ID(3), STALL(4), STALL(5), EX(6), MEM(7), WB(8)
        // I3: IF(3) - stalls because ID is occupied by I2.
        // So I3: IF(3), STALL(4), STALL(5), ID(6), EX(7), MEM(8), WB(9)
        return [
          {
            id: 'I1',
            name: 'ADD R1, R2, R3',
            cycles: ['IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-', '-'],
            desc: 'Writes register R1. Complete writeback occurs in Cycle 5.'
          },
          {
            id: 'I2',
            name: 'SUB R4, R1, R5',
            cycles: ['-', 'IF', 'ID', 'STALL', 'STALL', 'EX', 'MEM', 'WB', '-'],
            desc: 'Reads R1. Must stall 2 cycles until R1 is written in Cycle 5.'
          },
          {
            id: 'I3',
            name: 'OR R6, R1, R7',
            cycles: ['-', '-', 'IF', 'STALL', 'STALL', 'ID', 'EX', 'MEM', 'WB'],
            desc: 'Instruction fetch stalls because resource (decoder) is blocked.'
          }
        ];
      }
    } else {
      // Control Hazard (Branch Taken)
      // I1: BEQ R1, R2, Target (Branch condition checked in EX/Cycle 3. Decides to take branch)
      // I2: ADD R3, R4, R5 (Fetched in Cycle 2. Flushed in Cycle 4 because branch is taken)
      // I3: TARGET: SUB R8, R9, R10 (Fetched in Cycle 4 after target address is resolved)
      return [
        {
          id: 'I1',
          name: 'BEQ R1, R2, Target',
          cycles: ['IF', 'ID', 'EX', 'MEM', 'WB', '-', '-', '-', '-'],
          desc: 'Branch evaluated in EX (Cycle 3). Target address is resolved.'
        },
        {
          id: 'I2',
          name: 'ADD R3, R4, R5',
          cycles: ['-', 'IF', 'ID', 'FLUSH', '-', '-', '-', '-', '-'],
          desc: 'Instruction in sequential path is fetched, then flushed (discarded).'
        },
        {
          id: 'I3',
          name: 'Target: SUB R8, R9',
          cycles: ['-', '-', '-', 'IF', 'ID', 'EX', 'MEM', 'WB', '-'],
          desc: 'Branch target instruction fetched in Cycle 4 after resolution.'
        }
      ];
    }
  };

  const gridData = getPipelineGrid();
  const maxCycles = 9;

  // Compute stats
  const totalClockCycles = activeSequence === 'no-hazard' ? 7 : (activeSequence === 'data-hazard' ? (useForwarding ? 7 : 9) : 8);
  const throughput = (3 / totalClockCycles).toFixed(3); // 3 instructions / total cycles

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 • Advanced Design</span>
        <h1>Pipelining &amp; Instruction Hazards</h1>
        <p className="leadText">
          Pipelining is a fundamental design technique that overlaps the execution of multiple instructions to maximize CPU throughput and instruction-level parallelism.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Core Pipelining Principles */}
      <section className="tutorialSection">
        <h2>1. Pipeline Stages &amp; Performance Metrics</h2>
        <p>
          A standard RISC processor breaks down instruction execution into 5 discrete physical stages. By using registers between stages, the CPU can execute different parts of multiple instructions simultaneously.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard 5-Stage Pipeline</h3>
            <ul style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>1. Instruction Fetch (IF):</strong> Load instruction from memory using the Program Counter (PC).</li>
              <li><strong>2. Instruction Decode (ID):</strong> Decode the instruction and read operands from registers.</li>
              <li><strong>3. Execute (EX):</strong> Compute address/arithmetic inside the ALU.</li>
              <li><strong>4. Memory Access (MEM):</strong> Read or write data in main memory (L1 D-Cache).</li>
              <li><strong>5. Write Back (WB):</strong> Commit the computed values back to register files.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Pipeline Performance Math</h3>
            <p>
              In an ideal pipeline with `k` stages executing `n` instructions:
            </p>
            <div style={{ background: '#1e293b', color: '#38bdf8', padding: '10px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px' }}>
              <div>Ideal Cycles = k + (n - 1)</div>
              <div>Speedup (S) = (n * k) / (k + n - 1)</div>
              <div>As n ➜ ∞, Ideal Speedup ➜ k</div>
            </div>
            <p style={{ fontSize: '12.5px' }}>
              <strong>Real-World Constraints:</strong> In reality, speedup is bottlenecked by stalls caused by physical and structural dependencies called <strong>Hazards</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Pipeline Hazard Matrix */}
      <section className="tutorialSection">
        <h2>2. Interactive Pipeline Hazard Matrix</h2>
        <p>
          Select an instruction execution sequence to visualize how physical instruction-level dependencies and branch actions affect execution stages. Toggle bypass forwarding to see how hardware optimizations eliminate RAW stalls.
        </p>

        <div className="dualPanel" style={{ gridTemplateColumns: '1fr' }}>
          <div className="panelCard">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="learningBackButton"
                  style={{
                    padding: '6px 12px',
                    background: activeSequence === 'no-hazard' ? '#fbbf24' : 'white',
                    color: '#1e293b',
                    fontWeight: 'bold',
                    borderColor: '#cbd5e1'
                  }}
                  onClick={() => setActiveSequence('no-hazard')}
                >
                  Ideal Pipeline (No Hazards)
                </button>
                <button
                  className="learningBackButton"
                  style={{
                    padding: '6px 12px',
                    background: activeSequence === 'data-hazard' ? '#fbbf24' : 'white',
                    color: '#1e293b',
                    fontWeight: 'bold',
                    borderColor: '#cbd5e1'
                  }}
                  onClick={() => setActiveSequence('data-hazard')}
                >
                  Data Hazard (RAW Dependency)
                </button>
                <button
                  className="learningBackButton"
                  style={{
                    padding: '6px 12px',
                    background: activeSequence === 'control-hazard' ? '#fbbf24' : 'white',
                    color: '#1e293b',
                    fontWeight: 'bold',
                    borderColor: '#cbd5e1'
                  }}
                  onClick={() => setActiveSequence('control-hazard')}
                >
                  Control Hazard (Branch Taken)
                </button>
              </div>

              {activeSequence === 'data-hazard' && (
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                  <input
                    type="checkbox"
                    checked={useForwarding}
                    onChange={(e) => setUseForwarding(e.target.checked)}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <span>Enable Bypass Forwarding</span>
                </label>
              )}
            </div>

            {/* Matrix View */}
            <div style={{ overflowX: 'auto', background: '#0f172a', borderRadius: '8px', padding: '16px', color: 'white' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', fontFamily: 'monospace' }}>
                <thead>
                  <tr>
                    <th style={{ borderBottom: '2px solid #334155', padding: '8px', textAlign: 'left', minWidth: '150px' }}>Instruction</th>
                    {Array.from({ length: maxCycles }).map((_, i) => (
                      <th key={i} style={{ borderBottom: '2px solid #334155', padding: '8px', textAlign: 'center' }}>C{i + 1}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gridData.map((row) => (
                    <tr key={row.id}>
                      <td style={{ borderBottom: '1px solid #1e293b', padding: '10px 8px', fontWeight: 'bold', color: '#38bdf8' }}>
                        <div>{row.name}</div>
                        <div style={{ fontSize: '10px', color: '#64748b', fontWeight: 'normal', marginTop: '2px' }}>{row.desc}</div>
                      </td>
                      {row.cycles.map((stage, idx) => {
                        let bgColor = 'transparent';
                        let color = '#64748b';
                        if (stage === 'IF') { bgColor = '#3b82f6'; color = 'white'; }
                        else if (stage === 'ID') { bgColor = '#f59e0b'; color = 'white'; }
                        else if (stage === 'EX') { bgColor = '#10b981'; color = 'white'; }
                        else if (stage === 'MEM') { bgColor = '#8b5cf6'; color = 'white'; }
                        else if (stage === 'WB') { bgColor = '#ec4899'; color = 'white'; }
                        else if (stage === 'STALL') { bgColor = '#ef4444'; color = 'white'; }
                        else if (stage === 'FLUSH') { bgColor = '#6b7280'; color = 'white'; }

                        return (
                          <td
                            key={idx}
                            style={{
                              borderBottom: '1px solid #1e293b',
                              textAlign: 'center',
                              verticalAlign: 'middle',
                              padding: '8px'
                            }}
                          >
                            {stage !== '-' ? (
                              <div
                                style={{
                                  background: bgColor,
                                  color: color,
                                  fontWeight: 'bold',
                                  padding: '4px 6px',
                                  borderRadius: '4px',
                                  fontSize: '11px',
                                  display: 'inline-block',
                                  minWidth: '45px'
                                }}
                              >
                                {stage}
                              </div>
                            ) : '-'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Performance Stats Banner */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '16px', background: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0', flexWrap: 'wrap' }}>
              <div>
                <strong style={{ color: '#1e293b' }}>Total Cycles:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>{totalClockCycles}</span>
              </div>
              <div>
                <strong style={{ color: '#1e293b' }}>Throughput:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>{throughput} IPC</span> (Instructions/Cycle)
              </div>
              <div>
                <strong style={{ color: '#1e293b' }}>Hazard Mitigation:</strong>{' '}
                <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>
                  {activeSequence === 'no-hazard' ? 'Ideal (No Stall Cycles)' : activeSequence === 'data-hazard' ? (useForwarding ? 'Operand Forwarding (0 Stalls)' : '2 Stall Cycles') : '1 Flush Cycle'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Branch Mitigation & Hazard Types */}
      <section className="tutorialSection">
        <h2>3. Physical Hazard Taxonomy &amp; Resolutions</h2>
        <p>
          Architects use specific mathematical design mechanisms to bypass and resolve three core classifications of hazards:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Structural &amp; Data Hazards</h3>
            <p>
              <strong>Structural Hazards:</strong> Hardware resource conflicts. For example, if data memory (MEM) and instruction memory (IF) share a physical bus. Resolved by separating into independent instruction and data caches (Harvard Architecture).
            </p>
            <p style={{ marginTop: '8px' }}>
              <strong>Data Hazards (RAW, WAR, WAW):</strong> Occurs when instructions depend on operands that are yet to be computed.
            </p>
            <ul style={{ fontSize: '12.5px', color: '#475569', paddingLeft: '16px' }}>
              <li><strong>RAW (Read After Write):</strong> Instruction reads register before a previous writes it. Resolved via **Bypassing/Forwarding** or stalls.</li>
              <li><strong>WAR (Write After Read):</strong> Instruction writes before previous instruction reads. (Happens in out-of-order execution).</li>
              <li><strong>WAW (Write After Write):</strong> Instruction writes register before previous instruction writes it.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>Control Hazards (Branches)</h3>
            <p>
              Occurs when the CPU fetches sequential instructions before checking branch status (e.g. loops, if-statements).
            </p>
            <ul style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              <li><strong>Flush/Penalty:</strong> Discard already fetched instructions if branch is taken. Yields high branch execution cycles.</li>
              <li><strong>Delayed Branching:</strong> Always execute the single slot *immediately following* the branch instruction (the Branch Delay Slot), which compiling software populates with independent helper commands.</li>
              <li><strong>Dynamic Branch Prediction:</strong> Using small cache registers like a **Branch Target Buffer (BTB)** to track historical paths and predict execution vectors before executing condition checks.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>An unpipelined processor takes `10 ns` to execute an instruction. In a 5-stage pipelined version, the pipeline stages take `2 ns, 1.5 ns, 2.5 ns, 1 ns, and 1.8 ns` respectively. Calculate the speedup ratio for executing `1000` instructions, accounting for latch delays of `0.2 ns`.</li>
          <li>Define **Structural, Data, and Control Hazards**. List the distinct hardware-level designs used to mitigate each.</li>
          <li>Explain the mathematical speedup limits under Amdahl\'s Law if `30%` of a computer code compilation is sequential and cannot be executed in parallel.</li>
        </ol>
      </section>
    </div>
  );
}
