
export default function JavaScriptIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>JavaScript Introduction &amp; V8 Engine</h1>
        <p className="leadText">Welcome to JavaScript! In this detailed textbook module, you will learn the execution mechanics of JavaScript, explore the V8 compilation pipeline, compare Browser and Node.js runtimes, and master structural syntax baselines.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is JavaScript */}
      <section className="tutorialSection">
        <h2>1. What is JavaScript?</h2>
        <p>JavaScript (JS) is a high-level, lightweight, single-threaded, and dynamic programming language. Created in 1995 by <strong>Brendan Eich</strong> in just 10 days while working at Netscape, it has grown from a simple browser scripting script into the most widely used language in the world, powering both modern web-first frontends and highly concurrent server backends.</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Defining Characteristics</strong>
            <ul>
              <li><strong>Single-Threaded:</strong> Executes code sequentially, one line at a time, using a single Call Stack.</li>
              <li><strong>Dynamic &amp; Weakly-Typed:</strong> Variables hold values of any type, which can change freely at runtime. Types are resolved dynamically.</li>
              <li><strong>Multi-Paradigm:</strong> Supports Functional Programming (first-class functions, pure states), Object-Oriented Programming (prototype-based inheritance), and Imperative styles.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: V8 Engine Deep Dive */}
      <section className="tutorialSection">
        <h2>2. Under the Hood: The V8 Engine Pipeline</h2>
        <p>Computers do not understand JavaScript source code directly. Runtimes like Google Chrome and Node.js use the **V8 Engine** (written in C++) to convert JavaScript into native machine code at blazing speed using a hybrid **Just-in-Time (JIT) compilation** pipeline.</p>

        <div className="flowchart">
          JS Source Code ➔ Parser ➔ AST (Abstract Syntax Tree) ➔ Ignition Interpreter ➔ Bytecode Execution ➔ TurboFan JIT Compiler ➔ Highly Optimized Native Machine Code
        </div>

        <h3>The Three Pillars of V8</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Subsystem</th>
              <th>Technical Function</th>
              <th>How it Works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Parser &amp; AST</strong></td>
              <td>Syntactic analysis</td>
              <td>Reads characters of source code and translates them into an **Abstract Syntax Tree (AST)**—a structured nested object tree representing code grammar.</td>
            </tr>
            <tr>
              <td><strong>Ignition Interpreter</strong></td>
              <td>Bytecode Generation &amp; Run</td>
              <td>Generates clean intermediate **Bytecode** from the AST. Executes bytecode line-by-line instantly, ensuring exceptionally fast program startup times.</td>
            </tr>
            <tr>
              <td><strong>TurboFan JIT Compiler</strong></td>
              <td>Code Optimization</td>
              <td>Monitors execution in real time. If a function is run frequently with matching types ("hot spot"), TurboFan compiles that bytecode directly into **Optimized Native Machine Code** for bare-metal execution. If type shapes change later, it "de-optimizes" back to bytecode!</td>
            </tr>
          </tbody>
        </table>

        <h3>Memory Map: Call Stack vs Memory Heap</h3>
        <div className="dualPanel">
          <div className="panelCard">
            <h3>Call Stack (Execution)</h3>
            <span className="conceptBadge">Stack Frames</span>
            <p>A fast, structured memory block that operates on a **LIFO (Last-In, First-Out)** basis. It keeps track of the currently executing method frame and local primitive values. As functions are called, they are pushed onto the stack; when they return, they are popped off.</p>
          </div>

          <div className="panelCard">
            <h3>Memory Heap (Allocation)</h3>
            <span className="conceptBadge">Unstructured Memory</span>
            <p>A large, unstructured memory reservoir used to allocate **objects, arrays, and functions** dynamically. Since their sizes are dynamic and variable, they reside on the Heap, while the Stack holds reference addresses pointing to their heap locations.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Browser vs Node */}
      <section className="tutorialSection">
        <h2>3. Runtime Environments: Browser vs Node.js</h2>
        <p>JavaScript source code runs inside a hosting **Runtime Environment** that provides the JS engine with external objects and interfaces. The two most prominent runtimes are the **Web Browser** and **Node.js**.</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Browser Environment</th>
              <th>Node.js Environment (Server)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Execution Context</strong></td>
              <td>Client-side browser tab.</td>
              <td>Server-side computer terminal.</td>
            </tr>
            <tr>
              <td><strong>Global Object</strong></td>
              <td><code>window</code> (or <code>self</code>)</td>
              <td><code>global</code></td>
            </tr>
            <tr>
              <td><strong>DOM Availability</strong></td>
              <td>✅ Yes (access to <code>document</code>, <code>window.location</code>, etc.).</td>
              <td>❌ No (no web page layout elements exist).</td>
            </tr>
          
            <tr>
              <td><strong>System Access</strong></td>
              <td>❌ No (sandboxed security protects files and networks).</td>
              <td>✅ Yes (direct access to filesystems <code>fs</code>, OS, and servers).</td>
            </tr>
            <tr>
              <td><strong>Package Manager</strong></td>
              <td>Scripts imported via CDN or Bundlers (Vite, Webpack).</td>
              <td>Built-in access to **NPM** (Node Package Manager).</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4: Basic Syntax */}
      <section className="tutorialSection">
        <h2>4. Basic Syntax &amp; Formatting Baselines</h2>
        <p>Before coding, keep these core rules in mind:</p>
        <ul>
          <li><strong>Case Sensitivity:</strong> JavaScript is highly case-sensitive. Variable names <code>age</code>, <code>Age</code>, and <code>AGE</code> are completely distinct.</li>
          <li><strong>Optional Semicolons:</strong> Statement termination semicolons (<code>;</code>) are technically optional due to JavaScript's automatic semicolon insertion (ASI) engine. However, explicitly writing semicolons is recommended to prevent rare bundling bugs.</li>
          <li><strong>Comments:</strong> Use double slashes for single lines, or block tags for multi-lines.
            <pre><code className="language-javascript">{`// This is a single-line comment
/*
  This is a
  multi-line comment structure
*/`}</code></pre>
          </li>
        </ul>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain the specific execution tasks of the V8 Interpreter (Ignition) and JIT Compiler (TurboFan). Under what conditions does TurboFan de-optimize compiled machine codes?</li>
          <li>List three global APIs that are readily accessible inside a web browser console, but will crash with a ReferenceError if executed in a Node.js server script.</li>
          <li>Open your browser inspector console (F12 or Cmd+Option+I), navigate to the Console tab, type <code>console.log("Interactive JS!");</code>, and execute it. Then evaluate <code>12 * 12 + 50</code>.</li>
        </ol>
      </section>
    </div>
  );
}
