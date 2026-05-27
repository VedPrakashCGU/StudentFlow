
export default function JavaScriptStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>JavaScript Strings &amp; Template Literals</h1>
        <p className="leadText">Dive into advanced text manipulations in JavaScript. Master character indices, string immutability, ES6 template literals, dynamic backtick interpolations, and built-in text parsing methods.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Immutability */}
      <section className="tutorialSection">
        <h2>1. String Immutability</h2>
        <p>In JavaScript, **Strings are Primitive Values and completely Immutable**. Once a String is created in memory, its characters cannot be modified in-place. Methods that appear to alter text (like casing or replacing) return a brand new String instead.</p>
        <pre><code className="language-javascript">{`let word = "javascript";
word[0] = "J"; // Ignored silently! (or errors in strict mode)
console.log(word); // Outputs: "javascript"

word = "Modern " + word; // OK! Assigns a brand new string reference to word.`}</code></pre>
      </section>

      {/* Section 2: Template Literals */}
      <section className="tutorialSection">
        <h2>2. String Literals vs ES6 Template Literals</h2>
        <p>JavaScript supports standard character quotes (<code>""</code> or <code>''</code>). However, ES6 introduced **Template Literals** using backticks (<code>\`\`</code>) which represent a significant upgrade in readability and flexibility.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Concatenation</h3>
            <p>Requires tedious string segments split by addition operators (<code>+</code>) and manual newline symbols (<code>\n</code>).</p>
            <pre><code className="language-javascript">{`let user = "Alice";
let score = 95;

let text = "User " + user + "\\n" +
           "Score: " + score;`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Modern Template Literals</h3>
            <p>Uses backticks to support inline variable evaluations using **<code>&#36;&#123;expression&#125;</code>** and native multi-line structures.</p>
            <pre><code className="language-javascript">{`let user = "Alice";
let score = 95;

let text = \`User \${user}
Score: \${score + 5}\`; // Resolves math inline!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: String Methods */}
      <section className="tutorialSection">
        <h2>3. Core Built-in String Methods</h2>
        <p>JavaScript provides a comprehensive set of string methods. Keep in mind that <strong><code>length</code></strong> is a property, not a method!</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Method</th>
              <th>Description &amp; Behavior</th>
              <th>Example Expression</th>
              <th>Method Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>length</code></td>
              <td>Property holding the count of characters. No parentheses.</td>
              <td><code>"JS".length</code></td>
              <td><code>2</code></td>
            </tr>
            <tr>
              <td><code>slice(start, end)</code></td>
              <td>Extracts a slice from index <code>start</code> to <code>end - 1</code>. Supports **negative indices** representing offsets from the end!</td>
              <td><code>"Developer".slice(-3)</code></td>
              <td><code>"per"</code></td>
            </tr>
            <tr>
              <td><code>split(delimiter)</code></td>
              <td>Splits the string into an array of substrings around the delimiter.</td>
              <td><code>"A,B".split(",")</code></td>
              <td><code>["A", "B"]</code></td>
            </tr>
            <tr>
              <td><code>indexOf(sub)</code></td>
              <td>Returns the index of the first occurrence of a substring (or -1).</td>
              <td><code>"Coder".indexOf("d")</code></td>
              <td><code>2</code></td>
            </tr>
            <tr>
              <td><code>includes(sub)</code></td>
              <td>Checks if a substring exists inside the string, returning a boolean.</td>
              <td><code>"Vite".includes("Vi")</code></td>
              <td><code>true</code></td>
            </tr>
            <tr>
              <td><code>replace(old, new)</code></td>
              <td>Replaces the **first** matching substring with a new text string.</td>
              <td><code>"test".replace("t", "p")</code></td>
              <td><code>"pest"</code></td>
            </tr>
            <tr>
              <td><code>replaceAll(old, new)</code></td>
              <td>Replaces **all** matching substrings with a new text string.</td>
              <td><code>"test".replaceAll("t", "p")</code></td>
              <td><code>"pesp"</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact values of the following string calculations:
            <pre><code>{`let name = "JavaScript";
let a = name.slice(0, 4);
let b = name.slice(-6);
let c = name.includes("script"); // Case-sensitive check!
console.log(a, b, c);`}</code></pre>
          </li>
          <li>Write a script that takes a user's full name (e.g. <code>"john doe"</code>), splits it by space, capitalizes the first letter of both first and last names, and returns a formatted welcome message using an ES6 template literal.</li>
          <li>Trace the output and state the bugs in the following script:
            <pre><code>{`let s = "programming";
s.toUpperCase();
console.log(s);`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
