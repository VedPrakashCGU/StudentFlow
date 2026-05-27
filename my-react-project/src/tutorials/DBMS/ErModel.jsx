import React, { useState } from 'react';

export default function ErModel() {
  const [cardinality, setCardinality] = useState('1:N');

  const schemas = {
    '1:1': {
      title: 'One-to-One (1:1) Mapping Strategy',
      example: 'Employee (1) ➜ Has ➜ Passport (1)',
      explanation: 'To represent a 1:1 relationship, you can merge both entities into a single table, OR add a Foreign Key inside either table pointing to the other\'s Primary Key, specifying a UNIQUE constraint.',
      tables: [
        { name: 'Employee', columns: ['EmpID (PK)', 'Name', 'PassportID (FK, UNIQUE)'] },
        { name: 'Passport', columns: ['PassportID (PK)', 'ExpiryDate'] }
      ]
    },
    '1:N': {
      title: 'One-to-Many (1:N) Mapping Strategy',
      example: 'Customer (1) ➜ Places ➜ Orders (N)',
      explanation: 'To represent a 1:N relationship, you MUST place a Foreign Key referencing the "One" side inside the table representing the "Many" side. Do not create a separate table unless explicitly optimizing.',
      tables: [
        { name: 'Customer', columns: ['CustomerID (PK)', 'Name', 'Email'] },
        { name: 'Order', columns: ['OrderID (PK)', 'OrderDate', 'CustomerID (FK)'] }
      ]
    },
    'N:M': {
      title: 'Many-to-Many (N:M) Mapping Strategy',
      example: 'Student (N) ➜ Enrolls In ➜ Course (M)',
      explanation: 'A Many-to-Many relationship CANNOT be represented with standard foreign keys inside either original table. You MUST create a third intermediate table, known as a Junction or Bridging Table, containing composite primary keys.',
      tables: [
        { name: 'Student', columns: ['StudentID (PK)', 'Name'] },
        { name: 'Course', columns: ['CourseID (PK)', 'Title'] },
        { name: 'Enrollment (Junction)', columns: ['StudentID (FK)', 'CourseID (FK)', 'Grade'] }
      ]
    }
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 • Complete Guide</span>
        <h1>Entity-Relationship Model &amp; Key Designations</h1>
        <p className="leadText">
          The Entity-Relationship (ER) model is a conceptual data model that maps real-world systems as objects (entities) and the connections (relationships) between them.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Keys */}
      <section className="tutorialSection">
        <h2>1. Database Key Hierarchies</h2>
        <p>
          Keys are attributes that uniquely identify records inside tables and establish strong linkages between tables.
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Relational Database Keys</h3>
            <ul>
              <li><strong>Super Key:</strong> A set of one or more attributes that collectively identify unique tuples inside a relation. High redundancy is possible.</li>
              <li><strong>Candidate Key:</strong> A **minimal Super Key**—meaning if you remove any attribute from it, it loses its uniqueness property. A table can have multiple Candidate Keys.</li>
              <li><strong>Primary Key:</strong> The specific Candidate Key chosen by the database designer to uniquely identify rows. It **cannot accept NULL values**.</li>
              <li><strong>Foreign Key:</strong> An attribute inside a table that references the Primary Key of another table, enforcing **Referential Integrity**.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Cardinality Mapper */}
      <section className="tutorialSection">
        <h2>2. Interactive Relationship Cardinality Mapper</h2>
        <p>
          Cardinality constraints define the maximum number of relationship instances an entity can participate in. Toggle the cardinalities below to see how they are translated into physical relational database schemas.
        </p>

        <div className="dualPanel">
          {/* Controls */}
          <div className="panelCard">
            <h3>Select Cardinality</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: cardinality === '1:1' ? '#4f46e5' : 'white', color: cardinality === '1:1' ? 'white' : '#1e293b' }}
                onClick={() => setCardinality('1:1')}
              >
                One-to-One (1:1)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: cardinality === '1:N' ? '#4f46e5' : 'white', color: cardinality === '1:N' ? 'white' : '#1e293b' }}
                onClick={() => setCardinality('1:N')}
              >
                One-to-Many (1:N)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: cardinality === 'N:M' ? '#4f46e5' : 'white', color: cardinality === 'N:M' ? 'white' : '#1e293b' }}
                onClick={() => setCardinality('N:M')}
              >
                Many-to-Many (N:M)
              </button>
            </div>
          </div>

          {/* Details & Tables Visualizer */}
          <div className="panelCard" style={{ background: '#f8fafc' }}>
            <span className="conceptBadge" style={{ background: '#e0e7ff', color: '#4f46e5' }}>Mapping Output</span>
            <h3 style={{ margin: '4px 0' }}>{schemas[cardinality].title}</h3>
            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#4f46e5' }}>{schemas[cardinality].example}</div>
            <p style={{ fontSize: '13px', color: '#475569', margin: '4px 0', lineHeight: '1.4' }}>
              {schemas[cardinality].explanation}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              {schemas[cardinality].tables.map((tbl, tIdx) => (
                <div key={tIdx} style={{ background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '8px 12px' }}>
                  <strong style={{ fontSize: '13px', color: '#1e293b' }}>Table: {tbl.name}</strong>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                    {tbl.columns.map((col, cIdx) => (
                      <span 
                        key={cIdx} 
                        style={{ 
                          fontSize: '11px', 
                          padding: '2px 6px', 
                          background: col.includes('PK') ? '#fee2e2' : col.includes('FK') ? '#e0e7ff' : '#f1f5f9',
                          color: col.includes('PK') ? '#ef4444' : col.includes('FK') ? '#3f51b5' : '#475569',
                          borderRadius: '4px',
                          border: '1px solid #e2e8f0',
                          fontWeight: col.includes('PK') || col.includes('FK') ? 'bold' : 'normal'
                        }}
                      >
                        {col}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Attributes Types */}
      <section className="tutorialSection">
        <h2>3. Attribute Classifications</h2>
        <p>
          Attributes are properties that describe entities. In an ER Diagram, they are represented with distinct ellipses:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Simple vs Composite</h3>
            <p>
              <strong>Simple Attribute:</strong> Atomic values that cannot be divided further (e.g. `Age`). <br />
              <strong>Composite Attribute:</strong> Can be sub-divided into smaller, independent attributes representing detailed sub-fields (e.g. `Name` ➜ `FirstName`, `LastName`).
            </p>
          </div>

          <div className="panelCard">
            <h3>Multi-valued vs Derived</h3>
            <p>
              <strong>Multi-valued:</strong> An attribute that can store multiple values concurrently for a single record (e.g. `PhoneNumbers`). Represented by a double ellipse. <br />
              <strong>Derived Attribute:</strong> An attribute whose value is computed dynamically from other existing attributes (e.g. `Age` calculated from `DateOfBirth`). Represented by a dashed ellipse.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between a Super Key and a Candidate Key. Provide a set of attributes and explain how a Candidate Key is derived.</li>
          <li>Draw or design schemas for a Many-to-Many relationship between `Books` and `Authors`. Why is a junction table necessary to maintain Referential Integrity?</li>
          <li>Define Referential Integrity. What are the database actions triggered during ON DELETE CASCADE vs ON DELETE SET NULL on a foreign key?</li>
        </ol>
      </section>
    </div>
  );
}
