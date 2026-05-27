
export default function JavaLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>Java Loops &amp; Iteration Control</h1>
        <p className="leadText">Master flow iteration in Java. In this comprehensive chapter, you will learn standard while loops, post-condition do-while loops, traditional for loops, enhanced for-each collections traversal, and labeled jumps.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Standard Loop Paths */}
      <section className="tutorialSection">
        <h2>1. Standard Iteration Loops</h2>
        <p>Loops allow statements to execute repeatedly while a condition remains true. Java offers three standard structured formats:</p>

        <div className="usageGrid">
          <div className="usageCard">
            <h4>🔄 while Loop</h4>
            <p>Checks the boolean condition <strong>first</strong>. If true, executes the block. Repeats. Useful when iteration counts are unknown.</p>
            <pre><code className="language-java">{`int count = 1;
while (count <= 3) {
    System.out.println(count);
    count++;
}`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 do-while Loop</h4>
            <p>Executes the block <strong>first</strong>, then evaluates the condition. **Guarantees at least one execution** of the loop body!</p>
            <pre><code className="language-java">{`int count = 5;
do {
    System.out.println("Runs once!");
} while (count < 3);`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 for Loop</h4>
            <p>Combines initialization, boolean check, and increment statements in one header. Best suited for set iteration bounds.</p>
            <pre><code className="language-java">{`for (int i = 0; i < 3; i++) {
    System.out.println(i);
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Enhanced For */}
      <section className="tutorialSection">
        <h2>2. Enhanced For Loop (For-Each)</h2>
        <p>Introduced in Java 5, the **Enhanced For Loop** provides a cleaner, read-only syntax to traverse arrays and collections without dealing with integer index counters or list pointer boundaries.</p>
        
        <pre><code className="language-java">{"for (dataType item : arrayOrCollection) { ... }"}</code></pre>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Traditional Index For</h3>
            <pre><code className="language-java">{`String[] cars = {"Volvo", "BMW", "Ford"};

for (int i = 0; i < cars.length; i++) {
    System.out.println(cars[i]);
}`}</code></pre>
            <p>Requires integer initialization, active bounds checking (<code>i &lt; length</code>), and element access index arithmetic.</p>
          </div>

          <div className="panelCard">
            <h3>Enhanced For-Each</h3>
            <pre><code className="language-java">{`String[] cars = {"Volvo", "BMW", "Ford"};

for (String car : cars) {
    System.out.println(car);
}`}</code></pre>
            <p>Read-only traversal with zero indexing steps. Safer from <code>ArrayIndexOutOfBoundsException</code> traps!</p>
          </div>
        </div>
      </section>

      {/* Section 3: Loop Control & Labeled Loops */}
      <section className="tutorialSection">
        <h2>3. Break, Continue &amp; Labeled Loops</h2>
        <p>You can modify standard loop behaviors using flow control tags:</p>
        <ul>
          <li><strong><code>break</code></strong>: Terminates the loop immediately and jumps to the next statement outside the loop.</li>
          <li><strong><code>continue</code></strong>: Skips the rest of the current iteration, returning straight to the condition check or update.</li>
        </ul>

        <h3>Labeled Loops: Jumping Nested Loops</h3>
        <p>In nested loops, standard <code>break</code> or <code>continue</code> only affects the innermost loop. To break or continue an **outer loop** from inside an inner loop, Java supports **Labeled Statements**.</p>
        
        <pre><code className="language-java">{`OUTER_LOOP: // Loop label identifier
for (int i = 1; i <= 3; i++) {
    
    INNER_LOOP:
    for (int j = 1; j <= 3; j++) {
        if (i == 2 && j == 2) {
            break OUTER_LOOP; // Exits both loops instantly!
        }
        System.out.println("i=" + i + ", j=" + j);
    }
}`}</code></pre>
      </section>

      {/* Section 4: Common Pitfalls */}
      <section className="tutorialSection">
        <h2>4. Loop Traps &amp; Semicolon Pitfalls ⚠️</h2>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. The Ghost Semicolon</strong>
            <pre><code className="language-java">{`// Semicolon placed immediately after header:
for (int i = 0; i < 5; i++); 
{
    System.out.println("Looping!"); // Runs once!
}`}</code></pre>
            <div className="consoleOutput">
              Output: Looping! (only prints once)
            </div>
            <p>Putting a semicolon after the loop header creates an **empty statement** loop. The block underneath is interpreted as a regular code block and runs once!</p>
          </div>

          <div className="consoleBlock">
            <strong>2. Infinite Loop Trap</strong>
            <pre><code className="language-java">{`int i = 0;
while (i < 5) {
    System.out.println(i);
    // Missing i++; update step!
}`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Loop runs infinitely, printing "0" until memory exhaustion!
            </div>
            <p>Ensure that the condition block eventually resolves to <code>false</code> by updating your counter variables.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the exact printed output of the following nested loop block:
            <pre><code>{`int total = 0;
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 2; j++) {
        if (i == j) continue;
        total += i * j;
    }
}
System.out.println("Total: " + total);`}</code></pre>
          </li>
          <li>Write a class <code>PrimeSearcher</code> that utilizes nested loops. Prompt the user for an integer <strong>Max</strong>. Display all prime numbers from 2 to Max.</li>
          <li>Write a class <code>MatrixSearch</code>. Declare a 2D integer array (matrix). Use labeled loops to search for a target value. Once found, print its row and column index, and exit all loops instantly.</li>
        </ol>
      </section>
    </div>
  );
}
