import React, { useState, useMemo } from 'react';

export default function TransactionConcurrency() {
  const [schedule, setSchedule] = useState([
    { tx: 'T1', op: 'Read', item: 'A' },
    { tx: 'T2', op: 'Read', item: 'A' },
    { tx: 'T1', op: 'Write', item: 'A' },
    { tx: 'T2', op: 'Write', item: 'A' }
  ]);

  const [inputTx, setInputTx] = useState('T1');
  const [inputOp, setInputOp] = useState('Read');
  const [inputItem, setInputItem] = useState('A');

  function handleAddStep() {
    setSchedule(prev => [...prev, { tx: inputTx, op: inputOp, item: inputItem }]);
  }

  function handleRemoveStep(idx) {
    setSchedule(prev => prev.filter((_, i) => i !== idx));
  }

  function handleReset() {
    setSchedule([]);
  }

  // Precedence Graph & Serializability calculation
  const results = useMemo(() => {
    if (!schedule.length) return { serializable: true, edges: [], cycle: null };

    const transactions = Array.from(new Set(schedule.map(s => s.tx))).sort();
    const edges = [];
    const conflictPairs = [];

    // Find all conflict edges
    for (let i = 0; i < schedule.length; i++) {
      for (let j = i + 1; j < schedule.length; j++) {
        const op1 = schedule[i];
        const op2 = schedule[j];

        // Conflict criteria:
        // 1. Belong to different transactions
        // 2. Access the same data item
        // 3. At least one is a Write operation
        if (op1.tx !== op2.tx && op1.item === op2.item && (op1.op === 'Write' || op2.op === 'Write')) {
          conflictPairs.push({ from: op1, to: op2 });
          
          const edgeStr = `${op1.tx} ➜ ${op2.tx}`;
          if (!edges.some(e => e.from === op1.tx && e.to === op2.tx)) {
            edges.push({ from: op1.tx, to: op2.tx, str: edgeStr, reason: `${op1.tx}:${op1.op}(${op1.item}) conflicts with later ${op2.tx}:${op2.op}(${op2.item})` });
          }
        }
      }
    }

    // Cycle detection using DFS
    const adj = {};
    transactions.forEach(t => { adj[t] = []; });
    edges.forEach(e => { adj[e.from].push(e.to); });

    const visited = {};
    const recStack = {};
    let cycle = null;

    function dfs(node, path = []) {
      visited[node] = true;
      recStack[node] = true;
      path.push(node);

      const neighbors = adj[node] || [];
      for (let neighbor of neighbors) {
        if (!visited[neighbor]) {
          const res = dfs(neighbor, [...path]);
          if (res) return res;
        } else if (recStack[neighbor]) {
          // Cycle found!
          const cycleStartIdx = path.indexOf(neighbor);
          return [...path.slice(cycleStartIdx), neighbor];
        }
      }

      recStack[node] = false;
      return null;
    }

    for (let tx of transactions) {
      if (!visited[tx]) {
        const cycleFound = dfs(tx);
        if (cycleFound) {
          cycle = cycleFound.join(' ➜ ');
          break;
        }
      }
    }

    return {
      serializable: cycle === null,
      edges,
      cycle
    };
  }, [schedule]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 • Complete Guide</span>
        <h1>Transactions &amp; Concurrency Control</h1>
        <p className="leadText">
          A Transaction is a logical unit of database execution. Concurrency control ensures database consistency when multiple transactions read and write shared variables concurrently.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: ACID Properties */}
      <section className="tutorialSection">
        <h2>1. ACID Properties</h2>
        <p>
          To maintain database sanity, database systems must enforce four fundamental constraints known as the **ACID** properties:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>ACID Properties Defined</h3>
            <ul>
              <li><strong>Atomicity:</strong> All-or-Nothing execution. If a transaction fails mid-way, all changes are rolled back completely. Managed by the Transaction Manager using Write-Ahead Logging.</li>
              <li><strong>Consistency:</strong> The database must transition from one valid consistent state to another, satisfying all integrity rules and constraints.</li>
              <li><strong>Isolation:</strong> Transactions executing concurrently must run in isolation, behaving as if they are running sequentially. Managed by the Concurrency Control manager using Locking or Timestamps.</li>
              <li><strong>Durability:</strong> Once committed, transaction changes are permanently written to persistent storage and survive system failures. Managed by recovery subsystems.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Concurrency Checker */}
      <section className="tutorialSection">
        <h2>2. Interactive Conflict Serializability Checker</h2>
        <p>
          A non-serial schedule is **Conflict Serializable** if it is conflict-equivalent to some serial execution sequence. Build your own concurrent schedule step-by-step below to run precedence calculations and check for cycles.
        </p>

        <div className="panelCard">
          <h3>Add Schedule Operation</h3>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '12px' }}>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Transaction ID</span>
              <select value={inputTx} onChange={(e) => setInputTx(e.target.value)}>
                <option value="T1">T1</option>
                <option value="T2">T2</option>
                <option value="T3">T3</option>
              </select>
            </label>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Operation</span>
              <select value={inputOp} onChange={(e) => setInputOp(e.target.value)}>
                <option value="Read">Read</option>
                <option value="Write">Write</option>
              </select>
            </label>
            <label className="plannerField" style={{ flex: '1', minWidth: '100px' }}>
              <span>Data Item</span>
              <select value={inputItem} onChange={(e) => setInputItem(e.target.value)}>
                <option value="A">A</option>
                <option value="B">B</option>
              </select>
            </label>
            <button className="learningBackButton" onClick={handleAddStep} style={{ height: '36px', alignSelf: 'flex-end' }}>
              Add Step
            </button>
            <button className="learningBackButton" onClick={handleReset} style={{ height: '36px', alignSelf: 'flex-end', borderColor: '#ef4444', color: '#ef4444' }}>
              Clear Schedule
            </button>
          </div>
        </div>

        {/* Schedule List & Graph results */}
        <div className="dualPanel">
          {/* Schedule Table */}
          <div className="panelCard">
            <h3>Schedule Timeline</h3>
            
            {schedule.length > 0 ? (
              <table className="tutorialTable" style={{ fontSize: '11px' }}>
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Transaction</th>
                    <th>Action</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((s, idx) => (
                    <tr key={idx}>
                      <td><strong>{idx + 1}</strong></td>
                      <td><span style={{ fontWeight: 'bold', color: s.tx === 'T1' ? '#3b82f6' : s.tx === 'T2' ? '#8b5cf6' : '#10b981' }}>{s.tx}</span></td>
                      <td style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{s.op}({s.item})</td>
                      <td>
                        <button 
                          style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }} 
                          onClick={() => handleRemoveStep(idx)}
                        >
                          ❌
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
                Schedule is empty. Add steps above.
              </div>
            )}
          </div>

          {/* Conflict results */}
          <div 
            className="panelCard" 
            style={{ 
              background: results.serializable ? '#f0fdf4' : '#fef2f2', 
              borderColor: results.serializable ? '#86efac' : '#fca5a5',
              justifyContent: 'center',
              transition: 'all 0.3s'
            }}
          >
            <h3>Precedence Graph Results</h3>
            
            <div style={{ textAlign: 'center', padding: '8px' }}>
              <h2 style={{ fontSize: '32px', margin: '4px 0', color: '#1e293b' }}>
                {results.serializable ? '✅ SERIALIZABLE' : '⚠️ NOT SERIALIZABLE'}
              </h2>
              <p style={{ color: results.serializable ? '#10b981' : '#ef4444', fontWeight: 'bold', fontSize: '13px' }}>
                {results.serializable 
                  ? 'Precedence graph is acyclic! Schedule is Conflict Serializable.' 
                  : `Cycle detected in precedence graph: ${results.cycle}`}
              </p>
            </div>
            
            <hr style={{ border: '0', borderTop: '1px solid #cbd5e1', margin: '8px 0' }} />
            
            <strong style={{ fontSize: '12px', color: '#475569' }}>Precedence Edges:</strong>
            <div style={{ maxHeight: '80px', overflowY: 'auto', fontSize: '11px', color: '#334155', fontFamily: 'monospace', marginTop: '4px' }}>
              {results.edges.length > 0 ? (
                results.edges.map((e, idx) => (
                  <div key={idx}>⚙️ {e.str} ({e.reason})</div>
                ))
              ) : (
                <div>No active dependency edges.</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Concurrency Problems */}
      <section className="tutorialSection">
        <h2>3. Concurrency Anomalies</h2>
        <p>
          Without locks, concurrent transactions can corrupt database states, causing three classical anomalies:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Dirty Read (W-R Conflict)</h3>
            <p>
              Occurs when transaction `T1` modifies a row and transaction `T2` reads this uncommitted data. If `T1` subsequently rolls back, the data read by `T2` becomes invalid (dirty).
            </p>
          </div>

          <div className="panelCard">
            <h3>Unrepeatable Read (R-W Conflict)</h3>
            <p>
              Occurs when transaction `T1` reads a row. Transaction `T2` subsequently updates or deletes the row and commits. If `T1` re-reads the row, it receives completely different values.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between View Serializability and Conflict Serializability. Why is checking Conflict Serializability much faster?</li>
          <li>For schedule `S: r1(A); r2(B); w1(A); w2(B); w1(B); w2(A);`, build the Precedence Graph, find any active cycles, and analyze Conflict Serializability.</li>
          <li>Explain the Two-Phase Locking (2PL) protocol. Contrast 2PL, Strict 2PL, and Rigorous 2PL in terms of deadlock handling and cascading rollbacks.</li>
        </ol>
      </section>
    </div>
  );
}
