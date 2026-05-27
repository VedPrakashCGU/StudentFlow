
export default function PythonIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>Python Introduction &amp; Setup Guide</h1>
        <p className="leadText">Welcome to Python! In this comprehensive module, you will learn the fundamentals of Python, how interpreters work, writing your first script, and running it in multiple environments.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is Python */}
      <section className="tutorialSection">
        <h2>1. What is Python?</h2>
        <p>Python is a high-level, easy-to-read, and general-purpose programming language. It is one of the most popular languages in the world because of its versatility and simplicity.</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Why Python?</strong>
            <ul>
              <li>Simple &amp; clean syntax (feels like writing plain English)</li>
              <li>Beginner-friendly learning curve</li>
              <li>Massive ecosystem of powerful libraries</li>
              <li>Used globally in top tech fields</li>
            </ul>
          </div>
        </div>

        <h3>Where Python is Used</h3>
        <div className="usageGrid">
          <div className="usageCard">
            <h4>🌐 Web Development</h4>
            <p>Django, Flask, FastAPI (powers apps like Instagram, Pinterest)</p>
          </div>
          <div className="usageCard">
            <h4>🤖 AI &amp; Machine Learning</h4>
            <p>NumPy, Pandas, TensorFlow, PyTorch, Scikit-Learn</p>
          </div>
          <div className="usageCard">
            <h4>⚙️ Automation &amp; Bots</h4>
            <p>File automation, web scraping (BeautifulSoup, Selenium), system bots</p>
          </div>
          <div className="usageCard">
            <h4>📊 Data Science</h4>
            <p>Data analysis, visual analytics, statistical computation</p>
          </div>
          <div className="usageCard">
            <h4>🛡️ Cybersecurity</h4>
            <p>Network scripting, vulnerability scanners, exploit development</p>
          </div>
        </div>

        <h3>Features of Python</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Easy Syntax</strong></td>
              <td>Incredibly easy to read, write, and maintain</td>
            </tr>
            <tr>
              <td><strong>Interpreted</strong></td>
              <td>Runs line by line, simplifying scripting and rapid testing</td>
            </tr>
            <tr>
              <td><strong>Portable</strong></td>
              <td>Cross-platform: works seamlessly on Windows, Mac, Linux</td>
            </tr>
            <tr>
              <td><strong>Open Source</strong></td>
              <td>100% free to use, distribute, and contribute to</td>
            </tr>
            <tr>
              <td><strong>Large Community</strong></td>
              <td>Millions of devs providing tutorials, support, and modules</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Interpreter vs Compiler */}
      <section className="tutorialSection">
        <h2>2. Python Interpreter vs Compiler</h2>
        <p>Computers do not understand high-level source codes directly. They only understand <strong>machine language (binary code consisting of 0s and 1s)</strong>. Programming languages must be converted into machine code before running.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Compiler</h3>
            <p>A compiler converts the <strong>entire source program at once</strong> into a standalone machine code executable file.</p>
            <span className="conceptBadge">C, C++, Rust, Go</span>
            <div className="flowchart">Source Code ➔ Compiler ➔ Machine Code ➔ Run</div>
            <ul>
              <li><strong>Advantages:</strong> Super fast execution speed, optimized binaries</li>
              <li><strong>Disadvantages:</strong> Compile times can be long, harder debugging</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Interpreter</h3>
            <p>An interpreter converts and executes source code <strong>line by line in real time</strong>.</p>
            <span className="conceptBadge">Python, JavaScript, Ruby</span>
            <div className="flowchart">Source Code ➔ Interpreter ➔ Executed Line-by-Line</div>
            <ul>
              <li><strong>Advantages:</strong> Instant trial and testing, friendly debugging</li>
              <li><strong>Disadvantages:</strong> Slower execution than pre-compiled binaries</li>
            </ul>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 Real Interpreter Example</h4>
          <p>Consider this script with a mathematical error on line 3:</p>
          <pre><code>{`print("Hello")      # Runs fine
print(10 / 2)     # Runs fine (outputs 5.0)
print(5 / 0)      # Throws ZeroDivisionError! Program stops instantly.
print("End")      # Never runs!`}</code></pre>
          <p>Because Python is interpreted, the first two lines execute successfully before the error stops execution. In a compiled language, compilation would fail completely, and nothing would run!</p>
        </div>

        <h3>Difference Summary</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Compiler</th>
              <th>Interpreter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Converts full program at once</td>
              <td>Converts and executes line by line</td>
            </tr>
            <tr>
              <td>Faster execution speeds</td>
              <td>Slower execution speeds</td>
            </tr>
            <tr>
              <td>Errors shown after full compilation fails</td>
              <td>Errors shown immediately as they occur</td>
            </tr>
            <tr>
              <td>Used in C, C++, Rust</td>
              <td>Used in Python, JavaScript</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: First Python Program */}
      <section className="tutorialSection">
        <h2>3. Writing Your First Python Program</h2>
        <p>The traditional starting script is a simple line to print a welcoming message:</p>
        <pre><code className="language-python">print("Hello World")</code></pre>
        
        <h3>Understanding the Syntax</h3>
        <ul>
          <li><strong><code>print()</code></strong>: A built-in Python function that outputs values to the console.</li>
          <li><strong><code>"Hello World"</code></strong>: A text string enclosed inside quotes.</li>
        </ul>

        <h3>More Examples</h3>
        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>Print Numbers</strong>
            <pre><code>print(10)</code></pre>
            <div className="consoleOutput">Output: 10</div>
          </div>
          <div className="consoleBlock">
            <strong>Print Multiple Values</strong>
            <pre><code>print("Age:", 20)</code></pre>
            <div className="consoleOutput">Output: Age: 20</div>
          </div>
          <div className="consoleBlock">
            <strong>Math Calculations</strong>
            <pre><code>print(5 + 3)</code></pre>
            <div className="consoleOutput">Output: 8</div>
          </div>
        </div>
      </section>

      {/* Section 4: Executing Python Scripts */}
      <section className="tutorialSection">
        <h2>4. Executing Python Scripts</h2>
        <p>Python script files are saved with a <strong><code>.py</code></strong> extension (e.g. <code>hello.py</code>).</p>

        <div className="executionMethods">
          <div className="methodCard">
            <h3>Method 1: Terminal / Command Prompt</h3>
            <ol>
              <li>Create a file named <code>hello.py</code> and write: <code>print("Hello Python")</code></li>
              <li>Open your terminal and navigate to the directory (e.g. <code>cd Desktop</code>)</li>
              <li>Run the command: <pre><code>python3 hello.py</code></pre></li>
            </ol>
          </div>

          <div className="methodCard">
            <h3>Method 2: Visual Studio Code IDE</h3>
            <ol>
              <li>Install Python on your machine from python.org</li>
              <li>Install VS Code and open it</li>
              <li>Install the official **Python Extension** inside VS Code</li>
              <li>Open your <code>hello.py</code> script file and click the **Run** button at the top-right!</li>
            </ol>
          </div>

          <div className="methodCard">
            <h3>Method 3: Python Interactive Shell</h3>
            <p>Ideal for quick testing. Open your terminal, type `python3`, and hit Enter to see the prompt:</p>
            <pre><code>{`>>> print("Hello")
Hello`}</code></pre>
          </div>
        </div>

        <h3>Interactive Mode vs Script Mode</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Interactive Mode (&gt;&gt;&gt;)</th>
              <th>Script Mode (.py)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Runs one line at a time dynamically</td>
              <td>Runs the full script file in one block</td>
            </tr>
            <tr>
              <td>Excellent for testing and experiments</td>
              <td>Best for building permanent projects</td>
            </tr>
            <tr>
              <td>Code is temporary (lost when closing shell)</td>
              <td>Code is saved permanently on disk</td>
            </tr>
          </tbody>
        </table>

        <h3>Comments in Python</h3>
        <p>Comments are ignored by the interpreter and are used to document and explain code.</p>
        <pre><code>{`# This is a single-line comment
print("Hello")

"""
This is a
multi-line comment or docstring
"""`}</code></pre>

        <h3>Common Beginner Pitfalls ⚠️</h3>
        <ul>
          <li><strong>Missing Quotes</strong>: <code>print(Hello)</code> will throw a NameError. Text must be enclosed in quotes like <code>print("Hello")</code>!</li>
          <li><strong>Wrong Indentation</strong>: Indentation in Python is functional. Inconsistent spaces will throw an IndentationError. E.g.
            <pre><code>{`# Wrong:
if True:
print("Hello")

# Correct (4 spaces indent):
if True:
    print("Hello")`}</code></pre>
          </li>
        </ul>
      </section>

      {/* Real life analogy */}
      <section className="tutorialSection analogy">
        <h2>💡 Real-Life Analogies</h2>
        <div className="analogyGrid">
          <div className="analogyCard">
            <strong>Variable</strong>
            <span>➔ Storage Box with labels</span>
          </div>
          <div className="analogyCard">
            <strong>Function</strong>
            <span>➔ Kitchen appliance (does a specific recipe)</span>
          </div>
          <div className="analogyCard">
            <strong>Loop</strong>
            <span>➔ Washing machine cycle (repeating)</span>
          </div>
          <div className="analogyCard">
            <strong>Condition</strong>
            <span>➔ Deciding to take an umbrella if it rains</span>
          </div>
        </div>
      </section>
      
      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Create a script that prints your name and a welcoming message on separate lines.</li>
          <li>Evaluate the result of `print(10 + 20)` in Python's interactive shell.</li>
          <li>Create a variable named `name` set to `"Ved"`, and display it using `print(name)`.</li>
        </ol>
      </section>
    </div>
  );
}
