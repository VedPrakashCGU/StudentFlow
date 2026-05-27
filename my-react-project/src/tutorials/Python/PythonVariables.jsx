
export default function PythonVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>Python Variables: Declaration, Assignment &amp; Usage</h1>
        <p className="leadText">
          Variables are the building blocks of any program. In this detailed chapter, you will learn how computer memory stores data, how Python dynamically manages types, the rules of naming variables under PEP 8, understanding scopes, and resolving common errors.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is a Variable */}
      <section className="tutorialSection">
        <h2>1. What is a Variable?</h2>
        <p>
          In programming, a <strong>variable</strong> is a named location in the computer's memory used to store data. Think of a variable as a labeled storage box. Instead of remembering complex binary memory addresses like <code>0x7ffd58</code>, we give that location a human-readable label (like <code>age</code> or <code>username</code>).
        </p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>How Variables Work in Memory</strong>
            <ul>
              <li><strong>Label:</strong> The variable's name (identifier) that you use in your code.</li>
              <li><strong>Value:</strong> The actual data stored inside the box (e.g., <code>25</code> or <code>"Alice"</code>).</li>
              <li><strong>Memory Reference:</strong> Python handles memory allocation automatically, creating an object in memory and pointing the label to it.</li>
            </ul>
          </div>
        </div>

        <div className="tutorialSection analogy">
          <h3>💡 Real-Life Variable Analogy</h3>
          <div className="analogyGrid">
            <div className="analogyCard">
              <strong>Label on Box</strong>
              <span>➔ Variable Name (e.g., user_email)</span>
            </div>
            <div className="analogyCard">
              <strong>Item Inside Box</strong>
              <span>➔ Stored Value (e.g., "user@example.com")</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Declaration and Assignment */}
      <section className="tutorialSection">
        <h2>2. How to Declare &amp; Assign Variables</h2>
        <p>
          In many languages (like C++ or Java), you must declare a variable's type before using it. In Python, <strong>there is no declaration keyword</strong>. A variable is created the moment you first assign a value to it using the assignment operator (<code>=</code>).
        </p>

        <pre><code className="language-python">{`# Assigning values to variables
age = 20          # Stores an integer
name = "DeepMind" # Stores a string
pi = 3.14159      # Stores a floating-point number
is_active = True  # Stores a boolean`}</code></pre>

        <h3>The Assignment Operator (=)</h3>
        <p>
          It is crucial to understand that <code>=</code> in programming means <strong>assignment</strong>, not algebraic equality. It takes the value on the <strong>right-hand side</strong> and stores it in the variable name on the <strong>left-hand side</strong>.
        </p>

        <div className="infoBox warning">
          <h4>⚠️ Assignment Direction</h4>
          <p>The variable name must always be on the left side of the <code>=</code> operator.</p>
          <pre><code>{`# Correct:
x = 10

# Incorrect (SyntaxError):
10 = x`}</code></pre>
        </div>

        <h3>Multiple Variable Assignments</h3>
        <p>Python allows clean, shorthand ways to assign multiple variables in a single statement:</p>
        
        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. Multiple Values</strong>
            <pre><code>{`x, y, z = 5, 10, 15`}</code></pre>
            <div className="consoleOutput">x=5, y=10, z=15</div>
          </div>
          <div className="consoleBlock">
            <strong>2. Same Value</strong>
            <pre><code>{`a = b = c = 100`}</code></pre>
            <div className="consoleOutput">a, b, c all hold 100</div>
          </div>
          <div className="consoleBlock">
            <strong>3. Swapping Shorthand</strong>
            <pre><code>{`a, b = b, a`}</code></pre>
            <div className="consoleOutput">Swaps values instantly!</div>
          </div>
        </div>
      </section>

      {/* Section 3: Dynamic vs Static Typing */}
      <section className="tutorialSection">
        <h2>3. Dynamic Typing vs. Static Typing</h2>
        <p>
          Python is a <strong>dynamically typed</strong> language. This means Python determines a variable's data type at runtime, and you can re-assign a variable to a completely different type later.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Dynamic Typing (Python)</h3>
            <p>Variables do not have fixed types. A single label can point to an integer, then later to a string.</p>
            <span className="conceptBadge">Python, JavaScript, Ruby</span>
            <pre><code>{`x = 10      # x is an int
x = "Hello" # Now x is a string!`}</code></pre>
            <ul>
              <li><strong>Pro:</strong> Extremely flexible, fast prototyping</li>
              <li><strong>Con:</strong> Can lead to runtime type errors if not careful</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Static Typing (C++ / Java)</h3>
            <p>Variables have a strict, unchanging type declared at compile time. They cannot change types.</p>
            <span className="conceptBadge">C, C++, Java, Rust</span>
            <pre><code>{`int x = 10;
// x = "Hello"; 
// ^ Throws compile-time error!`}</code></pre>
            <ul>
              <li><strong>Pro:</strong> Catches errors early, highly optimized</li>
              <li><strong>Con:</strong> Verbose code, rigid development flow</li>
            </ul>
          </div>
        </div>

        <h3>Checking a Variable's Type</h3>
        <p>
          You can inspect the type of any variable using the built-in <code>type()</code> function:
        </p>
        <pre><code className="language-python">{`score = 99.5
print(type(score))  # Output: <class 'float'>

message = "Goal"
print(type(message)) # Output: <class 'str'>`}</code></pre>
      </section>

      {/* Section 4: How to Use Variables */}
      <section className="tutorialSection">
        <h2>4. How to Use Variables</h2>
        <p>
          Once declared and assigned, you can reference a variable in arithmetic calculations, concatenate strings, or display them dynamically.
        </p>

        <h3>1. In Arithmetic and Expressions</h3>
        <pre><code>{`price = 100
tax_rate = 0.05
total_tax = price * tax_rate
grand_total = price + total_tax
print(grand_total)  # Outputs: 105.0`}</code></pre>

        <h3>2. Dynamic String Formatting (f-strings)</h3>
        <p>
          The modern, recommended way to use variables inside strings in Python is <strong>f-strings</strong> (formatted string literals). Place an <code>f</code> before the quotes and wrap the variables in curly braces:
        </p>
        <pre><code>{`first_name = "Ved"
role = "Developer"
# f-string formatting
intro = f"Hi, I am {first_name} and I work as a {role}."
print(intro)  
# Output: Hi, I am Ved and I work as a Developer.`}</code></pre>
      </section>

      {/* Section 5: Naming Conventions & PEP 8 */}
      <section className="tutorialSection">
        <h2>5. Naming Rules &amp; PEP 8 Guidelines</h2>
        <p>
          While Python gives you freedom in naming variables, you must follow strict syntax rules, alongside official community style guidelines called <strong>PEP 8</strong>.
        </p>

        <h3>Strict Python Syntax Rules</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Rule</th>
              <th>Example (Allowed)</th>
              <th>Example (Forbidden)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Must start with a letter or underscore</td>
              <td><code>user_age</code>, <code>_config</code></td>
              <td><code>1st_place</code> (Starts with number)</td>
            </tr>
            <tr>
              <td>Can only contain alphanumeric &amp; underscores</td>
              <td><code>total_amount</code>, <code>db_port_2</code></td>
              <td><code>user-name</code>, <code>price$</code> (Special symbols)</td>
            </tr>
            <tr>
              <td>Case-sensitivity is strictly enforced</td>
              <td><code>temp</code> and <code>Temp</code> are separate</td>
              <td>-</td>
            </tr>
            <tr>
              <td>Cannot be a Python Keyword</td>
              <td>-</td>
              <td><code>if = 5</code>, <code>while = "loop"</code></td>
            </tr>
          </tbody>
        </table>

        <h3>PEP 8 Recommended Style Conventions</h3>
        <ul>
          <li><strong>Variable &amp; Function Names:</strong> Use lower case with underscores to separate words (e.g. <code>student_score</code>, <code>fetch_data</code>). This is called <strong>snake_case</strong>.</li>
          <li><strong>Constants:</strong> Use all uppercase letters to represent variables whose values should never change (e.g. <code>MAX_CONNECTIONS = 5</code>, <code>GRAVITY = 9.8</code>).</li>
          <li><strong>Class Names:</strong> Use <strong>PascalCase</strong> (e.g. <code>DatabaseConnector</code>, <code>UserProfile</code>).</li>
        </ul>
      </section>

      {/* Section 6: Scopes */}
      <section className="tutorialSection">
        <h2>6. Variable Scope: Local vs. Global</h2>
        <p>
          The <strong>scope</strong> of a variable determines where in the code that variable is accessible and can be modified.
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Local Scope</h3>
            <p>Declared inside a function. Only usable inside that specific function block.</p>
            <pre><code>{`def calculate_square():
    local_val = 100
    print(local_val)

calculate_square()
# print(local_val) 
# ^ Throws NameError!`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Global Scope</h3>
            <p>Declared in the main body of the script. Accessible anywhere in the file.</p>
            <pre><code>{`global_val = "I am global"

def show_val():
    print(global_val) # Accessible!

show_val()
print(global_val)   # Accessible!`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 The 'global' Keyword</h4>
          <p>
            By default, you cannot modify a global variable inside a function. To do so, you must use the <code>global</code> keyword:
          </p>
          <pre><code>{`counter = 0

def increment():
    global counter
    counter += 1

increment()
print(counter) # Outputs: 1`}</code></pre>
        </div>
      </section>

      {/* Section 7: Common Pitfalls */}
      <section className="tutorialSection">
        <h2>7. Common Beginner Pitfalls &amp; Errors</h2>
        <p>Here are the typical errors you will face when starting with variables and how to resolve them:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. NameError: Not Defined</strong>
            <pre><code>{`print(user_name)`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              NameError: name 'user_name' is not defined
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Assign a value before calling, or check for typos.
            </p>
          </div>

          <div className="consoleBlock">
            <strong>2. TypeError: String + Number</strong>
            <pre><code>{`age = 20
print("Age is: " + age)`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              TypeError: can only concatenate str to str
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Convert with <code>str(age)</code> or use f-string <code>f"Age is: {"{age}"}"</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 8: Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Variable Swapping Challenge:</strong> Write a script that declares <code>a = 15</code> and <code>b = 40</code>, swaps their values, and prints them. Try to do it both with a temporary variable and using Python's double assignment shorthand.
          </li>
          <li>
            <strong>F-String Formatting:</strong> Store your favorite language name in a variable <code>lang</code> and your rank in <code>rank</code>. Print a sentence using f-strings like: <code>"Python is ranked #1 in my preferences."</code>
          </li>
          <li>
            <strong>Variable Validation:</strong> Check which of the following variables are valid and which are invalid under Python naming rules. If invalid, explain why:
            <ul style={{ paddingLeft: '20px', marginTop: '6px', fontSize: '13px', color: '#526077' }}>
              <li><code>1st_checkpoint = 100</code></li>
              <li><code>user-phone = "999-888"</code></li>
              <li><code>_database_connection = "active"</code></li>
              <li><code>class = "CSE 101"</code></li>
            </ul>
          </li>
        </ol>
      </section>
    </div>
  );
}
