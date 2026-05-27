
export default function CppInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>C++ Stream Input &amp; Output</h1>
        <p className="leadText">Master console stream flushes and string parsing in C++. Learn input/output stream buffer mechanics (cout, cin), the critical performance difference between endl and \n, and safe multi-word parsing using getline().</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Streams */}
      <section className="tutorialSection">
        <h2>1. Standard I/O Streams: cout &amp; cin</h2>
        <p>C++ uses **Streams** to handle input and output operations. A stream is an abstraction representing a continuous sequence of characters flowing between your program and hardware devices (like the console screen or keyboard).</p>
        
        <ul>
          <li><strong><code>std::cout</code></strong>: Standard Output Stream object (bound to the console screen). Uses the **Insertion Operator (<code>&lt;&lt;</code>)** to send data to the screen.</li>
          <li><strong><code>std::cin</code></strong>: Standard Input Stream object (bound to the keyboard). Uses the **Extraction Operator (<code>&gt;&gt;</code>)** to read data into variables.</li>
        </ul>
        <pre><code className="language-cpp">{`#include <iostream>

int main() {
    int age;
    std::cout << "Enter age: "; // Inserting prompt
    std::cin >> age;            // Extracting value
    
    std::cout << "Age is " << age << std::endl;
    return 0;
}`}</code></pre>
      </section>

      {/* Section 2: Endl vs \n */}
      <section className="tutorialSection">
        <h2>2. Critical Performance details: std::endl vs. '\n'</h2>
        <p>In C++, you can start a new output line using either the stream manipulator <strong><code>std::endl</code></strong> or the character constant <strong><code>'\n'</code></strong>. However, they have entirely different performance impacts on the underlying operating system layers.</p>

        <div className="infoBox warning">
          <h4>What std::endl actually does</h4>
          <p>Calling <code>std::endl</code> performs **two distinct actions** under the hood:</p>
          <ol>
            <li>Appends a standard newline character (<code>\n</code>) to the output stream memory buffer.</li>
            <li>**Forces an immediate system buffer flush** (clears out the stream memory buffer and writes the characters straight to the physical hardware console screen).</li>
          </ol>
        </div>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>std::endl (Flushes Buffer)</h3>
            <p>Forcing a buffer flush is a highly expensive OS system call. If you call <code>std::endl</code> inside heavy loops, program execution will grind to a halt due to constant hardware interactions!</p>
            <pre><code className="language-cpp">{`// Slower Execution (Forces 1000 OS flushes):
for (int i = 0; i < 1000; i++) {
    std::cout << i << std::endl; 
}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>'\n' (No Forced Flush)</h3>
            <p>Direct newlines simply append characters to the memory buffer. The OS will automatically flush the buffer only when it becomes full, keeping operations memory-bound and fast.</p>
            <pre><code className="language-cpp">{`// Blazing Fast (No forced flushes):
for (int i = 0; i < 1000; i++) {
    std::cout << i << '\n'; 
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: getline */}
      <section className="tutorialSection">
        <h2>3. Reading Strings with Spaces: std::getline()</h2>
        <p>When you read string inputs using standard extraction (<code>std::cin &gt;&gt; stringVar</code>), the stream extraction operator **stops parsing at the first whitespace character** (space, tab, or newline).</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Standard Extraction Bug</h3>
            <pre><code className="language-cpp">{`std::string name;
std::cout << "Enter Name: ";
std::cin >> name; // Typed: "Alice Smith"

std::cout << name; // Outputs: "Alice"`}</code></pre>
            <p><strong>The Bug:</strong> Standard extraction stops at the space. <code>"Smith"</code> remains inside the input stream buffer, which will automatically pollute the next <code>std::cin</code> query!</p>
          </div>

          <div className="panelCard">
            <h3>Safe std::getline() Fix</h3>
            <pre><code className="language-cpp">{`std::string name;
std::cout << "Enter Name: ";
// Reads the full line, spaces included:
std::getline(std::cin, name); 

std::cout << name; // Outputs: "Alice Smith"`}</code></pre>
            <p><strong>The Fix:</strong> Always use <code>std::getline()</code> from the <code>&lt;string&gt;</code> header to parse strings that contain spaces safely.</p>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>⚠️ Stream Buffer residues after cin &gt;&gt;</h4>
          <p>If you call <code>std::getline()</code> immediately after standard extraction (<code>std::cin &gt;&gt; age;</code>), the trailing newline remains in the buffer. The getline call will read that newline instantly and skip! Fix it by calling <code>std::cin.ignore()</code> to clear the buffer:</p>
          <pre><code className="language-cpp">{`int age;
std::cin >> age;
std::cin.ignore(); // Clear newline from buffer!

std::string name;
std::getline(std::cin, name); // Prompts correctly!`}</code></pre>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Describe the exact performance differences between <code>std::endl</code> and <code>'\n'</code>. Why is <code>'\n'</code> preferred in competitive coding and loop intensive operations?</li>
          <li>Write a C++ program that prompts the user for their age (<code>int</code>) and their full name (<code>std::string</code>). Handle the input stream safely, making sure to avoid the skipped getline buffer trap, and display a cleanly formatted output statement.</li>
          <li>Trace the output and state the bugs in this program:
            <pre><code>{`#include <iostream>
#include <string>
int main() {
    std::string word;
    std::cout << "Enter address: ";
    std::cin >> word;
    std::cout << "Address is: " << word << "\\n";
    return 0;
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
