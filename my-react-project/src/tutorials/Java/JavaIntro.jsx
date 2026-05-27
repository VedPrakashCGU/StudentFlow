
export default function JavaIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>Java Introduction &amp; JVM Deep Dive</h1>
        <p className="leadText">Welcome to Java! This comprehensive textbook-style module covers the entire foundation of Java: its historical design features, standard runtime ecosystems, deep JVM inner architecture, strict compilation pipelines, and entry method variations.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is Java */}
      <section className="tutorialSection">
        <h2>1. What is Java? Design &amp; Core Buzzwords</h2>
        <p>Java was created in 1991 by <strong>James Gosling</strong> and his team at Sun Microsystems. Originally named **Oak** (after an oak tree outside Gosling's office), it was renamed **Java** (inspired by Java coffee) and officially released in 1995. Oracle Corporation acquired Sun in 2010 and now leads its development.</p>
        
        <p>The original design specifications of Java are known as the **Java Buzzwords**. These are 12 defining features that make the language robust and unique:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>The 12 Java Buzzwords</strong>
            <ul>
              <li><strong>Simple:</strong> Strips out complex, error-prone C++ features like explicit pointers, multiple inheritance, and operator overloading.</li>
              <li><strong>Object-Oriented:</strong> Modeled around classes and objects. Cleanly enforces structural modularity.</li>
              <li><strong>Platform-Independent:</strong> Compiles into intermediate bytecode which executes on any system hosting a JVM.</li>
              <li><strong>Secure:</strong> Operates inside a secure sandbox with a bytecode verifier. No direct memory pointer tampering allowed.</li>
              <li><strong>Robust:</strong> Emphasizes early compile-time checking, strict run-time type safety, exception handling, and automated memory management.</li>
              <li><strong>Architecture-Neutral:</strong> Java compiler creates bytecode that has no hardware-dependent formats (e.g., an <code>int</code> is always exactly 4 bytes).</li>
              <li><strong>Portable:</strong> Easy to run compiled binaries across platforms without recompiling source codes.</li>
              <li><strong>High Performance:</strong> Achieved through Just-In-Time (JIT) compile-time optimization.</li>
              <li><strong>Multithreaded:</strong> Native language libraries for concurrent task loops.</li>
              <li><strong>Interpreted:</strong> JVM executes bytecode on the fly while JIT compiles hot paths.</li>
              <li><strong>Distributed:</strong> High level protocols like RMI (Remote Method Invocation) and socket configurations.</li>
              <li><strong>Dynamic:</strong> Can dynamically load classes at runtime as they are needed in active execution.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: JVM Architecture Deep Dive */}
      <section className="tutorialSection">
        <h2>2. Inside the JVM Architecture</h2>
        <p>To write secure and high-performance programs, you must understand how the **Java Virtual Machine (JVM)** manages your code. The JVM consists of three main subsystems: **Classloader Subsystem**, **Runtime Data Areas (Memory)**, and **Execution Engine**.</p>

        <h3>I. Classloader Subsystem</h3>
        <p>The Classloader loads, links, and initializes your compiled class bytecode dynamically in memory:</p>
        <ol>
          <li><strong>Loading:</strong> Reads `.class` binary files and loads them into the memory.
            <ul>
              <li><em>Bootstrap Classloader:</em> Loads core Java classes (e.g. <code>java.lang.*</code>).</li>
              <li><em>Extension Classloader:</em> Loads classes from system extension folders.</li>
              <li><em>Application Classloader:</em> Loads classes found in the user-defined <strong>Classpath</strong>.</li>
            </ul>
          </li>
          <li><strong>Linking:</strong> Prepares the class for execution.
            <ul>
              <li><em>Verification:</em> Inspects the bytecode structure to ensure it conforms to JVM safety rules and has not been maliciously modified.</li>
              <li><em>Preparation:</em> Allocates memory for class static variables and assigns them default values.</li>
              <li><em>Resolution:</em> Replaces symbolic references in the binary code with actual direct memory address references.</li>
            </ul>
          </li>
          <li><strong>Initialization:</strong> Executes static initialization blocks and assigns static variables their actual defined values.</li>
        </ol>

        <h3>II. Runtime Data Areas (JVM Memory Map)</h3>
        <p>When running a program, the JVM divides its allocated RAM into five distinct sections:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Memory Area</th>
              <th>Scope &amp; Description</th>
              <th>Data Stored Inside</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Method Area</strong></td>
              <td>Shared across all threads. Created at JVM startup.</td>
              <td>Class structures, metadata, constant pools, static variables, and method codes.</td>
            </tr>
            <tr>
              <td><strong>Heap Area</strong></td>
              <td>Shared across all threads. The main memory reservoir.</td>
              <td>All instantiated objects and their instance variables. Monitored by the Garbage Collector.</td>
            </tr>
            <tr>
              <td><strong>JVM Stack Area</strong></td>
              <td>Unique to each thread. Created when a thread starts.</td>
              <td>Allocates **Stack Frames** for each active method call. Stores local variables and temporary calculation steps.</td>
            </tr>
            <tr>
              <td><strong>PC Registers</strong></td>
              <td>Unique to each thread.</td>
              <td>Holds the memory address of the current JVM instruction being executed.</td>
            </tr>
            <tr>
              <td><strong>Native Stack</strong></td>
              <td>Unique to each thread.</td>
              <td>Holds native C/C++ method arguments and system system calls.</td>
            </tr>
          </tbody>
        </table>

        <h3>III. Execution Engine</h3>
        <p>Translates the loaded bytecode into physical machine instructions:</p>
        <ul>
          <li><strong>Interpreter:</strong> Reads and executes bytecode instructions line by line. Fast to start up, but slower for repeated execution loops.</li>
          <li><strong>JIT (Just-In-Time) Compiler:</strong> Identifies "hot spots" (frequently run code loops) and compiles them into native machine code directly. Subsequent calls execute at bare-metal speed!</li>
          <li><strong>Garbage Collector (GC):</strong> Scans the heap area to locate object nodes that have no active references, reclaiming their memory space automatically to prevent resource leaks.</li>
        </ul>
      </section>

      {/* Section 3: main Method Anatomy */}
      <section className="tutorialSection">
        <h2>3. Deep Anatomy of `public static void main`</h2>
        <p>The standard start code block is strictly defined. Let's analyze the exact purpose of every keyword in this signature:</p>
        <pre><code className="language-java">public static void main(String[] args)</code></pre>

        <ul>
          <li><strong><code>public</code></strong>: Access modifier. The JVM executes your class from outside your application package scope. If <code>main</code> is not public, the JVM will fail to access it, crashing with a <code>NoSuchMethodError</code>.</li>
          <li><strong><code>static</code></strong>: Method modifier. Instructs the JVM that the method belongs to the class structure itself, rather than individual object instances. This allows the JVM to execute <code>main</code> directly at boot-time without allocating Heap memory to instantiate the host class first.</li>
          <li><strong><code>void</code></strong>: Return type. Indicates the method returns no values to the operating system upon termination.</li>
          <li><strong><code>main</code></strong>: The designated identifier name. The JVM has this specific string hardcoded as its entry method search query.</li>
          <li><strong><code>String[] args</code></strong>: Parameter input array. Stores custom string variables passed from the terminal when launching the execution command (e.g. <code>java Main value1 value2</code>).</li>
        </ul>

        <div className="infoBox warning">
          <h4>💡 Valid Variations &amp; Alternate main Signatures</h4>
          <p>The Java compiler permits specific syntactical modifications to the <code>main</code> signature. All of the following are completely valid entry points:</p>
          <pre><code className="language-java">{`// 1. Array brackets placement (C-style syntax)
public static void main(String args[]) { ... }

// 2. Modifier order swap (public and static are reorderable)
static public void main(String[] args) { ... }

// 3. Varargs parameter representation (three dots notation)
public static void main(String... args) { ... }

// 4. Adding the final modifier (prevents subclass overriding)
public static final void main(String[] args) { ... }`}</code></pre>
          <p>If you declare <code>public void main(String[] args)</code> without <code>static</code>, or use <code>public static int main(...)</code>, the program will compile perfectly, but the JVM will fail at runtime with:</p>
          <pre className="consoleOutput" style={{ color: '#ef4444' }}>
            Error: Main method not found in class Main, please define the main method as:
            public static void main(String[] args)
          </pre>
        </div>
      </section>

      {/* Section 4: Compilation and Execution */}
      <section className="tutorialSection">
        <h2>4. Compiling, Running &amp; Classpath Details</h2>
        <p>Let's map out the terminal execution steps, the binary formats of `.class` files, and how to import external dependency libraries.</p>

        <h3>I. Executing Core Terminal Commands</h3>
        <ol>
          <li>Create a file named <code>Runner.java</code>:
            <pre><code className="language-java">{`public class Runner {
    public static void main(String[] args) {
        System.out.println("JVM Booted!");
    }
}`}</code></pre>
          </li>
          <li>Compile the source file into bytecode:
            <pre><code>javac Runner.java</code></pre>
            <em>This parses compilation rules, checks syntaxes, and outputs a binary file named <code>Runner.class</code>.</em>
          </li>
          <li>Run the compiled class using the virtual machine:
            <pre><code>java Runner</code></pre>
            <em>This boots up the JVM, loads the bytecode, and triggers execution. Do not append <code>.class</code> here!</em>
          </li>
        </ol>

        <h3>II. The Class .class Structure: Magic Numbers</h3>
        <p>Have you ever wondered what is inside a compiled <code>.class</code> file? It is not readable in text. If you inspect the raw binary file in a hex editor, you will see a unique signature at the absolute beginning of the file. Every valid Java class file in the world must start with these exact 4 hex bytes: <strong><code>CA FE BA BE</code></strong> (Magic Code: "Cafe Babe"!).</p>
        <div className="flowchart">
          Class Hex Output: [ CA FE BA BE ] [ Minor Version ] [ Major Version ] [ Constant Pool ... ]
        </div>
        <p>The JVM inspects this signature during Classloader verification. If those magic bytes are missing or corrupted, the classloader immediately crashes to prevent malicious injection.</p>

        <h3>III. Classpath Configuration (-cp)</h3>
        <p>When running applications that depend on external libraries (like jar files) or compiled classes stored in other folders, you must explicitly tell the JVM where to look. This is defined by the <strong>Classpath</strong> parameter:</p>
        <pre><code>{`# Compiling with external jar dependency:
javac -cp "libs/mysql-connector.jar" Main.java

# Running the compiled bytecode specifying folder dependencies:
java -cp ".;libs/mysql-connector.jar" Main`}</code></pre>
        <p>Note: The semicolon (<code>;</code>) is the path separator on Windows, whereas macOS/Linux uses a colon (<code>:</code>) instead (e.g. <code>".:libs/mysql-connector.jar"</code>).</p>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>What are the 3 subsystems of the JVM? Outline the exact linking steps in the Classloader Subsystem.</li>
          <li>Write a Java program named <code>CommandLineArgPrinter</code>. Iterate over the <code>String[] args</code> parameter in your <code>main</code> method using a loop, and print all inputs passed from the command line. Test running it with:
            <pre><code>java CommandLineArgPrinter Hello Java Foundations</code></pre>
          </li>
          <li>Identify if the following class compiles, and state what happens when you attempt to run it using the JVM:
            <pre><code>{`public class EntryTest {
    public static int main(String[] args) {
        System.out.println("Starting...");
        return 0;
    }
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
