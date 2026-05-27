
export default function JavaScriptVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>JavaScript Variables, Hoisting &amp; Scopes</h1>
        <p className="leadText">Master execution contexts and variable scoping in modern JavaScript. Learn the key differences between var, let, and const, explore scope boundaries, and demystify the Temporal Dead Zone (TDZ).</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Dynamic Typing */}
      <section className="tutorialSection">
        <h2>1. Dynamic Typing Model</h2>
        <p>In JavaScript, variables are not bound to any specific data type. Instead, **values** have types, and a variable can dynamically hold any value type during execution. Types are resolved dynamically at runtime rather than compiled beforehand.</p>
        <pre><code className="language-javascript">{`let data = 100;     // Evaluated as a Number
data = "JavaScript"; // Re-assigned as a String (completely valid!)
data = true;         // Re-assigned as a Boolean (completely valid!)`}</code></pre>
      </section>

      {/* Section 2: var vs let vs const */}
      <section className="tutorialSection">
        <h2>2. Var vs Let vs Const</h2>
        <p>Before ES6 (2015), the <code>var</code> keyword was the only declaration option. ES6 introduced <code>let</code> and <code>const</code> to establish block scoping safety. These keywords have entirely different behaviors:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th><code>var</code> (ES5 Legacy)</th>
              <th><code>let</code> (ES6 Modern)</th>
              <th><code>const</code> (ES6 Modern)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Scoping Scope</strong></td>
              <td>**Function-scoped** (ignores loop or conditional block bounds).</td>
              <td>**Block-scoped** (limited strictly inside nearest curly braces <code>&#123;&#125;</code>).</td>
              <td>**Block-scoped** (limited strictly inside nearest curly braces <code>&#123;&#125;</code>).</td>
            </tr>
            <tr>
              <td><strong>Re-declaration?</strong></td>
              <td>✅ **Yes**. Re-declaring same variable is ignored silently.</td>
              <td>❌ **No**. Triggers immediate <code>SyntaxError</code> in current scope.</td>
              <td>❌ **No**. Triggers immediate <code>SyntaxError</code> in current scope.</td>
            </tr>
            <tr>
              <td><strong>Re-assignment?</strong></td>
              <td>✅ **Yes** (values can update freely).</td>
              <td>✅ **Yes** (values can update freely).</td>
              <td>❌ **No**. Triggers immediate <code>TypeError</code> at runtime.</td>
            </tr>
            <tr>
              <td><strong>Hoisting Behavior</strong></td>
              <td>Hoisted to top of scope and initialized with <code>undefined</code>.</td>
              <td>Hoisted to top of block, but remains uninitialized in the **TDZ**.</td>
              <td>Hoisted to top of block, but remains uninitialized in the **TDZ**.</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>💡 Const is NOT physically Immutable</h4>
          <p>The <code>const</code> keyword prevents **re-assignment of the variable binding pointer**. It does NOT prevent internal mutations of complex objects or arrays residing at that address!</p>
          <pre><code className="language-javascript">{`const user = { name: "Alice", age: 20 };
// user = { name: "Bob" }; // ERROR! TypeError: Assignment to constant variable.

user.age = 21; // OK! Internal properties mutate successfully.

const scores = [90, 85];
scores.push(95); // OK! The array is mutated, but reference remains identical.`}</code></pre>
        </div>
      </section>

      {/* Section 3: Scoping Rules */}
      <section className="tutorialSection">
        <h2>3. Scopes: Global vs Function vs Block</h2>
        <p>A variable's scope determines its visibility boundary inside executing files:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Block Scope (let / const)</h3>
            <p>Any variable declared with <code>let</code> or <code>const</code> inside curly braces <code>&#123;...&#125;</code> is locked inside that block, invisible to the outside.</p>
            <pre><code className="language-javascript">{`if (true) {
    let blockVal = 10;
}
// console.log(blockVal); // ReferenceError!`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>2. Function Scope (var)</h3>
            <p>Variables declared with <code>var</code> ignore block boundaries like loops or if-clauses, and are visible anywhere inside the containing function.</p>
            <pre><code className="language-javascript">{`if (true) {
    var funcVal = 10;
}
console.log(funcVal); // Outputs: 10`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Hoisting and TDZ */}
      <section className="tutorialSection">
        <h2>4. Hoisting &amp; The Temporal Dead Zone (TDZ)</h2>
        <p>During compilation, the JavaScript engine moves all variable declarations to the top of their containing scope. This process is called **Hoisting**.</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. var Hoisting (Initialized)</strong>
            <pre><code className="language-javascript">{`console.log(score); // Outputs: undefined
var score = 100;`}</code></pre>
            <p><strong>Under the hood:</strong> The engine hoists <code>var score;</code> to the top, allocating memory and initializing it as <code>undefined</code>. The actual value <code>100</code> is assigned only on line 2.</p>
          </div>

          <div className="consoleBlock">
            <strong>2. let/const Hoisting (TDZ)</strong>
            <pre><code className="language-javascript">{`console.log(age); // ERROR!
let age = 25;`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              ReferenceError: Cannot access 'age' before initialization
            </div>
            <p><strong>Under the hood:</strong> <code>let age;</code> is hoisted to memory, but the engine **forbids reads or writes** until its declaration line is evaluated. This safe zone is called the **Temporal Dead Zone (TDZ)**.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed outputs of this code block, and explain the scoping behavior of <code>x</code> and <code>y</code>:
            <pre><code>{`function testScope() {
    var x = 1;
    let y = 2;
    if (true) {
        var x = 10;
        let y = 20;
        console.log(x, y);
    }
    console.log(x, y);
}
testScope();`}</code></pre>
          </li>
          <li>Analyze this script and explain why it throws a ReferenceError, tracing the boundaries of its TDZ:
            <pre><code>{`let score = 90;
function logScore() {
    console.log(score);
    let score = 99;
}
logScore();`}</code></pre>
          </li>
          <li>Write a script that creates a <code>const</code> array representing your target subject titles. Attempt to push a new subject into the array, and then try re-assigning the array to a new array literal. Display and explain which operation succeeds and which fails.</li>
        </ol>
      </section>
    </div>
  );
}
