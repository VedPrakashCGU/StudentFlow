
export default function JavaVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>Java Variables &amp; Strong Typing</h1>
        <p className="leadText">Master Java's strong, static typing model. In this module, you will learn variable declarations, memory locations, scope boundaries (Local, Instance, Static), constants, and variable lifetime rules.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Variables in Static Typing */}
      <section className="tutorialSection">
        <h2>1. Variables &amp; Static Typing</h2>
        <p>A variable is a named storage location in memory that holds a value of a specific type. Unlike dynamically-typed languages (like Python or JavaScript), Java is **statically-typed**. This means you must explicitly declare the **Data Type** of the variable before you can use it, and that type **cannot change** during the lifetime of the program.</p>
        
        <div className="dualPanel">
          <div className="panelCard">
            <h3>Java (Static Typing)</h3>
            <span className="conceptBadge">Compile-Time Checked</span>
            <pre><code className="language-java">{`int number = 10;
// number = "hello"; // Compile Error!
number = 20;        // OK`}</code></pre>
            <p>The compiler enforces variable type constraints before runtime, avoiding runtime crashes due to mismatched values.</p>
          </div>

          <div className="panelCard">
            <h3>Python (Dynamic Typing)</h3>
            <span className="conceptBadge">Runtime Checked</span>
            <pre><code className="language-python">{`number = 10
number = "hello"  # OK (type changes dynamically)
`}</code></pre>
            <p>Variables hold references to values of any type, which can change freely at runtime. Easy to script but prone to hidden runtime errors.</p>
          </div>
        </div>

        <h3>Variable Declaration Syntax</h3>
        <p>The basic syntax for declaring and initializing a variable is:</p>
        <pre><code className="language-java">dataType variableName = initialValue;</code></pre>
        <ul>
          <li><strong><code>dataType</code></strong>: The type of data to store (e.g. <code>int</code>, <code>double</code>, <code>String</code>).</li>
          <li><strong><code>variableName</code></strong>: An identifier to access the variable. Must follow naming conventions.</li>
          <li><strong><code>=</code></strong>: The assignment operator (evaluated from right to left).</li>
          <li><strong><code>initialValue</code></strong>: The starting value stored inside the variable.</li>
        </ul>
      </section>

      {/* Section 2: Variable Categories */}
      <section className="tutorialSection">
        <h2>2. Variable Scopes: Local vs Instance vs Static</h2>
        <p>In Java, where and how a variable is declared determines its **memory location**, **default value**, and **visibility scope**.</p>

        <div className="infoBox warning">
          <h4>Three Types of Variables in Java</h4>
          <table className="tutorialTable">
            <thead>
              <tr>
                <th>Variable Type</th>
                <th>Location of Declaration</th>
                <th>Memory Area</th>
                <th>Default Values?</th>
                <th>Visibility Scope</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Local Variables</strong></td>
                <td>Declared inside a method, constructor, or block.</td>
                <td><strong>Stack</strong></td>
                <td>❌ **No default value**. Must be explicitly initialized before first read!</td>
                <td>Only visible inside the specific method or code block where declared.</td>
              </tr>
              <tr>
                <td><strong>Instance Variables</strong></td>
                <td>Declared inside a class but outside any methods (without <code>static</code>).</td>
                <td><strong>Heap</strong></td>
                <td>✅ **Has default values** (e.g. <code>0</code>, <code>0.0</code>, <code>false</code>, <code>null</code>).</td>
                <td>Visible inside all non-static methods of the class. Belongs to specific objects.</td>
              </tr>
              <tr>
                <td><strong>Static (Class) Variables</strong></td>
                <td>Declared inside a class with the keyword <code>static</code>.</td>
                <td><strong>Method Area</strong></td>
                <td>✅ **Has default values** (e.g. <code>0</code>, <code>0.0</code>, <code>false</code>, <code>null</code>).</td>
                <td>Shared across all instances of the class. Accessible via <code>ClassName.variableName</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Code Example: Visualizing Scopes</h3>
        <pre><code className="language-java">{`public class Student {
    // Static Variable: Shared across all Student objects
    public static String schoolName = "Tech Academy";

    // Instance Variable: Unique to each Student object
    public String studentName; 
    private int score = 85; 

    public void calculateGrade() {
        // Local Variable: Exists only inside this method
        int bonus = 5; 
        int totalScore = score + bonus;
        System.out.println(studentName + " scored: " + totalScore);
    }
}`}</code></pre>
      </section>

      {/* Section 3: Constants & final keyword */}
      <section className="tutorialSection">
        <h2>3. Immutable Constants: The `final` Keyword</h2>
        <p>If you want to declare a variable whose value should **never be modified** after assignment, prepend the <strong><code>final</code></strong> keyword. The compiler will block any re-assignment attempts.</p>
        <pre><code className="language-java">{`final double PI = 3.14159;
// PI = 3.14; // Compiler Error: cannot assign a value to final variable PI

final int MAX_ATTEMPTS;
MAX_ATTEMPTS = 3; // OK: first assignment
// MAX_ATTEMPTS = 5; // Compiler Error!`}</code></pre>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Naming Conventions in Java</strong>
            <ul>
              <li><strong>Variables / Methods:</strong> Use **camelCase**. Start with a lowercase letter, capitalize subsequent words (e.g. <code>studentAge</code>, <code>calculateTotalScore()</code>).</li>
              <li><strong>Classes:</strong> Use **PascalCase**. Start with an uppercase letter, capitalize subsequent words (e.g. <code>StudentDatabase</code>, <code>Main</code>).</li>
              <li><strong>Constants (final variables):</strong> Use **UPPER_SNAKE_CASE**. All capital letters separated by underscores (e.g. <code>MAX_LIMIT</code>, <code>DEFAULT_TIMEOUT</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Beginner Pitfalls */}
      <section className="tutorialSection">
        <h2>4. Common Variable Compilation Pitfalls ⚠️</h2>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. Reading Uninitialized Local Variables</strong>
            <pre><code className="language-java">{`public static void main(String[] args) {
    int age;
    System.out.println(age); // ERROR!
}`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              error: variable age might not have been initialized
            </div>
            <p>Local variables do not receive default values. You must assign them before reading!</p>
          </div>

          <div className="consoleBlock">
            <strong>2. Declaring Duplicate Variables</strong>
            <pre><code className="language-java">{`int x = 5;
if (x > 2) {
    int x = 10; // ERROR!
    System.out.println(x);
}`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              error: variable x is already defined in method main
            </div>
            <p>You cannot declare a variable that has the same name as another variable in the current method scope.</p>
          </div>
        </div>

        <h3>Variable Shadowing</h3>
        <p>Shadowing occurs when a local variable declared inside a method shares the same name as an instance variable of the class. Within the method, the local variable "shadows" or overrides the class variable. To access the shadowed instance variable, use the keyword <code>this</code>:</p>
        <pre><code className="language-java">{`public class Account {
    int balance = 1000; // Instance Variable

    public void setBalance(int balance) { // Local Parameter shadows instance balance
        // balance = balance; // Error: assigns local to local
        this.balance = balance; // Correct: assigns local to instance variable
    }
}`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Declare constants representing the acceleration due to gravity on Earth (<code>G = 9.8</code>) and the speed of light (<code>C = 299792458</code>). Choose correct names and types.</li>
          <li>Analyze this method and state which variables are local, which are instance, and if it compiles:
            <pre><code>{`public class Engine {
    public int horsepower = 400;
    
    public void start() {
        int rpm;
        System.out.println("RPM: " + rpm);
    }
}`}</code></pre>
          </li>
          <li>Write a class named <code>RectangleCalculator</code>. Define instance variables for `width` and `height`, assign them values in a method, calculate the perimeter into a local variable, and display it.</li>
        </ol>
      </section>
    </div>
  );
}
