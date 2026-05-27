
export default function CInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>C Input &amp; Output Mechanics</h1>
        <p className="leadText">Master console communications and raw memory writing in systems programming. In this textbook module, you will learn printf specifiers, scanf memory address parameters, the address-of &amp; operator, and clearing standard input buffer loops.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: printf */}
      <section className="tutorialSection">
        <h2>1. Formatted Output: printf()</h2>
        <p>The standard library function <code>printf()</code> (from <code>&lt;stdio.h&gt;</code>) translates data into custom formatted text sequences. It matches **Format Specifiers** (starting with <code>%</code>) inside a format string with subsequent arguments.</p>
        
        <h3>Format Specifiers Reference</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Specifier</th>
              <th>Data Type Category</th>
              <th>Example Statement</th>
              <th>Formatted Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>%d</code> or <code>%i</code></td>
              <td>Signed Integer digits</td>
              <td><code>printf("%d", 25);</code></td>
              <td>25</td>
            </tr>
            <tr>
              <td><code>%f</code></td>
              <td>Float decimal (defaults to 6 decimals)</td>
              <td><code>printf("%f", 5.5);</code></td>
              <td>5.500000</td>
            </tr>
            <tr>
              <td><code>%.2f</code></td>
              <td>Decimal limited to exactly 2 decimal points</td>
              <td><code>printf("%.2f", 5.567);</code></td>
              <td>5.57 (rounded)</td>
            </tr>
            <tr>
              <td><code>%lf</code></td>
              <td>Double decimal (long float)</td>
              <td><code>printf("%lf", 19.99);</code></td>
              <td>19.990000</td>
            </tr>
            <tr>
              <td><code>%c</code></td>
              <td>Single character</td>
              <td><code>printf("%c", 'A');</code></td>
              <td>A</td>
            </tr>
            <tr>
              <td><code>%s</code></td>
              <td>C-style null-terminated String array</td>
              <td><code>printf("%s", "C-Lang");</code></td>
              <td>C-Lang</td>
            </tr>
            <tr>
              <td><code>%p</code></td>
              <td>Memory Pointer Address (Hexadecimal)</td>
              <td><code>int x = 5; printf("%p", &amp;x);</code></td>
              <td><code>0x7ffee3bf8b4c</code> (Hex memory slot)</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: scanf & Address-of */}
      <section className="tutorialSection">
        <h2>2. Formatted Input: scanf() &amp; The Address-Of (&amp;) Operator</h2>
        <p>The standard library function <code>scanf()</code> reads user input from the console keyboard stream. Because C is strictly **pass-by-value**, passing a variable directly would only pass a duplicate copy, meaning <code>scanf()</code> could not write inputs back to the caller.</p>
        <p>To solve this, C requires passing the **actual physical memory address** of the target variable. This is retrieved using the **Address-Of (<code>&amp;</code>)** operator.</p>

        <pre><code className="language-c">{`#include <stdio.h>

int main() {
    int age;
    printf("Enter age: ");
    
    // &age passes the memory address pointer to scanf!
    scanf("%d", &age); 
    
    printf("You are %d years old.\\n", age);
    return 0;
}`}</code></pre>

        <div className="infoBox warning">
          <h4>⚠️ Forgetting the Address-Of &amp; operator causes fatal crashes!</h4>
          <p>If you forget the <code>&amp;</code> in <code>scanf("%d", age)</code>, the compiler will yield warnings, and executing the program will cause a fatal runtime crash: <strong>Segmentation Fault (Core Dumped)</strong>!</p>
          <p><strong>Why:</strong> The engine interprets the uninitialized variable's garbage value as a memory address address, and attempts to write the typed integer to that invalid address. The operating system blocks the illegal memory access and terminates the process instantly.</p>
        </div>

        <h3>String Input Exception</h3>
        <p>When scanning a string into a character array, you **do not** write the <code>&amp;</code> operator. This is because the name of an array naturally decays/resolves to the starting memory address pointer of the array block:</p>
        <pre><code className="language-c">{`char name[50];
scanf("%s", name); // No & operator needed for strings!`}</code></pre>
      </section>

      {/* Section 3: Buffer clearing */}
      <section className="tutorialSection">
        <h2>3. Stdin Buffer Residue Trap</h2>
        <p>Like Scanner in Java, <code>scanf()</code> leaves the trailing newline character (<code>\n</code>) in the standard input buffer stream. Calling a subsequent character scanner immediately after numeric inputs reads that `\n` and skips the user prompt.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>The Buffer Skip Bug</h3>
            <pre><code className="language-c">{`int age;
char grade;

printf("Enter Age: ");
scanf("%d", &age); 

printf("Enter Grade: ");
scanf("%c", &grade); 
// Grade skipped entirely!`}</code></pre>
            <p><strong>Reason:</strong> <code>scanf("%d")</code> reads the numbers but leaves the trailing <code>\n</code> in the buffer. The subsequent <code>scanf("%c")</code> instantly reads the newline and continues without prompting the user.</p>
          </div>

          <div className="panelCard">
            <h3>Standard Fixes</h3>
            <p><strong>Method 1: Leading space in format:</strong> Placing a space before the specifier instructs <code>scanf</code> to skip all leading newlines/spaces.</p>
            <pre><code className="language-c">scanf(" %c", &amp;grade); // Note the space!</code></pre>
            <p><strong>Method 2: Stdin Clear Loop:</strong> Manually read and clear characters until newline is hit:</p>
            <pre><code className="language-c">{`int c;
while ((c = getchar()) != '\\n' && c != EOF);`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Write a C program that reads three inputs: a user's initial character (<code>char</code>), age (<code>int</code>), and exam score (<code>float</code>). Formulate correct scanf parameters to avoid the buffer skip trap. Print a clean, formatted line showing the score with exactly 2 decimal places.</li>
          <li>Trace the output and state the bugs in this program:
            <pre><code>{`#include <stdio.h>
int main() {
    int score = 0;
    printf("Enter Score: ");
    scanf("%d", score);
    printf("Score is: %d\\n", score);
    return 0;
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
