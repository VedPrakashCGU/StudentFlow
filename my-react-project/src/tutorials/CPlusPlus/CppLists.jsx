
export default function CppLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>C++ Arrays &amp; STL Vector</h1>
        <p className="leadText">Master lists and dynamic arrays in modern C++. Learn C-style static arrays, robust resizable std::vector containers, vector memory operations, and the critical boundary safety of checked .at() accessors.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Static vs Dynamic */}
      <section className="tutorialSection">
        <h2>1. C-Style Arrays vs. STL Vector</h2>
        <p>C++ supports both legacy fixed-size **C-Style Arrays** and the standard resizable container **<code>std::vector</code>** from the Standard Template Library (STL).</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>C-Style Arrays (<code>int arr[5]</code>)</th>
              <th>STL Vector (<code>std::vector&lt;int&gt;</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Size Flexibility</strong></td>
              <td>**Fixed size** defined at compilation. Cannot grow.</td>
              <td>**Dynamic size**. Re-allocates and grows automatically.</td>
            </tr>
            <tr>
              <td><strong>Memory Area</strong></td>
              <td>Can reside on Stack (local arrays) or Data Segment.</td>
              <td>Array elements reside on the **Heap** (allocates dynamically).</td>
            </tr>
            <tr>
              <td><strong>Bounds Safety</strong></td>
              <td>❌ No bounds checks. Unchecked subscript index.</td>
              <td>✅ Has **both** unchecked subscripts and checked <code>.at()</code> methods.</td>
            </tr>
            <tr>
              <td><strong>Decay Traps</strong></td>
              <td>Decays to a pointer automatically when passed to functions.</td>
              <td>Passed as an object. Can be passed by reference to avoid copying.</td>
            </tr>
            <tr>
              <td><strong>Size Query</strong></td>
              <td>Must calculate: <code>sizeof(arr)/sizeof(arr[0])</code>.</td>
              <td>Simple method call: <strong><code>vec.size()</code></strong>.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Vector */}
      <section className="tutorialSection">
        <h2>2. Dynamic Scaling with std::vector</h2>
        <p>The **<code>std::vector</code>** is a template class that implements a dynamic array, storing elements contiguously on the Heap. It resides in the <code>&lt;vector&gt;</code> header library:</p>

        <pre><code className="language-cpp">{`#include <iostream>
#include <vector> // Required import

int main() {
    // 1. Declaration and Initialization
    std::vector<int> scores = {90, 85, 88};

    // 2. Appending elements (resizes automatically!)
    scores.push_back(95); 
    scores.push_back(91); 

    // 3. Removing elements
    scores.pop_back(); // Removes the last element (91)

    // 4. Checking dimensions
    std::cout << "Count: " << scores.size() << "\\n"; // Outputs: 4
    return 0;
}`}</code></pre>
      </section>

      {/* Section 3: Subscript vs .at */}
      <section className="tutorialSection">
        <h2>3. Index Safety: Subscript Operator [] vs. .at() Method</h2>
        <p>C++ vectors offer two methods to retrieve elements at specific indices. They have completely different boundary safety properties:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Unchecked Subscript [ ]</h3>
            <span className="conceptBadge">Fast / Dangerous</span>
            <p>Performs pure address offset calculations without checking boundaries. Accessing out-of-bounds indices will silently read/write invalid heap memory, causing **Segmentation Faults** or memory corruptions!</p>
            <pre><code className="language-cpp">{`std::vector<int> nums = {10, 20};
// Out of bounds! Illegal read!
int x = nums[10]; // Crash or garbage output.`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Checked .at() Method</h3>
            <span className="conceptBadge">Safe / Recommended</span>
            <p>Checks boundaries dynamically. If the requested index is out of bounds, it immediately halts execution and throws an explicit **<code>std::out_of_range</code>** exception, protecting memory layers.</p>
            <pre><code className="language-cpp">{`std::vector<int> nums = {10, 20};
try {
    int x = nums.at(10); // Throws exception!
} catch (const std::out_of_range& e) {
    std::cout << "Error: " << e.what() << "\\n";
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Passing Vectors */}
      <section className="tutorialSection">
        <h2>4. Passing Vectors to Functions: Performance Tracing</h2>
        <p>Unlike C-style arrays (which decay automatically to pointers), C++ vectors are complete objects. When passed to a function, the compiler **duplicates the entire vector** (element-by-element deep copy in memory) by default!</p>
        <p>To avoid massive memory copying overhead, **always pass vectors by reference (using references `&`)**, adding `const` to protect against mutations:</p>
        <pre><code className="language-cpp">{`// Inefficient: Duplicates vector in memory (slow)
void displaySlow(std::vector<int> vec) { ... }

// Efficient: Passes memory address reference (blazing fast, read-only)
void displayFast(const std::vector<int>& vec) {
    for (const auto& num : vec) {
        std::cout << num << " ";
    }
}`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of the following vector code:
            <pre><code>{`#include <iostream>
#include <vector>
int main() {
    std::vector<int> items = {1, 2, 3};
    items.push_back(4);
    items.pop_back();
    items.at(1) = 99;
    std::cout << items[0] << " " << items[1] << "\\n";
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C++ function <code>void reverseVector(std::vector&lt;int&gt;&amp; vec)</code> that reverses the vector elements in-place. Note: pass the vector by reference so the changes mutate the caller's array directly.</li>
          <li>Explain why using <code>vec.at(index)</code> is preferred in safety-critical systems compared to <code>vec[index]</code>, referencing boundary checking and C++ exceptions.</li>
        </ol>
      </section>
    </div>
  );
}
