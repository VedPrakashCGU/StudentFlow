
export default function CFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>C Functions &amp; Pointer Parameters</h1>
        <p className="leadText">Master structured code blocks and memory scopes in systems programming. Learn function prototypes (declarations vs definitions), C's strict "Pass-by-Value" pipeline, simulating pass-by-reference using pointers, and stack frame recursion.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Prototypes */}
      <section className="tutorialSection">
        <h2>1. Function Prototypes (Declarations vs. Definitions)</h2>
        <p>In C, the compiler reads code from top to bottom. If you call a function in <code>main()</code> before defining its body below, the compiler will throw errors. To resolve this, C uses **Function Prototypes (Declarations)** at the top of the file, letting the compiler know the signature before resolving its body below.</p>
        
        <pre><code className="language-c">{`#include <stdio.h>

// 1. FUNCTION PROTOTYPE (Declaration)
int add(int a, int b);

int main() {
    int sum = add(5, 10); // OK! Compiler knows signature and parameter types
    printf("Sum: %d\\n", sum);
    return 0;
}

// 2. ACTUAL FUNCTION DEFINITION
int add(int a, int b) {
    return a + b;
}`}</code></pre>
      </section>

      {/* Section 2: Pass-By-Value & Pointers */}
      <section className="tutorialSection">
        <h2>2. Strict Pass-By-Value &amp; Pointer Simulations</h2>
        <p>A vital systems rule: **C is strictly Pass-by-Value**. When calling a function, the CPU duplicates the argument's raw value and pushes it onto a new stack frame. Mutating that parameter inside the function **has zero effect** on the caller's variable.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Pass-by-Value (Copy)</h3>
            <p>For standard variables, a pure copy is made. The original variable in the parent frame remains untouched.</p>
            <pre><code className="language-c">{`void increment(int num) {
    num = num + 1; // Mutates local copy
}

int x = 10;
increment(x);
printf("%d", x); // Outputs: 10`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Simulated Pass-by-Reference (Pointers)</h3>
            <p>To let a function modify a variable declared outside its scope, you must pass its **memory address** as a pointer (<code>&amp;x</code>) and **dereference** it inside using the <code>*</code> operator.</p>
            <pre><code className="language-c">{`void incrementRef(int* num) {
    *num = *num + 1; // Writes directly to RAM address!
}

int x = 10;
incrementRef(&x); // Pass address!
printf("%d", x); // Outputs: 11`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 The Swap Classic Example</h4>
          <p>Consider swapping two integers. A standard swap fails because C is pass-by-value. Pointers are mandatory:</p>
          <pre><code className="language-c">{`// Correct swap using pointer dereferencing:
void swap(int* a, int* b) {
    int temp = *a; // temp holds value inside address a
    *a = *b;       // writes value of address b to address a
    *b = temp;     // writes temp value to address b
}

int x = 10, y = 20;
swap(&x, &y); // Passes memory slots addresses! Swaps successfully!`}</code></pre>
        </div>
      </section>

      {/* Section 3: Recursion */}
      <section className="tutorialSection">
        <h2>3. Recursion &amp; CPU Stack Frames</h2>
        <p>A recursive function is a function that **calls itself**. Each recursive invocation allocates a new **Stack Frame** in the thread Stack memory. This frame holds its local parameters, return address, and transient calculations.</p>
        <p>Every recursive function must define a **Base Case** to terminate execution, otherwise stack allocations overflow allocated RAM limits, triggering a fatal crash: <strong>Segmentation Fault (Stack Overflow)</strong>.</p>

        <h3>Factorial Trace</h3>
        <pre><code className="language-c">{`int factorial(int n) {
    if (n <= 1) return 1; // Base Case
    return n * factorial(n - 1); // Recursive Step
}`}</code></pre>
        <div className="flowchart">
          factorial(3) ➔ 3 * factorial(2) ➔ 2 * factorial(1) ➔ Returns 1 ➔ Stack resolves: 3 * 2 * 1 = 6
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>What is the difference between a Function Prototype and a Function Definition? Explain why prototypes prevent implicit declaration warnings in C compilers.</li>
          <li>State the output of this C program:
            <pre><code>{`#include <stdio.h>
void alter(int x, int* y) {
    x = 100;
    *y = 200;
}
int main() {
    int a = 10, b = 20;
    alter(a, &b);
    printf("a=%d, b=%d\\n", a, b);
    return 0;
}`}</code></pre>
          </li>
          <li>Write a recursive function <code>power(int base, int exp)</code> that calculates base^exp in C. Create a correct base case, prototype it, compile, and run it.</li>
        </ol>
      </section>
    </div>
  );
}
