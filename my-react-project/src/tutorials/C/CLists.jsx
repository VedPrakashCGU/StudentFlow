
export default function CLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>C Arrays &amp; Memory Safety</h1>
        <p className="leadText">Explore contiguous memory storage in systems programming. Learn fixed-size native arrays, C's dangerous lack of array bounds checking, memory corruption traps, segmentation faults, and array-to-pointer decay rules.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Static Arrays */}
      <section className="tutorialSection">
        <h2>1. Contiguous Memory: Native Arrays</h2>
        <p>In C, an array is a collection of elements of the **same data type** stored in **contiguous (sequential) memory locations** in RAM. The size of a native array must be defined at compilation and cannot grow or shrink during program execution.</p>
        
        <pre><code className="language-c">{`// Method 1: Declare size and assign later
int scores[3];
scores[0] = 95;
scores[1] = 88;
scores[2] = 91;

// Method 2: Size-inferred initialization literal
int grades[] = {90, 85, 88};`}</code></pre>
      </section>

      {/* Section 2: Bounds Warning */}
      <section className="tutorialSection">
        <h2>2. Crucial System Warning: No Array Bounds Checks! ⚠️</h2>
        <p>Unlike higher-level languages (like Java, Python, or JavaScript) that actively verify array bounds and throw helpful exceptions at runtime, **C performs absolutely zero index bounds checking at compile-time or runtime**.</p>
        <p>Accessing or writing to an invalid index is syntactically legal to C. The CPU will simply calculate the target memory address using offset arithmetic and attempt to read or write directly to adjacent RAM registers!</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>1. Silent Memory Corruption</h3>
            <p>If the calculated index address resides inside memory allocated to other active variables in your program, writing to the invalid index will overwrite and corrupt their values silently, introducing complex, untraceable bugs!</p>
          </div>

          <div className="panelCard">
            <h3>2. Segmentation Fault (Crash)</h3>
            <p>If the calculated index address resides outside your program's allocated virtual memory block, the Operating System will intercept the illegal memory access, halting your process instantly.</p>
            <pre className="consoleOutput" style={{ color: '#ef4444' }}>
              Segmentation fault (core dumped)
            </pre>
          </div>
        </div>

        <h3>Bounds Bug Example</h3>
        <pre><code className="language-c">{`int data[3] = {10, 20, 30};
// Attempting to read index 10:
printf("%d", data[10]); // Reads whatever garbage digits sit 40 bytes ahead in RAM!

// Attempting to write index 10:
data[10] = 500; // Dangerous memory corruption or immediate OS crash!`}</code></pre>
      </section>

      {/* Section 3: Array Decay */}
      <section className="tutorialSection">
        <h2>3. Array Decay to Pointers in Function Parameters</h2>
        <p>In C, you cannot pass an entire array block to a function by value. When you pass an array as an argument, it **decays/resolves automatically into a pointer pointing to its first element** (index 0).</p>
        
        <div className="infoBox warning">
          <h4>The sizeof Array Decay Trap</h4>
          <p>Because arrays decay to pointers, inside a receiving function, calling <code>sizeof(arr)</code> will **not** return the total array size in bytes. Instead, it returns the byte size of a memory pointer (usually 8 bytes on 64-bit systems)!</p>
          <pre><code className="language-c">{`void process(int arr[]) {
    // arr is actually int* arr under the hood!
    printf("Inside: %zu bytes\\n", sizeof(arr)); // Outputs: 8 bytes!
}`}</code></pre>
          <p><strong>The Solution:</strong> You must **always pass the array size as a separate parameter** to any function that processes arrays!</p>
        </div>

        <h3>Correct Function Array Traversal</h3>
        <pre><code className="language-c">{`// Signature must accept size separately:
void printArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
}

int main() {
    int nums[] = {10, 20, 30, 40};
    int length = sizeof(nums) / sizeof(nums[0]); // Returns 4 (16 / 4)
    printArray(nums, length); // Pass array and size!
}`}</code></pre>
      </section>

      {/* Section 4: Multidimensional Arrays */}
      <section className="tutorialSection">
        <h2>4. Multidimensional Arrays (Matrices)</h2>
        <p>C supports multidimensional grids, stored sequentially in memory using **Row-Major Order** (row-by-row layout):</p>
        <pre><code className="language-c">{`// 2 rows and 3 columns matrix:
int matrix[2][3] = {
    {1, 2, 3}, // Row 0
    {4, 5, 6}  // Row 1
};
printf("%d", matrix[1][0]); // Outputs: 4 (Row 1, Col 0)`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain why C does not catch out-of-bounds index reads during compilation, and describe the differences between memory corruption and a segmentation fault.</li>
          <li>Write a C function <code>double getAverage(int arr[], int size)</code> that calculates the average of an array. Choose correct parameter representations, write a <code>main()</code> function that populates an array of 5 scores, calls the function, and prints the average.</li>
          <li>Trace the output and state the bugs in the following C code segment:
            <pre><code>{`#include <stdio.h>
void clear(int arr[]) {
    int size = sizeof(arr) / sizeof(arr[0]);
    for (int i = 0; i < size; i++) {
        arr[i] = 0;
    }
}`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
