
export default function JavaScriptConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>JavaScript Conditions &amp; Truthiness</h1>
        <p className="leadText">Control execution flows and branching statements in JavaScript. Master if/else branching, ternary shorthand, traditional switch matching, truthy vs falsy parameters, and logical short-circuit rendering patterns.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Branches */}
      <section className="tutorialSection">
        <h2>1. If, Else If, Else Branches</h2>
        <p>Branching statements direct code execution paths based on evaluated boolean outcomes. Parentheses <code>()</code> are required around condition headers, and braces <code>&#123;&#125;</code> enclose execution blocks.</p>
        <pre><code className="language-javascript">{`let score = 78;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: F"); // Executes this block
}`}</code></pre>

        <h3>Ternary Shorthand</h3>
        <p>A cleaner inline shortcut for simple conditional value evaluations:</p>
        <pre><code className="language-javascript">{`let age = 20;
const status = (age >= 18) ? "Adult" : "Minor"; // Returns "Adult"`}</code></pre>
      </section>

      {/* Section 2: Truthiness & Falsiness */}
      <section className="tutorialSection">
        <h2>2. Truthy vs Falsy Matrix</h2>
        <p>Unlike languages that require strict boolean conditions, JavaScript automatically coerces non-boolean values to booleans inside conditional headers. Values are classified as either **Truthy** or **Falsy**.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>The 6 Falsy Values</h3>
            <p>There are exactly **6 values** in JavaScript that always coerce to <code>false</code>:</p>
            <ol>
              <li><code>false</code> (boolean literal)</li>
              <li><code>0</code> and <code>-0</code> (numeric zero)</li>
              <li><code>""</code> (empty string literal)</li>
              <li><code>null</code> (intentional absence of value)</li>
              <li><code>undefined</code> (uninitialized state)</li>
              <li><code>NaN</code> (Not a Number calculation output)</li>
            </ol>
          </div>

          <div className="panelCard">
            <h3>Truthy Values (Traps!)</h3>
            <p>**Everything else** evaluates to <code>true</code>! Be careful with these common dynamic traps:</p>
            <ul>
              <li><strong><code>[]</code> (Empty Array)</strong>: Coerces to <strong><code>true</code></strong>! (Major contrast to Python/PHP).</li>
              <li><strong><code>&#123;&#125;</code> (Empty Object)</strong>: Coerces to <strong><code>true</code></strong>!</li>
              <li><strong><code>" "</code> (Space string)</strong>: Coerces to <strong><code>true</code></strong>!</li>
              <li><strong><code>"false"</code> (String text)</strong>: Coerces to <strong><code>true</code></strong>!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Logical Short-Circuiting */}
      <section className="tutorialSection">
        <h2>3. Logical Short-Circuit Branching</h2>
        <p>In JavaScript, logical double operators short-circuit. Rather than returning pure booleans, they actually **return the value of the resolving operand**. This feature is heavily leveraged in React frameworks to render blocks conditionally.</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Branching Shorthand</strong>
            <ul>
              <li><strong>AND Short-Circuit (<code>&&</code>)</strong>: Used to execute a block of code only if a guard condition is true.
                <pre><code className="language-javascript">{`let isLoggedIn = true;
// Renders welcome only if logged in:
isLoggedIn && console.log("Welcome Back!");`}</code></pre>
              </li>
              <li><strong>OR Short-Circuit (<code>||</code>)</strong>: Used to provide default object fallbacks.
                <pre><code className="language-javascript">{`let customUser = null;
let activeUser = customUser || { name: "Guest" }; // Assigns guest object`}</code></pre>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate whether the following conditional code blocks execute, and state what they print:
            <pre><code>{`// Block 1:
if ([]) {
    console.log("Empty arrays are truthy!");
}

// Block 2:
if ("") {
    console.log("Empty strings are truthy!");
}`}</code></pre>
          </li>
          <li>Trace the resolved output value of the following expression:
            <pre><code>{`let userRole = "editor";
let isVerified = false;
let access = (userRole === "admin" || isVerified) && "Full Access";
console.log("Access: " + access);`}</code></pre>
          </li>
          <li>Write a class <code>LeapYearChecker</code>. Declare an integer year variable. A year is a leap year if it is divisible by 4, but not by 100 unless also divisible by 400. Write flat, single-line conditional branches using short-circuits.</li>
        </ol>
      </section>
    </div>
  );
}
