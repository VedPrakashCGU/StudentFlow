import React from 'react';

export default function DbmsIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 • Complete Guide</span>
        <h1>Introduction to DBMS &amp; 3-Schema Architecture</h1>
        <p className="leadText">
          A Database Management System (DBMS) is specialized system software designed to store, retrieve, modify, and manage relational or non-relational database records securely and efficiently.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: DBMS vs File Systems */}
      <section className="tutorialSection">
        <h2>1. Database Systems vs. File Systems</h2>
        <p>
          Before database software, corporations stored records inside standard text files managed by operating system directories. This legacy **File System** model suffers from several fatal architectural limitations:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>OS File Systems</th>
              <th>DBMS Database Systems</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Redundancy</strong></td>
              <td>High redundancy (Same record duplicated across multiple files).</td>
              <td>Low redundancy (Centralized storage, controlled via normalization).</td>
            </tr>
            <tr>
              <td><strong>Data Isolation</strong></td>
              <td>High (Difficult to run query logic across separate file formats).</td>
              <td>Low (Relational tables easily queried via SQL Joins).</td>
            </tr>
            <tr>
              <td><strong>Integrity Constraints</strong></td>
              <td>No native enforcement (App code must manually validate constraints).</td>
              <td>Hardwired integrity constraints (Foreign keys, UNIQUE, CHECK).</td>
            </tr>
            <tr>
              <td><strong>Concurrency</strong></td>
              <td>Poor (Files are locked; results in dirty writes or lockouts).</td>
              <td>High (Granular row/page locking, concurrent serializable transactions).</td>
            </tr>
            <tr>
              <td><strong>Backup &amp; Recovery</strong></td>
              <td>Manual (Difficult to restore state during systems crash).</td>
              <td>Automated (Transaction logs ensure atomic WAL recovery).</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: 3-Schema Architecture */}
      <section className="tutorialSection">
        <h2>2. The Three-Schema Architecture</h2>
        <p>
          Proposed by the ANSI/SPARC standards committee, the **Three-Schema Architecture** divides database layouts into three independent conceptual tiers. This separation shields user applications from physical storage updates:
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Three Tiers of Schema Mapping</h3>
            <ul>
              <li><strong>1. External Schema (View Level):</strong> The highest level. Defines specific custom views tailored to different user classes. Users see only the fields they are authorized to access, hiding table structures.</li>
              <li><strong>2. Conceptual Schema (Logical Level):</strong> The central database blueprint. Describes what data is stored in tables, the columns, data types, and primary-foreign key relationships. No physical storage specs exist here.</li>
              <li><strong>3. Internal Schema (Physical Level):</strong> The lowest level. Outlines how records are physically organized inside hard disk blocks, indexes, compression formats, and file pathways on disk cylinders.</li>
            </ul>
          </div>
        </div>

        <div className="flowchart">
          User Application View (External) ➜ Logical Constraints (Conceptual) ➜ Physical Block Bytes (Internal)
        </div>
      </section>

      {/* Section 3: Data Independence */}
      <section className="tutorialSection">
        <h2>3. Data Independence</h2>
        <p>
          Data Independence refers to the ability to modify schema definitions at one level of the database architecture without forcing rewrites of the schemas at higher levels.
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>Logical Data Independence</h3>
            <p>
              The ability to modify the <strong>Conceptual Schema</strong> (e.g., adding a column, splitting a table into normalized forms, or merging tables) without modifying the <strong>External Views</strong> or user query scripts.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> Splitting table `Employee` into `EmpDetails` and `EmpSalary` is logical, but the external view `EmpSalaryView` continues to join them seamlessly for applications.
            </p>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #8b5cf6' }}>
            <h3>Physical Data Independence</h3>
            <p>
              The ability to modify the <strong>Internal Schema</strong> (e.g., switching from SSDs to HDDs, migrating directories, creating secondary indexes, or changing storage compressions) without altering the <strong>Conceptual Schema</strong>.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> Adding a B+ Tree index on the `ID` column speeds up lookups but doesn't change table query code like `SELECT * FROM Employees WHERE ID = 10`.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between Logical Data Independence and Physical Data Independence. Give a practical database administration example of each.</li>
          <li>Explain the role of Schema Mapping in the 3-Schema Architecture. What components translate an external query statement into physical block disk access?</li>
          <li>Detail five major disadvantages of standard OS File Systems that led to the evolution and massive adoption of modern relational Database Management Systems.</li>
        </ol>
      </section>
    </div>
  );
}
