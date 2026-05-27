
export default function CppFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>C++ Functions &amp; Reference Parameters</h1>
        <p className="leadText">Master execution memory scopes in C++. Learn function prototypes (declarations vs definitions), function overloading, and C++'s native "Passing by Reference" (using references &amp;) to perform high-performance, clean mutations.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Prototypes */}
      <section className="tutorialSection">
        <h2>1. Function Prototypes</h2>
        <p>In C++, functions must be declared before they are called. A **Function Prototype (Declaration)** at the top of the file lets the compiler know the signature (name, return type, and parameters) before resolving its actual body defined at the bottom:</p>
        
        <pre><code className="language-cpp">{`#include <iostream>

// FUNCTION PROTOTYPE (Declaration)
int multiply(int a, int b);

int main() {
    int result = multiply(4, 5); // Compiler matches signature successfully
    std::cout << "Result: " << result << "\\n";
    return 0;
}

// ACTUAL DEFINITION
int multiply(int a, int b) {
    return a * b;
}`}</code></pre>
      </section>

      {/* Section 2: Reference Parameters */}
      <section className="tutorialSection">
        <h2>2. C++ True Passing by Reference (&amp;)</h2>
        <p>In standard C, passing by reference is simulated by passing pointer addresses. **C++ introduces native Reference Parameters (using the `&` operator)**. A reference acts as an **Alias (an alternative name)** for the caller's variable. Any read or write to the parameter directly reads or writes to the caller's variable without memory copying!</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Evaluation Method</th>
              <th>Parameter Signature</th>
              <th>How to Call It</th>
              <th>Syntax Inside Body</th>
              <th>Memory Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Pass by Value</strong></td>
              <td><code>void f(int x)</code></td>
              <td><code>f(a)</code></td>
              <td><code>x = 99;</code></td>
              <td>Copy is made on stack. Original variable is unaffected. Slow for large objects.</td>
            </tr>
            <tr>
              <td><strong>Pass by Pointer</strong> (C-style)</td>
              <td><code>void f(int* x)</code></td>
              <td><code>f(&amp;a)</code></td>
              <td><code>*x = 99;</code> (Requires dereference <code>*</code>)</td>
              <td>Memory address passed. Syntax is complex and prone to null-pointer bugs.</td>
            </tr>
            <tr>
              <td><strong>Pass by Reference</strong> (C++ native)</td>
              <td><code>void f(int&amp; x)</code></td>
              <td><code>f(a)</code> (Clean syntax!)</td>
              <td><code>x = 99;</code> (No pointers needed!)</td>
              <td>Creates a memory alias to the original variable. High-performance, clean, and safe!</td>
            </tr>
          </tbody>
        </table>

        <h3>The Classic Swap Comparison</h3>
        <p>Contrast C-style pointer swapping with modern, clean C++ reference swapping:</p>
        <div className="dualPanel">
          <div className="panelCard">
            <h3>C-style Pointer Swap</h3>
            <pre><code className="language-cpp">{`void swapPtr(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int x = 10, y = 20;
swapPtr(&x, &y); // Requires address-of`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>C++ Reference Swap</h3>
            <pre><code className="language-cpp">{`void swapRef(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int x = 10, y = 20;
swapRef(x, y); // Clean call! No pointer tags.`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Overloading */}
      <section className="tutorialSection">
        <h2>3. Function Overloading</h2>
        <p>C++ supports **Function Overloading**: declaring multiple functions in the same scope with the **same name**, provided they have **different parameter signatures** (different type, count, or order of parameters).</p>
        <pre><code className="language-cpp">{`int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }`}</code></pre>
        <em style={{ fontSize: '11px', color: '#64748b' }}>Note: Changing only the return type is invalid and triggers compiler errors!</em>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the output of this C++ program:
            <pre><code>{`#include <iostream>
void modify(int x, int& y) {
    x = 100;
    y = 200;
}
int main() {
    int a = 10, b = 20;
    modify(a, b);
    std::cout << "a=" << a << " b=" << b << "\\n";
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C++ class <code>MathHelpers</code>. Define overloaded static functions:
            <ul>
              <li><code>average(int a, int b)</code> returning <code>double</code>.</li>
              <li><code>average(double a, double b)</code> returning <code>double</code>.</li>
            </ul>
          </li>
          <li>Write a recursive function <code>sumRange(int n)</code> returning the sum of numbers from 1 to N. Traces its execution and explain how stack frames are resolved.</li>
        </ol>
      </section>
    </div>
  );
}
