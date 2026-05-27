
export default function CppIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>C++ Introduction &amp; Streams</h1>
        <p className="leadText">Welcome to C++! In this detailed, textbook-style module, you will learn the object-oriented and generic extensions of C++, explore namespaces, analyze compilation linkages, and master standard stream buffers.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is C++ */}
      <section className="tutorialSection">
        <h2>1. What is C++?</h2>
        <p>C++ is a powerful, statically-typed, multi-paradigm systems programming language designed by **Bjarne Stroustrup** in 1979 at Bell Labs. Originally named **"C with Classes"** as an extension of C, it was renamed **C++** in 1983 (utilizing the increment operator <code>++</code> to signify its position as a superior successor to C).</p>
        
        <p>C++ is a **multi-paradigm** language, which means it supports several programming styles:</p>
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>C++ Programming Paradigms</strong>
            <ul>
              <li><strong>Procedural Programming:</strong> Step-by-step structural routines (inherited from C).</li>
              <li><strong>Object-Oriented Programming (OOP):</strong> Classes, Objects, Inheritance, Polymorphism, and Encapsulation.</li>
              <li><strong>Generic Programming:</strong> Type-agnostic templates (enables standard STL containers like vectors and maps).</li>
              <li><strong>Functional Programming:</strong> Lambda expressions, inline functions, and functional pointers (modern C++).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Namespace std */}
      <section className="tutorialSection">
        <h2>2. Standard Headers &amp; Namespaces</h2>
        <p>In large software systems, separate code files or libraries might declare functions with matching names, causing compiler naming collisions. To prevent this, C++ uses **Namespaces** to isolate library declarations.</p>
        <p>Every utility in the C++ Standard Library is declared inside the standard namespace <strong><code>std</code></strong>. To access them, you must prefix declarations with <code>std::</code> or declare a global binding using the <code>using</code> directive:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Prefix (Recommended)</h3>
            <p>Explicitly defines the namespace boundary. Safe for large production systems.</p>
            <pre><code className="language-cpp">{`#include <iostream>

int main() {
    std::cout << "Hello!"; // Explicit namespace
    return 0;
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>using namespace std (Shorthand)</h3>
            <p>Shorthand for quick scripts. Tells the compiler to search the <code>std</code> namespace automatically.</p>
            <pre><code className="language-cpp">{`#include <iostream>
using namespace std; // Global namespace import

int main() {
    cout << "Hello!"; // Shorthand OK
    return 0;
}`}</code></pre>
            <em style={{ fontSize: '11px', color: '#64748b' }}>⚠️ Warning: Global "using" in headers is bad practice as it causes name pollution!</em>
          </div>
        </div>
      </section>

      {/* Section 3: Anatomy of C++ Code */}
      <section className="tutorialSection">
        <h2>3. Anatomy of a C++ Program</h2>
        <p>A standard starting C++ script introduces stream structures and output flushes:</p>
        
        <pre><code className="language-cpp">{`#include <iostream> // Input/Output stream header
using namespace std;

int main() {
    // cout is standard output stream, << is insertion operator
    cout << "Hello, C++!" << endl; 
    return 0;
}`}</code></pre>

        <h3>Detailed Code Walkthrough</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Syntax Segment</th>
              <th>Technical Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>#include &lt;iostream&gt;</code></td>
              <td>Preprocessor directive that imports the **Input/Output Stream Header**. It defines standard streams like <code>cout</code> and <code>cin</code>.</td>
            </tr>
            <tr>
              <td><code>cout</code></td>
              <td>Standard Output Stream object linked directly to the system console. Pronounced "see-out".</td>
            </tr>
            <tr>
              <td><code>&lt;&lt;</code></td>
              <td>The **Stream Insertion Operator**. Directs the text or variable data on its right into the output stream buffer on its left. Can be chained: <code>cout &lt;&lt; "X: " &lt;&lt; x;</code>.</td>
            </tr>
            <tr>
              <td><code>endl</code></td>
              <td>Standard manipulator that appends a platform-specific newline character (<code>\n</code>) **and forces a stream buffer flush** (guarantees text is rendered on-screen immediately).</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4: Compilation */}
      <section className="tutorialSection">
        <h2>4. Compilation, Linking &amp; The STL</h2>
        <p>Like C, C++ is compiled directly to native machine code. You compile files using the C++ compiler **`g++`** (or Clang `clang++`):</p>
        <pre><code>g++ main.cpp -o myapp && ./myapp</code></pre>

        <h3>Introduction to the STL</h3>
        <p>The **Standard Template Library (STL)** is a collection of pre-written C++ classes and algorithms that speed up software development. The STL consists of three primary components:</p>
        <ul>
          <li><strong>Containers:</strong> Dynamic data structures used to store collections of data (e.g. <code>std::vector</code>, <code>std::map</code>, <code>std::set</code>).</li>
          <li><strong>Algorithms:</strong> Optimized functions used to process containers (e.g. <code>std::sort</code>, <code>std::reverse</code>, <code>std::binary_search</code>).</li>
          <li><strong>Iterators:</strong> Smart pointers used to traverse container elements seamlessly.</li>
        </ul>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Who designed C++, in what year, and what does the double plus `++` in the name represent?</li>
          <li>Explain why placing <code>using namespace std;</code> globally inside a header file (<code>.h</code>) is considered a dangerous programming practice.</li>
          <li>Write a C++ program that prompts the user to compile and run a script using <code>g++</code> that prints your age and country on two lines. Use explicit namespace scope tags (<code>std::cout</code>) instead of importing standard namespaces globally.</li>
        </ol>
      </section>
    </div>
  );
}
