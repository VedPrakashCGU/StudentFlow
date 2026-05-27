
export default function JavaScriptInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>JavaScript Input &amp; Output APIs</h1>
        <p className="leadText">Master communication streams in JavaScript. In this comprehensive module, you will learn developer console logging methods, modal prompt interactions, and DOM text/value mutations.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Console Tools */}
      <section className="tutorialSection">
        <h2>1. Advanced Developer Console Logging</h2>
        <p>The standard <code>console</code> object provides robust diagnostics tools beyond standard output logging:</p>
        
        <ul>
          <li><strong><code>console.log()</code></strong>: Renders raw output diagnostics.</li>
          <li><strong><code>console.warn()</code></strong>: Formats output in a yellow warn highlight with a trace icon.</li>
          <li><strong><code>console.error()</code></strong>: Formats output in a red error block highlighting exceptions.</li>
          <li><strong><code>console.table()</code></strong>: Renders arrays of objects as a clean grid table! Excellent for displaying structured data.</li>
        </ul>

        <h3>Console Table Example</h3>
        <p>Consider executing this in your browser console:</p>
        <pre><code className="language-javascript">{`const users = [
    { name: "Alice", age: 20 },
    { name: "Bob", age: 25 }
];
console.table(users);`}</code></pre>
        <p>This generates a beautifully structured grid column tracing index, name, and age parameters dynamically, bypassing standard log dumps.</p>
      </section>

      {/* Section 2: Browser Modals */}
      <section className="tutorialSection">
        <h2>2. Browser Modal APIs</h2>
        <p>Web browsers expose built-in interactive blocking dialog modal windows. Since they block thread execution, use them only for quick scripts and debugging:</p>

        <div className="usageGrid">
          <div className="usageCard">
            <h4>💬 alert()</h4>
            <p>Displays a message box with an "OK" button. Blocks thread execution.</p>
            <pre><code className="language-javascript">alert("Operation Successful!");</code></pre>
          </div>

          <div className="usageCard">
            <h4>💬 prompt()</h4>
            <p>Prompts the user for a text input. Returns a **String** or **null** if cancelled.</p>
            <pre><code className="language-javascript">{`let age = prompt("Enter age:");
// Returns string. Must cast!
let numAge = Number(age);`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>💬 confirm()</h4>
            <p>Prompts a binary yes/no modal. Returns **true** (OK clicked) or **false** (Cancel clicked).</p>
            <pre><code className="language-javascript">{`let deleteOk = confirm("Delete file?");
if (deleteOk) { ... }`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: DOM Basics */}
      <section className="tutorialSection">
        <h2>3. DOM Selector &amp; Content Mutation</h2>
        <p>The **Document Object Model (DOM)** is a tree structure representing active HTML elements. JavaScript communicates with web page elements using this API.</p>

        <h3>I. Selecting DOM Elements</h3>
        <p>To interact with an element, you must select it first:</p>
        <pre><code className="language-javascript">{`// Selecting by Unique ID
const header = document.getElementById("main-header");

// Selecting by CSS class selector (matches first occurrence)
const primaryBtn = document.querySelector(".btn-primary");`}</code></pre>

        <h3>II. Reading &amp; Mutating Elements</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Property</th>
              <th>Action Scope</th>
              <th>Code Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>innerText</code></td>
              <td>Reads or writes clean, plain text inside HTML tags, escaping brackets.</td>
              <td><code>header.innerText = "Welcome!";</code></td>
            </tr>
            <tr>
              <td><code>innerHTML</code></td>
              <td>Reads or writes parsed HTML structures, rendering actual nested tags.</td>
              <td><code>header.innerHTML = "&lt;em&gt;Welcome!&lt;/em&gt;";</code></td>
            </tr>
            <tr>
              <td><code>value</code></td>
              <td>Reads or writes user-typed values in form input elements.</td>
              <td><code>let email = emailInput.value;</code></td>
            </tr>
          </tbody>
        </table>

        <h3>III. Handling Interactive Clicks (Event Listeners)</h3>
        <p>Bind JavaScript logic to user interactions by attaching an Event Listener:</p>
        <pre><code className="language-javascript">{`const submitBtn = document.querySelector("#submit-btn");

submitBtn.addEventListener("click", function() {
    alert("Button Clicked!");
});`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the output returned if a user enters <code>"45"</code> inside a `prompt()` modal, and then clicks OK. What type is returned if they click Cancel instead?</li>
          <li>Write a sample HTML structure containing a text field with ID <code>"input-name"</code>, a button with ID <code>"btn-greet"</code>, and an empty header <code>&lt;h1 id="output-msg"&gt;&lt;/h1&gt;</code>. Write the accompanying JavaScript event listener that reads the input value on button click and displays <code>"Hello, Name!"</code> inside the header.</li>
          <li>Explain the security risks of updating content using <code>innerHTML</code> rather than <code>innerText</code> when dealing with untrusted user-submitted text inputs.</li>
        </ol>
      </section>
    </div>
  );
}
