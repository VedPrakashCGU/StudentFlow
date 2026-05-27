
export default function GoVariables() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 2 Complete Guide</span>
        <h1>Go Variables &amp; Scopes</h1>
        <p className="leadText">Master variable bindings, scope lifecycles, and constant definitions in Go. Learn the crucial difference between explicit declarations and short variable initialization, and understand Go's safe "Zero Value" guarantee.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Declaring Variables */}
      <section className="tutorialSection">
        <h2>1. Explicit Variable Declarations</h2>
        <p>In Go, variables are explicitly bound to types. You declare a variable using the <code>var</code> keyword. Go's type system places the **type after the variable name**, promoting natural English-like reading ("variable age of type int").</p>
        
        <pre><code className="language-go">{`var age int = 25
var name string = "Alice"
var isDeveloper bool = true`}</code></pre>

        <p>Go supports **Type Inference**. If you declare a variable with an initial value, you can omit the explicit type, and the compiler automatically deduces it:</p>
        <pre><code className="language-go">{`var score = 95.5 // Compiler infers type float64`}</code></pre>

        <h3>Block Variables Grouping</h3>
        <p>Instead of repeating the <code>var</code> keyword, Go allows you to group variables together in blocks for cleaner, more readable module scoping:</p>
        <pre><code className="language-go">{`var (
    serverHost string = "localhost"
    serverPort int    = 8080
    isRunning  bool   = false
)`}</code></pre>
      </section>

      {/* Section 2: Short Variable Declaration */}
      <section className="tutorialSection">
        <h2>2. Short Variable Declaration (`:=`)</h2>
        <p>Inside function bodies, Go provides a convenient shorthand operator <strong><code>:=</code></strong> to declare and initialize variables in a single step without using the <code>var</code> or type keywords:</p>
        
        <pre><code className="language-go">{`func main() {
    message := "Golang is awesome" // Declared & initialized
    count := 42
    
    // Regular assignment uses =
    count = 100 
}`}</code></pre>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>⚠️ Critical Short-Declaration Rules</h3>
            <ul>
              <li><strong>Local Scope Only:</strong> The short-declaration operator <code>:=</code> is **only** valid inside function bodies (local variables). Any attempt to declare a package-level variable using <code>:=</code> triggers a compiler error!</li>
              <li><strong>No Redeclarations:</strong> You cannot use <code>:=</code> to simply reassign an already declared variable. At least one variable on the left side of <code>:=</code> must be newly declared!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: The Zero Value Guarantee */}
      <section className="tutorialSection">
        <h2>3. The "Zero Value" Guarantee</h2>
        <p>Unlike C or C++, where uninitialized local stack variables contain random "garbage" bytes from previous memory allocations, **Go guarantees that all declared variables are initialized to a default safe "zero value"** if not explicitly set.</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Zero Value (Default)</th>
              <th>Technical Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>All Numeric Types (<code>int</code>, <code>float64</code>, etc.)</td>
              <td><code>0</code> / <code>0.0</code></td>
              <td>Guarantees mathematical operations do not read unallocated RAM segments.</td>
            </tr>
            <tr>
              <td>Boolean Types (<code>bool</code>)</td>
              <td><code>false</code></td>
              <td>Ensures safe fallback conditions in logic blocks.</td>
            </tr>
            <tr>
              <td>String Types (<code>string</code>)</td>
              <td><code>""</code> (Empty string)</td>
              <td>Prevents segmentation faults on standard string parsing.</td>
            </tr>
            <tr>
              <td>Pointers, Slices, Maps, Channels, Interfaces</td>
              <td><code>nil</code></td>
              <td>Explicitly represents unallocated memory references.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4: Constants */}
      <section className="tutorialSection">
        <h2>4. Constants (`const`)</h2>
        <p>Constants in Go are defined using the <code>const</code> keyword. They must be set at compile time and cannot be modified at runtime:</p>
        <pre><code className="language-go">{`const Pi = 3.14159
const AppName = "StudyPlanner"

// Typed vs Untyped
const typedMax int = 100   // Typed: strictly bound to int
const untypedMax = 100      // Untyped: highly flexible, takes type from usage context`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>What is the difference between explicit <code>var</code> declaration, type-inferred <code>var</code> declaration, and short-declaration <code>:=</code>?</li>
          <li>Identify why the following package-level code block fails to compile:
            <pre><code className="language-go">{`package main
import "fmt"

username := "admin" // Is this valid?

func main() {
    fmt.Println(username)
}`}</code></pre>
          </li>
          <li>What are the default "zero values" for an uninitialized <code>int</code>, a <code>string</code>, a <code>bool</code>, and a slice pointer in Go? How does this guard against C/C++ memory security flaws?</li>
        </ol>
      </section>
    </div>
  );
}
