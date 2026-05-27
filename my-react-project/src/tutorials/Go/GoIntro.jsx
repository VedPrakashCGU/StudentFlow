
export default function GoIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>Go Introduction &amp; Modules</h1>
        <p className="leadText">Welcome to Go (also known as Golang)! In this detailed, textbook-style module, you will learn the design philosophy of Go, establish workspaces using Go Modules, and dissect the basic anatomy of a compiled Go program.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is Go */}
      <section className="tutorialSection">
        <h2>1. What is Go?</h2>
        <p>Go is an open-source, compiled, statically-typed, and concurrent systems programming language designed at **Google** in 2007 and publicly released in **2009**. Its creators are computing pioneers:</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Robert Griesemer</strong>
            <p>Contributor to the V8 JavaScript engine and JVM HotSpot compiler.</p>
          </div>
          <div className="highlightCard">
            <strong>Rob Pike</strong>
            <p>Unix pioneer, co-creator of UTF-8, and Plan 9 operating system developer.</p>
          </div>
          <div className="highlightCard">
            <strong>Ken Thompson</strong>
            <p>Inventor of the B language (predecessor to C), co-creator of Unix, and Turing Award winner.</p>
          </div>
        </div>

        <p>Go was designed to solve Google's massive software engineering challenges: slow compilation times, dependency bloat, complex concurrency, and multi-core processor management. It achieves this through three pillars:</p>
        <ul>
          <li><strong>Simplicity:</strong> A highly minimalist specification (only 25 keywords) that promotes readability and maintainability.</li>
          <li><strong>Fast Compilation:</strong> High-performance single-pass compilers that compile large codebases in seconds.</li>
          <li><strong>Built-in Concurrency:</strong> Native concurrency structures (Goroutines and Channels) utilizing the CSP model, avoiding complex thread pooling.</li>
        </ul>
      </section>

      {/* Section 2: Go Workspace & Modules */}
      <section className="tutorialSection">
        <h2>2. Go Modules &amp; Package Dependency</h2>
        <p>Historically, Go projects had to exist in a single global directory (the <code>GOPATH</code>). Modern Go projects use **Go Modules** which allows you to initialize dependencies anywhere on your filesystem.</p>
        <p>A module is defined by a <strong><code>go.mod</code></strong> file located in the project's root directory, specifying the module path and standard compiler dependencies.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Initializing a Module</h3>
            <p>Run the <code>go mod init</code> CLI command inside your root directory:</p>
            <pre><code>{`go mod init my-go-project`}</code></pre>
            <p>This creates a <code>go.mod</code> file:</p>
            <pre><code>{`module my-go-project

go 1.21`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Building &amp; Running Code</h3>
            <p>Go code is written in files with a <code>.go</code> extension. You can compile and run directly using:</p>
            <pre><code>{`# Run directly (interpreted feel)
go run main.go

# Compile to static binary
go build main.go
./main`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Anatomy of Go Code */}
      <section className="tutorialSection">
        <h2>3. Anatomy of a Go Program</h2>
        <p>Below is a standard, fully executable Go program. Notice that Go does not require trailing semicolons (<code>;</code>) at the end of statements!</p>
        
        <pre><code className="language-go">{`package main // 1. Defines package membership

import "fmt" // 2. Imports standard formatting library

// 3. Entry point of the application
func main() {
    // 4. Print text using standard output helper
    fmt.Println("Hello, Go!")
}`}</code></pre>

        <h3>Detailed Code Walkthrough</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Syntax Segment</th>
              <th>Technical Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>package main</code></td>
              <td>Tells the Go compiler that this specific file belongs to the executable package <code>main</code>, rather than a reusable shared library. Every executable Go program must contain exactly one <code>main</code> package with a <code>main</code> function.</td>
            </tr>
            <tr>
              <td><code>import "fmt"</code></td>
              <td>Imports the standard **Formatting Package** (pronounced "funt"). It provides essential tools for printing text to the console, parsing strings, and reading user input.</td>
            </tr>
            <tr>
              <td><code>func main() {"{ ... }"}</code></td>
              <td>Defines the standard entry point of the binary. When you execute the compiled program, the Go runtime automatically executes the statements inside the curly braces of <code>func main()</code>.</td>
            </tr>
            <tr>
              <td><code>fmt.Println(...)</code></td>
              <td>Calls the <code>Println</code> function from the imported <code>fmt</code> package to write the string literal to the console with a trailing newline. Notice the capitalized first letter: **in Go, identifiers are exported if they start with an uppercase letter**.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Name the three creators of the Go programming language at Google, and explain what specific software engineering bottlenecks they designed Go to address.</li>
          <li>What is a Go Module, what is the command to initialize a new module named <code>hello-world</code>, and which file is created in the process?</li>
          <li>Write a complete Go script in a file named <code>main.go</code> that imports the <code>fmt</code> package and outputs your name, age, and preferred programming language on three separate lines using <code>fmt.Println()</code>.</li>
        </ol>
      </section>
    </div>
  );
}
