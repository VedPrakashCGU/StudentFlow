import React from 'react';

export default function IndexingHashing() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 • Complete Guide</span>
        <h1>Database Indexing &amp; B+ Trees</h1>
        <p className="leadText">
          Database Indexing is a physical data structure optimization that allows the DBMS storage engine to locate database row blocks without executing slow sequential full-table scans.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Dense vs Sparse */}
      <section className="tutorialSection">
        <h2>1. Dense vs. Sparse Indexes</h2>
        <p>
          Indexes are physical lookup files containing search keys and block addresses. They are classified into two storage densities:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Dense Indexing</h3>
            <p>
              An index record exists for **every single search key value** in the primary database data file.
            </p>
            <ul>
              <li><strong>Pros:</strong> Fast lookup speeds; can verify existence without accessing data block.</li>
              <li><strong>Cons:</strong> High memory consumption. Large index files.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Sparse Indexing</h3>
            <p>
              An index record exists for **only some search key values** (typically one record per physical disk block sector).
            </p>
            <ul>
              <li><strong>Pros:</strong> Extremely low storage overhead. Fits in RAM easily.</li>
              <li><strong>Cons:</strong> Slower seeks; must traverse from sparse key down the data block sequentially.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Index Classifications */}
      <section className="tutorialSection">
        <h2>2. Primary, Secondary, and Clustering Indexes</h2>
        <p>
          Indices are constructed based on how the underlying table is physically organized on disk sectors:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Index Type</th>
              <th>Ordered Data File?</th>
              <th>Search Key Type</th>
              <th>Indexing Density</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary Index</strong></td>
              <td>Yes (Physically sorted by key).</td>
              <td>Primary Key (Unique).</td>
              <td>Typically Sparse.</td>
            </tr>
            <tr>
              <td><strong>Clustering Index</strong></td>
              <td>Yes (Physically sorted by field).</td>
              <td>Non-Key (Contains duplicate fields, e.g. DeptID).</td>
              <td>Sparse (One entry per distinct field value).</td>
            </tr>
            <tr>
              <td><strong>Secondary Index</strong></td>
              <td>No (Unordered heap data file).</td>
              <td>Candidate Key or Non-Key.</td>
              <td>Must be Dense (Needs absolute record pointers).</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: B-Trees vs B+ Trees */}
      <section className="tutorialSection">
        <h2>3. B-Trees vs. B+ Trees</h2>
        <p>
          Modern database engines (like InnoDB in MySQL) implement index files using self-balancing **B+ Tree** structures to minimize mechanical disk arm seeks:
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>B-Trees</h3>
            <p>
              A self-balancing, multi-way search tree. Search keys and **actual record row pointers are stored inside all nodes** (Root, Internal, and Leaf).
            </p>
            <ul>
              <li><strong>Pros:</strong> Fast searches if the search key resides high in the root.</li>
              <li><strong>Cons:</strong> Less keys fit in each index block due to row pointer payload space, causing deeper tree heights.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>B+ Trees</h3>
            <p>
              All actual **data row pointers are restricted to Leaf Nodes only**. Root and Internal nodes contain solely search keys and child node block pointers.
            </p>
            <ul>
              <li><strong>Pros:</strong> High fan-out ratio. More keys fit in internal blocks, keeping trees short (3-4 levels for billions of rows).</li>
              <li><strong>Leaf Nodes Linked:</strong> Leaf nodes are linked via a **Doubly Linked List**, allowing efficient, linear range searches without traversing parent nodes.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Differentiate between a B-Tree and a B+ Tree index. Focus on node data storage limits, range query support, and tree height differences.</li>
          <li>Explain why a Secondary Index must always be Dense, whereas a Primary Index can comfortably work as a Sparse index structure.</li>
          <li>Given a B+ Tree index with a block size of 4096 Bytes, a search key size of 12 Bytes, and a child pointer size of 8 Bytes, calculate the maximum node fan-out factor.</li>
        </ol>
      </section>
    </div>
  );
}
