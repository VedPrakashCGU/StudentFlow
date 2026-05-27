
export default function JavaScriptOperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>JavaScript Operators &amp; Equality</h1>
        <p className="leadText">Master expressions and logic in modern JavaScript. Learn arithmetic, assignment, strict triple-equals === vs loose double-equals == equality, and nullish coalescing default parameters.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Categories */}
      <section className="tutorialSection">
        <h2>1. Operator Classification Matrix</h2>
        <p>JavaScript supports standard operational categories to calculate values and make logical decisions:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Symbols</th>
              <th>Description &amp; Behavior</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Arithmetic</strong></td>
              <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>**</code></td>
              <td>Basic mathematical calculations. <code>**</code> represents exponentiation (powers).</td>
              <td><code>let power = 2 ** 3; // 8</code></td>
            </tr>
            <tr>
              <td><strong>Relational</strong></td>
              <td><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td>Compares values, returning a boolean. Strings are compared alphabetically.</td>
              <td><code>let check = (10 &gt;= 5); // true</code></td>
            </tr>
            <tr>
              <td><strong>Assignment</strong></td>
              <td><code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code></td>
              <td>Evaluates right-hand calculations and stores them inside left-hand scopes.</td>
              <td><code>x += 10; // x = x + 10</code></td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>&&</code>, <code>||</code>, <code>!</code></td>
              <td>Boolean checks. AND (<code>&&</code>), OR (<code>||</code>), NOT (<code>!</code>).</td>
              <td><code>let ok = (x &gt; 5 && !flag);</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Strict vs Loose */}
      <section className="tutorialSection">
        <h2>2. Strict Equality (===) vs Loose Equality (==)</h2>
        <p>This is a foundational concept. JavaScript has two equality operators with entirely different matching behaviors:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Loose Equality (==)</h3>
            <span className="conceptBadge">Coercion Active</span>
            <p>Compares two values for equality **after implicitly coercing their types** to match if they differ.</p>
            <pre><code className="language-javascript">{`console.log(5 == "5");       // true
console.log(1 == true);      // true
console.log(null == undefined); // true`}</code></pre>
            <p><strong>Quirk:</strong> Since types are coerced automatically, <code>5 == "5"</code> returns <code>true</code>. Prone to unexpected bugs!</p>
          </div>

          <div className="panelCard">
            <h3>Strict Equality (===)</h3>
            <span className="conceptBadge">Best Practice</span>
            <p>Compares both the **Value** and the **Data Type** for identity. No type coercion occurs.</p>
            <pre><code className="language-javascript">{`console.log(5 === "5");       // false
console.log(1 === true);      // false
console.log(null === undefined); // false`}</code></pre>
            <p><strong>Security:</strong> Since types must match, <code>5 === "5"</code> returns <code>false</code>. Safe, predictable, and standard industry best practice.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Nullish Coalescing */}
      <section className="tutorialSection">
        <h2>3. Nullish Coalescing (??) vs Logical OR (||)</h2>
        <p>A common programming pattern is assigning a fallback default value to a variable if its primary source is missing. In JavaScript, there are two operators for this, but they differ significantly in their evaluation of "falsy" values:</p>

        <div className="infoBox warning">
          <h4>Logical OR (<code>||</code>) vs Nullish Coalescing (<code>??</code>)</h4>
          <ul>
            <li><strong>Logical OR (<code>||</code>)</strong>: Returns the right-hand operand if the left-hand operand is **any Falsy value** (empty string <code>""</code>, number <code>0</code>, boolean <code>false</code>, <code>null</code>, <code>undefined</code>, or <code>NaN</code>).</li>
            <li><strong>Nullish Coalescing (<code>??</code>)</strong>: Returns the right-hand operand **ONLY** if the left-hand operand is **Nullish** (exactly <code>null</code> or <code>undefined</code>).</li>
          </ul>
        </div>

        <h3>Why this matters: Safe Zero Default Bug</h3>
        <p>Consider reading a user count setting where a value of <code>0</code> is completely valid:</p>
        <pre><code className="language-javascript">{`let userCount = 0; // Valid user setting

// 1. Logical OR Fallback (Triggers Bug!):
let count1 = userCount || 10; 
System.out.println(count1); // Outputs: 10!
// Why: 0 is falsy, so it gets overridden by the default 10!

// 2. Nullish Coalescing Fallback (Correct!):
let count2 = userCount ?? 10;
System.out.println(count2); // Outputs: 0!
// Why: 0 is not null or undefined, so it is correctly preserved!`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact boolean outputs of the following expressions:
            <pre><code>{`let x = false;
let y = "";
let a = (x ?? true);
let b = (x || true);
let c = (y ?? "default");
let d = (y || "default");
console.log(a, b, c, d);`}</code></pre>
          </li>
          <li>Explain why `[] == false` evaluates to `true` under loose equality, but `[] === false` evaluates to `false`.</li>
          <li>Write a script representing a profile loader. Declare a constant variable <code>customTheme</code> set to an empty string <code>""</code>. Resolve the final theme using both <code>||</code> and <code>??</code> fallbacks to <code>"dark"</code>, display the resolved variables, and explain why their outputs differ.</li>
        </ol>
      </section>
    </div>
  );
}
