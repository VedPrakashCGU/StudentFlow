
export default function JavaScriptDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>JavaScript Data Types &amp; Dynamic Coercion</h1>
        <p className="leadText">Dive into modern data representation in JavaScript. Learn the 7 primitive types, memory allocations, object references, the legendary null-type engine bug, and type coercion math rules.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Primitive vs Reference */}
      <section className="tutorialSection">
        <h2>1. Primitives (Stack) vs Reference (Heap)</h2>
        <p>JavaScript organizes memory data into two distinct categories: **Primitives** (immutable raw values stored on the Stack) and **Reference Objects** (mutable nodes allocated on the Heap).</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Primitive Types</th>
              <th>Reference Objects</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Memory Area</strong></td>
              <td>Allocated on the **Stack** (high-speed access).</td>
              <td>Memory reference is on the stack; actual data lies in the **Heap**.</td>
            </tr>
            <tr>
              <td><strong>Mutability</strong></td>
              <td>**Immutable**. The value itself cannot change; re-assignment assigns a new value to stack.</td>
              <td>**Mutable**. Properties and items can be added, updated, or deleted dynamically.</td>
            </tr>
            <tr>
              <td><strong>Comparison</strong></td>
              <td>Compared **by Value** (checks if raw values are equal).</td>
              <td>Compared **by Reference** (checks if they share the same physical Heap memory address).</td>
            </tr>
            <tr>
              <td><strong>Examples</strong></td>
              <td>Number, String, Boolean, Null, Undefined, Symbol, BigInt.</td>
              <td>Object literals <code>&#123;&#125;</code>, Arrays <code>[]</code>, Functions.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Primitives in Detail */}
      <section className="tutorialSection">
        <h2>2. The 7 Modern Primitive Types</h2>
        <p>JavaScript supports exactly **7 built-in primitives**:</p>

        <ul>
          <li><strong>Number:</strong> Unlike other languages (which split integers and decimals), JavaScript has a single <code>Number</code> type. It represents all numbers as 64-bit double-precision floats (IEEE 754 standard).
            <pre><code className="language-javascript">{`let x = 42;    // Integer
let y = 3.14;  // Decimal float`}</code></pre>
          </li>
          <li><strong>BigInt:</strong> Introduced to handle large integer numbers beyond the safe limit of standard float representation (<code>Number.MAX_SAFE_INTEGER</code>). Created by appending an <strong><code>n</code></strong> to integer literals.
            <pre><code className="language-javascript">const bigNum = 9007199254740991n; // BigInt</code></pre>
          </li>
          <li><strong>String:</strong> Sequences of Unicode characters. Immutable.</li>
          <li><strong>Boolean:</strong> Logical flags: <code>true</code> or <code>false</code>.</li>
          <li><strong>Undefined:</strong> Automatically assigned to variables that have been declared but not initialized. Represents the absolute absence of a defined value.</li>
          <li><strong>Null:</strong> Represents the intentional, purposeful absence of any object reference value.
            <div className="infoBox warning">
              <h4>⚠️ The Historical Typeof Null Bug</h4>
              <p>Evaluating <code>typeof null</code> returns <code>"object"</code>. This is a famous, legacy bug from the very first JavaScript implementation in 1995. The type tag for objects was represented by 0, and null was represented as a NULL pointer (value 0). Consequently, `typeof null` was mistakenly resolved as an object. It was never fixed to avoid breaking millions of legacy web pages!</p>
            </div>
          </li>
          <li><strong>Symbol:</strong> Unique, unalterable identifiers typically used to attach private, collision-free keys to Object properties.</li>
        </ul>
      </section>

      {/* Section 3: Dynamic Type Coercion */}
      <section className="tutorialSection">
        <h2>3. Dynamic Type Coercion Rules</h2>
        <p>Because JavaScript is weakly-typed, it performs **Implicit Type Coercion**—automatically converting data types on the fly during mathematical and logical operations.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Addition (+) Coercion</h3>
            <p><strong>Rule:</strong> The addition operator prefers **String Concatenation**. If either operand is a string, the engine coerces the other value to a string and appends them!</p>
            <pre><code className="language-javascript">{`console.log(5 + "5");   // Outputs: "55" (string)
console.log("5" + true);  // Outputs: "5true" (string)
console.log(1 + 2 + "3"); // Outputs: "33" (3 + "3")`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Subtraction (-) and Others</h3>
            <p><strong>Rule:</strong> Subtraction, Multiplication, and Division prefer **Numeric Evaluation**. The engine coerces non-numeric values to standard numbers.</p>
            <pre><code className="language-javascript">{`console.log(5 - "2");   // Outputs: 3 (numeric)
console.log("10" * "2"); // Outputs: 20 (numeric)
console.log("5" - "x");  // Outputs: NaN (Not a Number)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs and resulting types of the following expressions:
            <pre><code>{`let a = "100" - 10;
let b = "100" + 10;
let c = 5 + null;
let d = 5 + undefined;
console.log(a, b, c, d);`}</code></pre>
          </li>
          <li>Explain why two identical-looking objects `let obj1 = {}; let obj2 = {};` return `false` when compared as `obj1 == obj2`.</li>
          <li>Write a script that creates a <code>BigInt</code> using <code>12345678901234567890n</code>, adds it to another BigInt, and displays the sum. Explain why trying to add this to a regular standard Number type (e.g. <code>10</code>) triggers a TypeError, and how to fix it.</li>
        </ol>
      </section>
    </div>
  );
}
