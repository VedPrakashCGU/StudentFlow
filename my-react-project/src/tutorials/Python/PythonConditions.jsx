
export default function PythonConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>Python Control Flow &amp; Decision Making</h1>
        <p className="leadText">
          By default, computer programs execute code linearly (line-by-line). <strong>Decision making</strong> allows your code to evaluate conditions at runtime and branch into different execution paths depending on whether the conditions are True or False.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: The Core if-elif-else Flow */}
      <section className="tutorialSection">
        <h2>1. The Core Conditional Structure</h2>
        <p>Python provides three core keywords to create decision branches: <code>if</code>, <code>elif</code> (else if), and <code>else</code>.</p>

        <pre><code className="language-python">{`# Basic conditional block
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")  # This block will execute!
else:
    print("Grade: F")`}</code></pre>

        <h3>Detailed Execution Flow Path</h3>
        <p>
          It is extremely important to understand <strong>how conditions flow sequentially</strong>:
        </p>
        <div className="flowchart">
          Evaluate "score &gt;= 90" ➔ [False] ➔ Evaluate "score &gt;= 80" ➔ [True] ➔ Execute "Grade: B" block ➔ Exit structure instantly!
        </div>

        <div className="infoBox warning">
          <h4>💡 The First-Match Rule</h4>
          <p>
            Python evaluates conditions from top to bottom. The **first** block that evaluates to <code>True</code> is executed, and the remainder of the conditional structure is completely bypassed—even if subsequent conditions are also True!
          </p>
          <pre><code>{`# Logical Pitfall:
age = 22
if age >= 18:
    print("Adult")      # Executed!
elif age >= 21:
    print("Can Drink")  # Bypassed completely!`}</code></pre>
        </div>
      </section>

      {/* Section 2: Indentation and Scope */}
      <section className="tutorialSection">
        <h2>2. Indentation defines Scope</h2>
        <p>
          Unlike C++, Java, or JavaScript which use curly braces <code>{"{}"}</code> to define blocks of code, Python uses <strong>indentation</strong> (whitespace).
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Correct Indentation</h3>
            <p>Use 4 spaces per indent level consistently throughout your script.</p>
            <pre><code>{`if True:
    print("Inside block")
    print("Still inside")
print("Outside block")`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Incorrect (IndentationError)</h3>
            <p>Mixing spaces/tabs or mismatched indents triggers compilation errors.</p>
            <pre><code>{`if True:
    print("Inside")
  print("Mismatched!") # Throws Error`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Nested Conditions */}
      <section className="tutorialSection">
        <h2>3. Nested Conditions</h2>
        <p>You can place conditional blocks inside other conditional blocks to create complex decision trees. However, deep nesting can make code difficult to read.</p>

        <pre><code>{`is_member = True
purchase_amt = 120

if is_member:
    if purchase_amt > 100:
        discount = 0.20  # 20% discount (Nested condition)
    else:
        discount = 0.05
else:
    discount = 0.0`}</code></pre>

        <div className="infoBox warning">
          <h4>💡 Flat is Better Than Nested (PEP 20)</h4>
          <p>
            You can often simplify nested conditions by combining them using logical operators (<code>and</code>/<code>or</code>):
          </p>
          <pre><code>{`# Refactored flat code:
if is_member and purchase_amt > 100:
    discount = 0.20
elif is_member:
    discount = 0.05
else:
    discount = 0.0`}</code></pre>
        </div>
      </section>

      {/* Section 4: Ternary & Match-Case */}
      <section className="tutorialSection">
        <h2>4. Modern Flow: Ternary &amp; Match-Case</h2>
        <p>Python provides elegant syntax shorthands and structural matching options to optimize branch density.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Ternary Operator (Inline if)</h3>
            <p>Allows you to assign values to variables on a single line based on a condition.</p>
            <span className="conceptBadge">Value if True / else / Value if False</span>
            <pre><code>{`status = "Adult" if age >= 18 else "Minor"`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>2. Match-Case (Python 3.10+)</h3>
            <p>Similar to `switch-case` in other languages. Provides high-performance structural pattern matching.</p>
            <span className="conceptBadge">case keyword / wildcard _</span>
            <pre><code>{`match status_code:
    case 200:
        print("Success")
    case 404:
        print("Not Found")
    case _:
        print("Unknown Status")`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 5: Truthy vs Falsy */}
      <section className="tutorialSection">
        <h2>5. Truthiness &amp; Falsiness</h2>
        <p>In Python, conditions do not strictly have to be boolean variables. Every object has an implicit truth value when evaluated in an <code>if</code> statement.</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Evaluation Class</th>
              <th>Values</th>
              <th>Flow Path behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ color: '#ef4444', fontWeight: '800' }}><strong>Falsy</strong></td>
              <td><code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, empty collections (<code>""</code>, <code>[]</code>, <code>{"{}"}</code>)</td>
              <td>Bypasses the <code>if</code> block. Goes to <code>elif</code> or <code>else</code>.</td>
            </tr>
            <tr>
              <td style={{ color: '#10b981', fontWeight: '800' }}><strong>Truthy</strong></td>
              <td>Non-zero numbers, non-empty strings/lists/dicts, all other objects</td>
              <td>Executes the <code>if</code> block immediately.</td>
            </tr>
          </tbody>
        </table>

        <h3>Visualizing implicit boolean logic:</h3>
        <pre><code>{`cart = [] # Empty list is Falsy
if cart:
    print("Checkout items")
else:
    print("Your cart is empty!") # This will execute!`}</code></pre>
      </section>

      {/* Section 6: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Grade Classifier Flow:</strong> Ask the user for a score between 0 and 100. Write a structured conditional flow using <code>elif</code> that prints Grade <code>"A"</code> (90+), <code>"B"</code> (80-89), <code>"C"</code> (70-79), or <code>"F"</code> (below 70).
          </li>
          <li>
            <strong>Flat Refactoring:</strong> Simplify the nested conditional statement into a single flat <code>if-elif-else</code> statement:
            <pre style={{ marginTop: '8px' }}><code>{`if is_admin:
    if has_token:
        print("Access Granted")
    else:
        print("Token Required")
else:
    print("Access Denied")`}</code></pre>
          </li>
          <li>
            <strong>Leap Year Checker:</strong> Implement a program that prompts for a year and determines if it is a leap year. A year is leap if it is divisible by 4, but not by 100, unless it is also divisible by 400 (e.g. 2000 is leap, 1900 is not). Use nested conditions or compact logical combinations.
          </li>
        </ol>
      </section>
    </div>
  );
}
