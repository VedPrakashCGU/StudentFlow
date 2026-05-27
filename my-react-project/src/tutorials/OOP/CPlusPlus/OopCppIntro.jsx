export default function OopCppIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 Complete Guide</span>
        <h1>C++ Classes, Objects &amp; Object Layouts</h1>
        <p className="leadText">Welcome to Phase 2: Object-Oriented Programming! In this detailed module, you will master the foundational elements of OOP: defining blueprints via Classes, instantiating Objects in memory, and referencing instance scopes using the native `this` pointer.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: What is OOP & Class vs Object */}
      <section className="tutorialSection">
        <h2>1. The Object-Oriented Paradigm</h2>
        <p>Object-Oriented Programming (OOP) is a development methodology centered around **Objects**—self-contained bundles of data and behaviors—rather than actions and sequential logic.</p>
        <p>In C++, OOP is anchored by two fundamental concepts:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>The Class (The Blueprint)</h3>
            <p>A user-defined data type that serves as a logical blueprint. It defines what data fields (Attributes) and functions (Methods) objects of this type will possess. It occupies **zero bytes** of memory until instantiated.</p>
            <pre><code className="language-cpp">{`class Student {
public:
    std::string name; // Attribute
    int age;          // Attribute
    
    void study() {    // Method
        std::cout << name << " is studying!";
    }
};`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>The Object (The Instance)</h3>
            <p>An active instance of a class. When you declare an object, the compiler allocates a physical block of memory in RAM (either on the Stack or the Heap) to store its unique state variables.</p>
            <pre><code className="language-cpp">{`int main() {
    Student s1; // Object instantiated on Stack
    s1.name = "Alice";
    s1.age = 20;
    s1.study(); // Executes alice study method
    return 0;
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Memory Layout of Objects */}
      <section className="tutorialSection">
        <h2>2. Memory Layout &amp; The `sizeof()` of Objects</h2>
        <p>How does C++ store objects in memory? Under the hood, **an object's memory footprint is determined solely by its non-static data members**.</p>
        <ul>
          <li><strong>Data Members:</strong> Stacked sequentially in memory in their order of declaration, subject to compiler-specific byte alignment optimizations.</li>
          <li><strong>Member Functions:</strong> Stored in a single, shared read-only Code segment in memory. They are **not duplicated** inside each object instance to conserve memory!</li>
        </ul>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>Object Memory Calculation Example</h3>
            <pre><code className="language-cpp">{`class Box {
    int width;  // 4 Bytes
    int height; // 4 Bytes
    double weight; // 8 Bytes
public:
    void printVolume(); // Shared Code: 0 Bytes inside instance
};

// sizeof(Box) evaluates to exactly 16 Bytes!`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: The "this" Pointer */}
      <section className="tutorialSection">
        <h2>3. The `this` Pointer</h2>
        <p>Since member functions exist in a single code block shared by all instances, how does a function know which specific object's data to read or modify when executed?</p>
        <p>C++ solves this by passing an implicit, hidden argument to every non-static member function: the <strong><code>this</code> pointer</strong>. The <code>this</code> variable is a constant pointer holding the exact **memory address of the calling object**.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Resolving Name Collisions</h3>
            <p>Used to distinguish local parameters from class attributes with matching identifiers:</p>
            <pre><code className="language-cpp">{`class User {
    std::string username;
public:
    void setUsername(std::string username) {
        // this->username refers to class attribute
        // username refers to local parameter
        this->username = username;
    }
};`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Method Chaining (Fluent Interfaces)</h3>
            <p>By returning a reference to <code>*this</code> (dereferenced pointer), you can chain method calls sequentially:</p>
            <pre><code className="language-cpp">{`class Calculator {
    int value = 0;
public:
    Calculator& add(int n) {
        value += n;
        return *this; // Return reference to self
    }
};

// Usage: calc.add(5).add(10);`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain the difference between a Class and an Object, and details where each exists in terms of compile-time code structures vs active RAM segments.</li>
          <li>Given a C++ class containing three <code>int</code> fields and two member functions, what is its <code>sizeof()</code> evaluation value on a standard 64-bit architecture? Detail why member functions do not affect this size.</li>
          <li>Write a C++ class named <code>BankAccount</code> with a private <code>double balance</code> attribute. Implement a constructor and a method `deposit(double amount)` that returns a reference to <code>*this</code> to support a chain statement like <code>account.deposit(100.0).deposit(50.0);</code>.</li>
        </ol>
      </section>
    </div>
  );
}
