
export default function PythonLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>Python Loops &amp; Iteration Control</h1>
        <p className="leadText">
          Loops allow you to execute a block of code repeatedly. This chapter covers condition-controlled <code>while</code> loops, collection-controlled <code>for</code> loops, loop control overrides, and unique Python-only features.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: while loops */}
      <section className="tutorialSection">
        <h2>1. The while Loop (Condition-Controlled)</h2>
        <p>A <code>while</code> loop repeatedly executes a block of code <strong>as long as its boolean condition remains True</strong>. The condition is evaluated before every iteration.</p>

        <pre><code className="language-python">{`# Count from 1 to 5
count = 1
while count <= 5:
    print(count)
    count += 1  # Crucial: increments count to avoid infinite loop`}</code></pre>

        <h3>Loop Flow</h3>
        <div className="flowchart">
          Evaluate condition ➔ [True] ➔ Execute Loop Body ➔ Check Condition Again ➔ [False] ➔ Exit Loop!
        </div>

        <div className="infoBox warning">
          <h4>⚠️ The Infinite Loop Trap</h4>
          <p>
            If the loop's condition never becomes False, the program will execute forever, crashing your browser or terminal! Always ensure the loop body updates the variable used in the condition.
          </p>
          <pre><code>{`# Infinite Loop (BUG!):
x = 5
while x > 0:
    print(x) # x remains 5 forever! (Forgot x -= 1)`}</code></pre>
        </div>
      </section>

      {/* Section 2: for loops */}
      <section className="tutorialSection">
        <h2>2. The for Loop (Sequence Iteration)</h2>
        <p>
          Unlike other languages where a <code>for</code> loop uses index increment counters, a Python <code>for</code> loop functions as an <strong>iterator</strong>. It traverses items sequentially in collections (strings, lists, tuples, or ranges).
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Iterating Over a List</h3>
            <p>Runs once for each element inside the list container.</p>
            <pre><code>{`fruits = ["apple", "banana"]
for fruit in fruits:
    print(f"I love {fruit}")`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Iterating Over a String</h3>
            <p>Traverses character-by-character sequentially.</p>
            <pre><code>{`for char in "Code":
    print(char)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: range() Function */}
      <section className="tutorialSection">
        <h2>3. The range() Function</h2>
        <p>To run a <code>for</code> loop a specific number of times, use the built-in <code>range()</code> function. It generates a sequence of numbers dynamically.</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Syntax</th>
              <th>Sequence Generated</th>
              <th>Example Loop</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>range(stop)</code></td>
              <td>Starts at <code>0</code>, ends at <code>stop - 1</code></td>
              <td><code>range(5)</code> ➔ <code>0, 1, 2, 3, 4</code></td>
            </tr>
            <tr>
              <td><code>range(start, stop)</code></td>
              <td>Starts at <code>start</code>, ends at <code>stop - 1</code></td>
              <td><code>range(2, 6)</code> ➔ <code>2, 3, 4, 5</code></td>
            </tr>
            <tr>
              <td><code>range(start, stop, step)</code></td>
              <td>Increments sequence by <code>step</code> value</td>
              <td><code>range(1, 10, 2)</code> ➔ <code>1, 3, 5, 7, 9</code></td>
            </tr>
            <tr>
              <td><code>range(5, 0, -1)</code></td>
              <td>Generates a countdown (negative step)</td>
              <td><code>range(5, 0, -1)</code> ➔ <code>5, 4, 3, 2, 1</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4: Loop Control Override */}
      <section className="tutorialSection">
        <h2>4. Loop Control: break, continue, and pass</h2>
        <p>You can override the natural sequence of a loop using specific statement modifiers:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. break</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>Exits the loop instantly, completely bypassing remaining iterations.</p>
            <pre><code>{`for i in range(1, 10):
    if i == 5:
        break
    print(i) # Prints: 1, 2, 3, 4`}</code></pre>
          </div>

          <div className="consoleBlock">
            <strong>2. continue</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>Skips the remainder of the current iteration, jumping straight to the next one.</p>
            <pre><code>{`for i in range(1, 6):
    if i == 3:
        continue
    print(i) # Prints: 1, 2, 4, 5`}</code></pre>
          </div>

          <div className="consoleBlock">
            <strong>3. pass</strong>
            <p style={{ fontSize: '11px', margin: '4px 0', color: '#cbd5e1' }}>A syntactical placeholder statement doing absolutely nothing.</p>
            <pre><code>{`for i in range(5):
    pass # Empty loop compiles!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 5: Loop else */}
      <section className="tutorialSection">
        <h2>5. Unique Feature: Loop-Else Blocks</h2>
        <p>
          A unique capability of Python is appending an <code>else</code> block directly to loops. The <code>else</code> block executes <strong>only if the loop finishes normally</strong> (all iterations run without encountering a <code>break</code> statement).
        </p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Loop Finishes Normally</h3>
            <p>No break occurs, so the else block executes.</p>
            <pre><code>{`for i in range(3):
    print(i)
else:
    print("Finished successfully!")
# Output:
# 0
# 1
# 2
# Finished successfully!`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Loop is Interrupted</h3>
            <p>A break statement terminates the loop, so the else block is bypassed.</p>
            <pre><code>{`for i in range(3):
    if i == 1:
        break
    print(i)
else:
    print("Finished successfully!")
# Output:
# 0`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 6: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>The FizzBuzz Challenge:</strong> Write a script using a <code>for</code> loop and <code>range()</code> that iterates from 1 to 50. For multiples of 3, print <code>"Fizz"</code>. For multiples of 5, print <code>"Buzz"</code>. For numbers divisible by both 3 and 5, print <code>"FizzBuzz"</code>.
          </li>
          <li>
            <strong>Prime Number Searcher:</strong> Create a program that prompts for an integer. Using a <code>for-else</code> loop, determine if the number is prime (divisible only by 1 and itself). Break early if a divisor is found, otherwise use <code>else</code> to output <code>"It is a Prime Number!"</code>.
          </li>
          <li>
            <strong>Star Pyramid Generator:</strong> Write a script utilizing nested loops to print a right-angled triangle pattern of asterisks depending on user input <code>height</code> (e.g. if height is 4:
            <pre style={{ marginTop: '8px' }}><code>{`*
**
***
****`}</code></pre>
            ).
          </li>
        </ol>
      </section>
    </div>
  );
}
