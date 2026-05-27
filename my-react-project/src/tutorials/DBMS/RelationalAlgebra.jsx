import React, { useState } from 'react';

export default function RelationalAlgebra() {
  const [operator, setOperator] = useState('ALL');

  const students = [
    { id: 'S101', name: 'Alice', age: 20, branch: 'CS' },
    { id: 'S102', name: 'Bob', age: 22, branch: 'EC' },
    { id: 'S103', name: 'Charlie', age: 19, branch: 'CS' }
  ];

  const courses = [
    { cid: 'CS10', title: 'DBMS' },
    { cid: 'CS20', title: 'OS' }
  ];

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 • Complete Guide</span>
        <h1>Relational Algebra Operations</h1>
        <p className="leadText">
          Relational Algebra is a procedural query language consisting of a set of operators that take one or two relations as input and produce a new relation as output.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Core Algebra */}
      <section className="tutorialSection">
        <h2>1. Fundamental Operators</h2>
        <p>
          Relational algebra defines several core operations that form the mathematical backbone of standard SQL queries:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Standard Algebra Operators</h3>
            <ul>
              <li><strong>Selection (σ):</strong> Filters rows that satisfy a specific condition. Acts as the mathematical basis of SQL's `WHERE` clause.</li>
              <li><strong>Projection (π):</strong> Selects specific column attributes, discarding duplicate rows. Acts as the basis of SQL's `SELECT` columns list.</li>
              <li><strong>Cartesian Product (×):</strong> Combines every tuple of the first relation with every tuple of the second relation, multiplying row counts.</li>
              <li><strong>Natural Join (⋈):</strong> Joins two tables on their shared attribute, returning records that match on the common field.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Algebra Simulator */}
      <section className="tutorialSection">
        <h2>2. Interactive Relational Algebra Simulator</h2>
        <p>
          Select a Relational Algebra query below to observe how the operators filter and manipulate the sample datasets **Students** and **Courses**.
        </p>

        <div className="dualPanel">
          {/* Datasets */}
          <div className="panelCard">
            <h3>Input Datasets</h3>
            
            <strong>Table: Students (R)</strong>
            <table className="tutorialTable" style={{ fontSize: '11px', padding: '4px' }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Branch</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td>{s.branch}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <strong style={{ display: 'block', marginTop: '12px' }}>Table: Courses (S)</strong>
            <table className="tutorialTable" style={{ fontSize: '11px', padding: '4px' }}>
              <thead>
                <tr>
                  <th>CID</th>
                  <th>Title</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.cid}>
                    <td>{c.cid}</td>
                    <td>{c.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Queries & Output */}
          <div className="panelCard" style={{ background: '#f8fafc' }}>
            <h3>Query Operators</h3>
            
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <button 
                className="learningBackButton" 
                style={{ padding: '4px 8px', fontSize: '11px', background: operator === 'ALL' ? '#4f46e5' : 'white', color: operator === 'ALL' ? 'white' : '#1e293b' }}
                onClick={() => setOperator('ALL')}
              >
                Reset
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '4px 8px', fontSize: '11px', background: operator === 'SELECT' ? '#4f46e5' : 'white', color: operator === 'SELECT' ? 'white' : '#1e293b' }}
                onClick={() => setOperator('SELECT')}
              >
                σ (Branch='CS') (R)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '4px 8px', fontSize: '11px', background: operator === 'PROJECT' ? '#4f46e5' : 'white', color: operator === 'PROJECT' ? 'white' : '#1e293b' }}
                onClick={() => setOperator('PROJECT')}
              >
                π (Name, Branch) (R)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '4px 8px', fontSize: '11px', background: operator === 'CROSS' ? '#4f46e5' : 'white', color: operator === 'CROSS' ? 'white' : '#1e293b' }}
                onClick={() => setOperator('CROSS')}
              >
                R × S (Product)
              </button>
            </div>

            <span className="conceptBadge" style={{ background: '#e0e7ff', color: '#4f46e5' }}>Query Output Relation</span>
            
            <div style={{ overflowX: 'auto', marginTop: '6px' }}>
              {operator === 'ALL' && (
                <div style={{ padding: '24px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
                  Select a Relational Algebra query operator above to execute.
                </div>
              )}

              {operator === 'SELECT' && (
                <div>
                  <div style={{ fontSize: '11px', color: '#4f46e5', fontFamily: 'monospace', marginBottom: '6px' }}>
                    Formula: σ_(branch='CS')(Students) (Returns rows where branch is CS)
                  </div>
                  <table className="tutorialTable" style={{ fontSize: '11px' }}>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Branch</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.filter(s => s.branch === 'CS').map(s => (
                        <tr key={s.id}>
                          <td>{s.id}</td>
                          <td>{s.name}</td>
                          <td>{s.age}</td>
                          <td>{s.branch}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {operator === 'PROJECT' && (
                <div>
                  <div style={{ fontSize: '11px', color: '#4f46e5', fontFamily: 'monospace', marginBottom: '6px' }}>
                    Formula: π_(name, branch)(Students) (Discards ID &amp; Age columns)
                  </div>
                  <table className="tutorialTable" style={{ fontSize: '11px' }}>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Branch</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map(s => (
                        <tr key={s.id}>
                          <td>{s.name}</td>
                          <td>{s.branch}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {operator === 'CROSS' && (
                <div>
                  <div style={{ fontSize: '11px', color: '#4f46e5', fontFamily: 'monospace', marginBottom: '6px' }}>
                    Formula: Students × Courses (Combines all rows: 3 × 2 = 6 rows)
                  </div>
                  <table className="tutorialTable" style={{ fontSize: '10px' }}>
                    <thead>
                      <tr>
                        <th>R.Name</th>
                        <th>R.Branch</th>
                        <th>S.CID</th>
                        <th>S.Title</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.flatMap(s => 
                        courses.map(c => (
                          <tr key={`${s.id}-${c.cid}`}>
                            <td>{s.name}</td>
                            <td>{s.branch}</td>
                            <td>{c.cid}</td>
                            <td>{c.title}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Joins */}
      <section className="tutorialSection">
        <h2>3. Relational Joins</h2>
        <p>
          Joins combine records from two or more relations based on shared criteria:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Inner Joins (Equi &amp; Natural)</h3>
            <p>
              <strong>Equi Join:</strong> Joins records using an equality condition on any arbitrary column attributes (e.g. `R.id = S.sid`). <br />
              <strong>Natural Join (⋈):</strong> A special Equi Join that automatically matches on **all shared column attributes** with identical names and data types, discarding duplicate join columns in the output schema.
            </p>
          </div>

          <div className="panelCard">
            <h3>Outer Joins (Left, Right, Full)</h3>
            <p>
              <strong>Left Outer Join (⟕):</strong> Returns all matching records, plus unmatched rows from the Left table, padding missing right columns with NULL. <br />
              <strong>Right Outer Join (⟖):</strong> Returns all matching records, plus unmatched rows from the Right table, padding missing left columns with NULL.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For relations `R(A, B)` and `S(B, C)`, write the equivalent Relational Algebra expression for a Natural Join using only basic Selection, Projection, and Cartesian Product.</li>
          <li>Contrast Selection (σ) and Projection (π) in terms of horizontal vs vertical partitioning of a table. Which operation can reduce the row count of a relation?</li>
          <li>Explain Left, Right, and Full Outer Joins. Write down a practical business scenario where a Left Outer Join is mandatory to prevent record data loss.</li>
        </ol>
      </section>
    </div>
  );
}
