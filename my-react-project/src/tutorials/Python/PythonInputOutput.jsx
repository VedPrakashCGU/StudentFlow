
export default function PythonInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>Python Input &amp; Output: Dynamic Interactivity</h1>
        <p className="leadText">
          Programs must interact with users by reading inputs and displaying outputs. This chapter explores how to take keyboard input, print formatted strings, utilize end/sep delimiters, and manage basic file operations.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Output and Print */}
      <section className="tutorialSection">
        <h2>1. Python Output: The print() Function</h2>
        <p>
          The standard built-in function to display text or variable contents on the console is <code>print()</code>. You can output single values, variables, expressions, or comma-separated lists.
        </p>

        <pre><code className="language-python">{`# Standard prints
print("Welcome to Python")
print(100 + 45) # Outputs: 145`}</code></pre>

        <h3>Formatting Options: end and sep</h3>
        <p>
          By default, <code>print()</code> appends a newline character (<code>\n</code>) at the end, and separates multiple comma-separated items with a space. You can override these using the keyword arguments <code>end</code> and <code>sep</code>:
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Custom Separator (sep)</h3>
            <p>Specifies what character to insert between elements instead of a space.</p>
            <pre><code>{`# Custom delimiter:
print("25", "05", "2026", sep="-")
# Output: 25-05-2026`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Custom Ending (end)</h3>
            <p>Specifies what character to output at the end of the line instead of a newline.</p>
            <pre><code>{`# Prevents line jump:
print("Hello", end=" ")
print("World")
# Output: Hello World`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Formatted Output */}
      <section className="tutorialSection">
        <h2>2. Dynamic Output Formatting</h2>
        <p>In placement interviews and robust applications, print outputs often need specific structures. Python offers three ways to format strings:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Method</th>
              <th>Syntax Example</th>
              <th>Description &amp; Use Cases</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Concatenation</strong></td>
              <td><code>{"\"Value: \" + str(val)"}</code></td>
              <td>Simple but verbose; requires manual string typecasting.</td>
            </tr>
            <tr>
              <td><strong>.format() Method</strong></td>
              <td><code>{"\"Hello {}\".format(name)"}</code></td>
              <td>Classic Python method; placeholders are substituted sequentially.</td>
            </tr>
            <tr>
              <td><strong>F-Strings (Recommended)</strong></td>
              <td><code>{"f\"Hello {name}\""}</code></td>
              <td>Modern, clean, fast. Place expressions directly inside curly braces <code>{"{}"}</code>.</td>
            </tr>
          </tbody>
        </table>

        <h3>Precision Float Formatting with F-Strings</h3>
        <p>
          You can format floating-point numbers to display a specific number of decimal places using the syntax <code>{"{variable:.Nf}"}</code> (where <code>N</code> is the number of decimal places):
        </p>
        <pre><code>{`pi = 3.14159265
# Format to 2 decimal places:
print(f"Pi is approximately {pi:.2f}")  
# Output: Pi is approximately 3.14

# Format to 4 decimal places:
print(f"Pi is {pi:.4f}")  
# Output: Pi is 3.1416 (automatically rounds!)`}</code></pre>
      </section>

      {/* Section 3: Input */}
      <section className="tutorialSection">
        <h2>3. Reading Input: The input() Function</h2>
        <p>
          To make programs interactive, we read keyboard input using the built-in <code>input()</code> function.
        </p>

        <div className="infoBox warning">
          <h4>⚠️ Critical Concept: input() Always Returns a String</h4>
          <p>
            Regardless of what the user types (numbers, decimals, symbols), <code>input()</code> **always** returns the data as a string (<code>str</code>).
          </p>
          <pre><code>{`age = input("Enter your age: ")
# If the user types: 25
# Python stores: "25" (a text string, NOT a number!)`}</code></pre>
        </div>

        <h3>Type Casting User Inputs</h3>
        <p>
          If you want to perform calculations on user inputs, you **must** explicitly cast the string returned by <code>input()</code> into an integer (<code>int()</code>) or decimal (<code>float()</code>):
        </p>

        <pre><code className="language-python">{`# Reading an integer
age = int(input("Enter age: "))
next_year = age + 1  # Works perfectly!

# Reading a float
price = float(input("Enter price: "))
discounted = price * 0.9`}</code></pre>

        <h3>Reading Multiple Inputs (split)</h3>
        <p>
          To read multiple inputs on a single line separated by spaces, use the <code>split()</code> string method:
        </p>
        <pre><code>{`# Reads two variables separated by space:
x, y = input("Enter coordinates: ").split()
print("x:", x)
print("y:", y)`}</code></pre>
      </section>

      {/* Section 4: File I/O */}
      <section className="tutorialSection">
        <h2>4. Basic File Operations (File I/O)</h2>
        <p>
          Often, input and output involve reading from or writing to external files on the hard drive.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Writing to a File</h3>
            <p>Using the modern <code>with open()</code> context manager automatically closes the file after writing.</p>
            <pre><code>{`# 'w' mode overwrites, 'a' appends:
with open("test.txt", "w") as file:
    file.write("Hello File World!\\n")
    file.write("Adding a second line.")`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Reading from a File</h3>
            <p>Using <code>'r'</code> mode to read the complete contents of a file as a string.</p>
            <pre><code>{`with open("test.txt", "r") as file:
    content = file.read()
    print(content)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 5: Common Pitfalls */}
      <section className="tutorialSection">
        <h2>5. Common Pitfalls &amp; Exceptions ⚠️</h2>
        <p>These exceptions occur frequently when dealing with input-output and type-casting:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. TypeError: Uncast Arithmetic</strong>
            <pre><code>{`num = input("Enter number: ") # User: 5
print(num + 10)`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              TypeError: can only concatenate str to str (not "int")
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Wrap input in integer casting: <code>int(input())</code>.
            </p>
          </div>

          <div className="consoleBlock">
            <strong>2. ValueError: Bad Casting</strong>
            <pre><code>{`val = int(input("Enter integer: ")) # User: 3.14`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              ValueError: invalid literal for int() with base 10: '3.14'
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Cast decimals using <code>float(input())</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Formatting Output:</strong> Ask the user for their favorite subject name and the number of hours they study it. Print the result using f-strings where the text is separated by an underscore <code>_</code> and the line ends with a custom exclamation point <code>🎉</code> instead of a newline.
          </li>
          <li>
            <strong>Numeric Single-Line Sum:</strong> Write a script that prompts the user to enter three floating-point numbers on a single line separated by spaces (e.g., <code>10.5 4.2 9.3</code>), sums them up, and prints the sum formatted to exactly **two decimal places** (e.g. <code>"The sum is 24.00"</code>).
          </li>
          <li>
            <strong>A Simple Log Writer:</strong> Prompt the user for their name. Write this name into a file named <code>visitor_log.txt</code>. Then, read the file back and print <code>"Logged visitor: [name]"</code> to verify that the file write operation succeeded.
          </li>
        </ol>
      </section>
    </div>
  );
}
