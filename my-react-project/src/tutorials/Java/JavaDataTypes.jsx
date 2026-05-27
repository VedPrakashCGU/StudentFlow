
export default function JavaDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>Java Data Types, Casting &amp; Wrappers</h1>
        <p className="leadText">Dive deep into Java's binary data architecture. Learn the 8 primitive types, reference types, memory footprints, type-casting mechanics, autoboxing, and wrapper objects.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Primitive vs Reference */}
      <section className="tutorialSection">
        <h2>1. Primitive vs Reference Types</h2>
        <p>Java divides data into two distinct categories: **Primitive Types** (raw values stored directly on the stack) and **Reference Types** (references pointing to complex objects on the heap).</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Primitive Types</th>
              <th>Reference Types</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>What they hold</strong></td>
              <td>Stores the actual raw binary value directly.</td>
              <td>Stores a memory address pointing to the object on the Heap.</td>
            </tr>
            <tr>
              <td><strong>Memory Area</strong></td>
              <td>Stored on the **Stack** (super fast access).</td>
              <td>The reference address is on the stack; the actual object data is on the **Heap**.</td>
            </tr>
            <tr>
              <td><strong>Size</strong></td>
              <td>Fixed sizes determined by the type (1 to 8 bytes).</td>
              <td>Usually 4 or 8 bytes depending on CPU architecture.</td>
            </tr>
            <tr>
              <td><strong>Default Values</strong></td>
              <td>Never <code>null</code>. Have specific numeric/boolean defaults.</td>
              <td>Defaults to <code>null</code> (pointing to no memory).</td>
            </tr>
            <tr>
              <td><strong>Methods?</strong></td>
              <td>No methods, cannot call properties (e.g. <code>x.toString()</code> is illegal).</td>
              <td>Can invoke methods defined on their classes.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: The 8 Primitives */}
      <section className="tutorialSection">
        <h2>2. The 8 Java Primitive Types</h2>
        <p>Java supports exactly **8 built-in primitives** of fixed sizes, which ensures cross-platform consistency:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Type</th>
              <th>Size (Bytes)</th>
              <th>Value Range</th>
              <th>Literal Suffix &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="4"><strong>Integer</strong></td>
              <td><code>byte</code></td>
              <td>1 byte</td>
              <td>-128 to 127</td>
              <td><code>byte b = 100;</code></td>
            </tr>
            <tr>
              <td><code>short</code></td>
              <td>2 bytes</td>
              <td>-32,768 to 32,767</td>
              <td><code>short s = 25000;</code></td>
            </tr>
            <tr>
              <td><code>int</code></td>
              <td>4 bytes</td>
              <td>-2 Billion to 2 Billion</td>
              <td>Default for integers. <code>int x = 450000;</code></td>
            </tr>
            <tr>
              <td><code>long</code></td>
              <td>8 bytes</td>
              <td>-9 Quintillion to 9 Quintillion</td>
              <td>Must append <strong><code>L</code></strong> or <code>l</code>. <code>long distance = 5000000000L;</code></td>
            </tr>
            <tr>
              <td rowspan="2"><strong>Floating-Point</strong></td>
              <td><code>float</code></td>
              <td>4 bytes</td>
              <td>Single-precision decimal</td>
              <td>Must append <strong><code>F</code></strong> or <code>f</code>. <code>float price = 12.99F;</code></td>
            </tr>
            <tr>
              <td><code>double</code></td>
              <td>8 bytes</td>
              <td>Double-precision decimal</td>
              <td>Default for decimals. <code>double pi = 3.14159;</code></td>
            </tr>
            <tr>
              <td><strong>Character</strong></td>
              <td><code>char</code></td>
              <td>2 bytes</td>
              <td>Single Unicode characters</td>
              <td>Enclosed in <strong>single quotes</strong>. <code>char grade = 'A';</code></td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>boolean</code></td>
              <td>Size JVM dependent</td>
              <td><code>true</code> or <code>false</code></td>
              <td><code>boolean isActive = true;</code></td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>⚠️ Float and Long Literal Suffix traps</h4>
          <p>By default, Java treats integer literals (e.g. <code>50</code>) as <code>int</code>, and decimal literals (e.g. <code>5.75</code>) as <code>double</code>. Consider these compilation lines:</p>
          <pre><code className="language-java">{`// double is 8 bytes, float is 4 bytes. Assigning double to float triggers compiler error!
// float temp = 98.6;       // ERROR! Compile fails.
float temp = 98.6F;         // Correct!

// Integer literal exceeds 2 billion boundary. Trigger compiler integer overflow!
// long stars = 3000000000;   // ERROR! Compile fails.
long stars = 3000000000L;   // Correct!`}</code></pre>
        </div>
      </section>

      {/* Section 3: Wrapper Classes & Autoboxing */}
      <section className="tutorialSection">
        <h2>3. Wrapper Classes &amp; Autoboxing</h2>
        <p>Because primitives are raw values and not objects, they cannot be placed into collections (like <code>ArrayList</code>). To solve this, Java provides a corresponding **Wrapper Class** for each primitive, transforming them into Object pointers.</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Primitive Type</th>
              <th>Wrapper Class</th>
              <th>Example Declaration</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>byte</code></td><td><code>Byte</code></td><td><code>Byte bObj = 10;</code></td></tr>
            <tr><td><code>short</code></td><td><code>Short</code></td><td><code>Short sObj = 200;</code></td></tr>
            <tr><td><code>int</code></td><td><code>Integer</code></td><td><code>Integer iObj = 5000;</code></td></tr>
            <tr><td><code>long</code></td><td><code>Long</code></td><td><code>Long lObj = 500000L;</code></td></tr>
            <tr><td><code>float</code></td><td><code>Float</code></td><td><code>Float fObj = 3.14F;</code></td></tr>
            <tr><td><code>double</code></td><td><code>Double</code></td><td><code>Double dObj = 98.6;</code></td></tr>
            <tr><td><code>char</code></td><td><code>Character</code></td><td><code>Character cObj = 'X';</code></td></tr>
            <tr><td><code>boolean</code></td><td><code>Boolean</code></td><td><code>Boolean bObj = true;</code></td></tr>
          </tbody>
        </table>

        <h3>Autoboxing and Unboxing</h3>
        <p>The compiler automatically translates between primitives and their wrapper equivalents. This process is seamless:</p>
        <ul>
          <li><strong>Autoboxing:</strong> Automatic conversion of primitive type to its wrapper object class.
            <pre><code className="language-java">Integer age = 21; // Compiled as: Integer age = Integer.valueOf(21);</code></pre>
          </li>
          <li><strong>Unboxing:</strong> Automatic conversion of a wrapper object to its corresponding primitive type.
            <pre><code className="language-java">int value = age; // Compiled as: int value = age.intValue();</code></pre>
          </li>
        </ul>
      </section>

      {/* Section 4: Type Casting */}
      <section className="tutorialSection">
        <h2>4. Type Casting: Widening vs Narrowing</h2>
        <p>Type casting is the process of converting a variable of one data type into another. In Java, this must follow strict memory safety limits.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Widening Casting (Implicit)</h3>
            <p>Automatic casting of a smaller type to a larger size type. Since data fits easily in the larger block, it is 100% safe with **no loss of precision**.</p>
            <span className="conceptBadge">Automatic Conversion</span>
            <pre><code className="language-java">{`int myInt = 9;
double myDouble = myInt; // Automatic widening

System.out.println(myDouble); // Outputs 9.0`}</code></pre>
            <div className="flowchart">byte ➔ short ➔ char ➔ int ➔ long ➔ float ➔ double</div>
          </div>

          <div className="panelCard">
            <h3>2. Narrowing Casting (Explicit)</h3>
            <p>Forced casting of a larger type to a smaller size type. Since the data might not fit, it requires **explicit operator** tags, and can result in **data loss/truncation**.</p>
            <span className="conceptBadge">Manual Tag Required</span>
            <pre><code className="language-java">{`double myDouble = 9.78;
// int myInt = myDouble; // ERROR! Fails compilation
int myInt = (int) myDouble; // Explicit manual cast

System.out.println(myInt); // Outputs 9 (decimal truncated)`}</code></pre>
            <div className="flowchart">double ➔ float ➔ long ➔ int ➔ char ➔ short ➔ byte</div>
          </div>
        </div>
      </section>

      {/* Section 5: Common Traps */}
      <section className="tutorialSection">
        <h2>5. Common Runtime Traps ⚠️</h2>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. Integer Overflow</strong>
            <pre><code className="language-java">{`int value = Integer.MAX_VALUE; // 2,147,483,647
System.out.println(value + 1);`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Output: -2147483648
            </div>
            <p>Adding <code>1</code> to the maximum capacity causes the value to silently cycle around to the minimum negative boundary. Be careful with large sums!</p>
          </div>

          <div className="consoleBlock">
            <strong>2. NullPointer in Auto-Unboxing</strong>
            <pre><code className="language-java">{`Integer score = null;
int finalScore = score; // Auto-unboxing!`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Exception in thread "main" java.lang.NullPointerException
            </div>
            <p>Unboxing a <code>null</code> wrapper class attempts to invoke a method on a null reference, crashing your application instantly.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of the following expressions:
            <pre><code>{`double a = 5.95;
int b = (int) a;
float c = (float) b;
System.out.println("b = " + b + ", c = " + c);`}</code></pre>
          </li>
          <li>Explain why `Long stars = 1000;` triggers a compile error, and write the corrected variable definition.</li>
          <li>Write a Java class <code>ByteOverflowCheck</code> that declares a <code>byte</code> variable set to <code>127</code>, increments it by 1, explicitly casts it back to a byte, and displays the resulting numeric output. Explain the behavior.</li>
        </ol>
      </section>
    </div>
  );
}
