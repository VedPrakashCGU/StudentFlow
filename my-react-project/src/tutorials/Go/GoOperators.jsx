
export default function GoOperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>Go Operators &amp; Statements</h1>
        <p className="leadText">Understand arithmetic, comparison, logical, and bitwise operators in Go. Master the strict language constraint that separates increments from mathematical expressions and protects code from typical side-effect bugs.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Operator Categories */}
      <section className="tutorialSection">
        <h2>1. Standard Operators</h2>
        <p>Go supports standard sets of operators, providing a highly predictable environment for arithmetic calculations and comparisons.</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Arithmetic</strong>
            <p><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, and modulo <code>%</code>.</p>
            <p style={{ fontSize: '11px', color: '#64748b' }}>Note: Division of integers performs truncation automatically: <code>5 / 2 = 2</code>.</p>
          </div>
          
          <div className="highlightCard">
            <strong>Relational</strong>
            <p><code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.</p>
            <p style={{ fontSize: '11px', color: '#64748b' }}>Evaluate directly to literal <code>bool</code> states.</p>
          </div>

          <div className="highlightCard">
            <strong>Logical</strong>
            <p>Logical AND <code>&amp;&amp;</code>, logical OR <code>||</code>, logical NOT <code>!</code>.</p>
            <p style={{ fontSize: '11px', color: '#64748b' }}>Supports short-circuit evaluations automatically.</p>
          </div>
        </div>

        <h3>Go's Unique Bit-Clear Operator (`&^`)</h3>
        <p>In addition to standard bitwise operations (AND <code>&amp;</code>, OR <code>|</code>, XOR <code>^</code>, and shift <code>&lt;&lt;</code> / <code>&gt;&gt;</code>), Go provides a specialized **Bit-Clear** operator (also known as AND-NOT): <strong><code>&amp;^</code></strong>. It clears the bits in its left operand if the corresponding bits in the right operand are set to 1.</p>
        <pre><code className="language-go">{`var x uint8 = 0b1100 // 12
var y uint8 = 0b0101 // 5

var z = x &^ y // z is 0b1000 (8). Clears active bits of y from x!`}</code></pre>
      </section>

      {/* Section 2: Increment constraint */}
      <section className="tutorialSection">
        <h2>2. Crucial Increment &amp; Decrement Restrictions</h2>
        <p>In most language syntaxes (such as C, C++, Java, and JavaScript), incrementing variables (<code>x++</code>) evaluates to an expression value, allowing nested operations like <code>y = x++</code>. **In Go, `x++` and `x--` are Statements, NOT Expressions**.</p>
        <p>Because they are statements, they do not hold or return any evaluation values. This design choice prevents dangerous, hard-to-debug "side-effect" evaluation order bugs common in systems engineering.</p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #ef4444' }}>
            <h3>❌ Compile Errors (Invalid)</h3>
            <p>You cannot assign increments, nor pass them to output printers:</p>
            <pre><code className="language-go">{`x := 5

y := x++ // Error: x++ is a statement!
fmt.Println(x++) // Error: cannot print statements!
++x // Error: prefix increments do not exist!`}</code></pre>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>✅ Correct Go Usage</h3>
            <p>Increments must exist as independent, standalone instruction lines:</p>
            <pre><code className="language-go">{`x := 5

x++ // Safe standalone statement
y := x // Assign value afterwards

fmt.Println(x) // Prints 6`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain why the expression <code>y = x++</code> is a compiler error in Go, but valid in languages like Java or C++. What programming flaws does this check protect against?</li>
          <li>Does Go support prefix increments like <code>++x</code>? Test and explain what happens if you attempt to compile a script containing that declaration.</li>
          <li>Write a short Go program that declares an unsigned 8-bit integer with value <code>0b11110000</code>, applies the bit-clear operator <code>&amp;^</code> using mask <code>0b00111100</code>, and outputs the resulting binary representation.</li>
        </ol>
      </section>
    </div>
  );
}
