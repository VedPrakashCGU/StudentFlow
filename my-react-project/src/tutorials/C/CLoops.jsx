
export default function CLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>C Loops &amp; Iteration Control</h1>
        <p className="leadText">Master structured loops and repeat instructions in C. Learn standard while loops, post-condition do-while loops, traditional index for loops, flow controls, and infinite execution loop precautions.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Standard Loops */}
      <section className="tutorialSection">
        <h2>1. Standard Iteration Loops</h2>
        <p>Loops repeatedly execute a block of code while a condition remains true. C offers three core loop structures:</p>
        
        <div className="usageGrid">
          <div className="usageCard">
            <h4>🔄 while Loop</h4>
            <p>Evaluates a condition first. Block runs repeatedly while condition is non-zero truthy.</p>
            <pre><code className="language-c">{`int count = 1;
while (count <= 3) {
    printf("%d ", count);
    count++;
}`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 do-while Loop</h4>
            <p>Executes block first, then evaluates condition. **Guarantees at least one run** of the loop body!</p>
            <pre><code className="language-c">{`int count = 5;
do {
    printf("Runs once!");
} while (count < 3);`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 for Loop</h4>
            <p>Combines initialization, checking expression, and increment updates in a single header.</p>
            <pre><code className="language-c">{`for (int i = 0; i < 3; i++) {
    printf("%d ", i);
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Flow Controls */}
      <section className="tutorialSection">
        <h2>2. Loop Jumps: Break &amp; Continue</h2>
        <p>Alter standard loop flow execution pathways using jump statements:</p>
        <ul>
          <li><strong><code>break</code></strong>: Instantly terminates the loop, jumping straight to the next line of code outside the loop block.</li>
          <li><strong><code>continue</code></strong>: Skips the rest of the statements in the current iteration, jumping straight back to the loop update/condition header.</li>
        </ul>
        <pre><code className="language-c">{`for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // Skips printing 3
    if (i == 5) break;    // Exits loop early before printing 5
    printf("%d ", i);
} // Output: "1 2 4"`}</code></pre>
      </section>

      {/* Section 3: Infinite Loops */}
      <section className="tutorialSection">
        <h2>3. Infinite Loops &amp; Precautions ⚠️</h2>
        <p>An infinite loop occurs when a loop's condition never resolves to false (0). This freezes CPU execution and can hang your computer or server process.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Common Causes</h3>
            <ul>
              <li><strong>Missing Counter Updates:</strong> Forgetting to increment the loop index variable (e.g. <code>i++</code>).</li>
              <li><strong>Always-True Headers:</strong> Using non-zero constants in loop conditions.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Infinite Loop Syntaxes</h3>
            <p>In systems programming, developers sometimes write intentional infinite loops for servers or microcontroller event loops, using <code>break;</code> to exit manually:</p>
            <pre><code className="language-c">{`// Method 1:
while (1) { ... }

// Method 2:
for (;;) { ... }`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed output of the following nested loop block:
            <pre><code>{`#include <stdio.h>
int main() {
    int sum = 0;
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) {
            sum += j;
        }
    }
    printf("Sum: %d\\n", sum);
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C program that prompts the user for a positive integer <strong>N</strong>. Calculate and display the sum of all odd numbers from 1 to N using a loop.</li>
          <li>Identify the bug in the following C code segment and correct it:
            <pre><code>{`int count = 10;
while (count > 0);
{
    printf("%d ", count);
    count--;
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
