
export default function JavaConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>Java Conditions &amp; Branching Flow</h1>
        <p className="leadText">Control the structural direction of your programs. Learn block scoping, conditional branches, ternary operators, traditional switch statements, and modern Java 14 switch expressions.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Core Decisions */}
      <section className="tutorialSection">
        <h2>1. If, Else If, Else Branches</h2>
        <p>Conditional execution enables a program to execute different blocks of code depending on boolean expressions. Unlike Python's indentation-driven logic, Java uses **Curly Braces `{}`** to enclose blocks and parentheses `()` around condition headers.</p>
        
        <pre><code className="language-java">{`int score = 85;

if (score >= 90) {
    System.out.println("Grade: A");
} else if (score >= 80) {
    System.out.println("Grade: B"); // Executes this block
} else {
    System.out.println("Grade: F");
}`}</code></pre>

        <h3>Scoping Boundaries</h3>
        <p>Any variable declared inside a block of code `{}` is **local** to that block. It cannot be accessed outside the closing brace:</p>
        <pre><code className="language-java">{`if (score > 50) {
    int bonus = 10;
    System.out.println(bonus); // OK
}
// System.out.println(bonus); // Compile Error: bonus cannot be resolved!`}</code></pre>
      </section>

      {/* Section 2: Ternary Operators */}
      <section className="tutorialSection">
        <h2>2. Single-line Ternary Expressions</h2>
        <p>For simple conditional evaluations that return a value, Java provides a clean inline shorthand: the **Ternary Operator** (represented as <code>? :</code>). It is the only operator in Java that accepts three arguments.</p>
        
        <pre><code className="language-java">variable = (condition) ? value_if_true : value_if_false;</code></pre>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard If-Else</h3>
            <pre><code className="language-java">{`int speed = 80;
String alert;

if (speed > 60) {
    alert = "Overspeeding!";
} else {
    alert = "Normal";
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Ternary Equivalent</h3>
            <pre><code className="language-java">{`int speed = 80;

String alert = (speed > 60) ? "Overspeeding!" : "Normal";`}</code></pre>
            <p>Saves lines of boilerplate code while keeping variables local and cleanly declared as final if needed.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Traditional Switch */}
      <section className="tutorialSection">
        <h2>3. Traditional Switch Statements</h2>
        <p>A <code>switch</code> statement tests a single variable against a series of values (cases). Supported switch types include primitive integers, characters, strings, and enums.</p>

        <pre><code className="language-java">{`int day = 2;
switch (day) {
    case 1:
        System.out.println("Monday");
        break;
    case 2:
        System.out.println("Tuesday"); // Executes this
        break;
    default:
        System.out.println("Weekend");
}`}</code></pre>

        <div className="infoBox warning">
          <h4>⚠️ The Switch Fall-Through Trap</h4>
          <p>In traditional switch statements, if you omit a <code>break;</code> statement at the end of a matching case, execution will **fall through** and execute all subsequent cases sequentially, regardless of their condition, until it hits a break or ends!</p>
          <pre><code className="language-java">{`int option = 1;
switch (option) {
    case 1:
        System.out.print("1 "); // Executes this
    case 2:
        System.out.print("2 "); // Also executes this!
    default:
        System.out.print("Default"); // Also executes this!
} // Output is: "1 2 Default"`}</code></pre>
        </div>
      </section>

      {/* Section 4: Modern Switch Expressions */}
      <section className="tutorialSection">
        <h2>4. Modern Switch Expressions (Java 14+)</h2>
        <p>Java 14 standardized **Switch Expressions**, which allow switch blocks to return values directly. They use arrow labels (<code>-&gt;</code>) instead of colons, **never fall through**, and support multi-line statements with the <strong><code>yield</code></strong> keyword.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Arrow Switch</h3>
            <pre><code className="language-java">{`String dayType = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7         -> "Weekend";
    default           -> "Invalid Day";
}; // Note the closing semicolon!`}</code></pre>
            <p><strong>Safe and clean:</strong> No <code>break</code> statement required! Syntax is checked for case exhaustiveness.</p>
          </div>

          <div className="panelCard">
            <h3>Multi-line Blocks &amp; yield</h3>
            <pre><code className="language-java">{`int code = 200;
String message = switch (code) {
    case 200 -> {
        System.out.println("Success log");
        yield "OK"; // Returns value of block
    }
    default -> "Error";
};`}</code></pre>
            <p><strong>yield:</strong> Returns a value from a multi-line code block in a switch expression.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of this code block:
            <pre><code>{`int val = 12;
String desc = (val % 2 == 0) ? (val > 10 ? "Big Even" : "Small Even") : "Odd";
System.out.println(desc);`}</code></pre>
          </li>
          <li>Rewrite the following traditional switch block into a modern Java 14 Switch Expression:
            <pre><code>{`int level = 3;
String badge;
switch (level) {
    case 1:
        badge = "Bronze";
        break;
    case 2:
        badge = "Silver";
        break;
    case 3:
        badge = "Gold";
        break;
    default:
        badge = "Beginner";
}`}</code></pre>
          </li>
          <li>Write a class <code>LeapYearChecker</code>. Prompt a user for a year. A year is a leap year if it is divisible by 4, but not by 100 unless it is also divisible by 400. Write clean logical structures with single flat decisions utilizing `&&` and `||`.</li>
        </ol>
      </section>
    </div>
  );
}
