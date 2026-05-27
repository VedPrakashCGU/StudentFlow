
export default function JavaScriptFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>JavaScript Functions &amp; Arrow Scopes</h1>
        <p className="leadText">Master first-class operations and lexical bindings in JavaScript. Learn function declarations, expressions, default parameters, rest operators (...args), callbacks, and ES6 arrow function scope contexts.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Declarations vs Expressions */}
      <section className="tutorialSection">
        <h2>1. Function Declarations vs Expressions</h2>
        <p>JavaScript offers two primary syntaxes to define functions. They have entirely different hoisting rules:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Function Declarations</h3>
            <span className="conceptBadge">Hoisted Dynamically</span>
            <p>Declared directly in the global or function scope. The engine hoists both the declaration and its block body, allowing you to invoke it **before** its code line!</p>
            <pre><code className="language-javascript">{`greet("Alice"); // OK! Prints: Hello Alice

function greet(name) {
    console.log("Hello " + name);
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Function Expressions</h3>
            <span className="conceptBadge">Variable Hoisted</span>
            <p>Created by defining a function and assigning it to a variable. Since variable hoisting laws apply, calling it early throws an error!</p>
            <pre><code className="language-javascript">{`// printMsg("Bob"); // ERROR! ReferenceError
const printMsg = function(name) {
    console.log("Msg: " + name);
};
printMsg("Bob"); // OK!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Arrow Functions */}
      <section className="tutorialSection">
        <h2>2. Modern ES6 Arrow Functions &amp; Lexical `this`</h2>
        <p>Introduced in ES6, **Arrow Functions (<code>=&gt;</code>)** provide a concise syntax, support implicit returns, and possess a unique scope feature: **Lexical `this`**.</p>
        
        <pre><code className="language-javascript">{`// Traditional function:
const add = function(a, b) {
    return a + b;
};

// Shorthand arrow function with implicit return (no braces or return keyword!):
const addArrow = (a, b) => a + b;`}</code></pre>

        <div className="infoBox warning">
          <h4>💡 The Lexical 'this' Difference</h4>
          <p>Unlike standard functions, **Arrow functions do not possess their own `this` binding**. Instead, they inherit <code>this</code> from the enclosing parent execution scope dynamically.</p>
          <pre><code className="language-javascript">{`const counter = {
    count: 0,
    start: function() {
        // Standard function inside setInterval:
        setInterval(function() {
            this.count++; // CRASHES! 'this' binds to global window, not counter!
        }, 1000);
    }
};

const counterFixed = {
    count: 0,
    start: function() {
        // Arrow function inherits 'this' lexically from start() context:
        setInterval(() => {
            this.count++; // WORKS! 'this' correctly references counterFixed!
            console.log(this.count);
        }, 1000);
    }
};`}</code></pre>
        </div>
      </section>

      {/* Section 3: Rest Parameters */}
      <section className="tutorialSection">
        <h2>3. Flexible Parameters: Default &amp; Rest (...args)</h2>
        <p>JavaScript functions are highly flexible with inputs. You can define defaults and pack variable arguments:</p>
        <ul>
          <li><strong>Default Parameters:</strong> Assigns fallbacks if values are omitted.
            <pre><code className="language-javascript">{`function greetUser(name = "Guest") {
    console.log("Welcome " + name);
}`}</code></pre>
          </li>
          <li><strong>Rest Parameter (<code>...</code>)</strong>: Packs arbitrary arguments passed to a function into a clean Array. Must reside at the end of parameter lists.
            <pre><code className="language-javascript">{`function sumAll(...numbers) {
    // 'numbers' is a standard array holding all inputs
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll(1, 2, 3, 4)); // Outputs: 10`}</code></pre>
          </li>
        </ul>
      </section>

      {/* Section 4: Callbacks */}
      <section className="tutorialSection">
        <h2>4. High-Order Functions &amp; Callbacks</h2>
        <p>In JavaScript, functions are **First-Class Citizens**. This means functions can be treated like any other variable type: they can be assigned to variables, stored inside arrays, and passed as arguments to other functions.</p>
        <p>A function passed as an argument is called a <strong>Callback Function</strong>. The receiver function that accepts and executes it is called a <strong>Higher-Order Function</strong>.</p>

        <pre><code className="language-javascript">{`// 1. Callback function
function formatUpper(text) {
    return text.toUpperCase();
}

// 2. Higher-Order function
function processName(name, callback) {
    const formatted = callback(name);
    console.log("Processed Name: " + formatted);
}

// Pass formatUpper as argument:
processName("Alice", formatUpper); // Outputs: "Processed Name: ALICE"`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of this code block, and explain the lexical scopes:
            <pre><code>{`const calc = {
    multiplier: 2,
    double: function(arr) {
        return arr.map((x) => x * this.multiplier);
    }
};
console.log(calc.double([1, 2, 3]));`}</code></pre>
          </li>
          <li>Convert the following standard function into a single-line arrow function with implicit return:
            <pre><code>{`function getPercentage(score, total) {
    return (score / total) * 100;
}`}</code></pre>
          </li>
          <li>Write a Higher-Order function <code>filterArray(arr, callback)</code>. It should loop through the elements of array <code>arr</code>, apply the callback predicate function, and return a new filtered array containing only elements where <code>callback(element)</code> is true. Test it by filtering even numbers.</li>
        </ol>
      </section>
    </div>
  );
}
