
export default function GoConditions() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 6 Complete Guide</span>
        <h1>Go Conditions &amp; Switch Logic</h1>
        <p className="leadText">Master flow control in Go. Learn why Go eliminates unnecessary parentheses in conditional evaluations, master short-statement initializers for local scoping, and explore clean, fallthrough-proof switches.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Conditionals & Parentheses */}
      <section className="tutorialSection">
        <h2>1. If / Else Conditions &amp; Mandatory Braces</h2>
        <p>In Go, conditional checks are clean and unencumbered. **Go eliminates the need to wrap `if` and `else if` conditions in parentheses `()`**.</p>
        <p>However, **curly braces <code>{"{}"}</code> are strictly mandatory** for all conditional blocks, even if the body contains only a single instruction line. This completely eliminates the classic "dangling else" compilation bugs seen in C/Java.</p>

        <pre><code className="language-go">{`if score >= 90 {
    fmt.Println("Grade: A")
} else if score >= 80 {
    fmt.Println("Grade: B")
} else {
    fmt.Println("Grade: C")
}`}</code></pre>
      </section>

      {/* Section 2: Local Statement Initializers */}
      <section className="tutorialSection">
        <h2>2. Short Statement Initializers</h2>
        <p>A highly popular, clean coding pattern in Go is the **Short Statement Initializer**. Go allows you to declare and initialize a temporary variable directly inside the condition header before evaluating it:</p>

        <pre><code className="language-go">{`if val := calculateLimit(); val > 100 {
    fmt.Printf("Limit exceeded: %d\\n", val)
} else {
    fmt.Printf("Under budget: %d\\n", val)
}

// Compiler Error: val is out of scope here!
fmt.Println(val)`}</code></pre>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Memory Scope Advantage</strong>
            <p>The variable <code>val</code> is **strictly scoped** to the <code>if</code>, <code>else if</code>, and <code>else</code> blocks. Once execution leaves the conditional branches, <code>val</code> is immediately cleaned up, preventing package-level variable leakage.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Switch statements */}
      <section className="tutorialSection">
        <h2>3. Fallthrough-Proof Switches</h2>
        <p>In traditional languages, forgetting to add a <code>break</code> statement inside a switch block leads to accidental "fallthrough" bugs, where code execution spills into the next case. **Go completely flips this default behavior**:</p>
        <ul>
          <li><strong>No Implicit Fallthrough:</strong> Go switch blocks only execute the matched case and automatically break out of the switch block. No <code>break</code> keyword is needed!</li>
          <li><strong>Multi-Value Cases:</strong> You can match multiple comma-separated values inside a single case statement: <code>case "Apple", "Banana":</code>.</li>
          <li><strong>Explicit Fallthrough:</strong> If you explicitly intend for a case to bleed into the next one, you must declare the **<code>fallthrough</code>** keyword at the end of the case block.</li>
        </ul>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Switch (Safe &amp; Clean)</h3>
            <pre><code className="language-go">{`switch day := "Saturday"; day {
case "Monday", "Tuesday", "Wednesday":
    fmt.Println("Workday")
case "Saturday", "Sunday":
    fmt.Println("Weekend") // Executes & exits!
default:
    fmt.Println("Invalid Day")
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Explicit Fallthrough Usage</h3>
            <pre><code className="language-go">{`value := 10
switch { // Empty condition acts as "switch true"
case value > 5:
    fmt.Println("Greater than 5")
    fallthrough // Forces next case to run!
case value > 20:
    fmt.Println("This prints anyway!")
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>What happens to a variable initialized using a short statement initializer (e.g. <code>if x := 5; x &gt; 0</code>) after the <code>if/else</code> block terminates?</li>
          <li>How does Go's default <code>switch</code> case matching behavior differ from C++ or JavaScript? How do you replicate C-style fallthrough in Go?</li>
          <li>Write a complete Go script that defines a score grade switch. Initialize a temporary score variable using a short conditional initializer. If score is &gt; 90, print "A". If it's 80-89, print "B". Otherwise print "C". Ensure the score variable is not visible outside the condition.</li>
        </ol>
      </section>
    </div>
  );
}
