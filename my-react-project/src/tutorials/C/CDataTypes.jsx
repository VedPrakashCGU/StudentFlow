
export default function CDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>C Data Types, Sizes &amp; stdbool</h1>
        <p className="leadText">Dive into systems data architectures. Learn basic C types, size modifiers, platform-dependent bytes using sizeof(), explicit casting promotions, and classic C boolean representations.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Basic Types */}
      <section className="tutorialSection">
        <h2>1. Basic Data Types &amp; Size Modifiers</h2>
        <p>In C, data types specify the exact amount of hardware memory bytes allocated and the binary format (e.g. integer or floating point) of the stored value. C uses four primary basic types, which can be modified using **Size Modifiers** (<code>short</code>, <code>long</code>) and **Sign Modifiers** (<code>signed</code>, <code>unsigned</code>).</p>
        
        <div className="infoBox warning">
          <h4>Understanding Sign Modifiers</h4>
          <ul>
            <li><strong>signed:</strong> The default behavior. The most significant bit of the variable is reserved as the sign-bit (determines positive or negative).</li>
            <li><strong>unsigned:</strong> Removes the sign-bit completely. Variable stores only positive values and zero, doubling the maximum positive numerical range!</li>
          </ul>
        </div>

        <h3>Typical Sizing Matrix (32/64-bit Systems)</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Basic Category</th>
              <th>Data Type</th>
              <th>Size (Bytes)</th>
              <th>Format Specifier</th>
              <th>Value Range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Character</td>
              <td><code>char</code></td>
              <td>1 byte</td>
              <td><code>%c</code></td>
              <td>-128 to 127</td>
            </tr>
            <tr>
              <td rowspan="4">Integer</td>
              <td><code>short int</code></td>
              <td>2 bytes</td>
              <td><code>%hd</code></td>
              <td>-32,768 to 32,767</td>
            </tr>
            <tr>
              <td><code>int</code></td>
              <td>4 bytes</td>
              <td><code>%d</code> or <code>%i</code></td>
              <td>-2 Billion to 2 Billion</td>
            </tr>
            <tr>
              <td><code>unsigned int</code></td>
              <td>4 bytes</td>
              <td><code>%u</code></td>
              <td>0 to 4.2 Billion</td>
            </tr>
            <tr>
              <td><code>long long int</code></td>
              <td>8 bytes</td>
              <td><code>%lld</code></td>
              <td>-9 Quintillion to 9 Quintillion</td>
            </tr>
            <tr>
              <td rowspan="2">Floating-Point</td>
              <td><code>float</code></td>
              <td>4 bytes</td>
              <td><code>%f</code></td>
              <td>Single-precision decimal</td>
            </tr>
            <tr>
              <td><code>double</code></td>
              <td>8 bytes</td>
              <td><code>%lf</code></td>
              <td>Double-precision decimal</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: sizeof() */}
      <section className="tutorialSection">
        <h2>2. The sizeof() Operator</h2>
        <p>Because C is designed to compile on varied hardware architectures, data type sizes (like <code>int</code>) are **platform-dependent** (e.g. an integer could occupy 2 bytes on an embedded microcontroller, but 4 bytes on a standard x86-64 desktop!).</p>
        <p>To safely determine the exact bytes allocated by your compiler on the current target machine, C provides the built-in compile-time **<code>sizeof()</code>** operator:</p>

        <pre><code className="language-c">{`#include <stdio.h>

int main() {
    int x = 10;
    printf("Size of int: %zu bytes\\n", sizeof(int));   // Outputs: 4 bytes
    printf("Size of x: %zu bytes\\n", sizeof(x));       // Outputs: 4 bytes
    printf("Size of double: %zu bytes\\n", sizeof(double)); // Outputs: 8 bytes
    return 0;
}`}</code></pre>
      </section>

      {/* Section 3: Casting */}
      <section className="tutorialSection">
        <h2>3. Type Conversion: Implicit vs. Explicit</h2>
        <p>Type conversion converts a variable of one type to another. C handles conversions in two ways:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Implicit Conversion (Promotion)</h3>
            <p>Automatic promotions handled by the compiler when performing operations across mixed types. Smaller types are promoted to larger sizes to prevent data loss.</p>
            <pre><code className="language-c">{`int num = 10;
double price = 5.5;
double total = num + price; 
// num is promoted implicitly to double (10.0)`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>2. Explicit Conversion (Casting)</h3>
            <p>Forced manual conversions requested by the programmer using parenthesized type tags. Useful to force decimal divisions.</p>
            <pre><code className="language-c">{`int sum = 5, count = 2;
double avg = sum / count; // Integer division! Truncates to 2.0

double realAvg = (double) sum / count; 
// Forced cast! Evaluates to 2.5`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Booleans */}
      <section className="tutorialSection">
        <h2>4. Classic C Booleans &amp; modern stdbool.h</h2>
        <p>Classic C (prior to the C99 standard revision) **has no native boolean data type**. Instead, integers are used to represent conditions:</p>
        <ul>
          <li><strong>Falsiness:</strong> Represented by exactly numerical <strong><code>0</code></strong>.</li>
          <li><strong>Truthiness:</strong> Represented by **any non-zero numerical value** (including negative numbers!).</li>
        </ul>
        <pre><code className="language-c">{`if (5) {
    printf("Always runs because 5 is non-zero truthy!\\n");
}
if (-1) {
    printf("Also runs because -1 is non-zero truthy!\\n");
}`}</code></pre>

        <h3>Modern C99 Booleans</h3>
        <p>The C99 standard introduced the header library <strong><code>&lt;stdbool.h&gt;</code></strong>. Importing this header maps macros so you can use standard booleans:</p>
        <pre><code className="language-c">{`#include <stdbool.h> // Required import

bool isActive = true;  // Under the hood, true resolves to 1
bool isLogged = false; // Under the hood, false resolves to 0`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Write a C program that prints the exact size of <code>char</code>, <code>int</code>, <code>float</code>, <code>double</code>, and <code>long long int</code> on your machine using <code>sizeof()</code>. Use the correct <code>%zu</code> format specifier.</li>
          <li>Predict the output of the following arithmetic code block:
            <pre><code>{`int x = 5;
double y = 2.5;
int result = x * y;
printf("Result: %d\\n", result);`}</code></pre>
          </li>
          <li>Trace the following program and state if it compiles, and explain what it prints:
            <pre><code>{`#include <stdio.h>
int main() {
    int check = -50;
    if (check) {
        printf("Yes\\n");
    } else {
        printf("No\\n");
    }
    return 0;
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
