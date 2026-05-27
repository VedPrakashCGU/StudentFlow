import React, { useState, useMemo } from 'react';

export default function CoaIntro() {
  const [decInput, setDecInput] = useState('-12.75');

  const ieeeDetails = useMemo(() => {
    const val = parseFloat(decInput);
    if (isNaN(val)) {
      return { error: true, message: 'Invalid decimal number format.' };
    }

    // Exploit native browser buffers to get perfect IEEE 754 representation
    const f32 = new Float32Array(1);
    f32[0] = val;
    const u32 = new Uint32Array(f32.buffer);
    const bin = u32[0].toString(2).padStart(32, '0');

    const sign = bin[0];
    const expBin = bin.slice(1, 9);
    const expDec = parseInt(expBin, 2);
    const mantissa = bin.slice(9);
    const hex = u32[0].toString(16).toUpperCase().padStart(8, '0');

    // Calculate real scientific notation parameters
    const bias = 127;
    const realExp = expDec - bias;

    return {
      error: false,
      dec: val,
      sign,
      expBin,
      expDec,
      realExp,
      mantissa,
      hex,
      bin
    };
  }, [decInput]);

  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 • Complete Guide</span>
        <h1>Data Representation &amp; Floating-Point Standards</h1>
        <p className="leadText">
          Computer Organization and Architecture (COA) governs the physical implementation of CPU datapath buses, register mappings, and memory pipelines. Learn mathematical fixed-point and IEEE floating-point representations.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Number Complements */}
      <section className="tutorialSection">
        <h2>1. Fixed-Point Signed Integer Formats</h2>
        <p>
          Physical logic gates represent numbers inside registers using binary bits. To represent negative integers, modern processors use three standard representations:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Sign-Magnitude &amp; 1\'s Complement</h3>
            <p>
              <strong>Sign-Magnitude:</strong> The MSB (Most Significant Bit) represents sign (`0` for +, `1` for -). Remaining bits store the magnitude. <br />
              <strong>1\'s Complement:</strong> Flip every bit to represent negative. <br />
              <strong>The Duplicate Zero:</strong> Both formats suffer from a major design flaw: possessing **two distinct binary values for zero** (e.g. `+0` and `-0`), complicating ALU hardware arithmetic.
            </p>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>2\'s Complement Representation</h3>
            <p>
              The industry-standard representation. Negative numbers are represented by adding `1` to their 1\'s complement.
            </p>
            <ul>
              <li><strong>Formula:</strong> <code>2\'s Complement = 1\'s Complement + 1</code>.</li>
              <li><strong>Unique Zero:</strong> Possesses only a **single unique zero** representation (`00000000`).</li>
              <li><strong>ALU Optimization:</strong> Allows subtraction to be executed using standard integer addition hardware, eliminating the need for dedicated subtraction logic gates.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: IEEE 754 Converter */}
      <section className="tutorialSection">
        <h2>2. Interactive IEEE 754 Floating-Point Converter</h2>
        <p>
          Computers represent real fractional numbers (like `3.14` or `-12.75`) in binary using the **IEEE 754 Single-Precision Standard**. Input a decimal value below to instantly analyze its binary sign, biased exponent, fraction bits, and final hexadecimal word.
        </p>

        <div className="dualPanel">
          {/* Input */}
          <div className="panelCard">
            <h3>Decimal Float Register</h3>
            <label className="plannerField">
              <span>Decimal Float Value</span>
              <input 
                type="text" 
                value={decInput} 
                onChange={(e) => setDecInput(e.target.value)} 
                placeholder="-12.75" 
              />
            </label>
          </div>

          {/* Output */}
          <div className="panelCard" style={{ background: '#0f172a', color: '#cbd5e1', justifyContent: 'center' }}>
            <h3 style={{ color: 'white' }}>IEEE 754 Bit Translation</h3>
            
            {ieeeDetails.error ? (
              <div style={{ padding: '8px', color: '#fca5a5', fontFamily: 'monospace' }}>
                <strong>[ERROR DETECTED]:</strong> <br />
                {ieeeDetails.message}
              </div>
            ) : (
              <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'monospace' }}>
                <div><strong>[Sign Bit (s)]:</strong> <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{ieeeDetails.sign}</span> ({ieeeDetails.dec < 0 ? 'Negative' : 'Positive'})</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Biased Exponent (e)]:</strong> <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{ieeeDetails.expBin}</span> (Base-10: {ieeeDetails.expDec})</div>
                <div style={{ color: '#64748b' }}>➜ Formula: exponent {ieeeDetails.realExp} + bias 127 = {ieeeDetails.expDec}</div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[Normalized Mantissa (m)]:</strong> <br />
                  <span style={{ color: '#38bdf8' }}>{ieeeDetails.mantissa}</span>
                </div>
                <hr style={{ border: '0', borderTop: '1px dashed #334155' }} />
                <div><strong>[32-bit Binary Word]:</strong> <br />
                  <span style={{ fontSize: '11px', color: '#cbd5e1' }}>{ieeeDetails.sign} | {ieeeDetails.expBin} | {ieeeDetails.mantissa}</span>
                </div>
                <div><strong>[Hexadecimal Word]:</strong> <span style={{ color: '#34d399', fontWeight: 'bold', fontSize: '16px' }}>0x{ieeeDetails.hex}</span></div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>State the range of an N-bit signed integer represented using Sign-Magnitude, 1\'s Complement, and 2\'s Complement formats.</li>
          <li>For the decimal value `-0.75`, manually calculate the 32-bit single-precision IEEE 754 binary representation.</li>
          <li>Explain why modern CPUs prefer 2\'s complement arithmetic over all other fixed-point signed representations.</li>
        </ol>
      </section>
    </div>
  );
}
