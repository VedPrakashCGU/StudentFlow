
export default function JavaStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>Java Strings &amp; Character Manipulation</h1>
        <p className="leadText">Dive into character encoding and memory layouts in Java. Learn why Strings are immutable, explore the JVM String Constant Pool, master essential String methods, and leverage performance-driven StringBuilder objects.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Memory Layout & SCP */}
      <section className="tutorialSection">
        <h2>1. String Immutability &amp; The Constant Pool</h2>
        <p>In Java, a <strong>String is Immutable</strong>. Once a String object is created in memory, its characters **cannot be modified**. Any operation that appears to alter a string (like casing or replacing) actually allocates a brand new String object on the Heap.</p>
        
        <h3>The String Constant Pool (SCP)</h3>
        <p>To optimize memory, the JVM reserves a special area in the Heap called the **String Constant Pool**. When you declare a string using literal quotes, the JVM checks the pool first. If the string already exists, it reuse the existing reference address. Creating string objects with <code>new</code> forces allocation of a new address, bypassing this optimization.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Literal String (Pool Reuse)</h3>
            <pre><code className="language-java">{`String s1 = "Java";
String s2 = "Java";

System.out.println(s1 == s2); // Outputs: true`}</code></pre>
            <p><strong>Behavior:</strong> Both variables point to the exact same literal object in the SCP, conserving memory allocation.</p>
          </div>

          <div className="panelCard">
            <h3>Object String (Bypasses Pool)</h3>
            <pre><code className="language-java">{`String s3 = new String("Java");
String s4 = new String("Java");

System.out.println(s3 == s4); // Outputs: false`}</code></pre>
            <p><strong>Behavior:</strong> Each call to <code>new String()</code> forces creation of a separate object on the general Heap, bypassing the SCP reuse check.</p>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>💡 Why does s1 == s3 output false?</h4>
          <p>Since <code>s1</code> references an object in the String Constant Pool and <code>s3</code> references a completely separate object in general heap memory, comparing them with <code>==</code> evaluates to <code>false</code> because their memory reference addresses are different. However, comparing them with <code>s1.equals(s3)</code> outputs <code>true</code> because their character contents are identical!</p>
        </div>
      </section>

      {/* Section 2: String Methods */}
      <section className="tutorialSection">
        <h2>2. Core Built-in String Methods</h2>
        <p>The <code>String</code> class provides an extensive library of tools. Remember that all these methods return **new** strings and do not edit the target variable in-place.</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Method</th>
              <th>Description &amp; Behavior</th>
              <th>Example Expression</th>
              <th>Method Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>length()</code></td>
              <td>Returns the count of characters. Note: it is a method <code>()</code>, not a property.</td>
              <td><code>"Hello".length()</code></td>
              <td><code>5</code></td>
            </tr>
            <tr>
              <td><code>charAt(index)</code></td>
              <td>Returns the character located at the zero-based index.</td>
              <td><code>"Java".charAt(2)</code></td>
              <td><code>'v'</code></td>
            </tr>
            <tr>
              <td><code>substring(start, end)</code></td>
              <td>Extracts a sub-range from index <code>start</code> to <code>end - 1</code>.</td>
              <td><code>"Placement".substring(0, 5)</code></td>
              <td><code>"Place"</code></td>
            </tr>
            <tr>
              <td><code>indexOf(str)</code></td>
              <td>Returns the index of the first occurrence of a substring (or <code>-1</code>).</td>
              <td><code>"Coder".indexOf("d")</code></td>
              <td><code>2</code></td>
            </tr>
            <tr>
              <td><code>replace(old, new)</code></td>
              <td>Replaces all matching subsegments with a new text string.</td>
              <td><code>"test".replace('t', 'p')</code></td>
              <td><code>"pesp"</code></td>
            </tr>
            <tr>
              <td><code>trim()</code></td>
              <td>Strips out leading and trailing whitespaces.</td>
              <td><code>"  hi  ".trim()</code></td>
              <td><code>"hi"</code></td>
            </tr>
            <tr>
              <td><code>split(regex)</code></td>
              <td>Splits the string around matches of the regex, returning a String array.</td>
              <td><code>"A-B-C".split("-")</code></td>
              <td><code>&#123;"A", "B", "C"&#125;</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: StringBuilder */}
      <section className="tutorialSection">
        <h2>3. High-Performance Modifications: StringBuilder</h2>
        <p>Because Strings are immutable, concatenating strings inside a loop is highly inefficient. Every append operation allocates a brand new String object, placing significant strain on the Garbage Collector:</p>
        <pre><code className="language-java">{`// Highly Inefficient:
String s = "";
for (int i = 0; i < 1000; i++) {
    s += i; // Allocates 1000 separate String objects on the Heap!
}`}</code></pre>

        <h3>The Solution: StringBuilder</h3>
        <p>To perform heavy character mutations and loop concatenation, Java offers **<code>StringBuilder</code>** (represents a mutable, resizable character sequence). It mutates characters directly in-place without creating redundant objects.</p>

        <pre><code className="language-java">{`// Efficient StringBuilder implementation:
StringBuilder sb = new StringBuilder("Hello");

sb.append(" World"); // Modifies in-place
sb.insert(5, ",");   // Inserts comma at index 5
sb.delete(0, 6);     // Deletes "Hello," range
sb.reverse();        // Reverses characters in-place

String result = sb.toString(); // Convert back to standard immutable String
System.out.println(result); // Outputs: dlroW`}</code></pre>
      </section>

      {/* Section 4: Common Traps */}
      <section className="tutorialSection">
        <h2>4. Common String Compilation Traps ⚠️</h2>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. The Unassigned Method Trap</strong>
            <pre><code className="language-java">{`String s = "coding";
s.toUpperCase(); // Edits in-place?
System.out.println(s);`}</code></pre>
            <div className="consoleOutput">
              Output: coding (not uppercase!)
            </div>
            <p>Strings are immutable! Calling <code>toUpperCase()</code> returns a new string, leaving the original <code>s</code> unmodified. You must reassign it: <strong><code>s = s.toUpperCase();</code></strong>.</p>
          </div>

          <div className="consoleBlock">
            <strong>2. StringIndexOutOfBoundsException</strong>
            <pre><code className="language-java">{`String word = "Java";
char c = word.charAt(4); // Index 4 is illegal!`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Exception in thread "main" java.lang.StringIndexOutOfBoundsException: String index out of range: 4
            </div>
            <p>Valid indices range from <code>0</code> to <code>length() - 1</code>. Requesting indices beyond these limits throws a runtime index exception.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the output of this code snippet:
            <pre><code>{`String a = "hello";
String b = "hello";
String c = new String("hello");
System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));`}</code></pre>
          </li>
          <li>Write a class <code>SentenceReverser</code>. Prompt the user for a sentence. Split the sentence into words using spaces, reverse the order of the words utilizing a <code>StringBuilder</code>, and display the final reversed sentence.</li>
          <li>Write a class <code>PalindromeChecker</code>. Prompt a user for a word, convert it to lowercase, remove any spaces, and check if it reads the same forward and backward. Print <code>"Palindrome"</code> or <code>"Not Palindrome"</code>.</li>
        </ol>
      </section>
    </div>
  );
}
