import React, { useState } from 'react';

export default function NoSqlBasics() {
  const [capToggle, setCapToggle] = useState('CP');

  const capScenarios = {
    'CP': {
      title: 'Consistency & Partition Tolerance (CP)',
      databases: 'MongoDB, Redis, HBase',
      explanation: 'During a network partition, CP databases choose to halt updates and return errors (Availability is sacrificed) to ensure that all active nodes return identical, strictly consistent data records.'
    },
    'AP': {
      title: 'Availability & Partition Tolerance (AP)',
      databases: 'Cassandra, DynamoDB, CouchDB',
      explanation: 'During a network partition, AP databases choose to process local writes on individual partitions (Consistency is sacrificed) so the system remains operational, resolving sync conflicts later via Eventual Consistency.'
    },
    'CA': {
      title: 'Consistency & Availability (CA)',
      databases: 'Traditional RDBMS (MySQL, PostgreSQL)',
      explanation: 'CA databases guarantee strict data consistency and high availability. However, they CANNOT survive physical network partition splits. In a distributed network, true CA is impossible because partitions (P) are a physical reality.'
    }
  };

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 • Complete Guide</span>
        <h1>NoSQL Databases &amp; CAP Theorem</h1>
        <p className="leadText">
          NoSQL (Not Only SQL) databases provide highly scalable, distributed storage models designed for high-velocity, non-relational, unstructured data management.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: NoSQL Paradigms */}
      <section className="tutorialSection">
        <h2>1. NoSQL Storage Classifications</h2>
        <p>
          NoSQL databases utilize four primary non-relational data structures to store records:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Document &amp; Key-Value DBs</h3>
            <p>
              <strong>Document Stores:</strong> Data is encapsulated inside self-describing, semi-structured document formats (like JSON or BSON). E.g. **MongoDB**, **CouchDB**. <br />
              <strong>Key-Value Stores:</strong> The simplest database model. Records are stored as unique keys mapped to arbitrary byte arrays. E.g. **Redis**, **Memcached**.
            </p>
          </div>

          <div className="panelCard">
            <h3>Column-Family &amp; Graph DBs</h3>
            <p>
              <strong>Column-Family Stores:</strong> Stores columns of data together on disk sectors, optimized for high-velocity analytical queries across billions of rows. E.g. **Cassandra**, **HBase**. <br />
              <strong>Graph Databases:</strong> Stores entities as Nodes and relationships as Edges, optimized for social network connection traversals. E.g. **Neo4j**.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive CAP Theorem Selector */}
      <section className="tutorialSection">
        <h2>2. Interactive CAP Theorem Selector</h2>
        <p>
          The **CAP Theorem** states that a distributed systems network can simultaneously guarantee at most **two out of three** metrics: **C**onsistency, **A**vailability, and **P**artition Tolerance.
        </p>
        <p className="subtitle" style={{ fontSize: '13px', color: '#64748b', margin: '0 0 10px' }}>
          Select a CAP configuration below to analyze distributed database strategies during network partitions:
        </p>

        <div className="dualPanel">
          {/* Toggles */}
          <div className="panelCard">
            <h3>Select Prerequisite</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: capToggle === 'CP' ? '#10b981' : 'white', color: capToggle === 'CP' ? 'white' : '#1e293b' }}
                onClick={() => setCapToggle('CP')}
              >
                Consistency + Partition (CP)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: capToggle === 'AP' ? '#10b981' : 'white', color: capToggle === 'AP' ? 'white' : '#1e293b' }}
                onClick={() => setCapToggle('AP')}
              >
                Availability + Partition (AP)
              </button>
              <button 
                className="learningBackButton" 
                style={{ padding: '8px 12px', fontSize: '13px', background: capToggle === 'CA' ? '#10b981' : 'white', color: capToggle === 'CA' ? 'white' : '#1e293b' }}
                onClick={() => setCapToggle('CA')}
              >
                Consistency + Availability (CA)
              </button>
            </div>
          </div>

          {/* Result Card */}
          <div className="panelCard" style={{ background: '#f8fafc' }}>
            <span className="conceptBadge" style={{ background: '#ecfdf5', color: '#10b981' }}>Theorem Analysis</span>
            <h3 style={{ margin: '4px 0' }}>{capScenarios[capToggle].title}</h3>
            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#047857' }}>Databases: {capScenarios[capToggle].databases}</div>
            <p style={{ fontSize: '13px', color: '#475569', margin: '4px 0', lineHeight: '1.4' }}>
              {capScenarios[capToggle].explanation}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: BASE vs ACID */}
      <section className="tutorialSection">
        <h2>3. ACID vs. BASE Properties</h2>
        <p>
          Highly distributed NoSQL databases scale horizontally by exchanging strict ACID constraints for highly relaxed **BASE** constraints:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>ACID (Relational Databases)</h3>
            <ul>
              <li><strong>Atomicity:</strong> Transactions are atomic blocks.</li>
              <li><strong>Consistency:</strong> Immediate schemas validations.</li>
              <li><strong>Isolation:</strong> Strictly isolated transactions.</li>
              <li><strong>Durability:</strong> Changes are immediately durable.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>BASE (Distributed NoSQL)</h3>
            <ul>
              <li><strong>Basically Available:</strong> The database guarantees availability; partitions return partial results instead of locking up.</li>
              <li><strong>Soft State:</strong> Record values can fluctuate dynamically without explicit user writes due to replication sync queues.</li>
              <li><strong>Eventual Consistency:</strong> The database guarantees that all nodes will synchronize and become identical **eventually** in the absence of new updates.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>State the CAP Theorem. Explain why network partitions (P) are a physical reality, forcing distributed systems to choose exclusively between C and A.</li>
          <li>Contrast BASE and ACID transactional models. Under what business scenarios is Eventual Consistency acceptable, and where is strict ACID mandatory?</li>
          <li>Explain Document-oriented databases and Key-Value stores. Why do NoSQL databases comfortably outperform relational databases in horizontal read-write scales?</li>
        </ol>
      </section>
    </div>
  );
}
