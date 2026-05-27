
export default function COperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>C Operators &amp; Bitwise Logic</h1>
        <p className="leadText">Master mathematical expressions and hardware-level operations in C. Learn arithmetic division rules, the integer-only modulo constraint, logical short-circuiting, and low-level bitwise registers masking.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Categories */}
      <section className="tutorialSection">
        <h2>1. Operator Classification Matrix</h2>
        <p>Operators perform manipulations on values and variable memory registers. C includes both high-level arithmetic and low-level bitwise hardware-level systems operators:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Symbols</th>
              <th>Behavior Description</th>
              <th>Code Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Arithmetic</strong></td>
              <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code></td>
              <td>Basic mathematical calculations.</td>
              <td><code>int x = 10 % 3; // 1</code></td>
            </tr>
            <tr>
              <td><strong>Relational</strong></td>
              <td><code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td>Compares values. Returns <code>1</code> (true) or <code>0</code> (false).</td>
              <td><code>int ok = (a &gt;= b);</code></td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>&&</code>, <code>||</code>, <code>!</code></td>
              <td>Boolean logic. AND (<code>&&</code>), OR (<code>||</code>), NOT (<code>!</code>).</td>
              <td><code>int check = (x &gt; 5 && y &lt; 10);</code></td>
            </tr>
            <tr>
              <td><strong>Bitwise Systems</strong></td>
              <td><code>&amp;</code>, <code>|</code>, <code>^</code>, <code>~</code></td>
              <td>Manipulates individual binary bits of integer values directly in CPU registers.</td>
              <td><code>int result = 5 &amp; 1; // Bitwise AND</code></td>
            </tr>
            <tr>
              <td><strong>Bitwise Shifts</strong></td>
              <td><code>&lt;&lt;</code>, <code>&gt;&gt;</code></td>
              <td>Shifts all binary bits of a value to the left or right by N positions.</td>
              <td><code>int val = 1 &lt;&lt; 3; // Shifts bits left, multiplies by 8</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Division and Modulo */}
      <section className="tutorialSection">
        <h2>2. Division Mechanics &amp; Modulo Constraints</h2>
        <p>In C, dividing two integer variables yields another integer, silently dropping any fractional remainder:</p>
        <pre><code className="language-c">{`int a = 5;
int b = 2;
double result = a / b; // Evaluates to 2.0 (fractional part is truncated first!)

double correctResult = (double) a / b; // Evaluates to 2.5`}</code></pre>

        <div className="infoBox warning">
          <h4>⚠️ The Modulo Integer-Only Constraint</h4>
          <p>Unlike languages like Python or Java where modulo (<code>%</code>) can be used on decimals, the C modulo operator works **strictly on Integer types** (e.g. <code>char</code>, <code>int</code>, <code>long</code>). Applying modulo to a <code>float</code> or <code>double</code> will trigger an immediate compiler build failure!</p>
          <pre><code className="language-c">{`double x = 5.5;
// int rem = x % 2; // ERROR! Compiler fails instantly.

// Correct: Use standard fmod() from <math.h> library for floats
#include <math.h>
double rem = fmod(x, 2);`}</code></pre>
        </div>
      </section>

      {/* Section 3: Bitwise Systems */}
      <section className="tutorialSection">
        <h2>3. Low-Level Bitwise Systems Operations</h2>
        <p>Bitwise operators let you manipulate the individual binary bits of integer variables directly. This is vital in embedded programming to control hardware registers or read device flags:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Logical Bitwise Operators</h3>
            <ul>
              <li><strong>AND (<code>&amp;</code>)</strong>: Yields 1 only if both matching bits are 1. Useful for masking out target flags.
                <pre><code>{`  0101 (5)
& 0011 (3)
  ----
  0001 (1)`}</code></pre>
              </li>
              <li><strong>OR (<code>|</code>)</strong>: Yields 1 if either bit is 1. Useful for setting flags.</li>
              <li><strong>XOR (<code>^</code>)</strong>: Yields 1 if bits differ.</li>
              <li><strong>NOT (<code>~</code>)</strong>: Flips all binary bits.</li>
            </ul>
          </div>

          <div className="panelCard">
            <h3>Bitwise Shifts (Shifting Registers)</h3>
            <ul>
              <li><strong>Left Shift (<code>&lt;&lt;</code>)</strong>: Shifts bits to the left, filling void spaces with 0. Effectively multiplies numbers by 2 for each position shifted.
                <pre><code>{`int x = 5; // 0000 0101 (binary)
int y = x << 1; // 0000 1010 (10)
int z = x << 2; // 0001 0100 (20)`}</code></pre>
              </li>
              <li><strong>Right Shift (<code>&gt;&gt;</code>)</strong>: Shifts bits to the right. Effectively integer-divides numbers by 2.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Address Comparison */}
      <section className="tutorialSection">
        <h2>4. Relational Array Address Comparison Trap ⚠️</h2>
        <p>Since C has no high-level string objects, comparing character arrays (strings) using relational double equals (<code>==</code>) does **not** compare their character contents. Instead, it compares the physical memory start addresses of the two array structures!</p>
        <pre><code className="language-c">{`char str1[] = "hello";
char str2[] = "hello";

if (str1 == str2) {
    printf("Same Reference Address\\n");
} else {
    printf("Different Addresses\\n"); // Prints this!
}`}</code></pre>
        <p><strong>Correct Content Check:</strong> To compare the actual character contents of strings in C, you must use the standard library function <strong><code>strcmp()</code></strong> from the <code>&lt;string.h&gt;</code> header.</p>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact decimal results of the following bitwise register calculations:
            <pre><code>{`int a = 12; // 1100
int b = 10; // 1010
int resultAND = a & b;
int resultXOR = a ^ b;
int resultShift = a >> 1;
printf("%d %d %d\\n", resultAND, resultXOR, resultShift);`}</code></pre>
          </li>
          <li>Explain what happens compile-time and runtime if you attempt to calculate `float rem = 9.5 % 3.0;` inside a C function, and provide the correct library implementation to resolve it.</li>
          <li>Write a C program that prompts the user to enter two numbers. Print <code>1</code> (true) if the first number is an even number AND the second is positive, and <code>0</code> (false) otherwise, using clean, flat logic.</li>
        </ol>
      </section>
    </div>
  );
}
