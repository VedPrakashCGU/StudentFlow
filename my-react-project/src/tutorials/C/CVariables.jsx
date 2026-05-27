
export default function CVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>C Variables &amp; Scoping Mechanics</h1>
        <p className="leadText">Master variable memory layouts in systems programming. In this textbook module, you will learn data allocations, scoping models (Local, Global, Static), the uninitialized local variable trap, and preprocessor macros vs compiler constants.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Variables in systems programming */}
      <section className="tutorialSection">
        <h2>1. Variables &amp; Hard Memory Allocation</h2>
        <p>In C, a variable is not just a high-level key. It represents **a physical slice of memory bytes allocated in RAM**. Because C is **statically-typed**, you must declare a variable's data type before using it, indicating exactly how many bytes the compiler must allocate during compilation.</p>
        <pre><code className="language-c">{`int x = 10;    // Compiler allocates exactly 4 bytes in memory
double y = 5.5; // Compiler allocates exactly 8 bytes in memory`}</code></pre>
      </section>

      {/* Section 2: Scoping types */}
      <section className="tutorialSection">
        <h2>2. Scoping Categories: Local vs Global vs Static</h2>
        <p>Where and how a variable is declared in C determines its **memory area**, **lifetime**, **default value**, and **visibility scope**:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Variable Type</th>
              <th>Declaration Location</th>
              <th>Memory Segment</th>
              <th>Default Value?</th>
              <th>Visibility &amp; Lifetime</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Local Variables</strong></td>
              <td>Inside a function or code block.</td>
              <td>**Stack**</td>
              <td>❌ **Garbage Value** (uninitialized bits in RAM!).</td>
              <td>Only visible inside the containing block. Destroyed when block terminates.</td>
            </tr>
            <tr>
              <td><strong>Global Variables</strong></td>
              <td>Outside all functions.</td>
              <td>**Data Segment (BSS / Data)**</td>
              <td>✅ Automatically initialized to **zero** (e.g. <code>0</code> or <code>'\0'</code>).</td>
              <td>Visible globally. Created at program startup, destroyed at program shutdown.</td>
            </tr>
            <tr>
              <td><strong>Static Variables</strong></td>
              <td>Inside a function with the keyword <code>static</code>.</td>
              <td>**Data Segment**</td>
              <td>✅ Automatically initialized to **zero**.</td>
              <td>Only visible inside the function where declared, but **retains its value** across calls!</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>⚠️ The Dangerous Local Garbage Value Trap</h4>
          <p>Local variables in C **do not** receive safe default values. If you read a local variable before assigning a value, it returns whatever junk binary bits happen to reside at that stack memory address! This can cause highly unpredictable runtime bugs.</p>
          <pre><code className="language-c">{`void test() {
    int age; // Local variable on Stack. Hold garbage value!
    printf("%d", age); // Prints junk digits (e.g. -2147483648 or 45899)!
}`}</code></pre>
        </div>

        <h3>Static Variables Example</h3>
        <p>A static variable preserves its value across multiple function calls. It is initialized only once:</p>
        <pre><code className="language-c">{`void counter() {
    static int count = 0; // Initialized only on the first call
    count++;
    printf("Count: %d\\n", count);
}

int main() {
    counter(); // Count: 1
    counter(); // Count: 2
    counter(); // Count: 3
}`}</code></pre>
      </section>

      {/* Section 3: Constants */}
      <section className="tutorialSection">
        <h2>3. Preprocessor Macros (#define) vs. Compiler Constants (const)</h2>
        <p>C offers two distinct methods to create immutable constant values. They operate at entirely different stages of the compilation pipeline:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Macros (#define)</h3>
            <span className="conceptBadge">Preprocessor Level</span>
            <p>Replaced globally during the Preprocessing stage before compilation. Macros possess no memory address and have no type safety.</p>
            <pre><code className="language-c">{`#define PI 3.14159
// Preprocessor replaces all "PI" with "3.14159" inside code`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>2. Compiler Constants (const)</h3>
            <span className="conceptBadge">Compiler Level</span>
            <p>Evaluated during the Compilation phase. Allocated memory, type-checked, and protected by read-only rules.</p>
            <pre><code className="language-c">{`const double PI = 3.14159;
// PI = 3.14; // Compiler Error!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed outputs of the following program:
            <pre><code>{`#include <stdio.h>
void func() {
    int x = 0;
    static int y = 0;
    x++; y++;
    printf("x=%d, y=%d\\n", x, y);
}
int main() {
    func();
    func();
    return 0;
}`}</code></pre>
          </li>
          <li>Explain why uninitialized global variables print <code>0</code>, whereas uninitialized local variables print garbage values, referencing Stack and Data Segments.</li>
          <li>Write a C program that declares constant variables for maximum student bounds (<code>MAX_STUDENTS = 60</code>) using both <code>#define</code> and <code>const</code> variables. Choose correct naming conventions.</li>
        </ol>
      </section>
    </div>
  );
}
