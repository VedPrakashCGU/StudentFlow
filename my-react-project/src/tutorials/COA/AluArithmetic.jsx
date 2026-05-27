import React from 'react';

export default function AluArithmetic() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 • Complete Guide</span>
        <h1>ALU Arithmetic &amp; Booth\'s Algorithm</h1>
        <p className="leadText">
          The Arithmetic Logic Unit (ALU) physicalizes core binary logic gates to execute additions, subtractions, multi-bit Booth multiplications, and restoring divisions.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Booth's Multiplication */}
      <section className="tutorialSection">
        <h2>1. Booth\'s Signed Multiplication Algorithm</h2>
        <p>
          Multiplying signed numbers represented in 2\'s complement using standard shift-and-add logic fails if either operand is negative. **Booth\'s Algorithm** handles positive and negative integers uniformly, while speeding up execution times by bypassing consecutive chains of `1`s or `0`s.
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Booth\'s Bit-Check Rules</h3>
            <p className="subtitle" style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px' }}>
              At each step, look at the LSB of Multiplier <strong>Q (Q0)</strong> and the helper bit <strong>Q_-1</strong>:
            </p>
            <ul>
              <li><strong>0 0:</strong> Perform **Arithmetic Shift Right (ASHR)** across Accumulator A and Multiplier Q.</li>
              <li><strong>1 1:</strong> Perform **Arithmetic Shift Right (ASHR)** across A and Q.</li>
              <li><strong>0 1:</strong> Perform <strong>A = A + M</strong> (where M is Multiplicand), then perform **ASHR** across A and Q.</li>
              <li><strong>1 0:</strong> Perform <strong>A = A - M</strong> (add 2\'s complement of M), then perform **ASHR** across A and Q.</li>
            </ul>
          </div>
        </div>

        {/* Booth trace grid */}
        <strong>Trace Example: Multiplying 7 (M) by 3 (Q) [4-bit registers]</strong>
        <p style={{ fontSize: '12px', color: '#526077', margin: '4px 0' }}>
          Initialize registers: <code>A = 0000</code>, <code>Q = 0011</code>, <code>Q_-1 = 0</code>, <code>M = 0111</code>, <code>-M = 1001</code>. Repeat for 4 cycles:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Cycle</th>
              <th>Q0 Q_-1</th>
              <th>Operation</th>
              <th>Accumulator (A)</th>
              <th>Multiplier (Q)</th>
              <th>Q_-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Start</strong></td>
              <td>—</td>
              <td>Initialization</td>
              <td>0000</td>
              <td>0011</td>
              <td>0</td>
            </tr>
            <tr style={{ background: '#fffbeb' }}>
              <td><strong>Cycle 1</strong></td>
              <td>1 0</td>
              <td>A = A - M <br /> ASHR</td>
              <td>1001 <br /> <strong>1100</strong></td>
              <td>0011 <br /> <strong>1001</strong></td>
              <td><br /><strong>1</strong></td>
            </tr>
            <tr>
              <td><strong>Cycle 2</strong></td>
              <td>1 1</td>
              <td>ASHR only</td>
              <td><strong>1110</strong></td>
              <td><strong>0100</strong></td>
              <td><strong>1</strong></td>
            </tr>
            <tr style={{ background: '#fffbeb' }}>
              <td><strong>Cycle 3</strong></td>
              <td>0 1</td>
              <td>A = A + M <br /> ASHR</td>
              <td>0101 <br /> <strong>0010</strong></td>
              <td>0100 <br /> <strong>1010</strong></td>
              <td><br /><strong>0</strong></td>
            </tr>
            <tr>
              <td><strong>Cycle 4</strong></td>
              <td>0 0</td>
              <td>ASHR only</td>
              <td><strong>0001</strong></td>
              <td><strong>0101</strong></td>
              <td><strong>0</strong></td>
            </tr>
          </tbody>
        </table>
        
        <p style={{ fontSize: '13px', marginTop: '6px', color: '#10b981', fontWeight: 'bold' }}>
          🎉 Result: Combined registers A and Q = <code>00010101</code> in binary, which is exactly +21 in decimal!
        </p>
      </section>

      {/* Section 2: Division Algorithms */}
      <section className="tutorialSection">
        <h2>2. Division Algorithms: Restoring vs. Non-Restoring</h2>
        <p>
          Binary division matches long division, subtracting the divisor from partial remainders. Modern processors use one of two main algorithms:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Restoring Division</h3>
            <p>
              In each cycle, subtract Divisor (M) from Accumulator (A).
            </p>
            <ul>
              <li><strong>Sign Check:</strong> If the result is negative, subtraction was invalid (rem &lt; 0). We set Q0 = 0 and **Restore the value** of A by adding M back!</li>
              <li><strong>Drawback:</strong> Slower because a failed subtraction requires a second restoring addition step.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Non-Restoring Division</h3>
            <p>
              Eliminates the performance-costly restoring addition step.
            </p>
            <ul>
              <li><strong>Logic:</strong> If remainder is negative, set Q0 = 0, shift registers left, and **directly Add M** in the next cycle instead of subtracting!</li>
              <li><strong>Optimization:</strong> Only one arithmetic operation (either addition or subtraction) is processed per clock cycle, doubling throughput speed.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Manually trace Booth\'s Multiplication Algorithm step-by-step for `M = 0101` (+5) multiplied by `Q = 1011` (-5). Verify the final 8-bit sign output.</li>
          <li>Contrast Restoring Division and Non-Restoring Division. Detail why Non-Restoring is faster in hardware implementations.</li>
          <li>Given a 32-bit CPU pipeline executing arithmetic multiplications, explain the hardware latency advantages of implementing Wallace Trees or Booth multipliers over simple shift-and-add logic.</li>
        </ol>
      </section>
    </div>
  );
}
