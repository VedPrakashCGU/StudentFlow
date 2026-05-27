
export default function JavaOperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>Java Operators &amp; Evaluation Priority</h1>
        <p className="leadText">Master mathematical expressions and logical decisions in Java. Learn operator categories, integer division quirks, short-circuit logical evaluations, precedence matrices, and object equality differences.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Operator Matrix */}
      <section className="tutorialSection">
        <h2>1. Operator Classification Matrix</h2>
        <p>Operators are special symbols used to perform operations on variables and values. Java groups them into several categories based on function:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Operator Category</th>
              <th>Symbols</th>
              <th>Description &amp; Behavior</th>
              <th>Code Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Arithmetic</strong></td>
              <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>++</code>, <code>--</code></td>
              <td>Basic mathematical calculations. <code>++</code> and <code>--</code> increment/decrement values by 1.</td>
              <td><code>int sum = 10 + 5;</code></td>
            </tr>
            <tr>
              <td><strong>Relational</strong></td>
              <td><code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td>Compares two values. Always returns a <code>boolean</code> (true/false).</td>
              <td><code>boolean check = (10 &gt; 5);</code></td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>&&</code>, <code>||</code>, <code>!</code></td>
              <td>Performs boolean logic. AND (<code>&&</code>), OR (<code>||</code>), NOT (<code>!</code>).</td>
              <td><code>boolean ok = (a &gt; 5 && b &lt; 10);</code></td>
            </tr>
            <tr>
              <td><strong>Assignment</strong></td>
              <td><code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code></td>
              <td>Assigns right-hand values to left-hand variables. Supports compounding.</td>
              <td><code>x += 5; // x = x + 5;</code></td>
            </tr>
            <tr>
              <td><strong>Type Comparison</strong></td>
              <td><code>instanceof</code></td>
              <td>Checks if an object reference is an instance of a specific class type.</td>
              <td><code>boolean isStr = (obj instanceof String);</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Integer Division Quirks */}
      <section className="tutorialSection">
        <h2>2. Division Mechanics: Integer vs Float</h2>
        <p>In Java, dividing two integers always produces another **Integer**. Any decimal or fractional parts are silently truncated (not rounded!).</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Integer Division</h3>
            <pre><code className="language-java">{`int a = 5;
int b = 2;
int result = a / b;

System.out.println(result); // Outputs: 2`}</code></pre>
            <p><strong>Quirk:</strong> Since both operands are integers, <code>5 / 2</code> drops the decimal remainder <code>.5</code> and yields exactly <code>2</code>.</p>
          </div>

          <div className="panelCard">
            <h3>Floating-Point Division</h3>
            <pre><code className="language-java">{`double a = 5.0; // or float
int b = 2;
double result = a / b;

System.out.println(result); // Outputs: 2.5`}</code></pre>
            <p><strong>Solution:</strong> To obtain a decimal remainder, at least one operand must be a decimal type (double/float) or be explicitly cast: <code>(double) 5 / 2</code>.</p>
          </div>
        </div>

        <h3>The Modulo (%) Operator</h3>
        <p>The modulo operator returns the **remainder** of division. Unlike some languages (e.g. C) where modulo only works on integers, Java allows modulo on **both integers and floating-point values**:</p>
        <pre><code className="language-java">{`System.out.println(5 % 2);   // Outputs: 1 (2 goes into 5 twice, remainder 1)
System.out.println(5.5 % 2); // Outputs: 1.5`}</code></pre>
      </section>

      {/* Section 3: Short-Circuit Logic */}
      <section className="tutorialSection">
        <h2>3. Short-Circuit Logical Operators</h2>
        <p>Java supports two types of AND and OR evaluations: short-circuit double operators (<code>&&</code>, <code>||</code>) and bitwise single operators (<code>&amp;</code>, <code>|</code>) used on booleans.</p>

        <div className="infoBox warning">
          <h4>Double Symbol (Short-Circuit) vs Single Symbol (Full Evaluation)</h4>
          <ul>
            <li><strong>AND (<code>&&</code>)</strong>: If the left-hand expression evaluates to <code>false</code>, the right-hand side **is skipped completely** because the total expression is guaranteed to be false.</li>
            <li><strong>OR (<code>||</code>)</strong>: If the left-hand expression evaluates to <code>true</code>, the right-hand side **is skipped completely** because the total expression is guaranteed to be true.</li>
            <li><strong>Bitwise AND/OR (<code>&amp;</code>, <code>|</code>)</strong>: Always evaluates **both sides**, regardless of the left-hand output.</li>
          </ul>
        </div>

        <h3>Why this matters: Safe Null Checks</h3>
        <p>Using double symbols prevents runtime pointer crashes by placing safety guards on the left:</p>
        <pre><code className="language-java">{`String text = null;

// Safe Short-Circuit evaluation:
if (text != null && text.length() > 5) {
    System.out.println("Valid Text"); 
} // OK! Evaluates left to false, skips right length call, avoiding crash.

// Dangerous Bitwise evaluation:
if (text != null & text.length() > 5) {
    System.out.println("Valid Text");
} // CRASHES! Evaluates right-hand length call on null, throwing NullPointerException.`}</code></pre>
      </section>

      {/* Section 4: Object Equality */}
      <section className="tutorialSection">
        <h2>4. Double Equals (==) vs content equals()</h2>
        <p>Understanding equality is crucial in Java. <code>==</code> and <code>.equals()</code> have entirely different meanings when applied to reference objects.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Memory Address Comparison (==)</h3>
            <p>For primitives, <code>==</code> compares values. But for reference objects (like Strings or Arrays), <code>==</code> compares **Reference Address Identity** (checks if they point to the exact same block in memory).</p>
            <pre><code className="language-java">{`String s1 = new String("hello");
String s2 = new String("hello");

System.out.println(s1 == s2); // Outputs: false`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Content Value Comparison (.equals)</h3>
            <p>To compare the **actual semantic values/characters** inside objects, you must call the <code>.equals()</code> method defined on the class.</p>
            <pre><code className="language-java">{`String s1 = new String("hello");
String s2 = new String("hello");

System.out.println(s1.equals(s2)); // Outputs: true`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 5: Precedence */}
      <section className="tutorialSection">
        <h2>5. Operator Precedence Hierarchy</h2>
        <p>When multiple operators exist inside an expression, Java resolves them in a strict order of priority:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Priority Level</th>
              <th>Operator Symbols</th>
              <th>Description</th>
              <th>Associativity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 (Highest)</td>
              <td><code>()</code>, <code>[]</code>, <code>.</code></td>
              <td>Parentheses, Array access, Member selection</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>2</td>
              <td><code>++</code>, <code>--</code>, <code>+</code>, <code>-</code>, <code>!</code></td>
              <td>Unary prefix operators, Logical negation</td>
              <td>Right to Left</td>
            </tr>
            <tr>
              <td>3</td>
              <td><code>*</code>, <code>/</code>, <code>%</code></td>
              <td>Multiplication, Division, Modulo</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>4</td>
              <td><code>+</code>, <code>-</code></td>
              <td>Addition, Subtraction</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>5</td>
              <td><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, <code>instanceof</code></td>
              <td>Comparison operators, Type validation</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>6</td>
              <td><code>==</code>, <code>!=</code></td>
              <td>Equality validations</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>7</td>
              <td><code>&&</code></td>
              <td>Logical AND short-circuit</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>8</td>
              <td><code>||</code></td>
              <td>Logical OR short-circuit</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>9 (Lowest)</td>
              <td><code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code></td>
              <td>Assignment operations</td>
              <td>Right to Left</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact boolean outputs of the following expressions:
            <pre><code>{`int x = 10;
int y = 3;
boolean result1 = (x / y == 3);
boolean result2 = ((double) x / y == 3.3333333333333335);
System.out.println(result1 + " " + result2);`}</code></pre>
          </li>
          <li>Trace the output of this code snippet:
            <pre><code>{`int count = 5;
boolean flag = false;
if (flag && (++count > 5)) {
    System.out.println("Success");
}
System.out.println("Count: " + count);`}</code></pre>
          </li>
          <li>Write a class <code>StringComparator</code> that prompts the user to enter a word, saves it in a variable, then declares another variable set to the literal <code>"Java"</code>. Compare them using both <code>==</code> and <code>equals()</code>, display the results, and explain why they differ.</li>
        </ol>
      </section>
    </div>
  );
}
