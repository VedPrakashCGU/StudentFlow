
export default function CppOperators() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 5 Complete Guide</span>
        <h1>C++ Operators &amp; Symbol Overloading</h1>
        <p className="leadText">Master mathematical expressions and logical priorities in C++. Learn standard operators, precedence hierarchies, division mechanics, and C++'s advanced object-oriented feature: Operator Overloading.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Categories */}
      <section className="tutorialSection">
        <h2>1. Operator Classification Matrix</h2>
        <p>Operators perform manipulations on values and variables. C++ supports standard algebraic, logical, and systems operators:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Operator Category</th>
              <th>Symbols</th>
              <th>Technical Behavior</th>
              <th>Code Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Arithmetic</strong></td>
              <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code></td>
              <td>Basic mathematical calculations. Modulo works only on integers.</td>
              <td><code>int rem = 10 % 3; // 1</code></td>
            </tr>
            <tr>
              <td><strong>Relational</strong></td>
              <td><code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td>Compares operands, returning a primitive <code>bool</code> (true/false).</td>
              <td><code>bool check = (x &gt;= y);</code></td>
            </tr>
            <tr>
              <td><strong>Logical</strong></td>
              <td><code>&&</code>, <code>||</code>, <code>!</code></td>
              <td>Evaluates conditions with short-circuit rules.</td>
              <td><code>bool ok = (flag && x &lt; 10);</code></td>
            </tr>
            <tr>
              <td><strong>Bitwise</strong></td>
              <td><code>&amp;</code>, <code>|</code>, <code>^</code>, <code>~</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code></td>
              <td>Manipulates individual binary bits of integer registers.</td>
              <td><code>int mask = 5 &amp; 1;</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Overloading */}
      <section className="tutorialSection">
        <h2>2. Advanced C++: Operator Overloading</h2>
        <p>In many languages (like Java), operators are strictly fixed. In C++, you can **redefine the behaviors of standard operators** (such as <code>+</code>, <code>==</code>, <code>&lt;&lt;</code>, <code>[]</code>) when applied to user-defined class objects. This is called **Operator Overloading**.</p>
        <p>For example, the standard library overloads the addition operator (<code>+</code>) inside the <code>std::string</code> class to perform text concatenation, and overloads <code>&lt;&lt;</code> for stream outputs.</p>

        <h3>Conceptualizing Overloading: Adding Custom Points</h3>
        <p>Suppose you have a custom structure representing 2D grid coordinates (X, Y):</p>
        <pre><code className="language-cpp">{`struct Point {
    int x;
    int y;
};

// Overloading the addition "+" operator:
Point operator+(const Point& p1, const Point& p2) {
    return { p1.x + p2.x, p1.y + p2.y };
}

int main() {
    Point pt1 = {5, 10};
    Point pt2 = {3, 4};
    
    // Uses our custom operator+ overload to add coordinates!
    Point pt3 = pt1 + pt2; 
    
    std::cout << pt3.x << ", " << pt3.y; // Outputs: 8, 14
    return 0;
}`}</code></pre>
      </section>

      {/* Section 3: Precedence */}
      <section className="tutorialSection">
        <h2>3. Operator Precedence Hierarchy</h2>
        <p>When multiple operators exist inside a single expression, C++ resolves them in a strict order of priority:</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Priority Level</th>
              <th>Operator Symbols</th>
              <th>Description</th>
              <th>Associativity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 (Highest)</td>
              <td><code>()</code>, <code>[]</code>, <code>-&gt;</code>, <code>.</code></td>
              <td>Function calls, Array subscripting, Member accesses</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>2</td>
              <td><code>++</code>, <code>--</code>, <code>!</code>, <code>~</code>, <code>-</code>, <code>+</code>, <code>*</code>, <code>&amp;</code></td>
              <td>Unary operators, Logical/Bitwise negations, Dereference, Address-of</td>
              <td>Right to Left</td>
            </tr>
            <tr>
              <td>3</td>
              <td><code>*</code>, <code>/</code>, <code>%</code></td>
              <td>Multiplication, Division, Modulo</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>4</td>
              <td><code>+</code>, <code>-</code></td>
              <td>Addition, Subtraction</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>5</td>
              <td><code>&lt;&lt;</code>, <code>&gt;&gt;</code></td>
              <td>Stream insertion/extraction, Bitwise shifts</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>6</td>
              <td><code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
              <td>Relational comparisons</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>7</td>
              <td><code>==</code>, <code>!=</code></td>
              <td>Equality comparisons</td>
              <td>Left to Right</td>
            </tr>
            <tr>
              <td>8 (Lowest)</td>
              <td><code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code></td>
              <td>Assignment operators</td>
              <td>Right to Left</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of this C++ program:
            <pre><code>{`#include <iostream>
int main() {
    int x = 10;
    int y = 3;
    bool res1 = (x / y == 3);
    bool res2 = (static_cast<double>(x) / y == 3.3333333333333335);
    std::cout << std::boolalpha << res1 << " " << res2 << "\\n";
    return 0;
}`}</code></pre>
          </li>
          <li>What is Operator Overloading? Give two examples of standard C++ operators that have been overloaded by the C++ Standard Template Library.</li>
          <li>Define a structure named <code>Vector2D</code> (X, Y coordinates). Write a custom operator overload for <code>==</code> that checks if two vectors have matching coordinates. Prototype it, compile, and run it.</li>
        </ol>
      </section>
    </div>
  );
}
