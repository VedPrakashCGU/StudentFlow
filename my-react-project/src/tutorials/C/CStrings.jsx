
export default function CStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>C Strings &amp; Null-Termination</h1>
        <p className="leadText">Master character string manipulations at the system level. Learn C-style null-terminated arrays, string library functions, the severe buffer overflow security risks of legacy gets(), and safe input streaming using fgets().</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Null-termination */}
      <section className="tutorialSection">
        <h2>1. C-Style Strings &amp; Null-Termination ('\0')</h2>
        <p>In C, there is **no native String data type**. Instead, a string is represented simply as a **one-dimensional character array terminated by a special character: the Null Character (<code>'\0'</code>)**, which has a numerical ASCII value of 0.</p>
        
        <p>The null character acts as an end-of-string marker. Standard library functions (like <code>printf("%s")</code> or <code>strlen()</code>) loop through character array addresses sequentially until they encounter <code>'\0'</code>, and stop.</p>

        <div className="infoBox warning">
          <h4>⚠️ The N + 1 Memory Sizing Rule</h4>
          <p>To store a text string of length <strong>N</strong>, your character array must be allocated with a size of **at least N + 1** to accommodate the terminating null character. If you omit the null space, operations will run past the array bounds, reading or writing to adjacent memory blocks until a zero byte is found, causing crashes or leaks.</p>
        </div>

        <h3>String Declarations</h3>
        <p>You can declare and initialize strings in C in multiple ways:</p>
        <pre><code className="language-c">{`// Method 1: Automatic null-termination via string literal
char greeting[] = "Hello"; 
// Compiler allocates exactly 6 bytes in memory: {'H', 'e', 'l', 'l', 'o', '\\0'}

// Method 2: Manual character array definition
char manual[6] = {'H', 'e', 'l', 'l', 'o', '\\0'};`}</code></pre>
      </section>

      {/* Section 2: string.h */}
      <section className="tutorialSection">
        <h2>2. Standard C String Library (string.h)</h2>
        <p>Since strings are low-level arrays, standard operators like <code>+</code> or relational <code>==</code> do not evaluate text. You must import <strong><code>&lt;string.h&gt;</code></strong> to access string manipulation functions:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Library Function</th>
              <th>Action Description</th>
              <th>Example Statement</th>
              <th>Behavior &amp; Outputs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>strlen(str)</code></td>
              <td>Computes and returns the count of actual characters. **Excludes** the terminal <code>'\0'</code>.</td>
              <td><code>strlen("Hello")</code></td>
              <td><code>5</code></td>
            </tr>
            <tr>
              <td><code>strcpy(dest, src)</code></td>
              <td>Copies characters from the <code>src</code> string into the <code>dest</code> character array (including <code>'\0'</code>).</td>
              <td><code>char d[10]; strcpy(d, "C-Lang");</code></td>
              <td><code>d</code> now holds <code>"C-Lang"</code></td>
            </tr>
            <tr>
              <td><code>strcmp(s1, s2)</code></td>
              <td>Compares two strings alphabetically character-by-character.
                <ul>
                  <li>Returns <strong><code>0</code></strong> if they are exactly identical.</li>
                  <li>Returns a negative value if <code>s1 &lt; s2</code>.</li>
                  <li>Returns a positive value if <code>s1 &gt; s2</code>.</li>
                </ul>
              </td>
              <td><code>strcmp("Apple", "Banana")</code></td>
              <td>Returns a negative integer (e.g. <code>-1</code>)</td>
            </tr>
            <tr>
              <td><code>strcat(dest, src)</code></td>
              <td>Appends (concatenates) the <code>src</code> string to the end of the <code>dest</code> character array.</td>
              <td><code>char d[15] = "Hi "; strcat(d, "Alice");</code></td>
              <td><code>d</code> now holds <code>"Hi Alice"</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: Buffer Overflow */}
      <section className="tutorialSection">
        <h2>3. High Security Warning: String Buffer Overflows ⚠️</h2>
        <p>In C, character inputs represent a massive vector for security vulnerabilities. The legacy standard input method <strong><code>gets()</code></strong> is **extremely dangerous and highly deprecated** (officially removed in the C11 standard) because it performs no size boundaries checking.</p>
        <p>If a user types more characters than the array's capacity, <code>gets()</code> will overflow the buffer, writing the extra characters directly into adjacent stack memory. This can corrupt variables, crash the program, or enable malicious **stack-smashing exploits** to run arbitrary shellcode!</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Vulnerable Input Methods</h3>
            <pre><code className="language-c">{`char buffer[10];
gets(buffer); // VULNERABLE! Permits buffer overflow

scanf("%s", buffer); // VULNERABLE! Overflows if input > 9`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>The Modern Safe Standard</h3>
            <p>Always use the standard library function **<code>fgets()</code>** instead. It strictly limits character reads to the defined array buffer size, guaranteeing memory bounds security:</p>
            <pre><code className="language-c">{`char buffer[10];
// Safely reads at most 9 characters, preserving '\0' slot:
fgets(buffer, sizeof(buffer), stdin);`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate why allocating `char word[5] = "Hello";` triggers compile-time alerts or unpredictable runtime crashes.</li>
          <li>Write a C program that prompts the user to enter their full name using <code>fgets()</code>. Strip out any trailing newline character (<code>\n</code>) captured by <code>fgets()</code>, reverse the characters in-place, and display the reversed output.</li>
          <li>Write a class <code>PasswordChecker</code>. Prompt the user to enter a password using safe input methods. Compare it with a hardcoded constant password using <code>strcmp()</code>, displaying <code>"Access Granted"</code> or <code>"Access Denied"</code>.</li>
        </ol>
      </section>
    </div>
  );
}
