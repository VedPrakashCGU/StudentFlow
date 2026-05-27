import React, { useState, useMemo } from 'react';

export default function CacheMapping() {
  const [addrSize, setAddrSize] = useState(16); // Bits
  const [cacheSize, setCacheSize] = useState(4096); // Bytes
  const [blockSize, setBlockSize] = useState(64); // Bytes
  const [hexAddress, setHexAddress] = useState('0x7A4F');
  const [mappingType, setMappingType] = useState('Direct');

  const cacheCalculations = useMemo(() => {
    // Validate inputs
    const aSize = parseInt(addrSize) || 16;
    const cSize = parseInt(cacheSize) || 4096;
    const bSize = parseInt(blockSize) || 64;

    // Parse Hex Address
    let cleanHex = hexAddress.trim().replace(/^0x/i, '');
    let addrInt = parseInt(cleanHex, 16);
    if (isNaN(addrInt)) {
      return { error: true, message: 'Invalid hexadecimal address format.' };
    }

    const totalLines = cSize / bSize;
    const offsetBits = Math.round(Math.log2(bSize));

    let indexBits = 0;
    let tagBits = 0;
    let setsCount = 0;

    if (mappingType === 'Direct') {
      indexBits = Math.round(Math.log2(totalLines));
      tagBits = aSize - indexBits - offsetBits;
    } else if (mappingType === '2-Way') {
      setsCount = totalLines / 2;
      indexBits = Math.round(Math.log2(setsCount));
      tagBits = aSize - indexBits - offsetBits;
    } else if (mappingType === '4-Way') {
      setsCount = totalLines / 4;
      indexBits = Math.round(Math.log2(setsCount));
      tagBits = aSize - indexBits - offsetBits;
    } else {
      // Fully Associative
      indexBits = 0;
      tagBits = aSize - offsetBits;
    }

    if (tagBits < 0) {
      return { error: true, message: 'Configuration error! Block size or Cache lines exceed address bit width.' };
    }

    // Binary representation of address
    const binAddress = addrInt.toString(2).padStart(aSize, '0').slice(-aSize);

    // Split binary
    const tagBin = binAddress.slice(0, tagBits);
    const indexBin = indexBits > 0 ? binAddress.slice(tagBits, tagBits + indexBits) : '';
    const offsetBin = binAddress.slice(tagBits + (indexBits > 0 ? indexBits : 0));

    return {
      error: false,
      tagBits,
      indexBits,
      offsetBits,
      totalLines,
      setsCount,
      binAddress,
      tagBin,
      indexBin,
      offsetBin,
      tagHex: tagBin ? parseInt(tagBin, 2).toString(16).toUpperCase() : '0',
      indexDec: indexBin ? parseInt(indexBin, 2) : 0,
      offsetDec: parseInt(offsetBin, 2)
    };
  }, [addrSize, cacheSize, blockSize, hexAddress, mappingType]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 • Complete Guide</span>
        <h1>Cache Memory &amp; Address Mapping</h1>
        <p className="leadText">
          Cache memory is a small, ultra-fast static RAM buffer located close to the CPU core, designed to exploit locality of reference and bridge processor-memory speed gaps.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Locality of Reference */}
      <section className="tutorialSection">
        <h2>1. Locality of Reference</h2>
        <p>
          Caches work because of a physical program execution pattern known as the **Principle of Locality**:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Temporal Locality</h3>
            <p>
              If a memory address is accessed, it is highly likely to be accessed again in the near future.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> Loop counters, local function variables, and accumulator registries inside execution loops.
            </p>
          </div>

          <div className="panelCard">
            <h3>Spatial Locality</h3>
            <p>
              If a memory address is accessed, adjacent memory locations are highly likely to be accessed soon.
            </p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              💡 <strong>Example:</strong> Sequential instruction executions and linear traversals of array storage slots in RAM blocks.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Cache Calculator */}
      <section className="tutorialSection">
        <h2>2. Interactive Cache Address Mapping Simulator</h2>
        <p>
          Configure physical/cache variables and enter a physical hexadecimal memory address to calculate the bitfield splits required by the CPU\'s cache controller.
        </p>

        <div className="dualPanel">
          {/* Inputs */}
          <div className="panelCard">
            <h3>Cache Configuration</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="plannerField">
                <span>Address Size (Bits)</span>
                <select value={addrSize} onChange={(e) => setAddrSize(parseInt(e.target.value))}>
                  <option value="16">16 bits (64 KB space)</option>
                  <option value="24">24 bits (16 MB space)</option>
                  <option value="32">32 bits (4 GB space)</option>
                </select>
              </label>

              <label className="plannerField">
                <span>Cache Memory Size (Bytes)</span>
                <select value={cacheSize} onChange={(e) => setCacheSize(parseInt(e.target.value))}>
                  <option value="1024">1 KB</option>
                  <option value="2048">2 KB</option>
                  <option value="4096">4 KB (4096 B)</option>
                  <option value="8192">8 KB</option>
                </select>
              </label>

              <label className="plannerField">
                <span>Block/Line Size (Bytes)</span>
                <select value={blockSize} onChange={(e) => setBlockSize(parseInt(e.target.value))}>
                  <option value="16">16 B</option>
                  <option value="32">32 B</option>
                  <option value="64">64 B</option>
                </select>
              </label>

              <label className="plannerField">
                <span>Target Memory Address (Hex)</span>
                <input type="text" value={hexAddress} onChange={(e) => setHexAddress(e.target.value)} />
              </label>
            </div>
          </div>

          {/* Selector & Calculations Output */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3>Mapping Selection</h3>
            
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '8px' }}>
              {['Direct', '2-Way', '4-Way', 'Fully-Assoc'].map(t => (
                <button
                  key={t}
                  className="learningBackButton"
                  style={{ 
                    padding: '4px 8px', 
                    fontSize: '11px', 
                    background: mappingType === t ? '#fbbf24' : 'white', 
                    color: '#1e293b', 
                    fontWeight: 'bold',
                    borderColor: '#cbd5e1'
                  }}
                  onClick={() => setMappingType(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <hr style={{ border: '0', borderTop: '1px dashed #334155', margin: '4px 0' }} />

            {cacheCalculations.error ? (
              <div style={{ padding: '8px', color: '#fca5a5', fontFamily: 'monospace' }}>
                <strong>[ERROR]:</strong> {cacheCalculations.message}
              </div>
            ) : (
              <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'monospace' }}>
                <div><strong>[Total Lines]:</strong> {cacheCalculations.totalLines} lines</div>
                <div><strong>[Bit Splits]:</strong> Tag: {cacheCalculations.tagBits} | {mappingType.includes('Assoc') ? '' : 'Index: ' + cacheCalculations.indexBits} | Offset: {cacheCalculations.offsetBits}</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Binary Address]:</strong> <br />
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>{cacheCalculations.binAddress}</span>
                </div>
                <div><strong>[Tag Field]:</strong> {cacheCalculations.tagBin || 'N/A'} (0x{cacheCalculations.tagHex})</div>
                {cacheCalculations.indexBin && (
                  <div><strong>[Index Field]:</strong> {cacheCalculations.indexBin} (Dec: {cacheCalculations.indexDec})</div>
                )}
                <div><strong>[Word Offset]:</strong> {cacheCalculations.offsetBin} (Dec: {cacheCalculations.offsetDec})</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Cache Writes */}
      <section className="tutorialSection">
        <h2>3. Cache Write Policies</h2>
        <p>
          When the CPU modifies data inside the cache line, it must synchronize these updates back to main RAM:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Write-Through Policy</h3>
            <p>
              Data is written to **both the cache line and main memory RAM simultaneously**.
            </p>
            <ul>
              <li><strong>Pros:</strong> High consistency. Main memory always holds the newest data blocks.</li>
              <li><strong>Cons:</strong> Slower speeds. Every write triggers physical RAM write delays, bottlenecking pipelines.</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Write-Back Policy</h3>
            <p>
              Data is written **only to the cache line**. Main memory is updated only when the cache line is evicted.
            </p>
            <ul>
              <li><strong>Dirty Bit:</strong> Each cache line has a **Dirty Bit**. If modified, this bit is set to `1`. Upon eviction, if `dirty == 1`, the block is written back to RAM.</li>
              <li><strong>Pros:</strong> High performance. Eliminates redundant memory write overheads.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>For a physical memory of size `16 MB (24 bits)`, cache of `64 KB`, and block size of `32 B`, calculate the Tag, Index, and Offset bits under Direct, 4-Way Set-Associative, and Fully-Associative mapping.</li>
          <li>Explain the role of the "Dirty Bit" in a Write-Back cache memory scheme. What happens during cache block eviction?</li>
          <li>Contrast Temporal and Spatial Locality of Reference. Explain why executing nested matrix loops in a row-major format maximizes spatial cache hits compared to column-major.</li>
        </ol>
      </section>
    </div>
  );
}
