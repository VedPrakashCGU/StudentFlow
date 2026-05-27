
export default function GoLoops() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 7 Complete Guide</span>
        <h1>Go Loops &amp; Range Iterations</h1>
        <p className="leadText">Explore the minimalist iteration model of Go. Learn why Go includes only a single loop construct (`for`), master standard C-style loops, map out "while" equivalents, and traverse collections cleanly using `range` loops.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: The Only Loop Construct */}
      <section className="tutorialSection">
        <h2>1. The Minimalist Loop Model: Only `for` Exists</h2>
        <p>In standard programming languages, developers choose between <code>for</code>, <code>while</code>, and <code>do-while</code> loops based on criteria. **Go eliminates this redundant syntax: it contains absolutely no while or do-while statements**.</p>
        <p>Instead, Go's versatile **<code>for</code>** keyword is designed to satisfy every iteration model using different structural configurations.</p>
      </section>

      {/* Section 2: Four Loop Variants */}
      <section className="tutorialSection">
        <h2>2. The Four Configurations of `for`</h2>
        <p>Here are the four primary ways to configure the <code>for</code> loop in Go:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>1. C-Style Counter Loop</strong>
            <p>Uses standard initializer, condition, and post-iteration statement (with no wrapping parentheses):</p>
            <pre><code className="language-go">{`for i := 0; i < 5; i++ {
    fmt.Println(i)
}`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>2. While-Equivalent Loop</strong>
            <p>By omitting the initializer and post statements, it acts exactly like a traditional <code>while</code> loop:</p>
            <pre><code className="language-go">{`count := 1
for count <= 3 {
    fmt.Println(count)
    count++
}`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>3. Infinite Loop</strong>
            <p>Omitting the condition statement creates a perpetual block. Typically exited using internal <code>break</code> checks:</p>
            <pre><code className="language-go">{`for {
    if conditionMet() {
        break // Stop loop
    }
}`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>4. Range Collection Iterator</strong>
            <p>Traverses elements in slices, arrays, maps, or string characters cleanly:</p>
            <pre><code className="language-go">{`nums := []int{10, 20, 30}
for index, value := range nums {
    fmt.Printf("Index: %d, Val: %d\\n", index, value)
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: The Blank Identifier in Range Loops */}
      <section className="tutorialSection">
        <h2>3. Range Loops &amp; The Blank Identifier (`_`)</h2>
        <p>Go compiler rules strictly forbid declaring variables that remain unused. In a <code>for range</code> loop, Go returns **both the index and the value** on each iteration.</p>
        <p>If you only need the value and do not refer to the index variable inside your loop body, compiling your code will fail. You must use Go's **Blank Identifier (<code>_</code>)** to discard the index parameter:</p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #ef4444' }}>
            <h3>❌ Unused Variable Error</h3>
            <p>Declaring a variable that isn't read in the loop body fails compilation:</p>
            <pre><code className="language-go">{`nums := []int{2, 4, 6}

// Compile Error: index declared and not used
for index, val := range nums {
    fmt.Println(val)
}`}</code></pre>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>✅ Discarding parameters safely</h3>
            <p>Replace the unused variable with a blank underscore character:</p>
            <pre><code className="language-go">{`nums := []int{2, 4, 6}

// Success! Index parameter discarded:
for _, val := range nums {
    fmt.Println(val)
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>How do you construct a traditional <code>while</code> loop or an infinite loop using Go's <code>for</code> keyword?</li>
          <li>Why does the Go compiler trigger an error if you declare <code>for i, v := range collection</code> but never refer to <code>i</code> inside the loop body? How does the blank identifier resolve this?</li>
          <li>Write a Go loop that iterates through a slice of integer salaries (e.g. <code>[]int{45000, 52000, 61000, 73000}</code>), calculates their sum, and outputs it. Discard the index parameter safely.</li>
        </ol>
      </section>
    </div>
  );
}
