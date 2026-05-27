
export default function CppVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>C++ Variables &amp; compile-time constexpr</h1>
        <p className="leadText">Master variable memory footprints and constant optimization. Learn strong typing allocations, variable lifetimes (Local, Global, Static), standard constants, and C++11 constexpr compile-time evaluations.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Typing */}
      <section className="tutorialSection">
        <h2>1. Variables &amp; Static Typings</h2>
        <p>Like C, C++ is a **statically-typed** language. You must explicitly declare the data type of every variable before accessing it, indicating to the compiler how many bytes of physical hardware RAM to allocate:</p>
        <pre><code className="language-cpp">{`int score = 100;    // Allocates exactly 4 bytes in memory
double price = 9.99; // Allocates exactly 8 bytes in memory`}</code></pre>
      </section>

      {/* Section 2: Lifetimes */}
      <section className="tutorialSection">
        <h2>2. Scopes &amp; Lifetimes: Local vs Global vs Static</h2>
        <p>Variables in C++ exist inside specific memory segments based on where they are declared:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Variable Type</th>
              <th>Declaration Location</th>
              <th>Memory Segment</th>
              <th>Default Value?</th>
              <th>Visibility Scope &amp; Lifetime</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Local Variables</strong></td>
              <td>Inside a function or curly brace block.</td>
              <td>**Stack**</td>
              <td>❌ **Garbage Value** (junk memory remnants!).</td>
              <td>Only visible inside the containing block. Destroyed when scope terminates.</td>
            </tr>
            <tr>
              <td><strong>Global Variables</strong></td>
              <td>Outside all functions.</td>
              <td>**Data Segment**</td>
              <td>✅ Automatically initialized to **zero** (or null).</td>
              <td>Visible globally across the entire file. Lives for program duration.</td>
            </tr>
            <tr>
              <td><strong>Static Variables</strong></td>
              <td>Inside a function with the keyword <code>static</code>.</td>
              <td>**Data Segment**</td>
              <td>✅ Automatically initialized to **zero**.</td>
              <td>Only visible inside the function, but **retains its value** across calls!</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>⚠️ Uninitialized Local Garbage Warning</h4>
          <p>Local stack variables hold **garbage values** by default in C++. Attempting to read them before assignment yields raw memory remnants, causing bugs:</p>
          <pre><code className="language-cpp">{`void calculate() {
    int score; // Stack garbage
    // score = score + 5; // ERROR! Highly unpredictable output.
}`}</code></pre>
        </div>
      </section>

      {/* Section 3: constexpr */}
      <section className="tutorialSection">
        <h2>3. Type-Safe Constants: const vs. constexpr (C++11)</h2>
        <p>C++ provides three methods to declare constants. The introduction of <code>constexpr</code> in C++11 changed how compiler optimization works:</p>

        <div className="usageGrid">
          <div className="usageCard">
            <h4>1. Preprocessor Macros (#define)</h4>
            <p>Replaced rawly during preprocessing. No types, no scoping, no memory addresses. Hard to debug.</p>
            <pre><code className="language-cpp">#define LIMIT 100</code></pre>
          </div>

          <div className="usageCard">
            <h4>2. Compiler Constants (const)</h4>
            <p>Type-safe compiler variables. Read-only at runtime. May be computed dynamically during program execution.</p>
            <pre><code className="language-cpp">{`int x = 5;
const int LIMIT = x * 2; // Computed at runtime`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>3. Constant Expressions (constexpr)</h4>
            <p>Introduced in C++11. Instructs the compiler that the value **can be computed entirely at compile-time**!</p>
            <pre><code className="language-cpp">{`// Wipes out runtime calculation overhead!
constexpr int LIMIT = 100 * 5; // Compile-time`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 Compile-Time Functions with constexpr</h4>
          <p>You can even mark functions as <code>constexpr</code>! If the arguments passed are compile-time constants, the compiler executes the function during build-time, embedding the raw result straight into the executable binary!</p>
          <pre><code className="language-cpp">{`constexpr int square(int x) {
    return x * x;
}

int main() {
    constexpr int val = square(5); // Computed at compile-time!
    // Result is identical to writing: constexpr int val = 25;
}`}</code></pre>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed outputs of this C++ program:
            <pre><code>{`#include <iostream>
void test() {
    int a = 0;
    static int b = 0;
    a++; b++;
    std::cout << "a=" << a << " b=" << b << "\\n";
}
int main() {
    test();
    test();
    return 0;
}`}</code></pre>
          </li>
          <li>Explain the differences between `const` and `constexpr` variables in C++11. In what scenario is a variable permitted to be `const` but forbidden from being `constexpr`?</li>
          <li>Write a C++ program that defines a <code>constexpr</code> function named <code>cube(int x)</code>. Initialize a <code>constexpr</code> variable using this function, print it using <code>std::cout</code>, and explain why this improves program performance.</li>
        </ol>
      </section>
    </div>
  );
}
