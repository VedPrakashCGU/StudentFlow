import React, { useState, useMemo } from 'react';

export default function DiskScheduling() {
  const [requestQueue, setRequestQueue] = useState('98, 183, 37, 122, 14, 124, 65, 67');
  const [initialHead, setInitialHead] = useState(53);

  const calculatedSeek = useMemo(() => {
    const queue = requestQueue
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '')
      .map((s) => parseInt(s))
      .filter((num) => !isNaN(num));

    if (!queue.length) return { path: [], totalMovement: 0 };

    let current = parseInt(initialHead);
    if (isNaN(current)) current = 0;

    const path = [current, ...queue];
    let totalMovement = 0;

    for (let i = 0; i < path.length - 1; i++) {
      totalMovement += Math.abs(path[i + 1] - path[i]);
    }

    return {
      path,
      totalMovement
    };
  }, [requestQueue, initialHead]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 • Complete Guide</span>
        <h1>Disk Scheduling &amp; File Systems</h1>
        <p className="leadText">
          Disk Scheduling coordinates physical arm tracks in secondary storage, and File Systems abstract sectors and clusters into structured file directories for developers.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Disk Scheduling Algorithms */}
      <section className="tutorialSection">
        <h2>1. Disk Arm Seek Optimization</h2>
        <p>
          Physical hard disks read tracks by moving an mechanical head. Because head movement takes mechanical seek time, the OS schedules request queues to minimize track seek distances:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Standard Disk Scheduling Algorithms</h3>
            <ul>
              <li><strong>FCFS (First Come First Served):</strong> Services requests in direct FIFO order. Simple, but slow seek times.</li>
              <li><strong>SSTF (Shortest Seek Time First):</strong> Picks the request closest to the current head position. Fast, but can cause starvation for far-away tracks.</li>
              <li><strong>SCAN (Elevator Algorithm):</strong> Head moves continuously in one direction to the cylinder edge, servicing requests, then reverses direction.</li>
              <li><strong>LOOK:</strong> Similar to SCAN, but reverses direction immediately at the last request in queue instead of seeking all the way to the disk edge.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Seek Calculator */}
      <section className="tutorialSection">
        <h2>2. Interactive Disk Arm Seek Calculator</h2>
        <p>
          Input cylinder track requests (comma-separated integers) and start cylinder head below to compute the FCFS scheduling path and total seek distance.
        </p>

        <div className="dualPanel">
          {/* Inputs */}
          <div className="panelCard">
            <h3>Disk Queue Register</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="plannerField">
                <span>Cylinder Requests Queue</span>
                <input type="text" value={requestQueue} onChange={(e) => setRequestQueue(e.target.value)} />
              </label>

              <label className="plannerField">
                <span>Initial Head Position</span>
                <input type="number" min="0" value={initialHead} onChange={(e) => setInitialHead(e.target.value)} />
              </label>
            </div>
          </div>

          {/* Calculations */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>FCFS Cylinder Path Calculations</h3>
            <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace' }}>
              <div><strong>[Cylinder Path]:</strong></div>
              <div style={{ color: '#34d399', wordBreak: 'break-all' }}>
                {calculatedSeek.path.join(' ➜ ')}
              </div>
              <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
              <div><strong>[Total Seek Movement]:</strong></div>
              <h2 style={{ color: '#38bdf8', margin: '4px 0', fontSize: '28px' }}>
                {calculatedSeek.totalMovement} cylinders
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: File System Allocation */}
      <section className="tutorialSection">
        <h2>3. File Systems Allocation Strategies</h2>
        <p>
          Files are mapped onto hard disk blocks using one of three block-allocation architectures:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Contiguous Allocation</h3>
            <p>
              Each file occupies a contiguous set of block sectors on the disk (e.g. block 10 to 14).
            </p>
            <ul>
              <li><strong>Pros:</strong> Fast read access speeds.</li>
              <li><strong>Cons:</strong> High external fragmentation. Difficult to grow file sizes.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Indexed Allocation (inodes)</h3>
            <p>
              Each file has its own **index block (inode)** containing pointers to all its scattered data blocks.
            </p>
            <ul>
              <li><strong>Pros:</strong> Fast random block read checks. Zero external fragmentation.</li>
              <li><strong>Cons:</strong> Index block pointer overhead.</li>
              <li><strong>Used by:</strong> Linux ext4, macOS APFS.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For request queue `98, 183, 37, 122, 14, 124, 65, 67` starting at track `53` on a disk with 200 tracks (0-199), calculate total seek movement under LOOK scheduling.</li>
          <li>Contrast Contiguous, Linked, and Indexed block allocation methods in terms of random read access support and disk fragmentation characteristics.</li>
          <li>Describe RAID levels 0, 1, and 5. Contrast them in terms of data mirroring redundancies, disk striping speeds, and storage cost ratios.</li>
        </ol>
      </section>
    </div>
  );
}
