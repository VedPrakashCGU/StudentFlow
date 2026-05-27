
export default function PythonDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>Python Data Types: Core &amp; Advanced Classification</h1>
        <p className="leadText">
          Every value in Python has a data type. Data types define what operations can be performed on the data, how it is stored in memory, and whether it can be altered after creation.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Classification */}
      <section className="tutorialSection">
        <h2>1. Classification of Python Data Types</h2>
        <p>
          Python has a rich set of built-in data types. Since Python is dynamically typed, you do not need to specify the type manually; the interpreter infers it automatically.
        </p>

        <h3>Core Built-in Data Types Overview</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Type Name</th>
              <th>Description &amp; Syntax Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Numeric Types</strong></td>
              <td><code>int</code>, <code>float</code>, <code>complex</code></td>
              <td>Integers (<code>10</code>), decimals (<code>3.14</code>), and complex math (<code>2 + 3j</code>)</td>
            </tr>
            <tr>
              <td><strong>Sequence Types</strong></td>
              <td><code>str</code>, <code>list</code>, <code>tuple</code></td>
              <td>Ordered collections: text strings (<code>"Python"</code>), mutable lists (<code>[1, 2]</code>), and immutable lists (<code>(1, 2)</code>)</td>
            </tr>
            <tr>
              <td><strong>Mapping Type</strong></td>
              <td><code>dict</code></td>
              <td>Key-value pairs for quick lookups (<code>{"{\"id\": 101, \"name\": \"Ved\"}"}</code>)</td>
            </tr>
            <tr>
              <td><strong>Set Types</strong></td>
              <td><code>set</code>, <code>frozenset</code></td>
              <td>Unordered collections of unique elements (<code>{"{1, 2, 3}"}</code>)</td>
            </tr>
            <tr>
              <td><strong>Boolean Type</strong></td>
              <td><code>bool</code></td>
              <td>Logical truth values (<code>True</code> or <code>False</code>)</td>
            </tr>
            <tr>
              <td><strong>Null Type</strong></td>
              <td><code>NoneType</code></td>
              <td>Represents the complete absence of a value (<code>None</code>)</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Numeric Types */}
      <section className="tutorialSection">
        <h2>2. Deep-Dive: Numeric Types</h2>
        <p>Python supports three distinct numerical types: Integers, Floating-point numbers, and Complex numbers.</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. Integers (int)</strong>
            <p style={{ fontSize: '12px', margin: '4px 0', color: '#cbd5e1' }}>Whole numbers, positive or negative, of unlimited length.</p>
            <pre><code>{`x = 999999999
print(type(x))`}</code></pre>
            <div className="consoleOutput">{"<class 'int'>"}</div>
          </div>

          <div className="consoleBlock">
            <strong>2. Floating Point (float)</strong>
            <p style={{ fontSize: '12px', margin: '4px 0', color: '#cbd5e1' }}>Real numbers containing a decimal point or scientific E notation.</p>
            <pre><code>{`y = 3.14159
z = 12E4  # 120000.0`}</code></pre>
            <div className="consoleOutput">{"<class 'float'>"}</div>
          </div>

          <div className="consoleBlock">
            <strong>3. Complex (complex)</strong>
            <p style={{ fontSize: '12px', margin: '4px 0', color: '#cbd5e1' }}>Numbers written with a "j" representing the imaginary part.</p>
            <pre><code>{`c_val = 3 + 5j
print(c_val.imag)`}</code></pre>
            <div className="consoleOutput">5.0</div>
          </div>
        </div>
      </section>

      {/* Section 3: Sequences */}
      <section className="tutorialSection">
        <h2>3. Sequences: Strings, Lists, and Tuples</h2>
        <p>Sequences let you store multiple values in a highly structured, indexed order (0-indexed).</p>

        <h3>Comparison of Sequences</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>String (str)</th>
              <th>List (list)</th>
              <th>Tuple (tuple)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Description</strong></td>
              <td>Text text characters inside quotes</td>
              <td>Mutable list inside square brackets <code>[]</code></td>
              <td>Immutable list inside parentheses <code>()</code></td>
            </tr>
            <tr>
              <td><strong>Syntax</strong></td>
              <td><code>"Hello"</code></td>
              <td><code>["apple", "banana"]</code></td>
              <td><code>("latitude", "longitude")</code></td>
            </tr>
            <tr>
              <td><strong>Mutability</strong></td>
              <td style={{ color: '#ef4444', fontWeight: '800' }}>Immutable</td>
              <td style={{ color: '#10b981', fontWeight: '800' }}>Mutable</td>
              <td style={{ color: '#ef4444', fontWeight: '800' }}>Immutable</td>
            </tr>
            <tr>
              <td><strong>Best Used For</strong></td>
              <td>Text representation</td>
              <td>Frequent additions/deletions</td>
              <td>Fixed-structure read-only data</td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>💡 Why is List Mutability Crucial?</h4>
          <p>Since lists are mutable, you can change individual items. Doing so in a string or tuple throws a TypeError:</p>
          <pre><code>{`# Lists work fine:
fruits = ["apple", "cherry"]
fruits[1] = "banana"  # fruits is now ["apple", "banana"]

# Tuples will fail:
coordinates = (45.1, 90.2)
coordinates[0] = 46.0  # Throws TypeError!`}</code></pre>
        </div>
      </section>

      {/* Section 4: Mappings & Sets */}
      <section className="tutorialSection">
        <h2>4. Dictionaries (Mappings) &amp; Sets</h2>
        <p>Python offers advanced non-sequence collections that store data based on associations or unique uniqueness criteria.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Dictionaries (dict)</h3>
            <span className="conceptBadge">Key-Value Pairs</span>
            <p>Store data in pairs where each unique key maps to a value. Fast retrieval based on hashing keys.</p>
            <pre><code>{`user = {
  "name": "Ved",
  "score": 98,
  "is_admin": True
}
print(user["name"]) # Ved`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Sets (set)</h3>
            <span className="conceptBadge">Unique &amp; Unordered</span>
            <p>An unordered pool containing no duplicate elements. Ideal for union, intersection, and membership tests.</p>
            <pre><code>{`nums = {1, 2, 3, 3, 3}
print(nums)  # Output: {1, 2, 3}
print(2 in nums) # True`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 5: Mutable vs Immutable */}
      <section className="tutorialSection">
        <h2>5. The Concept of Mutability</h2>
        <p>
          Every object in Python is classified as either <strong>mutable</strong> (can be modified in place) or <strong>immutable</strong> (cannot be modified after creation). This is a vital conceptual milestone for coding questions and system design.
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ background: '#f8fafc' }}>
            <h3 style={{ color: '#10b981' }}>Mutable Types</h3>
            <p>Can be edited, items added, or replaced in memory without changing their object id (address).</p>
            <ul>
              <li><strong>List:</strong> <code>[1, 2]</code></li>
              <li><strong>Dictionary:</strong> <code>{"{\"a\": 1}"}</code></li>
              <li><strong>Set:</strong> <code>{"{1, 2}"}</code></li>
            </ul>
            <div className="flowchart">Modify Object ➔ Memory Location remains identical</div>
          </div>

          <div className="panelCard" style={{ background: '#f8fafc' }}>
            <h3 style={{ color: '#ef4444' }}>Immutable Types</h3>
            <p>Any mathematical operation or re-assignment creates a brand new object in memory with a new id.</p>
            <ul>
              <li><strong>Numeric:</strong> <code>int</code>, <code>float</code></li>
              <li><strong>String:</strong> <code>str</code></li>
              <li><strong>Tuple:</strong> <code>tuple</code></li>
              <li><strong>Boolean:</strong> <code>bool</code></li>
            </ul>
            <div className="flowchart">Modify Object ➔ Creates New Object at New Memory Location</div>
          </div>
        </div>
      </section>

      {/* Section 6: Type Conversion */}
      <section className="tutorialSection">
        <h2>6. Type Conversion &amp; Casting</h2>
        <p>You can convert values from one data type to another using implicit conversion (automatic) or explicit casting (manual).</p>

        <div className="executionMethods">
          <div className="methodCard">
            <h3>Method 1: Implicit Conversion (Automatic)</h3>
            <p>Python automatically converts smaller types into wider types to prevent data loss (e.g. int to float):</p>
            <pre><code>{`num_int = 12
num_float = 1.5
result = num_int + num_float
print(result)       # Output: 13.5
print(type(result)) # Output: <class 'float'>`}</code></pre>
          </div>

          <div className="methodCard">
            <h3>Method 2: Explicit Casting (Manual)</h3>
            <p>Converting types explicitly using built-in constructors. This is standard in reading user inputs or file strings:</p>
            <ul>
              <li><code>int(x)</code>: Converts x to an integer.</li>
              <li><code>float(x)</code>: Converts x to a floating-point number.</li>
              <li><code>str(x)</code>: Converts x to a string representation.</li>
              <li><code>list(x)</code>: Converts an iterable (like tuple/set) to a list.</li>
            </ul>
            <pre><code>{`val_str = "105"
val_int = int(val_str)   # Converts to int 105
val_float = float(val_str) # Converts to float 105.0`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 7: Pitfalls */}
      <section className="tutorialSection">
        <h2>7. Typical Pitfalls &amp; Exceptions ⚠️</h2>
        <p>Avoid these typical errors when dealing with Python data types:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. TypeError: Tuple Assignment</strong>
            <pre><code>{`tpl = (10, 20)
tpl[0] = 99`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              TypeError: 'tuple' object does not support item assignment
            </div>
          </div>

          <div className="consoleBlock">
            <strong>2. ValueError: Invalid Casting</strong>
            <pre><code>{`val = int("hello")`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              ValueError: invalid literal for int() with base 10
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Practice */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Collection Conversions:</strong> Declare a list of integers containing duplicates: <code>nums = [1, 2, 2, 3, 4, 4, 5]</code>. Cast it into a set to remove duplicates, and then cast it back to a list. Print the final list.
          </li>
          <li>
            <strong>Explicit Input Casting:</strong> Write a script that prompts for a number, casts it to float, adds <code>10.5</code>, and outputs the result as a string concatenated with <code>"Total value is: "</code>.
          </li>
          <li>
            <strong>Identifying Immutable Mutables:</strong> Given the variables:
            <ul style={{ paddingLeft: '20px', marginTop: '6px', fontSize: '13px', color: '#526077' }}>
              <li><code>a = (1, 2, [3, 4])</code></li>
            </ul>
            Can you change <code>a[2][0] = 99</code>? Explain your answer based on tuple and list mutability rules.
          </li>
        </ol>
      </section>
    </div>
  );
}
