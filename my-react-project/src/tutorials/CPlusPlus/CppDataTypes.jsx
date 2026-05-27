
export default function CppDataTypes() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 3 Complete Guide</span>
        <h1>C++ Data Types &amp; type-safe static_cast</h1>
        <p className="leadText">Dive into modern C++ data types. Learn basic numeric types, the primitive bool, std::string objects, sizeof memory evaluations, and modern C++ type-safe static_cast operators.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Basic Types */}
      <section className="tutorialSection">
        <h2>1. Built-in Primitives &amp; Standard String Objects</h2>
        <p>C++ contains both raw **primitives** (inherited from C) and advanced **Standard Template Library (STL) classes** (like string objects):</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Type Class</th>
              <th>Data Type</th>
              <th>Size (Bytes)</th>
              <th>Value Range</th>
              <th>Code Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Character</td>
              <td><code>char</code></td>
              <td>1 byte</td>
              <td>Single character inside single quotes</td>
              <td><code>char grade = 'A';</code></td>
            </tr>
            <tr>
              <td rowspan="2">Integer</td>
              <td><code>int</code></td>
              <td>4 bytes</td>
              <td>-2 Billion to 2 Billion</td>
              <td><code>int score = 45000;</code></td>
            </tr>
            <tr>
              <td><code>long long</code></td>
              <td>8 bytes</td>
              <td>-9 Quintillion to 9 Quintillion</td>
              <td><code>long long stars = 5000000000LL;</code></td>
            </tr>
            <tr>
              <td rowspan="2">Floating-Point</td>
              <td><code>float</code></td>
              <td>4 bytes</td>
              <td>Single-precision decimal</td>
              <td><code>float temp = 98.6F;</code></td>
            </tr>
              <tr>
              <td><code>double</code></td>
              <td>8 bytes</td>
              <td>Double-precision decimal</td>
              <td><code>double pi = 3.14159265;</code></td>
            </tr>
            <tr>
              <td>Boolean</td>
              <td><code>bool</code></td>
              <td>1 byte</td>
              <td>Logical values: <code>true</code> or <code>false</code></td>
              <td><code>bool isLogged = true;</code></td>
            </tr>
            <tr>
              <td>STL String</td>
              <td><code>std::string</code></td>
              <td>Depends on text length</td>
              <td>Dynamic text wrapped in double quotes</td>
              <td><code>std::string name = "Alice";</code></td>
            </tr>
          </tbody>
        </table>

        <div className="infoBox warning">
          <h4>💡 The C++ Primitive bool</h4>
          <p>Unlike classic C (which uses raw integers), C++ has a built-in primitive <strong><code>bool</code></strong> type that holds exactly <code>true</code> or <code>false</code>. However, under the hood, <code>true</code> is represented as <code>1</code> and <code>false</code> as <code>0</code> when printed directly or parsed in integer math:</p>
          <pre><code className="language-cpp">{`bool isActive = true;
std::cout << isActive; // Outputs: 1

// Tip: Use the std::boolalpha manipulator to print "true" or "false" text!
std::cout << std::boolalpha << isActive; // Outputs: true`}</code></pre>
        </div>
      </section>

      {/* Section 2: static_cast */}
      <section className="tutorialSection">
        <h2>2. Type Conversions: C-style Casts vs. static_cast&lt;&gt;</h2>
        <p>Type casting converts a value from one type to another. C++ supports legacy C-style casts, but introduces **Modern C++ Cast Operators** to enforce compilation type checks and prevent dangerous conversions.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>C-style Unsafe Cast</h3>
            <span className="conceptBadge">Legacy / Unsafe</span>
            <p>Performs a raw bitwise conversion. Does not perform safety checks, which can lead to silent pointer corruption.</p>
            <pre><code className="language-cpp">{`int sum = 5, count = 2;
// Unsafe C-style cast:
double avg = (double) sum / count;`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>C++ static_cast&lt;type&gt;</h3>
            <span className="conceptBadge">Modern / Safe</span>
            <p>Explicitly verified by the compiler. Ensures the two types are actually compatible at compile-time.</p>
            <pre><code className="language-cpp">{`int sum = 5, count = 2;
// Type-safe C++ cast:
double avg = static_cast<double>(sum) / count;`}</code></pre>
          </div>
        </div>

        <div className="infoBox warning">
          <h4>Why static_cast&lt;&gt; is Superior</h4>
          <p>If you mistakenly try to cast between incompatible pointer types (e.g., casting an integer pointer to a character pointer), a C-style cast will force it through, leading to undefined memory crashes at runtime. <code>static_cast&lt;&gt;</code> will detect the mismatch and trigger a compile-time error, protecting your memory layers!</p>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs and types of the following C++ expressions:
            <pre><code>{`int x = 10;
int y = 4;
double result1 = x / y;
double result2 = static_cast<double>(x) / y;
std::cout << result1 << " " << result2 << "\\n";`}</code></pre>
          </li>
          <li>Write a C++ program that prints the exact size of `int`, `bool`, `double`, and `std::string` using <code>sizeof()</code> on your local machine compiler.</li>
          <li>Explain what the <code>std::boolalpha</code> manipulator does, and write a program showing its usage when printing boolean flags.</li>
        </ol>
      </section>
    </div>
  );
}
