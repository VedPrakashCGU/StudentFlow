
export default function GoDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>Go Data Types &amp; Strict Casting</h1>
        <p className="leadText">Dive deep into Go's strongly-typed memory structures. Learn standard integer and floating sizes, master Unicode runes and raw bytes, and understand why Go enforces a zero-implicit-casting compilation rule.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Built-in Numeric Types */}
      <section className="tutorialSection">
        <h2>1. Numeric &amp; Boolean Primitives</h2>
        <p>Go provides an explicit set of numeric data types, categorized by size and sign, to allow fine-grained memory footprints tuning:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Integers (Signed &amp; Unsigned)</h3>
            <ul>
              <li><strong>Signed:</strong> <code>int8</code> (1B), <code>int16</code> (2B), <code>int32</code> (4B), <code>int64</code> (8B).</li>
              <li><strong>Unsigned:</strong> <code>uint8</code>, <code>uint16</code>, <code>uint32</code>, <code>uint64</code>.</li>
              <li><strong>Platform-dependent:</strong> <code>int</code> and <code>uint</code> are automatically size-matched to your system architecture (32-bit or 64-bit).</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Floats &amp; Complexes</h3>
            <ul>
              <li><strong>Floats:</strong> <code>float32</code> (single precision) and <code>float64</code> (double precision, default).</li>
              <li><strong>Complex Numbers:</strong> Native math helpers <code>complex64</code> and <code>complex128</code> for mathematical graphing.</li>
            </ul>
          </div>
        </div>

        <h3>Booleans &amp; Native Truth</h3>
        <p>Boolean variables are declared using the <code>bool</code> keyword and accept only literal values <code>true</code> or <code>false</code>. **Unlike C or C++, Go booleans do not represent integers (0/1) under the hood**, and there are no implicit truth transformations on numbers!</p>
      </section>

      {/* Section 2: Runes & Bytes */}
      <section className="tutorialSection">
        <h2>2. Special Types: Runes and Bytes</h2>
        <p>Go was built from the ground up to natively support global Unicode characters. To handle text characters and binary streaming, Go uses two specialized primitive aliases:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Byte (alias for `uint8`)</strong>
            <p>Represents a single raw 8-bit ASCII character or dynamic binary chunk stream. Declared using single quotes for ASCII literals:</p>
            <pre><code className="language-go">{`var rRaw byte = 'A' // Value is 65 (uint8)`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>Rune (alias for `int32`)</strong>
            <p>Represents a single **Unicode Code Point**. Since UTF-8 characters can occupy up to 4 bytes in memory, Go uses 32-bit signed integers to represent any global character (like emojis, Kanji, or Cyrillic):</p>
            <pre><code className="language-go">{`var letter rune = '⌘' // Value is 8984 (int32)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Absolute Lack of Implicit Casting */}
      <section className="tutorialSection">
        <h2>3. Strict Casting: Zero Implicit Conversions</h2>
        <p>To avoid dangerous overflow bugs, silent division truncations, and floating-point errors, **Go supports absolutely zero implicit type conversions (casting)**.</p>
        <p>Even if two types are highly compatible (like <code>int</code> and <code>int64</code>, or <code>float32</code> and <code>float64</code>), performing arithmetic operations on them directly will trigger a compile-time failure. You must manually cast variables explicitly:</p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #ef4444' }}>
            <h3>❌ Invalid Compilation Code</h3>
            <p>Comparing or calculating mixed numerical types directly triggers compiler errors:</p>
            <pre><code className="language-go">{`var a int = 10
var b int64 = 20

// Compile Error: type mismatch int and int64
var sum = a + b `}</code></pre>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>✅ Valid Explicit Casting</h3>
            <p>Manually wrapping variables in type cast declarations converts values safely:</p>
            <pre><code className="language-go">{`var a int = 10
var b int64 = 20

// Success! Manual type promotion:
var sum = int64(a) + b`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain what a <code>rune</code> is in Go, why it maps directly to <code>int32</code>, and how it differs from a traditional <code>byte</code>.</li>
          <li>Why does the following function trigger a compiler error, and how would you resolve it?
            <pre><code className="language-go">{`func main() {
    var width float32 = 12.5
    var height float64 = 10.2
    area := width * height
}`}</code></pre>
          </li>
          <li>Write a small Go program that declares a character literal <code>'★'</code> inside a variable, queries its internal decimal code-point integer value, and outputs both its character and numeric values.</li>
        </ol>
      </section>
    </div>
  );
}
