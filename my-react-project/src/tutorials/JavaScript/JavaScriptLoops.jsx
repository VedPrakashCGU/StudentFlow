
export default function JavaScriptLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>JavaScript Loops &amp; Traversals</h1>
        <p className="leadText">Master flow control and iteration in JavaScript. Learn standard loops, key-value object traversals using for...in vs for...of, and modern functional array looping with forEach.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Standard Loops */}
      <section className="tutorialSection">
        <h2>1. Standard Looping Statements</h2>
        <p>JavaScript supports traditional iteration control loops for repeated statement executions:</p>
        
        <div className="usageGrid">
          <div className="usageCard">
            <h4>🔄 while Loop</h4>
            <p>Evaluates a condition first. Loop continues while the condition remains true.</p>
            <pre><code className="language-javascript">{`let count = 1;
while (count <= 3) {
    console.log(count);
    count++;
}`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 do-while Loop</h4>
            <p>Runs the code block once before checking conditions, guaranteeing at least one run.</p>
            <pre><code className="language-javascript">{`let count = 5;
do {
    console.log("Runs once!");
} while (count < 3);`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔄 for Loop</h4>
            <p>Standard index counter loop specifying initialization, checks, and updates.</p>
            <pre><code className="language-javascript">{`for (let i = 0; i < 3; i++) {
    console.log(i);
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: for...in vs for...of */}
      <section className="tutorialSection">
        <h2>2. Object and Array Traversals: for...in vs for...of</h2>
        <p>JavaScript provides two iteration statements that look similar but perform entirely different actions:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>for...in (Keys / Indices)</h3>
            <p>Iterates over the **enumerable properties (keys / index numbers)** of an Object or Array.</p>
            <pre><code className="language-javascript">{`const fruits = ["Apple", "Banana"];

for (const index in fruits) {
    console.log(index); // "0", "1" (strings!)
}

const user = { name: "Alice", age: 20 };
for (const key in user) {
    console.log(key); // "name", "age"
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>for...of (Iterable Values)</h3>
            <p>Iterates directly over the **values** of an iterable collection (such as an Array, String, or Set).</p>
            <pre><code className="language-javascript">{`const fruits = ["Apple", "Banana"];

for (const fruit of fruits) {
    console.log(fruit); // "Apple", "Banana"
}

// Note: for...of is ILLEGAL on regular objects!
// for (const val of user) { ... } // TypeError!`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>⚠️ Array for...in Trap</h4>
          <p>Avoid using <code>for...in</code> to iterate over Arrays. It returns indices as **String data types** (e.g. <code>"0"</code>, <code>"1"</code>) rather than integers. This can trigger bugs if you perform math operations with index variables (e.g. <code>index + 1</code> evaluates to <code>"01"</code>!). Always use <code>for...of</code> or <code>forEach</code> for array element traversals.</p>
        </div>
      </section>

      {/* Section 3: Functional Loops */}
      <section className="tutorialSection">
        <h2>3. Functional Arrays: forEach()</h2>
        <p>Dynamic arrays support functional iteration using the **<code>forEach()</code>** method. It accepts a callback function that is invoked automatically for every item in the array, passing the item and its index.</p>

        <pre><code className="language-javascript">{`const programmingLanguages = ["JavaScript", "Python", "Go"];

// Loop traversing item and index:
programmingLanguages.forEach(function(language, index) {
    console.log(\`Index \${index}: \${language}\`);
});

// Shorthand arrow function format:
programmingLanguages.forEach((lang) => console.log(lang));`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Predict the exact printed outputs of this code block:
            <pre><code>{`const items = ["A", "B"];
items.custom = "Extra";

for (const key in items) {
    console.log(key);
}

for (const val of items) {
    console.log(val);
}`}</code></pre>
          </li>
          <li>Write a script that declares an object representing a book (properties: `title`, `author`, `pages`). Iterate over the book object using a loop, displaying each key and value pair in the format: <code>"Key: Value"</code>.</li>
          <li>Declare an array of numbers. Use <code>forEach()</code> to calculate the sum of all elements, and display the final total.</li>
        </ol>
      </section>
    </div>
  );
}
