
export default function JavaLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>Java Arrays &amp; ArrayList Collections</h1>
        <p className="leadText">Master structured collections in Java. In this detailed module, you will learn the core differences between static fixed-size native arrays and dynamic resizable ArrayList collections, reference copying trap resolutions, and multidimensional arrays.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Arrays vs ArrayList */}
      <section className="tutorialSection">
        <h2>1. Static Arrays vs Dynamic ArrayList</h2>
        <p>Java supports both low-level native **Arrays** (fixed capacity, fast performance) and standard high-level **ArrayLists** (resizes dynamically as items are added).</p>
        
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Native Arrays (<code>dataType[]</code>)</th>
              <th>ArrayList (<code>ArrayList&lt;Type&gt;</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Size Constraint</strong></td>
              <td>**Fixed size** upon creation. Cannot grow or shrink.</td>
              <td>**Dynamic size**. Resizes automatically.</td>
            </tr>
            <tr>
              <td><strong>Type Allowed</strong></td>
              <td>Can hold **both** primitives (<code>int</code>, <code>char</code>) and objects (<code>String</code>).</td>
              <td>Can **only hold objects** (primitives must utilize wrapper classes like <code>Integer</code>).</td>
            </tr>
            <tr>
              <td><strong>Size Queries</strong></td>
              <td>Queried using the final property <strong><code>.length</code></strong>.</td>
              <td>Queried calling the method <strong><code>.size()</code></strong>.</td>
            </tr>
            <tr>
              <td><strong>Generics?</strong></td>
              <td>No generics, type-checked directly by array bounds.</td>
              <td>Uses generics parameterization (e.g. <code>ArrayList&lt;String&gt;</code>).</td>
            </tr>
            <tr>
              <td><strong>Speed &amp; Memory</strong></td>
              <td>Super fast execution speed, minimal memory overhead.</td>
              <td>Slightly slower execution due to dynamic allocation overhead.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Native Arrays */}
      <section className="tutorialSection">
        <h2>2. Working with Native Arrays</h2>
        <p>Arrays must be declared with a specific data type and size. The size cannot be altered after initialization.</p>
        <pre><code className="language-java">{`// Method 1: Declare size and assign later
int[] numbers = new int[3];
numbers[0] = 10;
numbers[1] = 20;
numbers[2] = 30;

// Method 2: Shorthand literal assignment
int[] grades = {90, 85, 88};`}</code></pre>

        <h3>Multidimensional Arrays (Matrices)</h3>
        <p>Multidimensional arrays are arrays of arrays. They can be rectangular or have varying row sizes (known as **Ragged Arrays**):</p>
        <pre><code className="language-java">{`// Rectangular 2x3 matrix:
int[][] matrix = new int[2][3];
matrix[0][0] = 5;

// Ragged Array: rows have different column lengths
int[][] ragged = new int[2][];
ragged[0] = new int[3]; // Row 0 has 3 columns
ragged[1] = new int[5]; // Row 1 has 5 columns`}</code></pre>
      </section>

      {/* Section 3: ArrayList */}
      <section className="tutorialSection">
        <h2>3. Dynamic Resizing with ArrayList</h2>
        <p>The <strong><code>ArrayList</code></strong> class (part of <code>java.util</code>) represents a resizable array. It is parameterized using Generic tags. Since primitives are illegal in generics, Java uses wrapper classes, relying on autoboxing to convert values.</p>

        <pre><code className="language-java">{`import java.util.ArrayList; // Required import at top of file

ArrayList<Integer> list = new ArrayList<>(); // Declare generic list

// 1. Adding elements
list.add(10); // Autoboxed primitive int 10 to Integer
list.add(20);
list.add(0, 5); // Inserts 5 at index 0 (shifts other elements right)

// 2. Accessing & updating elements
int value = list.get(1); // Returns 10 (unboxed automatically)
list.set(2, 25); // Replaces element at index 2 with 25

// 3. Removing elements
list.remove(1); // Removes index 1 (shifts subsequent left)

// 4. Query size & clear
System.out.println("Size: " + list.size());
list.clear(); // Wipes all elements`}</code></pre>
      </section>

      {/* Section 4: Memory Copies */}
      <section className="tutorialSection">
        <h2>4. Memory References &amp; Array Cloning</h2>
        <p>Like all objects in Java, assigning one array variable to another simply copies the **reference pointer**, causing both variables to point to the exact same block in memory.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Reference Sharing Trap</h3>
            <pre><code className="language-java">{`int[] arr1 = {1, 2, 3};
int[] arr2 = arr1; // Shares pointer address!

arr2[0] = 99;
System.out.println(arr1[0]); // Outputs: 99`}</code></pre>
            <p><strong>Bug:</strong> Modifying <code>arr2</code> inadvertently alters <code>arr1</code> because they share the same physical array object on the heap.</p>
          </div>

          <div className="panelCard">
            <h3>Deep Copying Arrays</h3>
            <pre><code className="language-java">{`import java.util.Arrays;

int[] arr1 = {1, 2, 3};
// Creates a new separate array on the Heap
int[] arr2 = Arrays.copyOf(arr1, arr1.length); 

arr2[0] = 99;
System.out.println(arr1[0]); // Outputs: 1`}</code></pre>
            <p><strong>Fix:</strong> Use <code>Arrays.copyOf()</code> or <code>arr1.clone()</code> to create a completely independent copy in heap memory.</p>
          </div>
        </div>
      </section>

      {/* Section 5: Common Traps */}
      <section className="tutorialSection">
        <h2>5. Common Bounds Traps ⚠️</h2>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>ArrayIndexOutOfBoundsException</strong>
            <pre><code className="language-java">{`int[] nums = {1, 2, 3};
System.out.println(nums[3]); // Index 3 is illegal!`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
            </div>
            <p>Native array indices range from <code>0</code> to <code>length - 1</code>. Attempting to access indices beyond these limits throws a runtime crash.</p>
          </div>

          <div className="consoleBlock">
            <strong>IndexOutOfBoundsException</strong>
            <pre><code className="language-java">{`ArrayList<String> list = new ArrayList<>();
list.add("Java");
System.out.println(list.get(1)); // Index 1 is illegal!`}</code></pre>
            <div className="consoleOutput" style={{ color: '#ef4444' }}>
              Exception in thread "main" java.lang.IndexOutOfBoundsException: Index: 1, Size: 1
            </div>
            <p>Similarly, accessing indices beyond the active size limit of an ArrayList throws a collection index exception.</p>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>State the output of this code snippet:
            <pre><code>{`ArrayList<String> items = new ArrayList<>();
items.add("Apple");
items.add("Banana");
items.add(1, "Cherry");
items.remove(0);
System.out.println(items.get(0));`}</code></pre>
          </li>
          <li>Write a class <code>ArrayReverser</code> that prompts the user for <strong>N</strong> integers, reads them into a native array, reverses the array in-place, and displays it.</li>
          <li>Write a program that initializes a 2D ragged array representing student exam scores across 3 departments (Dept 1 has 3 students, Dept 2 has 2 students, Dept 3 has 4 students). Prompt Scanner inputs for each score, compute the class average for each department separately, and print them.</li>
        </ol>
      </section>
    </div>
  );
}
