
export default function PythonFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>Python Functions: Architecture &amp; Execution Flow</h1>
        <p className="leadText">
          A <strong>function</strong> is a self-contained block of organized, reusable code used to perform a single related action. Master execution flows, diverse parameter interfaces, lambda anonymous configurations, and recursive stacks.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Anatomy & Flow */}
      <section className="tutorialSection">
        <h2>1. Anatomy of a Function &amp; Execution Flow</h2>
        <p>In Python, functions are defined using the <code>def</code> keyword. They can accept inputs (arguments) and send back outputs (return values).</p>

        <pre><code className="language-python">{`def greet_user(name):
    # Function body
    greeting = f"Hello, {name}!"
    return greeting  # Shifts flow back to caller

# calling the function
message = greet_user("Alice")
print(message) # Output: Hello, Alice!`}</code></pre>

        <h3>Detailed Execution Flow Path</h3>
        <p>When Python runs a script, it processes function definitions but **does not** execute their internal statements. Let's trace how the execution flow jumps:</p>
        
        <div className="flowchart">
          Script Start ➔ Bypasses def body ➔ Hits Call greet_user("Alice") ➔ Jumps Into Function Body ➔ Evaluates Return ➔ Jumps Back to Caller with Value ➔ Prints Message!
        </div>

        <div className="infoBox warning">
          <h4>💡 Implicit Return Values</h4>
          <p>
            If a function doesn't contain an explicit <code>return</code> statement (or hits an empty `return`), it automatically returns <code>None</code> by default.
          </p>
          <pre><code>{`def do_nothing():
    x = 10

result = do_nothing()
print(result) # Output: None`}</code></pre>
        </div>
      </section>

      {/* Section 2: Four Types of Functions */}
      <section className="tutorialSection">
        <h2>2. The Four Primary Types of Functions</h2>
        <p>Python categorizes functions based on their origin and configuration:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Function Class</th>
              <th>Syntactical Syntax</th>
              <th>Description &amp; Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Built-in</strong></td>
              <td><code>print()</code>, <code>len()</code>, <code>sum()</code></td>
              <td>Pre-installed functions built directly into the core Python interpreter.</td>
            </tr>
            <tr>
              <td><strong>2. User-Defined</strong></td>
              <td><code>def custom_func():</code></td>
              <td>Modular, reusable code blocks created manually by developers.</td>
            </tr>
            <tr>
              <td><strong>3. Lambda (Anonymous)</strong></td>
              <td><code>lambda x: x * 2</code></td>
              <td>Single-line inline expressions containing no def keyword or name.</td>
            </tr>
            <tr>
              <td><strong>4. Recursive</strong></td>
              <td><code>def recurse(): recurse()</code></td>
              <td>Functions that call themselves to break problems down into sub-problems.</td>
            </tr>
          </tbody>
        </table>

        <h3>The Lambda Function</h3>
        <p>Lambda functions are used for quick, single-line actions, often passed inside functions like <code>map()</code> or <code>filter()</code>:</p>
        <pre><code>{`# Syntax: lambda arguments: expression
multiply = lambda a, b: a * b
print(multiply(5, 6)) # Output: 30`}</code></pre>
      </section>

      {/* Section 3: Parameters & Arguments */}
      <section className="tutorialSection">
        <h2>3. Parameter Interfaces: Positional, Keyword, Default, *args</h2>
        <p>Python provides highly versatile parameter options to handle inputs:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Default &amp; Keyword Arguments</h3>
            <p><strong>Default arguments</strong> provide fallback values. <strong>Keyword arguments</strong> let you specify values by label, ignoring positional order.</p>
            <pre><code>{`def invite(name, event="Placement Prep"):
    print(f"{name} is invited to {event}")

invite("Ved")                  # Default used
invite("Alice", event="Summit") # Keyword override`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Arbitrary Arguments (*args &amp; **kwargs)</h3>
            <p>Use <code>*args</code> to accept a variable number of positional arguments (as a tuple), and <code>**kwargs</code> to accept keyword arguments (as a dictionary).</p>
            <pre><code>{`def sum_all(*numbers):
    return sum(numbers)

print(sum_all(1, 2, 3, 4)) # Output: 10`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Recursion Stack Flow */}
      <section className="tutorialSection">
        <h2>4. Recursive Functions &amp; The Stack</h2>
        <p>Recursion is a foundational programming design pattern where a function calls itself. Every recursive function **must** have a **base case** to terminate execution, preventing infinite loops.</p>

        <h3>Tracing the Recursive Call Stack (Factorial of 3)</h3>
        <pre><code className="language-python">{`def factorial(n):
    if n == 1:
        return 1  # Base Case
    return n * factorial(n - 1)  # Recursive Case`}</code></pre>

        <div className="flowchart">
          factorial(3) ➔ Pushes 3 * factorial(2) ➔ Pushes 2 * factorial(1) ➔ Hits Base Case (returns 1) ➔ Pops &amp; multiplies up: 1 * 2 * 3 ➔ Returns 6!
        </div>

        <div className="infoBox warning">
          <h4>⚠️ RecursionError (Stack Overflow)</h4>
          <p>
            If your recursive function is missing a base case or never reaches it, Python throws a <code>RecursionError: maximum recursion depth exceeded</code>.
          </p>
        </div>
      </section>

      {/* Section 5: Function Scope & LEGB Rule */}
      <section className="tutorialSection">
        <h2>5. Function Scope &amp; The LEGB Rule</h2>
        <p>Variables declared inside a function are local to that function and cannot be accessed outside. When searching for a variable name, Python checks scopes in this order:</p>
        <div className="flowchart">
          Local (L) ➔ Enclosing (E) ➔ Global (G) ➔ Built-in (B)
        </div>
      </section>

      {/* Section 6: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Fibonacci Recursion:</strong> Write a recursive function <code>fibonacci(n)</code> that returns the Nth Fibonacci number (where <code>fibonacci(0) = 0</code>, <code>fibonacci(1) = 1</code>, and <code>fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)</code>).
          </li>
          <li>
            <strong>Arbitrary Arguments:</strong> Create a function <code>calculate_average(*args)</code> that accepts an arbitrary number of scores, calculates their arithmetic average, and returns it. Verify your function by passing varying argument counts.
          </li>
          <li>
            <strong>Lambda &amp; Filter:</strong> Use a lambda function inside the built-in <code>filter()</code> function to extract all numbers greater than 10 from this list: <code>nums = [5, 12, 8, 20, 3, 15]</code>. Cast the result into a list and print it.
          </li>
        </ol>
      </section>
    </div>
  );
}
