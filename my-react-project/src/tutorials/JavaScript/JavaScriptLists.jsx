
export default function JavaScriptLists() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 9 Complete Guide</span>
        <h1>JavaScript Arrays &amp; High-Order Iterators</h1>
        <p className="leadText">Master lists and functional arrays in JavaScript. In this chapter, you will learn array operations (push/pop/splice), ES6 higher-order iterators (map, filter, reduce), reference copying bug resolutions, and deep cloning.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: Dynamic Arrays */}
      <section className="tutorialSection">
        <h2>1. Dynamic Heterogeneous Arrays</h2>
        <p>In JavaScript, arrays are resizable lists that can dynamically hold elements of **different data types** (heterogeneous). They are zero-indexed and expose a dynamically updated <code>length</code> property.</p>
        <pre><code className="language-javascript">{`const mixedArray = [10, "Apple", true, { id: 1 }];
console.log(mixedArray[1]);      // "Apple"
console.log(mixedArray.length);  // 4`}</code></pre>

        <h3>Core Modification Methods</h3>
        <p>JavaScript provides built-in methods to manipulate array elements at either end, or anywhere in between:</p>
        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Method</th>
              <th>Action description</th>
              <th>Code example</th>
              <th>Array State After</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>push(item)</code></td>
              <td>Appends one or more elements to the **end** of the array. Returns new length.</td>
              <td><code>let arr = [1, 2]; arr.push(3);</code></td>
              <td><code>[1, 2, 3]</code></td>
            </tr>
            <tr>
              <td><code>pop()</code></td>
              <td>Removes and returns the **last** element of the array.</td>
              <td><code>let arr = [1, 2, 3]; arr.pop();</code></td>
              <td><code>[1, 2]</code></td>
            </tr>
            <tr>
              <td><code>unshift(item)</code></td>
              <td>Inserts elements at the absolute **beginning** (index 0) of the array. Returns new length.</td>
              <td><code>let arr = [2, 3]; arr.unshift(1);</code></td>
              <td><code>[1, 2, 3]</code></td>
            </tr>
            <tr>
              <td><code>shift()</code></td>
              <td>Removes and returns the **first** element at index 0. Shifts remaining left.</td>
              <td><code>let arr = [1, 2, 3]; arr.shift();</code></td>
              <td><code>[2, 3]</code></td>
            </tr>
            <tr>
              <td><code>splice(index, count, add...)</code></td>
              <td>Adds or removes elements **anywhere** inside the array. Super flexible!</td>
              <td><code>let arr = [10, 20, 30]; arr.splice(1, 1, 99);</code></td>
              <td><code>[10, 99, 30] (Replaced 20 at index 1)</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 2: Map/Filter/Reduce */}
      <section className="tutorialSection">
        <h2>2. High-Order ES6 Array Iterators</h2>
        <p>ES6 introduced functional high-order array methods. They accept callback functions as arguments to transform collections. These methods do not mutate the original array; they return a brand new one.</p>

        <div className="usageGrid">
          <div className="usageCard">
            <h4>🗺️ map() (Transform)</h4>
            <p>Runs a callback on every element and returns a new array containing the transformed outputs.</p>
            <pre><code className="language-javascript">{`const nums = [1, 2, 3];
const doubles = nums.map(x => x * 2);
// doubles: [2, 4, 6]`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🔍 filter() (Query)</h4>
            <p>Filters elements based on a test callback. Returns a new array with elements that evaluate to true.</p>
            <pre><code className="language-javascript">{`const scores = [45, 92, 85];
const passes = scores.filter(s => s >= 50);
// passes: [92, 85]`}</code></pre>
          </div>

          <div className="usageCard">
            <h4>🧮 reduce() (Aggregate)</h4>
            <p>Reduces the array to a single value. Passes an accumulator that saves results across iterations.</p>
            <pre><code className="language-javascript">{`const prices = [10, 20, 30];
const total = prices.reduce((acc, curr) => acc + curr, 0);
// total: 60`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 3: Shallow vs Deep */}
      <section className="tutorialSection">
        <h2>3. References &amp; Copying: Shallow vs Deep Clones</h2>
        <p>Assigning one array variable to another simply copies the pointer address. Modifying the copy will mutate the original array because they share the same physical heap allocation.</p>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>Shallow Copying (Spreads)</h3>
            <p>Creates a new outer array instance. However, if the array contains nested objects, their heap reference pointers are still shared!</p>
            <pre><code className="language-javascript">{`const original = [1, 2, 3];
const shallow = [...original]; // Spread copy

shallow[0] = 99;
console.log(original[0]); // Outputs: 1 (Safe!)`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>Deep Copying (structuredClone)</h3>
            <p>Creates a completely independent copy, duplicating all nested objects recursively down the heap tree.</p>
            <pre><code className="language-javascript">{`const original = [{ val: 10 }];
// Modern browser standard deep clone:
const deep = structuredClone(original); 

deep[0].val = 99;
console.log(original[0].val); // Outputs: 10 (Safe!)`}</code></pre>
          </div>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the resulting output array value of this chained array expression:
            <pre><code>{`const numbers = [1, 2, 3, 4, 5];
const result = numbers
    .filter(x => x % 2 !== 0)
    .map(x => x * 10);
console.log(result);`}</code></pre>
          </li>
          <li>Write a script that declares an array of student objects (properties: `name`, `score`). Use <code>map()</code> to create a list of names, then use <code>filter()</code> to select names of students scoring above 80, and finally use <code>reduce()</code> to compute their combined score total.</li>
          <li>Trace the output and state the bugs in the following reference assignment script:
            <pre><code>{`const listA = [{ age: 21 }];
const listB = [...listA];
listB[0].age = 30;
console.log(listA[0].age);`}</code></pre>
          </li>
        </ol>
      </section>
    </div>
  );
}
