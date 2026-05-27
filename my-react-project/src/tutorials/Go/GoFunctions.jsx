
export default function GoFunctions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 8 Complete Guide</span>
        <h1>Go Functions &amp; Multi-Returns</h1>
        <p className="leadText">Master Go's robust function architecture. Learn signature layouts, return multiple results alongside errors natively, explore named return bindings, and utilize pointer parameters to modify external memory references.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Standard Signature */}
      <section className="tutorialSection">
        <h2>1. The `func` Keyword &amp; Signature Layout</h2>
        <p>In Go, functions are declared using the <code>func</code> keyword. Just like variables, **parameters and return types are placed after their names**:</p>

        <pre><code className="language-go">{`func add(x int, y int) int {
    return x + y
}`}</code></pre>
        <p>If successive parameters share matching types, Go allows you to group them to avoid repetitive syntax:</p>
        <pre><code className="language-go">{`func add(x, y int) int { // Shorthand: both are int
    return x + y
}`}</code></pre>
      </section>

      {/* Section 2: Multiple Return Values */}
      <section className="tutorialSection">
        <h2>2. Native Multiple Return Values</h2>
        <p>A signature characteristic of Go is its support for **Multiple Return Values**. Instead of wrapping outputs in custom classes or structures, Go functions can natively return multiple variables separated by commas.</p>
        <p>This is standard Go design practice for returning **results alongside error indicators**:</p>

        <pre><code className="language-go">{`package main
import (
    "errors"
    "fmt"
)

// Returns numerator/denominator result and a potential error
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

func main() {
    result, err := divide(10.0, 0.0)
    if err != nil {
        fmt.Println("Failure:", err) // Output: Failure: cannot divide by zero
        return
    }
    fmt.Println("Result:", result)
}`}</code></pre>
      </section>

      {/* Section 3: Named Return Values */}
      <section className="tutorialSection">
        <h2>3. Named Return Values &amp; "Naked" Returns</h2>
        <p>Go functions can explicitly name their return variables in the signature header. These variables are treated as local variables inside the function body and are automatically returned if a bare or **"naked"** <code>return</code> statement is called:</p>

        <pre><code className="language-go">{`func getCoordinates() (x int, y int) {
    x = 100 // Assigned directly
    y = 200
    return // "Naked" return: automatically returns x and y!
}`}</code></pre>
        <em style={{ fontSize: '11px', color: '#64748b' }}>⚠️ Warning: Naked returns should only be used in short functions to avoid disrupting code readability.</em>
      </section>

      {/* Section 4: Pointer parameters passing */}
      <section className="tutorialSection">
        <h2>4. Simulating Pass-By-Reference with Pointers</h2>
        <p>Go is strictly a **pass-by-value** language; when you pass a variable to a function, Go copies its raw bytes in memory, leaving the original variable unchanged. To modify variables outside a function's local scope, you must pass **Pointers** (address locations using <code>*</code> and <code>&amp;</code>):</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Pass-by-Value (Copy)</h3>
            <p>Copies values. Original variable is unchanged:</p>
            <pre><code className="language-go">{`func increment(x int) {
    x++ // Modifies local copy only!
}

func main() {
    val := 10
    increment(val)
    fmt.Println(val) // Prints 10 (no change!)
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Pass Pointer (Reference)</h3>
            <p>Passes memory address to update variables directly:</p>
            <pre><code className="language-go">{`func incrementPtr(x *int) {
    *x++ // Dereference to increment value in place
}

func main() {
    val := 10
    incrementPtr(&val) // Pass memory address
    fmt.Println(val) // Prints 11 (Success!)
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>What are multiple return values in Go, and how are they commonly used in standard library function interfaces?</li>
          <li>What is a "naked return" and why is its use recommended only for very short functions?</li>
          <li>Write a Go function named <code>swap</code> that accepts two integer pointers (<code>x *int, y *int</code>) and swaps their underlying values. Verify that calling <code>swap(&amp;a, &amp;b)</code> inside <code>main</code> successfully swaps their variables.</li>
        </ol>
      </section>
    </div>
  );
}
