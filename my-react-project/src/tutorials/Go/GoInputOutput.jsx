
export default function GoInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>Go Input &amp; Output Streams</h1>
        <p className="leadText">Master console input and output using the standard library. Learn formatting flags using `fmt.Printf`, gather user inputs using pointer addresses, and use buffered readers to process complete, space-delimited sentences.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Formatting Output */}
      <section className="tutorialSection">
        <h2>1. Formatted Printing with the `fmt` Package</h2>
        <p>The standard library package <strong><code>fmt</code></strong> contains robust print helpers. While <code>Println</code> outputs values with default spacing, <code>Printf</code> gives you granular control over console output using specific formatting verbs:</p>
        
        <pre><code className="language-go">{`import "fmt"

func main() {
    name := "Golang"
    version := 1.21
    isAwesome := true
    
    fmt.Printf("Language: %s, Version: %f, Active: %t\\n", name, version, isAwesome)
}`}</code></pre>

        <h3>Crucial Output Verbs Matrix</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Format Verb</th>
              <th>Technical Function</th>
              <th>Example Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>%v</code></td>
              <td>Default formatting value representation (fallback verb).</td>
              <td>Outputs maps/slices/structs cleanly.</td>
            </tr>
            <tr>
              <td><code>%T</code></td>
              <td>Queries and prints the **data type** of the variable.</td>
              <td><code>int</code>, <code>string</code>, <code>float64</code></td>
            </tr>
            <tr>
              <td><code>%d</code></td>
              <td>Formats standard base-10 decimal integers.</td>
              <td><code>42</code></td>
            </tr>
            <tr>
              <td><code>%s</code></td>
              <td>Formats plain text strings.</td>
              <td><code>"Hello"</code></td>
            </tr>
            <tr>
              <td><code>%f</code> / <code>%.2f</code></td>
              <td>Formats decimal floats (supports dot-precision rounding).</td>
              <td><code>3.14</code> (using <code>%.2f</code>)</td>
            </tr>
            <tr>
              <td><code>%t</code></td>
              <td>Formats boolean literals.</td>
              <td><code>true</code> or <code>false</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Gathering User Input */}
      <section className="tutorialSection">
        <h2>2. Basic Console Scans</h2>
        <p>Gathering simple user inputs in Go utilizes the <code>fmt.Scan</code> series. Similar to C, **you must pass variables as memory pointers using the address-of operator (`&`)** so that input functions can write characters directly into memory:</p>

        <pre><code className="language-go">{`package main
import "fmt"

func main() {
    var age int
    fmt.Print("Enter your age: ")
    
    // Pass pointer address &age
    _, err := fmt.Scan(&age) 
    if err != nil {
        fmt.Println("Error reading input:", err)
        return
    }
    fmt.Printf("You are %d years old.\\n", age)
}`}</code></pre>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>⚠️ Scan Limitation</h3>
            <p>The standard <code>fmt.Scan</code> and <code>fmt.Scanln</code> split inputs on **spaces**. If you ask for a full name ("Alice Smith") using Scan, it will only capture "Alice" and leave "Smith" lingering inside your system stdin buffer, disrupting subsequent scans!</p>
          </div>
        </div>
      </section>

      {/* Section 3: Safe Line Reading */}
      <section className="tutorialSection">
        <h2>3. Reading Multi-Word Line Buffers</h2>
        <p>To safely capture strings containing spaces, you must bypass raw scans and use a buffered reader from the standard <strong><code>bufio</code></strong> package, reading until the newline character (<code>\n</code>):</p>

        <pre><code className="language-go">{`package main
import (
    "bufio"
    "fmt"
    "os"
    "strings"
)

func main() {
    // 1. Establish buffered reader wrapping standard input
    reader := bufio.NewReader(os.Stdin)
    fmt.Print("Enter your full name: ")
    
    // 2. Read until the newline character
    input, _ := reader.ReadString('\\n')
    
    // 3. Trim trailing newline whitespace
    fullName := strings.TrimSpace(input)
    
    fmt.Printf("Hello, %s! Welcome to Go.\\n", fullName)
}`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain what the <code>%T</code> verb does inside <code>fmt.Printf</code>, and write a line of code demonstrating its use.</li>
          <li>Why must you prefix variables with the address operator <code>&amp;</code> when passing them to <code>fmt.Scan</code>? What happens if you omit it?</li>
          <li>Write a complete Go script that asks the user to enter their monthly budget as a decimal float, captures it safely, and then outputs: "Your daily budget limit is: $X.XX" (rounded to exactly 2 decimal places). Use <code>bufio</code> if their name has space segments.</li>
        </ol>
      </section>
    </div>
  );
}
