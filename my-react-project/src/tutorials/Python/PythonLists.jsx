
export default function PythonLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>Python Lists &amp; Arrays: Dynamic Data Handling</h1>
        <p className="leadText">
          Lists are the primary, ordered, mutable collection workhorse in Python. Understand the fundamental differences between Python lists and strict typed arrays, learn clean slicing syntaxes, and master the full array of built-in list methods.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: Lists vs Arrays */}
      <section className="tutorialSection">
        <h2>1. Python Lists vs. Strict Arrays</h2>
        <p>While often used interchangeably in discussion, <strong>lists</strong> and <strong>arrays</strong> have key structural differences in Python:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Python Lists (Built-in)</h3>
            <p>Dynamic sizing, can store mixed (heterogeneous) data types, highly optimized for general-purpose scripting.</p>
            <pre><code>{`# Mixed types:
my_list = [10, "Python", True, 3.14]`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Python Arrays (array module)</h3>
            <p>Compact, highly efficient memory storage, but **strictly restricted to a single data type** (homogeneous).</p>
            <pre><code>{`import array
# Homogeneous integers ('i'):
my_arr = array.array('i', [1, 2, 3, 4])`}</code></pre>
          </div>
        </div>

        <h3>Detailed Comparison Table</h3>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Python List</th>
              <th>Python Array (array module)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Built-in?</strong></td>
              <td>Yes (Default)</td>
              <td>No (Requires <code>import array</code>)</td>
            </tr>
            <tr>
              <td><strong>Type Constraints</strong></td>
              <td>Any type (Mixed / Heterogeneous)</td>
              <td>Single type only (Homogeneous)</td>
            </tr>
            <tr>
              <td><strong>Memory Efficiency</strong></td>
              <td>High overhead per item</td>
              <td>Super compact and low memory footprint</td>
            </tr>
            <tr>
              <td><strong>Operations</strong></td>
              <td>General scripting list methods</td>
              <td>Optimized for direct numeric storage</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Syntax and Indexing */}
      <section className="tutorialSection">
        <h2>2. Basic Syntax, Indexing &amp; Slicing</h2>
        <p>Lists are initialized using square brackets <code>[]</code>, with elements separated by commas.</p>

        <pre><code className="language-python">{`colors = ["red", "green", "blue", "yellow", "orange"]`}</code></pre>

        <h3>1. Zero-Based &amp; Negative Indexing</h3>
        <p>Python supports zero-based indexing starting from the left, and negative indexing starting from the right (ending at <code>-1</code>):</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>Positive Indexing</strong>
            <pre><code>{`print(colors[0]) # Output: red
print(colors[2]) # Output: blue`}</code></pre>
          </div>

          <div className="consoleBlock">
            <strong>Negative Indexing</strong>
            <pre><code>{`print(colors[-1]) # Output: orange (last item)
print(colors[-3]) # Output: blue`}</code></pre>
          </div>
        </div>

        <h3>2. List Slicing Syntax</h3>
        <p>Extract sub-ranges of elements from lists using the slice notation: <code>{"list[start:stop:step]"}</code> (where <code>stop</code> is exclusive):</p>

        <pre><code>{`nums = [0, 10, 20, 30, 40, 50, 60]

print(nums[1:4])   # Output: [10, 20, 30] (Indices 1, 2, 3)
print(nums[:3])    # Output: [0, 10, 20] (Starts from beginning)
print(nums[4:])    # Output: [40, 50, 60] (Slices to end)
print(nums[::2])   # Output: [0, 20, 40, 60] (Every 2nd element)
print(nums[::-1])  # Output: [60, 50, 40, 30, 20, 10, 0] (Reverses list!)`}</code></pre>
      </section>

      {/* Section 3: List Methods */}
      <section className="tutorialSection">
        <h2>3. Categories of Built-in List Methods</h2>
        <p>Python lists have multiple built-in methods. These are classified into distinct structural groups:</p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>1. Adding Elements</strong>
            <ul>
              <li><code>append(val)</code>: Adds an element directly to the end of the list.</li>
              <li><code>insert(idx, val)</code>: Inserts an element at a specific index, shifting other elements.</li>
              <li><code>extend(iterable)</code>: Appends all elements from another list or collection to the end.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`fruits = ["apple"]
fruits.append("cherry")   # ["apple", "cherry"]
fruits.insert(1, "mango") # ["apple", "mango", "cherry"]
fruits.extend(["pear"])   # ["apple", "mango", "cherry", "pear"]`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>2. Removing Elements</strong>
            <ul>
              <li><code>remove(val)</code>: Removes the **first** occurrence of the specified value.</li>
              <li><code>pop(idx)</code>: Removes and returns the element at the specified index (defaults to the last element).</li>
              <li><code>clear()</code>: Removes all elements, leaving an empty list.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`vals = [10, 20, 30, 20]
vals.remove(20) # [10, 30, 20] (removes first 20)
item = vals.pop() # Removes and returns 20; list is [10, 30]`}</code></pre>
          </div>

          <div className="highlightCard">
            <strong>3. Ordering &amp; Copying</strong>
            <ul>
              <li><code>sort()</code>: Sorts the list in-place (ascending by default; use `reverse=True` for descending).</li>
              <li><code>reverse()</code>: Reverses the sequence of the list in-place.</li>
              <li><code>copy()</code>: Returns a shallow copy of the list.</li>
            </ul>
            <pre style={{ marginTop: '8px' }}><code>{`scores = [85, 95, 75]
scores.sort(reverse=True) # [95, 85, 75]
scores_copy = scores.copy() # Separate list object in memory`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 4: Pitfalls */}
      <section className="tutorialSection">
        <h2>4. Common Pitfalls &amp; Memory Allocation ⚠️</h2>
        <p>Understand how Python handles list references and bound exceptions in memory:</p>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>1. Reference Sharing BUG</strong>
            <pre><code>{`list_a = [1, 2]
list_b = list_a  # Shared reference
list_b.append(3)
print(list_a)    # Output: [1, 2, 3]!`}</code></pre>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Always use <code>list_b = list_a.copy()</code> to create a separate object.
            </p>
          </div>

          <div className="consoleBlock">
            <strong>2. IndexError: Out of Range</strong>
            <pre><code>{`nums = [10, 20]
print(nums[5])`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              IndexError: list index out of range
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>
              Fix: Always ensure the index is between <code>0</code> and <code>len(list) - 1</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>
            <strong>Top Marks Slicing:</strong> Given a list of student marks: <code>marks = [55, 92, 43, 76, 88, 35, 99, 64]</code>. Write a script that filters out marks below 40, sorts the remaining marks in descending order, and displays the top 3 marks using slicing.
          </li>
          <li>
            <strong>Element Swapper:</strong> Create a function <code>swap_extremes(lst)</code> that takes a list of any size, swaps the first and last elements in-place, and returns the modified list.
          </li>
          <li>
            <strong>Homogeneous Float Array:</strong> Create a float array using the Python <code>array</code> module with typecode <code>'f'</code>: <code>array.array('f', [1.5, 2.5, 3.5])</code>. Add <code>4.5</code> to the end, remove <code>1.5</code>, calculate the arithmetic average of the elements, and print the output.
          </li>
        </ol>
      </section>
    </div>
  );
}
