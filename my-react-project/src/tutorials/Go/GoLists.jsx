
export default function GoLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>Go Arrays, Slices &amp; Allocations</h1>
        <p className="leadText">Master Go's collection abstractions. Contrast rigid fixed-size native arrays with powerful dynamic Slices, and dissect the underlying pointer-length-capacity slice header that drives high-performance memory indexing.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Fixed Arrays vs Dynamic Slices */}
      <section className="tutorialSection">
        <h2>1. Rigid Arrays vs. Resizable Slices</h2>
        <p>Go contains two list structures. While they share matching syntax styles, they serve vastly different memory layouts:</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Fixed Arrays (`[size]Type`)</h3>
            <p>Static, fixed-size lists. **The size is part of the type definition** (e.g. <code>[5]int</code> and <code>[10]int</code> are completely unique incompatible data types):</p>
            <pre><code className="language-go">{`// Declare fixed array of 3 integers
var fixedArr [3]int
fixedArr[0] = 10

// Inline declaration
arr := [3]string{"Go", "Rust", "C"}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Dynamic Slices (`[]Type`)</h3>
            <p>Flexible, resizable list wrappers built on top of native arrays. The size is omitted from the brackets:</p>
            <pre><code className="language-go">{`// Declare slice directly
var dynSlice []int 

// Inline declaration
slice := []string{"Go", "Rust", "C"}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: Slice Header Anatomy */}
      <section className="tutorialSection">
        <h2>2. Under The Hood: The Slice Header Struct</h2>
        <p>In Go, a Slice is not a direct data container. It is a tiny, highly efficient 24-byte **Header** that references a segment of a backing array. This header contains three specific fields:</p>
        
        <div className="highlightGrid">
          <div className="highlightCard">
            <strong>1. Backing Array Pointer</strong>
            <p>Points directly to the memory address of the first index element of the underlying array.</p>
          </div>
          
          <div className="highlightCard">
            <strong>2. Length (`len(slice)`)</strong>
            <p>The number of elements currently active and accessible inside the slice window.</p>
          </div>

          <div className="highlightCard">
            <strong>3. Capacity (`cap(slice)`)</strong>
            <p>The maximum number of elements the slice can expand to before Go must allocate a brand-new backing array.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Slices Manipulations */}
      <section className="tutorialSection">
        <h2>3. Slicing Operations &amp; Allocation Helpers</h2>
        <p>Go provides three primary tools for managing slices dynamically:</p>
        
        <h3>1. The Slicing Operator</h3>
        <p>You can create a new slice from existing arrays or slices using the half-open range selector <strong><code>slice[low:high]</code></strong>. This grabs elements starting from <code>low</code> index up to, but not including, <code>high</code>:</p>
        <pre><code className="language-go">{`primes := []int{2, 3, 5, 7, 11}
subSlice := primes[1:4] // Grabs indices 1, 2, 3 -> [3, 5, 7]`}</code></pre>

        <h3>2. Appending Items (`append`)</h3>
        <p>The built-in <code>append</code> function inserts new items at the end of a slice. If the slice's active **Length** exceeds its allocated **Capacity**, the Go runtime automatically allocates a new backing array (usually doubling capacity), copies the existing elements, and returns the updated slice header:</p>
        <pre><code className="language-go">{`var fruits []string
fruits = append(fruits, "Apple") // Appends "Apple"
fruits = append(fruits, "Banana", "Cherry") // Multi-append`}</code></pre>

        <h3>3. Dynamic Allocation (`make`)</h3>
        <p>To avoid frequent re-allocation memory operations, use the <code>make</code> helper to pre-allocate slices with specific length and capacity targets:</p>
        <pre><code className="language-go">{`// Creates slice of length 5, capacity 10
nums := make([]int, 5, 10)`}</code></pre>

        <h3>4. Copying Arrays (`copy`)</h3>
        <p>Safely copies values between slices without sharing references under the hood:</p>
        <pre><code className="language-go">{`src := []int{1, 2, 3}
dest := make([]int, len(src)) // Pre-allocate size

copy(dest, src) // Values copied cleanly`}</code></pre>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Explain the difference between a fixed-size Array and a dynamic Slice in Go. Why is the size of an array considered part of its type definition?</li>
          <li>Draw or explain the three components of a **Slice Header**. What happens to the underlying array when <code>append()</code> exceeds the slice's capacity?</li>
          <li>Write a Go program that creates an empty slice of strings, appends the items <code>"Alpha"</code>, <code>"Beta"</code>, and <code>"Gamma"</code>, and prints the slice, its length, and its capacity. Observe how capacity grows as items are appended.</li>
        </ol>
      </section>
    </div>
  );
}
