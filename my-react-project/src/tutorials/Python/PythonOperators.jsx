
export default function PythonOperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>Python Operators: Expressions &amp; Operations</h1>
        <p className="leadText">
          Operators are specific symbols and keywords in Python used to perform operations on values and variables. Master arithmetic divisions, identity constraints, logical priorities, and precedence systems essential for building clean coding logic.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Types of Operators */}
      <section className="tutorialSection">
        <h2>1. Categories of Python Operators</h2>
        <p>Python classifies operators into seven primary groups based on the functionality they perform on the operands:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Operator Symbols &amp; Keywords</th>
              <th>Example Syntaxes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Arithmetic</strong></td>
              <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>//</code>, <code>%</code>, <code>**</code></td>
              <td><code>x = 10 // 3</code> (Floor division), <code>y = 2 ** 3</code> (Power)</td>
            </tr>
            <tr>
              <td><strong>Comparison</strong></td>
              <td><code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td><code>x &gt; y</code> (returns <code>True</code> or <code>False</code>)</td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>and</code>, <code>or</code>, <code>not</code></td>
              <td><code>is_valid and not expired</code></td>
            </tr>
            <tr>
              <td><strong>Assignment</strong></td>
              <td><code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code></td>
              <td><code>score += 10</code> (same as <code>score = score + 10</code>)</td>
            </tr>
            <tr>
              <td><strong>Identity</strong></td>
              <td><code>is</code>, <code>is not</code></td>
              <td><code>x is y</code> (test if same object / memory ID)</td>
            </tr>
            <tr>
              <td><strong>Membership</strong></td>
              <td><code>in</code>, <code>not in</code></td>
              <td><code>"py" in name</code> (checks if substring or item exists)</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Division & Exponentiation */}
      <section className="tutorialSection">
        <h2>2. Division, Modulo &amp; Exponentiation</h2>
        <p>In Python, arithmetic operators have unique properties that set them apart from other languages, specifically regarding division and exponents.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>True Division (/) vs. Floor Division (//)</h3>
            <p><strong>True Division (/)</strong> always returns a floating-point number. <strong>Floor Division (//)</strong> rounds the result down to the nearest whole integer.</p>
            <pre><code>{`print(5 / 2)   # Output: 2.5
print(5 // 2)  # Output: 2
print(-5 // 2) # Output: -3 (rounds down!)`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Modulo (%) &amp; Exponentiation (**)</h3>
            <p><strong>Modulo (%)</strong> returns the remainder of a division. <strong>Exponentiation (**)</strong> calculates powers (base raised to exponent).</p>
            <pre><code>{`print(5 % 2)   # Output: 1 (remainder)
print(2 ** 3)  # Output: 8 (2 raised to power 3)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Logical Operators */}
      <section className="tutorialSection">
        <h2>3. Logical Operators: and, or, not</h2>
        <p>Unlike languages that use symbols like <code>&amp;&amp;</code>, <code>||</code>, or <code>!</code>, Python uses clean, English words for logical operations:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>AND Operator (and)</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>Returns True only if both statements are True.</p>
            <pre><code>{`x = True
y = False
print(x and y)`}</code></pre>
            <div className="consoleOutput">False</div>
          </div>

          <div className="consoleBlock">
            <strong>OR Operator (or)</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>Returns True if at least one of the statements is True.</p>
            <pre><code>{`x = True
y = False
print(x or y)`}</code></pre>
            <div className="consoleOutput">True</div>
          </div>

          <div className="consoleBlock">
            <strong>NOT Operator (not)</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>Reverses the truth state: True becomes False and vice versa.</p>
            <pre><code>{`x = True
print(not x)`}</code></pre>
            <div className="consoleOutput">False</div>
          </div>
        </div>
      </section>

      {/* Section 4: Identity vs Equality */}
      <section className="tutorialSection">
        <h2>4. Identity (is) vs. Equality (==)</h2>
        <p>This is one of the most frequently asked technical interview concepts when dealing with object-oriented languages.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Equality Operator (==)</h3>
            <p>Compares the <strong>values</strong> of two objects to see if they are identical.</p>
            <pre><code>{`a = [1, 2, 3]
b = [1, 2, 3]
print(a == b)  # Output: True`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Identity Operator (is)</h3>
            <p>Compares the **memory addresses** (object identity) of two objects to see if they point to the exact same object.</p>
            <pre><code>{`a = [1, 2, 3]
b = [1, 2, 3]
print(a is b)  # Output: False (separate lists in memory)
c = a
print(a is c)  # Output: True (c points to list a)`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 Checking Memory Address: id()</h4>
          <p>
            You can verify where objects reside in memory using the built-in <code>id()</code> function:
          </p>
          <pre><code>{`print(id(a)) # Output: 140224536704960
print(id(b)) # Output: 140224536705216 (different address!)`}</code></pre>
        </div>
      </section>

      {/* Section 5: Operator Precedence */}
      <section className="tutorialSection">
        <h2>5. Operator Precedence &amp; Association</h2>
        <p>Operator precedence determines the order in which expressions are evaluated when multiple operators are mixed.</p>

        <h3>Order of Operations Hierarchy (Highest to Lowest)</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Operator Type</th>
              <th>Symbol</th>
              <th>Evaluation Order</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Parentheses</td>
              <td><code>()</code></td>
              <td>Evaluated first!</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Exponentiation</td>
              <td><code>**</code></td>
              <td>Right-to-Left</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Multiplication, Division, Floor, Modulo</td>
              <td><code>*</code>, <code>/</code>, <code>//</code>, <code>%</code></td>
              <td>Left-to-Right</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Addition, Subtraction</td>
              <td><code>+</code>, <code>-</code></td>
              <td>Left-to-Right</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Comparison / Identity / Membership</td>
              <td><code>==</code>, <code>is</code>, <code>in</code></td>
              <td>Left-to-Right</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Logical Negation</td>
              <td><code>not</code></td>
              <td>Left-to-Right</td>
            </tr>
            <tr>
              <td>7</td>
              <td>Logical Conjunction &amp; Disjunction</td>
              <td><code>and</code>, <code>or</code></td>
              <td>Left-to-Right</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>⚠️ Precedence Trace Example</h4>
          <p>Consider this compound math expression:</p>
          <pre><code>{`val = 10 + 2 * 3 ** 2 // 3
# Step 1 (Exponent): 3 ** 2 = 9 ➔ (10 + 2 * 9 // 3)
# Step 2 (Mult/Floor from left to right): 2 * 9 = 18 ➔ 18 // 3 = 6
# Step 3 (Addition): 10 + 6 = 16
print(val) # Output: 16`}</code></pre>
        </div>
      </section>

      {/* Section 6: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Precedence Calculations:</strong> Manually trace the output of the expression: <code>result = (100 - 5 ** 2) // 5 % 4</code>. Execute the formula inside Python's shell to check your mathematical reasoning.
          </li>
          <li>
            <strong>List Equality vs Identity:</strong> Create two dictionaries: <code>dict1 = {"{\"user\": \"Ved\"}"}</code> and <code>dict2 = {"{\"user\": \"Ved\"}"}</code>. Write comparison statements utilizing both <code>==</code> and <code>is</code>, print the outputs, and justify the results.
          </li>
          <li>
            <strong>Logical Search:</strong> Given a list of user details: <code>registered = ["alice", "bob", "charles"]</code>. Prompt a user for their name, and use a combination of logical <code>not</code> and membership <code>in</code> to display: <code>"Registration required"</code> or <code>"Welcome back!"</code>.
          </li>
        </ol>
      </section>
    </div>
  );
}
