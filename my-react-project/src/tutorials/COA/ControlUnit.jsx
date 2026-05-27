import React from 'react';

export default function ControlUnit() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 • Complete Guide</span>
        <h1>Control Unit Design &amp; Microprogramming</h1>
        <p className="leadText">
          The Control Unit (CU) coordinates the entire processor by generating timed control signals that direct data movements between registers, buses, and ALU components.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Hardwired vs Microprogrammed */}
      <section className="tutorialSection">
        <h2>1. Control Unit Philosophies</h2>
        <p>
          Control Units are designed using one of two primary architectural strategies:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Hardwired Control Unit</th>
              <th>Microprogrammed Control Unit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Implementation</strong></td>
              <td>Built entirely from physical hardware logic circuits (decoders, gates, state flips).</td>
              <td>Control signals are stored as binary **microinstructions** inside a dedicated **Control Memory (ROM)**.</td>
            </tr>
            <tr>
              <td><strong>Operating Speed</strong></td>
              <td>Extremely Fast (Signals flow directly through gates).</td>
              <td>Slower (Requires Control Memory read fetches).</td>
            </tr>
            <tr>
              <td><strong>Flexibility / Updates</strong></td>
              <td>Rigid (Adding or modifying instructions requires physically rebuilding the silicon board).</td>
              <td>Flexible (Can update instructions by rewiring the Control Memory software microcode).</td>
            </tr>
            <tr>
              <td><strong>Instruction Complexity</strong></td>
              <td>Optimized for simple RISC architectures.</td>
              <td>Optimized for complex CISC architectures.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Horizontal vs Vertical */}
      <section className="tutorialSection">
        <h2>2. Microprogram Architectures: Horizontal vs. Vertical</h2>
        <p>
          Microprogrammed Control Units store control codes inside a **Control Word**. The bit representations within this word are structured in one of two configurations:
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>Horizontal Microprogramming</h3>
            <p>
              **Each bit in the control word represents a single unique control signal** directly. No encoding exists.
            </p>
            <ul>
              <li><strong>Parallelism:</strong> Highly parallel. Multiple hardware operations can execute in the same microinstruction.</li>
              <li><strong>Speed:</strong> Fast execution (no decoders needed).</li>
              <li><strong>Drawback:</strong> Extremely wide control words (often &gt; 100 bits), resulting in expensive Control Memory.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #8b5cf6' }}>
            <h3>Vertical Microprogramming</h3>
            <p>
              **Control signals are grouped into fields and encoded** in binary (e.g. 3 bits encoded to trigger 1 of 8 ALU actions).
            </p>
            <ul>
              <li><strong>Control Word Size:</strong> Highly compact control word, saving expensive Control Memory space.</li>
              <li><strong>Parallelism:</strong> Restricted. Encoded groups prevent mutually exclusive operations from running simultaneously.</li>
              <li><strong>Speed:</strong> Slower due to decoder gate propagation delays.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Microprogrammed Control Unit Structure */}
      <section className="tutorialSection">
        <h2>3. Microprogrammed Datapath Flow</h2>
        <p>
          A Microprogrammed CU relies on three key hardware registers:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Microinstruction Registers</h3>
            <ul>
              <li><strong>Control Address Register (CAR):</strong> Holds the Control Memory address of the microinstruction being fetched. Analogous to the Program Counter (PC).</li>
              <li><strong>Control Buffer Register (CBR):</strong> Buffers the microinstruction retrieved from Control Memory. Decodes fields to trigger physical CPU control wires.</li>
              <li><strong>Sequencing Logic:</strong> Calculates the next address of CAR (either increment, branch jump, or map opcode to a starting address).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Contrast Hardwired and Microprogrammed Control Units regarding performance speed, design complexity, cost, and instruction flexibility.</li>
          <li>For a Control Unit that generates 48 distinct control signals, calculate the Control Word width under a pure Horizontal design vs. a Vertical design where signals are grouped into 6 mutually exclusive sets of 8.</li>
          <li>What is microinstruction sequencing? Detail how the sequencing logic handles conditional branching microinstructions inside the Control Memory.</li>
        </ol>
      </section>
    </div>
  );
}
