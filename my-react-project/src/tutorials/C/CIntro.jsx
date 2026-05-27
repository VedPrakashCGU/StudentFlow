
export default function CIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>C Introduction &amp; GCC Compilation</h1>
        <p className="leadText">Welcome to C! In this comprehensive, textbook-style module, you will learn the origins of systems programming, explore the 4-phase GCC compilation pipeline, analyze header architectures, and write your first procedural program.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is C */}
      <section className="tutorialSection">
        <h2>1. What is C?</h2>
        <p>C is a statically-typed, structural, and procedural middle-level programming language designed by **Dennis Ritchie** in 1972 at Bell Labs to implement the UNIX operating system. It is called a **middle-level** language because it bridges the gap between low-level assembly execution (direct hardware manipulation) and high-level abstract logic.</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>Why Study C?</strong>
            <ul>
              <li><strong>Foundation:</strong> Almost all modern languages (C++, Java, C#, Go, Rust) borrow their syntax and core concepts from C.</li>
              <li><strong>Hardware Control:</strong> Provides direct access to system memory addresses (pointers) and bitwise controls.</li>
              <li><strong>Efficiency:</strong> Minimal runtime layers. Compiles straight to bare-metal native machine code. Excellent for OS kernels and drivers.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: GCC Compilation stages */}
      <section className="tutorialSection">
        <h2>2. GCC Compilation Stages</h2>
        <p>Computers cannot run your `.c` source files directly. A compiler like **GCC (GNU Compiler Collection)** translates your code into executable binary machine instructions through a strict **4-phase pipeline**:</p>

        <div className="flowchart">
          Source Code (.c) ➔ 1. Preprocessor ➔ Expanded Code (.i) ➔ 2. Compiler ➔ Assembly (.s) ➔ 3. Assembler ➔ Object Code (.o) ➔ 4. Linker ➔ Binary Executable
        </div>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Compilation Stage</th>
              <th>Technical Process</th>
              <th>Output Format</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Preprocessing</strong></td>
              <td>Reads preprocessor directives starting with <code>#</code>.
                <ul>
                  <li>Includes header files (e.g. replaces <code>#include &lt;stdio.h&gt;</code> with the actual contents of the header file).</li>
                  <li>Replaces macros defined by <code>#define</code>.</li>
                  <li>Strips out comments from the source file.</li>
                </ul>
              </td>
              <td>Expanded Source File (<code>.i</code> text file)</td>
            </tr>
            <tr>
              <td><strong>2. Compilation</strong></td>
              <td>Translates the preprocessed <code>.i</code> code into low-level platform-specific **Assembly Instructions**. This step performs syntax parsing and early optimizations.</td>
              <td>Assembly Source File (<code>.s</code> text file)</td>
            </tr>
            <tr>
              <td><strong>3. Assembly</strong></td>
              <td>Converts assembly instructions into raw binary machine commands, representing platform-specific **Object Code**.</td>
              <td>Object File (<code>.o</code> or <code>.obj</code> binary)</td>
            </tr>
            <tr>
              <td><strong>4. Linking</strong></td>
              <td>Combines the compiled object file with precompiled system library codes (like standard I/O libraries) to produce the final, standalone **Executable Binary**.</td>
              <td>Executable File (e.g. <code>a.out</code> or <code>app.exe</code>)</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: First C Program */}
      <section className="tutorialSection">
        <h2>3. Anatomy of a C Program</h2>
        <p>A standard starting C program consists of library declarations, the entry point function, and output streams:</p>
        
        <pre><code className="language-c">{`#include <stdio.h> // Preprocessor Directive

int main() { // Entry Point Function
    printf("Hello, World!\\n"); // Output Statement
    return 0; // Return/Exit Code
}`}</code></pre>

        <h3>Anatomy Breakdown</h3>
        <ul>
          <li><strong><code>#include &lt;stdio.h&gt;</code></strong>: Instructs the preprocessor to load the **Standard Input/Output Header** (<code>stdio.h</code>) before compilation. This header is mandatory to gain access to functions like <code>printf()</code>.</li>
          <li><strong><code>int main()</code></strong>: The entry point function. Every executable C program must have exactly one <code>main</code> function. <code>int</code> indicates the function will return an integer value to the operating system upon termination.</li>
          <li><strong><code>printf()</code></strong>: A built-in standard library function that formats and displays text to the console screen. <code>\n</code> represents a newline character.</li>
          <li><strong><code>return 0;</code></strong>: Terminates the <code>main()</code> function. Returning <code>0</code> is a universal convention indicating that the program executed successfully without any errors. Any non-zero value suggests an execution crash.</li>
        </ul>
      </section>

      {/* Section 4: Compilation CLI */}
      <section className="tutorialSection">
        <h2>4. Executing C Code in Terminal</h2>
        <p>To compile and run C files using command line utilities:</p>
        <ol>
          <li>Create a text file named <code>main.c</code> and paste the hello world script.</li>
          <li>Open your terminal and navigate to the directory (e.g. <code>cd Desktop</code>).</li>
          <li>Compile the file using GCC:
            <pre><code>gcc main.c -o myapp</code></pre>
            <em>This runs the entire 4-phase compilation pipeline, outputting a binary executable named <code>myapp</code>.</em>
          </li>
          <li>Run the compiled binary:
            <pre><code>./myapp</code></pre>
            <em>This loads the binary into memory and executes it directly on CPU threads.</em>
          </li>
        </ol>

        <h3>Common Beginner Pitfalls ⚠️</h3>
        <ul>
          <li><strong>Case Sensitivity:</strong> Writing <code>Int main()</code> or <code>Printf("Hello")</code> will cause compiler errors. C is highly case-sensitive.</li>
          <li><strong>Missing Semicolons:</strong> Every executable instruction must end with a semicolon (<code>;</code>). Forgetting them halts compilation instantly.</li>
          <li><strong>No Entry main():</strong> Omitting <code>main()</code> causes compilation to fail during the **Linking** phase, as the linker cannot resolve the entry point address.
            <pre className="consoleOutput" style={{ color: '#ef4444' }}>
              undefined reference to \`main'
              collect2: error: ld returned 1 exit status
            </pre>
          </li>
        </ul>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>List and describe the 4 phases of GCC compilation in their correct execution order.</li>
          <li>Write a C program that prints your name and department on separate lines using <code>\n</code>. Compile and run it from your command line.</li>
          <li>Explain why omitting <code>#include &lt;stdio.h&gt;</code> causes compilation warnings or errors when calling <code>printf()</code>.</li>
        </ol>
      </section>
    </div>
  );
}
