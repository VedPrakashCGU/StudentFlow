
export default function CppConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>C++ Conditions &amp; Branching</h1>
        <p className="leadText">Control procedural execution directions in C++. Learn standard if/else structures, ternary operators, traditional switch blocks, non-zero truthiness, and modern C++17 switch initializers.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Branches */}
      <section className="tutorialSection">
        <h2>1. If, Else If, Else Clauses</h2>
        <p>Branching statements decide which block of code to run depending on evaluated relational or mathematical outcomes. Conditions must be enclosed in parentheses <code>()</code>, and braces <code>&#123;&#125;</code> group statement scopes.</p>
        <pre><code className="language-cpp">{`int score = 85;

if (score >= 90) {
    std::cout << "Grade: A\\n";
} else if (score >= 80) {
    std::cout << "Grade: B\\n"; // Executes this block
} else {
    std::cout << "Grade: F\\n";
}`}</code></pre>

        <h3>Ternary Shorthand</h3>
        <p>A cleaner shorthand for assigning values conditionally:</p>
        <pre><code className="language-cpp">{`int age = 20;
std::string status = (age >= 18) ? "Adult" : "Minor"; // Returns "Adult"`}</code></pre>
      </section>

      {/* Section 2: C++17 Switch */}
      <section className="tutorialSection">
        <h2>2. Traditional Switch &amp; C++17 Switch Initializers</h2>
        <p>A <code>switch</code> statement tests an integer or character variable against a series of constants. You must explicitly append <code>break;</code> at the end of cases, or execution will fall through into subsequent cases!</p>

        <div className="infoBox warning">
          <h4>🆕 C++17 Switch Initializers</h4>
          <p>C++17 introduced **Switch with Initializer** (similar to if-initializers). This allows you to initialize a variable inside the switch header scope. That variable is local and strictly isolated within the switch block braces!</p>
          <pre><code className="language-cpp">{`// C++17 Initialization inside switch header:
switch (int code = fetchStatusCode(); code) {
    case 200:
        std::cout << "Success! Code: " << code << "\\n";
        break;
    case 404:
        std::cout << "Not Found! Code: " << code << "\\n";
        break;
    default:
        std::cout << "Unknown: " << code << "\\n";
        break;
}
// code is no longer accessible here! Prevents namespace pollution.`}</code></pre>
        </div>
      </section>

      {/* Section 3: Truthiness */}
      <section className="tutorialSection">
        <h2>3. Truthiness Rules in C++</h2>
        <p>Like C, C++ coerces numeric types inside conditional statements. Exactly <code>0</code> or <code>false</code> evaluates to falsy, whereas **any non-zero value** (including negative numbers and decimals) resolves to truthy:</p>
        <pre><code className="language-cpp">{`if (-5) {
    std::cout << "This runs because -5 is non-zero truthy!\\n";
}
if (0.01) {
    std::cout << "This also runs because 0.01 is non-zero truthy!\\n";
}`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed output of this C++ program:
            <pre><code>{`#include <iostream>
int main() {
    int x = -50;
    if (x + 50) {
        std::cout << "Truthy\\n";
    } else {
        std::cout << "Falsy\\n";
    }
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C++ program that utilizes a C++17 switch initializer. Mock a function <code>fetchScore()</code> returning 85. Initialize a variable inside the switch, matching cases for scores, and print corresponding statements.</li>
        </ol>
      </section>
    </div>
  );
}
