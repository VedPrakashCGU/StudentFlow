
export default function JavaInputOutput() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 4 Complete Guide</span>
        <h1>Java Input &amp; Output (Console &amp; Files)</h1>
        <p className="leadText">Master console communications and filesystem interfaces in Java. Learn formatted printing (printf), keyboard scanning (Scanner), the buffer clearing trap, and try-with-resources File I/O.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Console Output */}
      <section className="tutorialSection">
        <h2>1. Formatted Console Output</h2>
        <p>Java provides three primary streams under <code>System.out</code> to display data to the user:</p>
        
        <ul>
          <li><strong><code>System.out.print()</code></strong>: Prints the data raw without appending a newline at the end.</li>
          <li><strong><code>System.out.println()</code></strong>: Prints the data and appends a newline character, moving the cursor to the next line.</li>
          <li><strong><code>System.out.printf()</code></strong>: Provides robust C-style string formatting controls.</li>
        </ul>

        <h3>Understanding System.out.printf()</h3>
        <p>Using formatted prints enables clean output alignment without long string concatenation. The general structure is:</p>
        <pre><code className="language-java">System.out.printf("Format String with %specifiers", value1, value2, ...);</code></pre>

        <h3>Common Format Specifiers</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Specifier</th>
              <th>Data Type Category</th>
              <th>Example Expression</th>
              <th>Formatted Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>%s</code></td>
              <td>String text</td>
              <td><code>System.out.printf("Name: %s", "Alice");</code></td>
              <td>Name: Alice</td>
            </tr>
            <tr>
              <td><code>%d</code></td>
              <td>Integer digits (byte, short, int, long)</td>
              <td><code>System.out.printf("Quantity: %d", 45);</code></td>
              <td>Quantity: 45</td>
            </tr>
            <tr>
              <td><code>%f</code></td>
              <td>Floating-point decimals (float, double)</td>
              <td><code>System.out.printf("Price: %f", 19.99);</code></td>
              <td>Price: 19.990000</td>
            </tr>
            <tr>
              <td><code>%.2f</code></td>
              <td>Decimal limited to exactly 2 decimal points</td>
              <td><code>System.out.printf("Total: %.2f", 19.9876);</code></td>
              <td>Total: 19.99 (rounded)</td>
            </tr>
            <tr>
              <td><code>%c</code></td>
              <td>Character character</td>
              <td><code>System.out.printf("Grade: %c", 'A');</code></td>
              <td>Grade: 'A'</td>
            </tr>
            <tr>
              <td><code>%n</code></td>
              <td>Platform-specific newline character</td>
              <td><code>System.out.printf("Line1%nLine2");</code></td>
              <td>Prints Line2 on a new line</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Console Input */}
      <section className="tutorialSection">
        <h2>2. Keyboard Inputs with Scanner</h2>
        <p>To read keyboard inputs, Java uses the utility class <strong><code>java.util.Scanner</code></strong>. You must import this class at the top of your Java file and instantiate it by binding it to the console input stream (<code>System.in</code>).</p>

        <pre><code className="language-java">{`import java.util.Scanner; // Required import at top of file

public class InputApp {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in); // Initialize scanner

        System.out.print("Enter your name: ");
        String name = scanner.nextLine(); // Reads a full line of text

        System.out.print("Enter your age: ");
        int age = scanner.nextInt(); // Reads an integer

        System.out.printf("Hello %s! Next year you will be %d.%n", name, age + 1);

        scanner.close(); // Always close your scanners to prevent memory leaks!
    }
}`}</code></pre>
      </section>

      {/* Section 3: Buffer Skip trap */}
      <section className="tutorialSection">
        <h2>3. The Scanner Newline Buffer Skip Trap ⚠️</h2>
        <p>This is the most common bug encountered by Java beginners. It occurs when you call <code>nextLine()</code> **immediately after** reading a numeric value (like <code>nextInt()</code> or <code>nextDouble()</code>).</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>The Bug Scenario</h3>
            <pre><code className="language-java">{`System.out.print("Enter Age: ");
int age = scanner.nextInt(); 

System.out.print("Enter City: ");
String city = scanner.nextLine(); 
// City is skipped entirely! `}</code></pre>
            <p><strong>Why it happens:</strong> When you type <code>21</code> and hit Enter, the input stream receives <code>"21\n"</code>. <code>nextInt()</code> consumes <code>21</code> but leaves the newline <code>"\n"</code> inside the input buffer. When <code>nextLine()</code> executes, it reads the remaining <code>"\n"</code> instantly, returns an empty string, and skips prompting the user!</p>
          </div>

          <div className="panelCard">
            <h3>The Fix Pattern</h3>
            <pre><code className="language-java">{`System.out.print("Enter Age: ");
int age = scanner.nextInt(); 
scanner.nextLine(); // CONSUME THE NEWLINE BUFFER!

System.out.print("Enter City: ");
String city = scanner.nextLine(); 
// Prompts and works perfectly!`}</code></pre>
            <p><strong>How to solve:</strong> Simply place an intermediate call to <code>scanner.nextLine()</code> immediately after any numeric scanner parse. This reads the remaining newline character, clearing the buffer for the next actual input!</p>
          </div>
        </div>
      </section>

      {/* Section 4: File I/O */}
      <section className="tutorialSection">
        <h2>4. Try-With-Resources File Operations</h2>
        <p>In Java, file streams are external resources that must be closed explicitly after use to avoid memory leaks. The modern standard pattern is **Try-with-Resources** (introduced in Java 7). Any class that implements the <code>AutoCloseable</code> interface can be declared inside the <code>try</code> arguments, and Java guarantees it will close automatically even if exceptions occur.</p>

        <pre><code className="language-java">{`import java.io.FileWriter;
import java.io.FileReader;
import java.io.BufferedReader;
import java.io.IOException;

public class FileApp {
    public static void main(String[] args) {
        String filepath = "notes.txt";

        // 1. Writing to a file (try-with-resources)
        try (FileWriter writer = new FileWriter(filepath)) {
            writer.write("Java File I/O is powerful!\\n");
            writer.write("Resource managed automatically.\\n");
            System.out.println("File written successfully!");
        } catch (IOException e) {
            System.out.println("Writing error occurred: " + e.getMessage());
        }

        // 2. Reading from a file (try-with-resources)
        try (BufferedReader reader = new BufferedReader(new FileReader(filepath))) {
            String line;
            System.out.println("--- File Contents ---");
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("Reading error occurred: " + e.getMessage());
        }
    }
}`}</code></pre>
      </section>

      {/* Section 5: Common Exceptions */}
      <section className="tutorialSection">
        <h2>5. Output &amp; Input Exceptions ⚠️</h2>
        
        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>InputMismatchException</strong>
            <pre><code className="language-java">{`System.out.print("Enter score: ");
int score = scanner.nextInt(); // Type in: "Awesome"`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Exception in thread "main" java.util.InputMismatchException
            </div>
            <p>Occurs when Scanner reads a token that does not match the requested type regex. You must cast inputs or use validation catches.</p>
          </div>

          <div className="consoleBlock">
            <strong>IOException (Checked)</strong>
            <pre><code className="language-java">{`// Writing without a try-catch block or throws declaration:
FileWriter writer = new FileWriter("file.txt");`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              error: unreported exception IOException; must be caught or declared to be thrown
            </div>
            <p>Unlike Python, Java has <strong>Checked Exceptions</strong>. Database and File operations must reside in a try-catch block or declare <code>throws IOException</code> in the method signature.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Write a console program that reads three inputs: a student's full name (<code>String</code>), age (<code>int</code>), and GPA (<code>double</code>). Use correct Scanner configurations, making sure to avoid the buffer skip trap. Print a cleanly formatted summary statement using <code>printf</code> with exactly 2 decimal places for GPA.</li>
          <li>Write a class named <code>SquareDataWriter</code> that prompts the user for an integer <strong>N</strong>. Calculate the squares of all numbers from 1 to N, write them line-by-line into a file named <code>squares.txt</code> inside a try-with-resources block, then close and confirm success.</li>
        </ol>
      </section>
    </div>
  );
}
