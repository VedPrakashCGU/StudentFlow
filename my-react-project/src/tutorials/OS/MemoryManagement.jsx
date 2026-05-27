import React, { useState } from 'react';

export default function MemoryManagement() {
  const [pageSize, setPageSize] = useState(1024); // Bytes
  const [logicalPage, setLogicalPage] = useState(1);
  const [offset, setOffset] = useState(250);
  const [pageTable] = useState({
    0: 4,  // Page 0 -> Frame 4
    1: 7,  // Page 1 -> Frame 7
    2: 2,  // Page 2 -> Frame 2
    3: 9   // Page 3 -> Frame 9
  });

  const [translationResult, setTranslationResult] = useState(null);

  function handleTranslate() {
    const pageNum = parseInt(logicalPage);
    const offVal = parseInt(offset);

    if (isNaN(pageNum) || isNaN(offVal)) return;

    if (offVal >= pageSize) {
      setTranslationResult({
        error: true,
        message: `Trap Error! Offset (${offVal} B) is greater than or equal to Page Size (${pageSize} B). Segmentation Fault.`
      });
      return;
    }

    const frameNum = pageTable[pageNum];
    if (frameNum === undefined) {
      setTranslationResult({
        error: true,
        message: `Page Fault! Page ${pageNum} is not present in physical RAM page table. Needs swap allocation.`
      });
      return;
    }

    const logicalAddr = pageNum * pageSize + offVal;
    const physicalAddr = frameNum * pageSize + offVal;

    setTranslationResult({
      error: false,
      logicalAddr,
      physicalAddr,
      frameNum,
      pageNum,
      offVal
    });
  }

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 • Complete Guide</span>
        <h1>Memory Management</h1>
        <p className="leadText">
          Memory Management governs physical RAM partitioning and logical mappings, converting compile-time memory pointers to active physical chip addresses securely.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Address Spaces */}
      <section className="tutorialSection">
        <h2>1. Logical vs. Physical Address Spaces</h2>
        <p>
          To enforce security, processes never refer to real physical RAM addresses directly. Instead, they work with virtualized memory bindings managed by hardware:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Logical (Virtual) Address</h3>
            <p>
              Generated solely by the CPU during code compilation and execution. Represents a logical reference within the process's own isolated, virtual box.
            </p>
          </div>

          <div className="panelCard">
            <h3>Physical Address</h3>
            <p>
              The actual physical location on the hardware RAM chip register pins. Managed and protected by the CPU's hardwired **Memory Management Unit (MMU)**.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Paging MMU Translator */}
      <section className="tutorialSection">
        <h2>2. Interactive Paging MMU Translator</h2>
        <p>
          Simulate a real Memory Management Unit translating virtual addresses to physical RAM below. Page Size is configured at 1024 Bytes. The current Page Table maps Page `0 ➜ Frame 4`, Page `1 ➜ Frame 7`, Page `2 ➜ Frame 2`, and Page `3 ➜ Frame 9`.
        </p>

        <div className="dualPanel">
          {/* MMU Inputs */}
          <div className="panelCard">
            <h3>MMU Registers</h3>
            
            <div style={{ display: 'flex', gap: '12px', flexDirection: 'column' }}>
              <label className="plannerField">
                <span>Page Size (Bytes)</span>
                <select value={pageSize} onChange={(e) => setPageSize(parseInt(e.target.value))}>
                  <option value="512">512 B</option>
                  <option value="1024">1024 B (1 KB)</option>
                  <option value="2048">2048 B (2 KB)</option>
                  <option value="4096">4096 B (4 KB)</option>
                </select>
              </label>

              <label className="plannerField">
                <span>Virtual Page Number (p)</span>
                <input type="number" min="0" max="5" value={logicalPage} onChange={(e) => setLogicalPage(e.target.value)} />
              </label>

              <label className="plannerField">
                <span>Offset (d) (Bytes)</span>
                <input type="number" min="0" value={offset} onChange={(e) => setOffset(e.target.value)} />
              </label>
            </div>

            <button className="learningBackButton" style={{ marginTop: '12px' }} onClick={handleTranslate}>
              Translate Address ⚙️
            </button>
          </div>

          {/* Results Panel */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>Translation Calculations</h3>
            
            {translationResult ? (
              translationResult.error ? (
                <div style={{ padding: '8px', color: '#fca5a5', fontFamily: 'monospace' }}>
                  <strong>[ERROR DETECTED]:</strong> <br />
                  {translationResult.message}
                </div>
              ) : (
                <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace' }}>
                  <div><strong>[Virtual Address]:</strong> {translationResult.logicalAddr} B</div>
                  <div style={{ color: '#34d399' }}>➜ Page {translationResult.pageNum} + Offset {translationResult.offVal}</div>
                  <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                  <div><strong>[Physical Address]:</strong> <span style={{ color: '#34d399', fontWeight: 'bold' }}>{translationResult.physicalAddr} B</span></div>
                  <div style={{ color: '#38bdf8' }}>➜ Frame {translationResult.frameNum} * {pageSize} + Offset {translationResult.offVal}</div>
                </div>
              )
            ) : (
              <div style={{ textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
                Enter registers on the left and click Translate to activate MMU pins.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Fragmentation */}
      <section className="tutorialSection">
        <h2>3. Internal vs. External Fragmentation</h2>
        <p>
          Memory layout schemes suffer from allocation efficiency losses called **Fragmentation**:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Internal Fragmentation</h3>
            <p>
              Allocated memory block is slightly larger than requested memory. The unused space lies **inside** the process bounds and cannot be reclaimed by others.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> In a paging system with 4KB pages, a process requesting 3KB is allocated a full 4KB page, wasting 1KB inside page bounds.
            </p>
          </div>

          <div className="panelCard">
            <h3>External Fragmentation</h3>
            <p>
              Total memory space exists to satisfy a request, but the space is non-contiguous, split into many small **external holes** between active processes.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> In a dynamic allocation system, holes of 2MB exist at three separate spots, but a process requesting a contiguous 5MB block cannot be accommodated.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate Paging and Segmentation in terms of user view, memory contiguity, block size, and fragmentation types.</li>
          <li>For a paging system with logical page size `2 KB (2048 Bytes)` and page table `Page 0 ➜ Frame 3`, translate logical address `2500` to physical address.</li>
          <li>What is a Translation Lookaside Buffer (TLB)? Explain how TLB caching speeds up virtual address translation times.</li>
        </ol>
      </section>
    </div>
  );
}
