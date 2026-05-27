
export default function CppLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>C++ Loops &amp; Range-based Iteration</h1>
        <p className="leadText">Master flow control and iteration in modern C++. Learn standard while loops, post-condition do-while loops, traditional index for loops, and C++11 range-based for loops.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Standard Loops */}
      <section className="tutorialSection">
        <h2>1. Standard Iteration Loops</h2>
        <p>Loops repeatedly execute code statements while a condition is non-zero truthy. C++ offers three core loop formats:</p>
        
        <div className="usageGrid">
          <div className="usageCard">
            <h4>🔄 while Loop</h4>
            <p>Checks conditions first. Repeats execution while the condition stays true.</p>
            <pre><code className="language-cpp">{`int count = 1;
while (count <= 3) {
    std::cout << count << " ";
    count++;
}`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 do-while Loop</h4>
            <p>Executes block once before checking conditions, guaranteeing at least one run.</p>
            <pre><code className="language-cpp">{`int count = 5;
do {
    std::cout << "Runs once!";
} while (count < 3);`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 for Loop</h4>
            <p>Standard index counter loop specifying initialization, checks, and updates.</p>
            <pre><code className="language-cpp">{`for (int i = 0; i < 3; i++) {
    std::cout << i << " ";
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Range-based For */}
      <section className="tutorialSection">
        <h2>2. Modern Range-based For Loop (C++11)</h2>
        <p>Introduced in C++11, the **Range-based For Loop** provides a clean, elegant syntax to iterate over iterable collections (like native arrays or <code>std::vector</code>) without dealing with indices or pointers.</p>
        
        <pre><code className="language-cpp">for (const auto&amp; item : collection) &#123; ... &#125;</code></pre>

        <h3>Detailed Syntax Breakdown</h3>
        <ul>
          <li><strong><code>auto</code></strong>: The compiler automatically infers the correct data type of the items in the collection, avoiding manual type specification.</li>
          <li><strong><code>&amp;</code> (Reference)</strong>: Passes items by reference. This is a critical performance optimization! By default, loops duplicate collection elements in memory on each iteration. Passing by reference **prevents expensive copying overhead**, which is especially important for complex structures or large strings.</li>
          <li><strong><code>const</code></strong>: Declares the reference as read-only, preventing accidental mutation of elements inside the loop body.</li>
        </ul>

        <h3>Code Example: Array Traversal</h3>
        <pre><code className="language-cpp">{`#include <iostream>
#include <vector>

int main() {
    std::vector<std::string> names = {"Alice", "Bob", "Charlie"};
    
    // Clean, high-performance, read-only iteration:
    for (const auto& name : names) {
        std::cout << name << "\\n";
    }
    return 0;
}`}</code></pre>
      </section>

      {/* Section 3: Loop Controls */}
      <section className="tutorialSection">
        <h2>3. Loop Jumps: Break &amp; Continue</h2>
        <p>You can modify standard loop behaviors using flow control tags:</p>
        <ul>
          <li><strong><code>break</code></strong>: Terminates the loop immediately and jumps to the next statement outside the loop.</li>
          <li><strong><code>continue</code></strong>: Skips the rest of the current iteration, returning straight to the condition check or update.</li>
        </ul>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact printed output of this C++ loop block:
            <pre><code>{`#include <iostream>
int main() {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 2; j++) {
            if (i == j) continue;
            total += i * j;
        }
    }
    std::cout << "Total: " << total << "\\n";
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C++ program that initializes a <code>std::vector&lt;int&gt;</code> of numbers. Use a C++11 range-based for loop with `const auto&` to print all elements doubled, and explain the memory/performance benefits of utilizing reference signs.</li>
        </ol>
      </section>
    </div>
  );
}
