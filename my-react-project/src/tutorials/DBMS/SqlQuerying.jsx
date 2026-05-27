import React, { useState } from 'react';

export default function SqlQuerying() {
  const [activeStep, setActiveStep] = useState('FROM');

  const executionSteps = {
    FROM: {
      order: 1,
      description: 'The database identifies the target tables to query and compiles the initial row streams. If JOINS are specified, a virtual cartesian table is initialized in temporary cache.',
      snippet: 'FROM Employees e JOIN Departments d'
    },
    WHERE: {
      order: 2,
      description: 'Filters individual rows based on search conditions. Run BEFORE grouping! That means you CANNOT use aggregate functions (like SUM or AVG) in a WHERE clause.',
      snippet: 'WHERE e.Salary > 50000'
    },
    'GROUP BY': {
      order: 3,
      description: 'Collapses rows sharing identical attribute values into single summary rows. All subsequent operations (like HAVING or SELECT aggregates) process these grouped sets.',
      snippet: 'GROUP BY e.DepartmentID'
    },
    HAVING: {
      order: 4,
      description: 'Filters the GROUPED summary rows. Run AFTER Group By! This is the correct phase to apply filters on aggregate calculations.',
      snippet: 'HAVING AVG(e.Salary) > 65000'
    },
    SELECT: {
      order: 5,
      description: 'Selects the specific column variables and evaluates any aggregations (like SUM, COUNT) or expressions. Run NEARLY LAST! This is why column aliases defined in SELECT cannot be referenced in WHERE clauses.',
      snippet: 'SELECT d.Name, AVG(e.Salary) AS AvgSal'
    },
    'ORDER BY': {
      order: 6,
      description: 'Sorts the final returned row records in ascending (ASC) or descending (DESC) sequences. Can safely refer to SELECT column aliases.',
      snippet: 'ORDER BY AvgSal DESC'
    }
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 • Complete Guide</span>
        <h1>SQL Querying &amp; Logical Execution Order</h1>
        <p className="leadText">
          Structured Query Language (SQL) is the standardized declarative programming language used to interact with database engines. Learn standard join syntaxes and the order of operations.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: SQL Sub-languages */}
      <section className="tutorialSection">
        <h2>1. SQL Sub-Languages</h2>
        <p>
          SQL commands are partitioned into four major categories based on their operational scope:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>The SQL Sub-Language Grid</h3>
            <ul>
              <li><strong>DDL (Data Definition Language):</strong> Defines and modifies database schemas and table structures. E.g., <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>.</li>
              <li><strong>DML (Data Manipulation Language):</strong> Governs row record additions, updates, and retrievals. E.g., <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
              <li><strong>DCL (Data Control Language):</strong> Manages security privileges and user authorization. E.g., <code>GRANT</code>, <code>REVOKE</code>.</li>
              <li><strong>TCL (Transaction Control Language):</strong> Coordinates database transaction states and checkpoints. E.g., <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Logical Query Execution Order */}
      <section className="tutorialSection">
        <h2>2. Interactive Logical Query Execution Order</h2>
        <p>
          Many developers assume a SQL query executes sequentially from top to bottom (starting with <code>SELECT</code>). However, database engines execute keywords in a different order.
        </p>
        <p className="subtitle" style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px' }}>
          Click the execution steps below to see their execution order, logical functions, and query codes:
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', background: '#f1f5f9', padding: '12px', borderRadius: '12px', justifyContent: 'center' }}>
          {Object.keys(executionSteps).map((step) => (
            <button
              key={step}
              className="learningBackButton"
              style={{ 
                padding: '6px 12px', 
                fontSize: '12px', 
                fontWeight: 'bold', 
                background: activeStep === step ? '#8b5cf6' : 'white', 
                color: activeStep === step ? 'white' : '#1e293b',
                borderColor: activeStep === step ? '#8b5cf6' : '#cbd5e1'
              }}
              onClick={() => setActiveStep(step)}
            >
              {executionSteps[step].order}. {step}
            </button>
          ))}
        </div>

        {/* Display Details */}
        <div className="panelCard" style={{ background: '#f8fafc', borderLeft: '4px solid #8b5cf6', marginTop: '4px' }}>
          <span className="conceptBadge" style={{ background: '#f3e8ff', color: '#8b5cf6' }}>Execution Stage Details</span>
          <h3 style={{ margin: '4px 0' }}>Step {executionSteps[activeStep].order}: {activeStep}</h3>
          <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5', margin: '4px 0' }}>
            {executionSteps[activeStep].description}
          </p>

          <pre style={{ margin: '8px 0 0', background: '#0f172a', padding: '12px', borderRadius: '8px', color: '#a78bfa', fontSize: '12px', fontFamily: 'monospace' }}>
            <code>{executionSteps[activeStep].snippet}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: WHERE vs HAVING */}
      <section className="tutorialSection">
        <h2>3. Key Differences: WHERE vs. HAVING</h2>
        <p>
          A common database interview question concerns the distinction between the <code>WHERE</code> and <code>HAVING</code> clauses:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>WHERE Clause</h3>
            <ul>
              <li>Applies filters on **individual source rows** before grouping.</li>
              <li>Cannot operate on aggregate values (e.g. <code>WHERE SUM(sal) &gt; 100</code> fails).</li>
              <li>Runs before <code>GROUP BY</code>.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>HAVING Clause</h3>
            <ul>
              <li>Applies filters on **collapsed, grouped summary rows**.</li>
              <li>Can safely evaluate aggregate formulas (e.g. <code>HAVING AVG(sal) &gt; 500</code>).</li>
              <li>Runs after <code>GROUP BY</code>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Why does the following SQL query fail compilation? <code>SELECT DepartmentID, AVG(Salary) AS AvgSal FROM Employees WHERE AvgSal &gt; 50000 GROUP BY DepartmentID;</code>. Explain in detail using execution order.</li>
          <li>Contrast `TRUNCATE` and `DELETE` SQL commands. Under which sub-languages do they sit, and how do they differ regarding rollback support and index resets?</li>
          <li>Write a SQL query that retrieves the name of all Departments whose average employee salary is greater than 60,000 USD. Use Joins and aggregations.</li>
        </ol>
      </section>
    </div>
  );
}
