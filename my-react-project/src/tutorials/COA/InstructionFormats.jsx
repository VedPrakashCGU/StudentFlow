import React from 'react';

export default function InstructionFormats() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 • Complete Guide</span>
        <h1>CPU Instruction Formats &amp; Addressing Modes</h1>
        <p className="leadText">
          CPU registers process operations by loading instruction codes (opcodes) and locating operands using different hardware addressing modes.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Address Formats */}
      <section className="tutorialSection">
        <h2>1. CPU Instruction Address Formats</h2>
        <p>
          Instruction architectures are designed based on the maximum number of memory/register operands referenced in a single machine command. We illustrate this by tracing how the expression <strong><code>X = (A + B) * (C + D)</code></strong> is compiled across different formats:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Instruction Set Architectures (ISA)</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '8px' }}>
              <div style={{ background: 'white', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <strong>3-Address Format</strong>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>Specifies two source operands and one destination.</p>
                <pre style={{ margin: '4px 0', fontSize: '11px', background: '#f8fafc', padding: '6px' }}><code>{`ADD R1, A, B  ; R1 = A + B
ADD R2, C, D  ; R2 = C + D
MUL X, R1, R2 ; X = R1 * R2`}</code></pre>
              </div>

              <div style={{ background: 'white', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <strong>2-Address Format</strong>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>One operand acts as both source and destination.</p>
                <pre style={{ margin: '4px 0', fontSize: '11px', background: '#f8fafc', padding: '6px' }}><code>{`MOV R1, A     ; R1 = A
ADD R1, B     ; R1 = R1 + B
MOV R2, C     ; R2 = C
ADD R2, D     ; R2 = R2 + D
MUL R1, R2    ; R1 = R1 * R2
MOV X, R1     ; X = R1`}</code></pre>
              </div>

              <div style={{ background: 'white', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <strong>1-Address (Accumulator)</strong>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>Uses a dedicated Accumulator register implicitly.</p>
                <pre style={{ margin: '4px 0', fontSize: '11px', background: '#f8fafc', padding: '6px' }}><code>{`LOAD A        ; AC = A
ADD B         ; AC = AC + B
STORE T       ; T = AC (save)
LOAD C        ; AC = C
ADD D         ; AC = AC + D
MUL T         ; AC = AC * T
STORE X       ; X = AC`}</code></pre>
              </div>

              <div style={{ background: 'white', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <strong>0-Address (Stack-based)</strong>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>All arithmetic operates implicitly on top-of-stack.</p>
                <pre style={{ margin: '4px 0', fontSize: '11px', background: '#f8fafc', padding: '6px' }}><code>{`PUSH A        ; Stack: A
PUSH B        ; Stack: A, B
ADD           ; Stack: (A+B)
PUSH C        ; Stack: (A+B), C
PUSH D        ; Stack: (A+B), C, D
ADD           ; Stack: (A+B), (C+D)
MUL           ; Stack: (A+B)*(C+D)
POP X         ; X = top of stack`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Addressing Modes */}
      <section className="tutorialSection">
        <h2>2. Addressing Modes</h2>
        <p>
          Addressing modes dictate how the Control Unit calculates the physical **Effective Address (EA)** of an operand in memory or registers:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Addressing Mode</th>
              <th>Effective Address (EA) Formula</th>
              <th>Memory Accesses</th>
              <th>Primary Purpose / Use Cases</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Immediate</strong></td>
              <td>EA = None (Operand is inside instruction code).</td>
              <td>0</td>
              <td>Initializing constant integer counters (e.g. `ADD #5`).</td>
            </tr>
            <tr>
              <td><strong>Direct</strong></td>
              <td>EA = Address Field (A).</td>
              <td>1</td>
              <td>Accessing simple global static variables.</td>
            </tr>
            <tr>
              <td><strong>Indirect</strong></td>
              <td>EA = Memory[Address Field].</td>
              <td>2</td>
              <td>Pointers dereferences. Address points to the target pointer.</td>
            </tr>
            <tr>
              <td><strong>Register Direct</strong></td>
              <td>EA = None (Operand resides in Register `R`).</td>
              <td>0 (Fast)</td>
              <td>High-velocity register variable storage.</td>
            </tr>
            <tr>
              <td><strong>Register Indirect</strong></td>
              <td>EA = Register `R` content address.</td>
              <td>1</td>
              <td>Pointers in registers. Faster than memory indirect.</td>
            </tr>
            <tr>
              <td><strong>Displacement / Index</strong></td>
              <td>EA = Register `R` + Address Offset `A`.</td>
              <td>1</td>
              <td>Array loops. Register contains index increment counters.</td>
            </tr>
            <tr>
              <td><strong>Relative</strong></td>
              <td>EA = Program Counter (PC) + Address Offset `A`.</td>
              <td>1</td>
              <td>Conditional jumps, branches, and relocatable codes.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For an instruction execution with value `A = 500` stored in register `R1`, address `500` containing `700`, and address `700` containing `1200`, calculate the Effective Address (EA) and value retrieved under Direct, Indirect, and Register Indirect modes.</li>
          <li>Contrast a 0-Address instruction format and a 1-Address instruction format. Show detailed execution step registers for the formula `Y = (A - B) / C`.</li>
          <li>What is Program Counter (PC) Relative addressing? Why is it extremely beneficial when designing position-independent code (PIC) modules?</li>
        </ol>
      </section>
    </div>
  );
}
