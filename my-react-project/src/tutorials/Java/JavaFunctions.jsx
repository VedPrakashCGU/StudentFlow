
export default function JavaFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>Java Methods &amp; Memory Mechanics</h1>
        <p className="leadText">Understand execution scoping and memory mechanics in Java. Learn method anatomy, Java's strict "Pass-by-Value" rules, method overloading, and call stack recursion.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Method Signatures */}
      <section className="tutorialSection">
        <h2>1. Method Anatomy &amp; Declarations</h2>
        <p>In Java, a function is called a **Method** because it must reside inside a class. A method signature specifies the scope, return type, name, and input types of the method.</p>
        
        <pre><code className="language-java">accessModifier static/non-static returnType methodName(parameterList) &#123; ... &#125;</code></pre>

        <h3>Anatomy Breakdown</h3>
        <ul>
          <li><strong>Access Modifier:</strong> Controls visibility (e.g. <code>public</code>, <code>private</code>, <code>protected</code>).</li>
          <li><strong>static/non-static:</strong> <code>static</code> methods belong to the class itself and are called without creating class instances. Non-static methods require instance objects.</li>
          <li><strong>ReturnType:</strong> The type of value returned (e.g. <code>int</code>, <code>double</code>, <code>String</code>). If it returns nothing, use <code>void</code>.</li>
          <li><strong>Parameter List:</strong> Comma-separated variable declarations representing values passed to the method.</li>
        </ul>
      </section>

      {/* Section 2: Pass-By-Value */}
      <section className="tutorialSection">
        <h2>2. Memory Mechanics: Java is "Pass-by-Value" ONLY</h2>
        <p>A crucial rule in Java: **Java is ALWAYS Pass-by-Value**. This means when you call a method, the JVM makes a **copy of the variable value** and passes that copy to the method. However, the behavior differs slightly between Primitives and References:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Passing Primitives</h3>
            <p>For primitives, a copy of the actual value is made on the stack. Editing the parameter inside the method **has no effect** on the caller's variable.</p>
            <pre><code className="language-java">{`public static void increment(int num) {
    num = num + 1;
}

int x = 10;
increment(x);
System.out.println(x); // Outputs: 10`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Passing References (Objects)</h3>
            <p>For objects, a copy of the **Reference Memory Address** is passed. 
              <ul>
                <li>Re-assigning the parameter to a new object does NOT affect the caller's variable.</li>
                <li>Mutating the object **DOES** affect the caller's object because both point to the same Heap address!</li>
              </ul>
            </p>
            <pre><code className="language-java">{`public static void update(Student s) {
    s.score = 95; // Mutates original!
    s = new Student(); // Re-assigned copy
    s.score = 50; // Edits new dummy object
}`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 The Swap Test Case</h4>
          <p>Consider a method designed to swap two Student objects. Does it work in Java?</p>
          <pre><code className="language-java">{`public static void swap(Student a, Student b) {
    Student temp = a;
    a = b;
    b = temp;
} // Swaps only the local stack copies. The caller's references are completely unchanged!`}</code></pre>
        </div>
      </section>

      {/* Section 3: Overloading */}
      <section className="tutorialSection">
        <h2>3. Method Overloading</h2>
        <p>Method overloading allows multiple methods within the same class to share the **same name**, provided they have **different parameter signatures** (different type, count, or order of parameters).</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Valid Overloading</h3>
            <pre><code className="language-java">{`// Overloaded by parameter type:
public int add(int a, int b) { return a + b; }
public double add(double a, double b) { return a + b; }

// Overloaded by parameter count:
public int add(int a, int b, int c) { return a + b + c; }`}</code></pre>
            <p>The compiler selects the correct version during build-time based on the types and arguments passed in the method call.</p>
          </div>

          <div className="panelCard">
            <h3>Invalid Overloading Trap</h3>
            <pre><code className="language-java">{`public int multiply(int a, int b) { 
    return a * b; 
}

// ERROR! Duplicate method declaration
// public double multiply(int a, int b) {
//     return (double) a * b;
// }`}</code></pre>
            <p><strong>Rule:</strong> Changing **only** the return type is not sufficient to overload a method. Doing so will trigger a compilation error!</p>
          </div>
        </div>
      </section>

      {/* Section 4: Recursion */}
      <section className="tutorialSection">
        <h2>4. Recursion &amp; The JVM Call Stack</h2>
        <p>Recursion is a technique where a method **calls itself** to solve smaller instances of a problem. Every method invocation creates a new **Stack Frame** in the JVM thread Stack memory, storing local parameters.</p>

        <div className="infoBox warning">
          <h4>Essential Components of Recursion</h4>
          <ol>
            <li><strong>Base Case:</strong> A terminating condition that stops the method from calling itself, preventing infinite loops.</li>
            <li><strong>Recursive Step:</strong> The part where the method calls itself while progressing toward the base case.</li>
          </ol>
        </div>

        <h3>Recursive Factorial Tracing</h3>
        <pre><code className="language-java">{`public static int factorial(int n) {
    if (n <= 1) return 1; // Base Case
    return n * factorial(n - 1); // Recursive Step
}`}</code></pre>

        <div className="flowchart">
          factorial(3) ➔ 3 * factorial(2) ➔ 2 * factorial(1) ➔ Returns 1 ➔ Evaluates to 3 * 2 * 1 = 6
        </div>

        <h3>The StackOverflowError Trap ⚠️</h3>
        <p>If a recursive method lacks a base case or branches too deeply, the JVM stack runs out of memory, throwing a fatal crash:</p>
        <pre className="consoleOutput" style={{ color: '#ef4444' }}>
          Exception in thread "main" java.lang.StackOverflowError
        </pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the output of this Java program:
            <pre><code>{`public class Test &#123;
    public static void modify(int[] arr) &#123;
        arr[0] = 99;
        arr = new int[]&#123;5, 6, 7&#125;;
        arr[0] = 100;
    &#125;
    public static void main(String[] args) &#123;
        int[] nums = &#123;1, 2, 3&#125;;
        modify(nums);
        System.out.println(nums[0]);
    &#125;
&#125;`}</code></pre>
          </li>
          <li>Write a class <code>MathHelpers</code>. Define overloaded static methods:
            <ul>
              <li><code>average(int a, int b)</code> returning a <code>double</code>.</li>
              <li><code>average(int a, int b, int c)</code> returning a <code>double</code>.</li>
              <li><code>average(int[] nums)</code> returning a <code>double</code>.</li>
            </ul>
          </li>
          <li>Write a recursive method <code>fibonacci(int n)</code> returning the N-th Fibonacci number. Create a base case check and explain what stack frames are allocated when calling <code>fibonacci(4)</code>.</li>
        </ol>
      </section>
    </div>
  );
}
