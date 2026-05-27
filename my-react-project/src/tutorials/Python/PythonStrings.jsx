
export default function PythonStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>Python Strings &amp; Text Processing</h1>
        <p className="leadText">
          Strings represent text in programs. Because strings are <strong>immutable</strong> in Python, every text manipulation method returns a brand-new string. Explore syntax rules, positive/negative indices, and different types of built-in string methods.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Syntax & Mutability */}
      <section className="tutorialSection">
        <h2>1. Syntax, Multi-Line Strings &amp; Mutability</h2>
        <p>In Python, strings are sequences of Unicode characters enclosed in single quotes (<code>'</code>), double quotes (<code>"</code>), or triple quotes (<code>"""</code>).</p>

        <pre><code className="language-python">{`# Standard string declarations
single_q = 'Hello'
double_q = "World"

# Triple quotes for multi-line block text or docstrings
block_text = """This is a
multi-line string
in Python."""`}</code></pre>

        <div className="infoBox warning">
          <h4>💡 String Immutability: A Core Constraint</h4>
          <p>
            Once a string is created, its characters <strong>cannot be modified or replaced in-place</strong>. Any action that transforms a string actually creates a brand-new string object in memory.
          </p>
          <pre><code>{`name = "Python"
# name[0] = "J" 
# ^ Throws TypeError: 'str' object does not support item assignment!

# Correct way: Re-assign label to a new modified string
name = "J" + name[1:] # name becomes "Jython" (creates new string)`}</code></pre>
        </div>
      </section>

      {/* Section 2: Indexing and Slicing */}
      <section className="tutorialSection">
        <h2>2. String Indexing &amp; Slicing</h2>
        <p>Like lists, strings are 0-indexed from the left and negative indexed from the right (ending at <code>-1</code>):</p>

        <div className="flowchart">
          P y t h o n ➔ Positive Indices: 0, 1, 2, 3, 4, 5 ➔ Negative Indices: -6, -5, -4, -3, -2, -1
        </div>

        <pre><code>{`msg = "Hello World"
print(msg[0])   # Output: H (First character)
print(msg[-1])  # Output: d (Last character)

# Slicing: msg[start:stop:step] (stop is exclusive)
print(msg[0:5])   # Output: Hello
print(msg[6:])    # Output: World (Slices to end)
print(msg[::-1])  # Output: dlroW olleH (Reverses the string!)`}</code></pre>
      </section>

      {/* Section 3: String Methods */}
      <section className="tutorialSection">
        <h2>3. Categories of Built-in String Methods</h2>
        <p>Python strings have a large number of built-in methods. These are classified into distinct structural groups:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>1. Case Conversions</strong>
            <ul>
              <li><code>upper()</code> / <code>lower()</code>: Converts all characters to uppercase or lowercase.</li>
              <li><code>title()</code>: Capitalizes the first letter of every word.</li>
              <li><code>capitalize()</code>: Capitalizes only the very first character of the string.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`s = "hello code"
print(s.upper())      # "HELLO CODE"
print(s.title())      # "Hello Code"`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>2. Searching &amp; Replacing</strong>
            <ul>
              <li><code>find(sub)</code>: Returns the lowest index of substring \`sub\` (or <code>-1</code> if not found).</li>
              <li><code>count(sub)</code>: Returns the number of non-overlapping occurrences of \`sub\`.</li>
              <li><code>replace(old, new)</code>: Replaces all occurrences of \`old\` with \`new\`.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`text = "bananas"
print(text.count("a"))      # Output: 3
print(text.replace("na", "NA")) # "baNANAs"`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>3. Splitting &amp; Joining</strong>
            <ul>
              <li><code>split(sep)</code>: Splits a string by \`sep\` delimiter, returning a list of substrings.</li>
              <li><code>join(iterable)</code>: Joins elements of an iterable using the string as a separator.</li>
              <li><code>strip()</code>: Removes leading and trailing whitespace.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`# Splitting inputs:
words = "apple,banana,cherry".split(",") # ["apple", "banana", "cherry"]
# Joining elements:
joined = "-".join(["A", "B", "C"])       # "A-B-C"`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>4. Verification &amp; Checks</strong>
            <ul>
              <li><code>isdigit()</code>: Returns True if the string contains only numeric digits.</li>
              <li><code>isalpha()</code>: Returns True if only letters.</li>
              <li><code>isalnum()</code>: Returns True if only alphanumeric characters.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`print("12345".isdigit()) # Output: True
print("abc12".isalpha()) # Output: False`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Common Pitfalls */}
      <section className="tutorialSection">
        <h2>4. Common Pitfalls &amp; Mistakes ⚠️</h2>
        <p>Avoid these typical errors when working with strings:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. The "Unassigned Method" Bug</strong>
            <pre><code>{`s = "hello"
s.upper() # Method returns "HELLO" but s is unchanged!
print(s)  # Output: hello`}</code></pre>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Strings are immutable. Always re-assign the result: <code>s = s.upper()</code>.
            </p>
          </div>

          <div className="consoleBlock">
            <strong>2. index() vs find() Exception</strong>
            <pre><code>{`s = "world"
print(s.index("xyz"))`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              ValueError: substring not found
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Use <code>find()</code> to get <code>-1</code>, or wrap <code>index()</code> in a try-except block.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Text Processing Flow:</strong> Given a user raw sentence: <code>sentence = "   Python placement roadmap is amazing!  "</code>. Write a script that removes leading/trailing spaces, converts it to lowercase, replaces all spaces with hyphens <code>-</code>, and checks if it ends with the suffix <code>"-amazing!"</code>.
          </li>
          <li>
            <strong>Word Frequency Counter:</strong> Prompt the user for a sentence and a search word. Create a function <code>count_word_occ(sentence, word)</code> that converts both inputs to lowercase and counts the exact frequency of the search word in the sentence.
          </li>
          <li>
            <strong>Phone Number Validation:</strong> Prompt a user to enter their phone number. Check if the string consists **only of digits** and is **exactly 10 digits long**. Display <code>"Valid Number"</code> or <code>"Invalid Entry"</code>.
          </li>
        </ol>
      </section>
    </div>
  );
}
