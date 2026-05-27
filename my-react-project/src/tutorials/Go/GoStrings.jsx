
export default function GoStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>Go Strings &amp; UTF-8 Architecture</h1>
        <p className="leadText">Demystify string memory layouts in Go. Understand why strings are read-only byte slices, explore native UTF-8 Unicode decoding, contrast byte iterations with rune range loops, and master key standard library libraries.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Read-Only Byte Slices */}
      <section className="tutorialSection">
        <h2>1. Strings Under the Hood: Read-Only Slices of Bytes</h2>
        <p>In Go, **Strings are immutable, read-only slices of bytes (<code>[]byte</code>)**. Once a string is created, its contents cannot be modified in place. Any concatenation or replacement operation allocates a new string in memory:</p>
        
        <pre><code className="language-go">{`s := "Hello"

// Compile Error: cannot assign to s[0] (immutable!)
s[0] = 'h' `}</code></pre>
      </section>

      {/* Section 2: UTF-8 & Character vs Byte counts */}
      <section className="tutorialSection">
        <h2>2. Native UTF-8 Encoding &amp; The `len()` Trap</h2>
        <p>Go source files and string literals are strictly UTF-8 encoded. In UTF-8, standard ASCII characters take 1 byte of memory, while non-ASCII characters (emojis, cyrillic, mathematical operators) take between 2 and 4 bytes.</p>
        <p>Because strings are raw byte slices, **calling the built-in `len(string)` returns its size in bytes, NOT its count of characters (runes)**!</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Byte Length</h3>
            <p>The standard `len()` helper reports direct byte allocation footprint:</p>
            <pre><code className="language-go">{`s := "⌘" // Unicode symbol
fmt.Println(len(s)) // Prints 3!`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Actual Character Length</h3>
            <p>To count actual characters (Unicode runes), use the <strong><code>unicode/utf8</code></strong> package:</p>
            <pre><code className="language-go">{`import "unicode/utf8"

s := "⌘"
fmt.Println(utf8.RuneCountInString(s)) // Prints 1!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: String Iterations */}
      <section className="tutorialSection">
        <h2>3. Iterating Bytes vs. Runes</h2>
        <p>Due to multi-byte UTF-8 structures, how you loop through strings determines what data you access:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>1. Standard Counter Loop (Accesses Bytes)</strong>
            <p>Loops by byte indices. If your string contains non-ASCII multi-byte symbols, printing individual elements outputs gibberish byte chunks:</p>
            <pre><code className="language-go">{`s := "⌘"
for i := 0; i < len(s); i++ {
    fmt.Printf("%x ", s[i]) // Outputs individual hex bytes: e2 8c 98
}`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>2. Range Loop (Decodes UTF-8 Runes)</strong>
            <p>The <code>for range</code> loop automatically decodes string sequences into UTF-8 code point runes on each step, skipping corresponding multi-byte indexing:</p>
            <pre><code className="language-go">{`s := "⌘"
for idx, runeValue := range s {
    fmt.Printf("Char: %c, Index: %d\\n", runeValue, idx) // Char: ⌘, Index: 0
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Strings and strconv packages */}
      <section className="tutorialSection">
        <h2>4. Standard String Helpers (`strings` &amp; `strconv`)</h2>
        <p>Go delegates string actions to two powerful standard packages:</p>

        <h3>1. The `strings` Package</h3>
        <p>Provides robust searching, joining, and formatting operations:</p>
        <ul>
          <li><code>strings.Contains("golang", "go")</code> &rarr; returns <code>true</code>.</li>
          <li><code>strings.Split("a,b,c", ",")</code> &rarr; returns slice <code>[]string{"{\"a\", \"b\", \"c\"}"}</code>.</li>
          <li><code>strings.Join([]string{"{\"A\", \"B\"}"}, "-")</code> &rarr; returns string <code>"A-B"</code>.</li>
          <li><code>strings.ReplaceAll("foo", "o", "a")</code> &rarr; returns string <code>"faa"</code>.</li>
        </ul>

        <h3>2. The `strconv` Package (String Conversions)</h3>
        <p>Go doesn't implicitly cast numbers to strings. You must convert them explicitly:</p>
        <pre><code className="language-go">{`import "strconv"

// 1. Integer to ASCII string
ageStr := strconv.Itoa(25) // Returns "25"

// 2. ASCII string to Integer
age, err := strconv.Atoi("42") // Returns int 42, error nil`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Why are strings in Go considered immutable? What happens under the hood if you concatenate two strings using the addition operator <code>+</code>?</li>
          <li>Explain why calling <code>len("hello")</code> returns <code>5</code>, but calling <code>len("🚀")</code> returns <code>4</code>. How do you find the literal count of character glyphs?</li>
          <li>Write a Go program that declares a string literal <code>"Go Programming!"</code>. Search if it contains the substring <code>"Go"</code> using the <code>strings</code> package, then loop through and print each character and its rune index using a range loop.</li>
        </ol>
      </section>
    </div>
  );
}
