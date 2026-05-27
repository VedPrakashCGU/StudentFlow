
export default function CConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>C Conditions &amp; Branching Logic</h1>
        <p className="leadText">Control procedural execution directions in C. Master if/else clauses, ternary operators, traditional switch case statements, fall-through traps, and structural non-zero truthiness rules.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Branches */}
      <section className="tutorialSection">
        <h2>1. If, Else If, Else Branches</h2>
        <p>Branching statements decide which block of code to run depending on evaluated relational or mathematical outcomes. Conditions must be enclosed in parentheses <code>()</code>, and braces <code>&#123;&#125;</code> group statement scopes.</p>
        <pre><code className="language-c">{`int score = 85;

if (score >= 90) {
    printf("Grade A\\n");
} else if (score >= 80) {
    printf("Grade B\\n"); // Executes this block
} else {
    printf("Grade F\\n");
}`}</code></pre>

        <h3>Ternary Shorthand</h3>
        <p>A cleaner shorthand for assigning values conditionally:</p>
        <pre><code className="language-c">{`int age = 20;
const char* status = (age >= 18) ? "Adult" : "Minor"; // Returns "Adult"`}</code></pre>
      </section>

      {/* Section 2: Truthiness */}
      <section className="tutorialSection">
        <h2>2. Truthiness and Falsiness Rules in C</h2>
        <p>Because C lacks native primitives for true/false historically, conditional headers evaluate raw numerical expressions directly. The rules are strict and simple:</p>
        
        <div className="dualPanel">
          <div className="panelCard">
            <h3>Falsiness in C</h3>
            <span className="conceptBadge">Numeric Zero</span>
            <p>Exactly numerical <strong><code>0</code></strong> is the **only** falsy value. If a condition evaluates to 0, it is resolved as false.</p>
            <pre><code className="language-c">{`int check = 0;
if (check) {
    // Will never run!
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Truthiness in C (Traps!)</h3>
            <span className="conceptBadge">Any Non-Zero Value</span>
            <p>**Any non-zero numeric value** (including all negative numbers, decimals, or characters) resolves to **true** in conditions!</p>
            <pre><code className="language-c">{`if (-15) {
    printf("This runs!"); // Runs! -15 is non-zero
}
if (0.5) {
    printf("This also runs!"); // Runs! 0.5 is non-zero
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Switch Case */}
      <section className="tutorialSection">
        <h2>3. Traditional Switch Case &amp; Fall-Through Traps</h2>
        <p>A <code>switch</code> statement tests an integer or character variable against a series of constants. You must explicitly append <code>break;</code> at the end of cases, or execution will fall through into subsequent cases!</p>

        <pre><code className="language-c">{`int option = 1;
switch (option) {
    case 1:
        printf("Option 1 "); // Executes this
    case 2:
        printf("Option 2 "); // Also executes this!
    default:
        printf("Default"); // Also executes this!
} // Output: "Option 1 Option 2 Default"`}</code></pre>

        <div className="infoBox warning">
          <h4>💡 Safe Switch Implementation</h4>
          <p>Always write explicit <code>break;</code> tags unless you are intentionally creating a fall-through design:</p>
          <pre><code className="language-c">{`switch (option) {
    case 1:
        printf("Option 1");
        break; // Exits switch block safely
    case 2:
        printf("Option 2");
        break;
    default:
        printf("Invalid option");
}`}</code></pre>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed output of the following C program:
            <pre><code>{`#include <stdio.h>
int main() {
    int x = -10;
    if (x + 10) {
        printf("Truthy\\n");
    } else {
        printf("Falsy\\n");
    }
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C program that prompts the user to enter a number representing a day of the week (1 to 7). Use a <code>switch</code> statement with correct <code>break;</code> commands to print <code>"Weekday"</code> for 1-5, <code>"Weekend"</code> for 6-7, and <code>"Invalid"</code> for other values.</li>
          <li>Optimize this nested decision structure into a single flat C statement using logical operators:
            <pre><code>{`if (age >= 18) {
    if (score >= 50) {
        printf("Passed\\n");
    }
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
