import React, { useState, useMemo } from 'react';

export default function Normalization() {
  const [attributesInput, setAttributesInput] = useState('A, B, C, D');
  const [fdsInput, setFdsInput] = useState('A -> B, B -> C, C -> D');
  const [calcResult, setCalcResult] = useState(null);

  // Helper to generate all subsets of an array
  function getSubsets(arr) {
    return arr.reduce((subsets, value) => subsets.concat(subsets.map(set => [value,...set])), [[]]);
  }

  // Calculate Attribute Closure
  function calculateClosure(attributes, fds, startSet) {
    let closure = new Set(startSet);
    let added = true;

    while (added) {
      added = false;
      fds.forEach((fd) => {
        // Check if all elements in fd.lhs are in closure
        const lhsSubset = fd.lhs.every(x => closure.has(x));
        if (lhsSubset) {
          fd.rhs.forEach((r) => {
            if (!closure.has(r)) {
              closure.add(r);
              added = true;
            }
          });
        }
      });
    }

    return Array.from(closure).sort();
  }

  function handleCalculate() {
    // 1. Parse Attributes
    const attrs = attributesInput
      .split(',')
      .map(s => s.trim().toUpperCase())
      .filter(s => s !== '');

    if (!attrs.length) return;

    // 2. Parse Functional Dependencies (e.g. A -> B, B -> C)
    const fds = [];
    const rawFds = fdsInput.split(',');
    
    for (let rawFd of rawFds) {
      const parts = rawFd.split('->');
      if (parts.length === 2) {
        const lhs = parts[0].replace(/[^a-zA-Z]/g, '').toUpperCase().split('');
        const rhs = parts[1].replace(/[^a-zA-Z]/g, '').toUpperCase().split('');
        if (lhs.length && rhs.length) {
          fds.push({ lhs, rhs, raw: `${lhs.join('')} ➜ ${rhs.join('')}` });
        }
      }
    }

    // 3. Compute Candidate Keys
    // Essential attributes = Attributes not on RHS of any FD
    const rhsAttrs = new Set();
    fds.forEach(fd => fd.rhs.forEach(r => rhsAttrs.add(r)));
    const essential = attrs.filter(a => !rhsAttrs.has(a));

    // Get all possible subsets of attributes
    const allSubsets = getSubsets(attrs);
    
    // Sort subsets by length so we find minimal keys first
    allSubsets.sort((a, b) => a.length - b.length);

    const candidateKeys = [];
    
    for (let subset of allSubsets) {
      // Must include essential attributes
      const containsAllEssential = essential.every(e => subset.includes(e));
      if (!containsAllEssential && essential.length > 0) continue;

      // Check if subset closure is equal to all attributes
      const closure = calculateClosure(attrs, fds, subset);
      const isSuperKey = attrs.every(a => closure.includes(a));

      if (isSuperKey) {
        // Verify minimality: no proper subset of this key should be a candidate key
        const isMinimal = !candidateKeys.some(key => key.every(k => subset.includes(k)));
        if (isMinimal) {
          candidateKeys.push(subset.sort());
        }
      }
    }

    // 4. Identify Prime and Non-Prime
    const primes = new Set();
    candidateKeys.forEach(key => key.forEach(k => primes.add(k)));
    const nonPrimes = attrs.filter(a => !primes.has(a));

    // 5. Determine Normal Form (BCNF, 3NF, 2NF, 1NF)
    let highestNf = '1NF';
    let proofSteps = [];

    // Let's check 2NF
    let is2Nf = true;
    fds.forEach((fd) => {
      // Check partial dependency: Proper subset of Candidate Key -> Non-Prime
      const lhsIsProperSubsetOfAnyKey = candidateKeys.some((key) => {
        const isSubset = fd.lhs.every(l => key.includes(l));
        const isProper = fd.lhs.length < key.length;
        return isSubset && isProper;
      });

      const rhsContainsAnyNonPrime = fd.rhs.some(r => nonPrimes.includes(r));

      if (lhsIsProperSubsetOfAnyKey && rhsContainsAnyNonPrime) {
        is2Nf = false;
        proofSteps.push(`❌ 2NF Violation: partial dependency found in "${fd.raw}". A proper subset of Candidate Key determines Non-Prime attribute.`);
      }
    });

    if (is2Nf) {
      highestNf = '2NF';
      proofSteps.push('✅ 2NF Satisfied: No partial dependencies (proper subsets of candidate keys determining non-prime variables).');

      // Check 3NF
      let is3Nf = true;
      fds.forEach((fd) => {
        const lhsClosure = calculateClosure(attrs, fds, fd.lhs);
        const lhsIsSuperKey = attrs.every(a => lhsClosure.includes(a));
        const rhsAreAllPrimes = fd.rhs.every(r => primes.has(r));

        if (!lhsIsSuperKey && !rhsAreAllPrimes) {
          is3Nf = false;
          proofSteps.push(`❌ 3NF Violation: transitive dependency found in "${fd.raw}". LHS is not a Super Key AND RHS contains a Non-Prime attribute.`);
        }
      });

      if (is3Nf) {
        highestNf = '3NF';
        proofSteps.push('✅ 3NF Satisfied: For all functional dependencies X ➜ Y, either X is a Super Key or Y is a Prime attribute.');

        // Check BCNF
        let isBcnf = true;
        fds.forEach((fd) => {
          const lhsClosure = calculateClosure(attrs, fds, fd.lhs);
          const lhsIsSuperKey = attrs.every(a => lhsClosure.includes(a));

          if (!lhsIsSuperKey) {
            isBcnf = false;
            proofSteps.push(`❌ BCNF Violation: dependency found in "${fd.raw}". LHS is not a Super Key.`);
          }
        });

        if (isBcnf) {
          highestNf = 'BCNF';
          proofSteps.push('✅ BCNF Satisfied: For all functional dependencies X ➜ Y, X is a Super Key.');
        }
      }
    }

    setCalcResult({
      candidateKeys: candidateKeys.map(k => k.join('')),
      primes: Array.from(primes).sort().join(', '),
      nonPrimes: nonPrimes.sort().join(', '),
      highestNf,
      proofSteps
    });
  }

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 • Complete Guide</span>
        <h1>Database Normalization &amp; Key Closures</h1>
        <p className="leadText">
          Normalization is the systematic process of organizing databases to minimize data redundancies, prevent insertion/deletion anomalies, and safeguard referential integrity.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Anomalies */}
      <section className="tutorialSection">
        <h2>1. Database Anomalies</h2>
        <p>
          Un-normalized tables suffer from duplication issues that trigger three primary database **Anomalies**:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Insertion Anomaly</h3>
            <p>
              Inability to insert a record because some unrelated mandatory data is missing. <br />
              <strong>Example:</strong> Inability to register a new `Department` because no employee is assigned to it yet, and `EmpID` is primary key.
            </p>
          </div>

          <div className="panelCard">
            <h3>Deletion &amp; Update Anomalies</h3>
            <p>
              <strong>Deletion Anomaly:</strong> Unintentionally losing records during deletions (e.g. deleting an employee also deletes the entire department history). <br />
              <strong>Update Anomaly:</strong> Updating duplicated rows inconsistently (e.g. changing office location in 3 out of 4 duplicated rows).
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Normalization Calculator */}
      <section className="tutorialSection">
        <h2>2. Interactive Normalization &amp; Normal Form Calculator</h2>
        <p>
          Input your database relation attributes (e.g. <code>A, B, C, D</code>) and Functional Dependencies (e.g. <code>A -&gt; B, B -&gt; C</code>) below to dynamically compute closures and check normal form statuses.
        </p>

        <div className="dualPanel">
          {/* Inputs Card */}
          <div className="panelCard">
            <h3>Relation Variables</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="plannerField">
                <span>Relation Attributes (R)</span>
                <input 
                  type="text" 
                  value={attributesInput} 
                  onChange={(e) => setAttributesInput(e.target.value)} 
                  placeholder="A, B, C, D" 
                />
              </label>

              <label className="plannerField">
                <span>Functional Dependencies (FDs)</span>
                <input 
                  type="text" 
                  value={fdsInput} 
                  onChange={(e) => setFdsInput(e.target.value)} 
                  placeholder="A -> B, B -> C" 
                />
              </label>
            </div>

            <button className="learningBackButton" style={{ marginTop: '12px' }} onClick={handleCalculate}>
              Analyze Relation ⚙️
            </button>
          </div>

          {/* Outputs Card */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>Normalization Output</h3>
            
            {calcResult ? (
              <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace' }}>
                <div><strong>[Candidate Keys]:</strong> <span style={{ color: '#34d399', fontWeight: 'bold' }}>{calcResult.candidateKeys.join(', ')}</span></div>
                <div><strong>[Prime Attributes]:</strong> {calcResult.primes || 'None'}</div>
                <div><strong>[Non-Prime Attributes]:</strong> {calcResult.nonPrimes || 'None'}</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Highest Normal Form]:</strong> <span style={{ color: '#38bdf8', fontSize: '18px', fontWeight: 'bold' }}>{calcResult.highestNf}</span></div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
                Enter relation variables on the left and click Analyze to run key closure algorithms.
              </div>
            )}
          </div>
        </div>

        {/* Proof logs */}
        {calcResult && (
          <div style={{ marginTop: '12px', background: '#f1f5f9', padding: '12px', borderRadius: '12px' }}>
            <strong style={{ fontSize: '12px', color: '#475569', display: 'block', marginBottom: '4px' }}>NORMALIZATION ALGORITHM PROOF:</strong>
            <div style={{ fontSize: '13px', color: '#334155', fontFamily: 'monospace' }}>
              {calcResult.proofSteps.map((log, idx) => (
                <div key={idx} style={{ marginTop: '4px' }}>⚙️ {log}</div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section 3: Normal Forms Summary */}
      <section className="tutorialSection">
        <h2>3. Normal Forms Comparison</h2>
        <p>
          DBMS normal forms establish strict logical boundaries:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Normal Form</th>
              <th>Prerequisite Condition</th>
              <th>Anomalies Resolved</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1NF</strong></td>
              <td>All column attributes must contain atomic (indivisible) values. No multi-valued attributes.</td>
              <td>Multi-valued cells.</td>
            </tr>
            <tr>
              <td><strong>2NF</strong></td>
              <td>Must be in 1NF, and no <strong>Partial Dependency</strong> exists.</td>
              <td>Redundancies due to compound keys.</td>
            </tr>
            <tr>
              <td><strong>3NF</strong></td>
              <td>Must be in 2NF, and for every FD <code>X ➜ Y</code>, either X is a Super Key or Y is a Prime attribute.</td>
              <td>Transitive anomalies.</td>
            </tr>
            <tr>
              <td><strong>BCNF</strong></td>
              <td>Must be in 3NF, and for every FD <code>X ➜ Y</code>, X **must** be a Super Key. Strongest form.</td>
              <td>All functional dependency redundancies.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>What is a Partial Dependency? Explain why a relation with a single-attribute Primary Key is automatically immune to 2NF violations.</li>
          <li>For relation `R(A, B, C, D, E)` and FDs `A ➜ B, BC ➜ D, E ➜ A`, compute the closures, find all candidate keys, and identify the highest normal form.</li>
          <li>Contrast 3NF and BCNF. Provide a practical functional dependency scenario where a relation satisfies 3NF but violates BCNF.</li>
        </ol>
      </section>
    </div>
  );
}
