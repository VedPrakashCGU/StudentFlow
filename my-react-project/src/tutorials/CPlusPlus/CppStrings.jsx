
export default function CppStrings() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 10 Complete Guide</span>
        <h1>C++ Strings &amp; Text Processing</h1>
        <p className="leadText">Master string manipulation in C++. Learn the differences between C-style null-terminated character arrays and the modern std::string class, string concatenation, slicing (substr), and search indexes.</p>
      </div>

      <hr className="divider" />

      {/* Section 1: C-style vs C++ std::string */}
      <section className="tutorialSection">
        <h2>1. C-Style Strings vs. C++ std::string</h2>
        <p>C++ supports both legacy C-Style null-terminated character arrays and the advanced, object-oriented <strong><code>std::string</code></strong> class from the <code>&lt;string&gt;</code> library header:</p>
        
        <div className="dualPanel">
          <div className="panelCard">
            <h3>C-Style Character Array</h3>
            <span className="conceptBadge">Low-Level / Decays</span>
            <p>Simple character array terminated by a null byte <code>'\0'</code>. Requires manual sizing and C library helpers like <code>strlen()</code> or <code>strcpy()</code>.</p>
            <pre><code className="language-cpp">{`char greeting[] = "Hello"; 
// Contiguous stack array: {'H', 'e', 'l', 'l', 'o', '\\0'}`}</code></pre>
          </div>

          <div className="panelCard">
            <h3>C++ STL std::string Object</h3>
            <span className="conceptBadge">Object-Oriented / Managed</span>
            <p>A complete object that manages memory automatically, scales dynamically, and supports intuitive operators.</p>
            <pre><code className="language-cpp">{`#include <string>
std::string greeting = "Hello"; // Object`}</code></pre>
          </div>
        </div>
      </section>

      {/* Section 2: string operations */}
      <section className="tutorialSection">
        <h2>2. Core std::string Class Methods</h2>
        <p>The <code>std::string</code> object supports intuitive operators for concatenation and comparison, alongside an extensive method library:</p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Method / Operator</th>
              <th>Description &amp; Behavior</th>
              <th>Example Statement</th>
              <th>Method Output</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>+</code> (Concatenation)</td>
              <td>Overloaded addition operator. Joins strings cleanly in memory.</td>
              <td><code>std::string s = "Hi " + name;</code></td>
              <td>Concatenated string</td>
            </tr>
            <tr>
              <td><code>length()</code> / <code>size()</code></td>
              <td>Returns the count of characters in the string. Both are aliases.</td>
              <td><code>std::string s = "JS"; s.length()</code></td>
              <td><code>2</code></td>
            </tr>
            <tr>
              <td><code>substr(start, length)</code></td>
              <td>Extracts a substring starting at index <code>start</code> spanning exactly **<code>length</code>** characters.
                <em style={{ display: 'block', fontSize: '11px', color: '#64748b', marginTop: '4px' }}>⚠️ Note: In C++, the second parameter is **length**, not the end index!</em>
              </td>
              <td><code>std::string s = "Developer"; s.substr(0, 5)</code></td>
              <td><code>"Devel"</code></td>
            </tr>
            <tr>
              <td><code>find(sub)</code></td>
              <td>Searches for the first occurrence of substring <code>sub</code>. Returns index or the static constant **<code>std::string::npos</code>** if not found.</td>
              <td><code>std::string s = "Coder"; s.find("d")</code></td>
              <td><code>2</code></td>
            </tr>
            <tr>
              <td><code>replace(start, len, newStr)</code></td>
              <td>Replaces a substring starting at <code>start</code> of length <code>len</code> with <code>newStr</code>.</td>
              <td><code>std::string s = "test"; s.replace(0, 1, "p");</code></td>
              <td><code>"pest"</code></td>
            </tr>
          </tbody>
        </table>

        <h3>Visual String Slicing: C++ vs. Python / JavaScript</h3>
        <div className="infoBox warning">
          <h4>⚠️ String Slicing Substr Parameter Difference</h4>
          <p>This is a frequent source of bugs for programmers moving between languages. Compare the parameter meanings for slicing a substring:</p>
          <ul>
            <li><strong>C++ (<code>s.substr(start, length)</code>)</strong>: Second parameter is the **total character length to extract**.
              <pre><code className="language-cpp">"Programming".substr(3, 4); // Extracts 4 characters starting at index 3: "gram"</code></pre>
            </li>
            <li><strong>Python (<code>s[start:end]</code>) &amp; JS (<code>s.substring(start, end)</code>)</strong>: Second parameter is the **ending index (exclusive)**.
              <pre><code className="language-python">"Programming"[3:7] # Extracts from index 3 up to index 6: "gram"</code></pre>
            </li>
          </ul>
        </div>
      </section>

      {/* Practice exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Practice Exercises</h2>
        <ol>
          <li>Evaluate the exact outputs of the following string manipulation program:
            <pre><code>{`#include <iostream>
#include <string>
int main() {
    std::string s = "Placement";
    std::string a = s.substr(0, 5);
    std::string b = s.substr(5, 4);
    std::cout << a << " " << b << "\\n";
    return 0;
}`}</code></pre>
          </li>
          <li>Write a C++ program that prompts the user to enter their first and last name separately using <code>std::cin</code>. Concatenate them with a middle space using the overloaded <code>+</code> operator, and print a custom welcome message using the final string.</li>
          <li>Write a function <code>bool isPalindrome(const std::string&amp; s)</code> that checks if a string is a palindrome. Use reference configurations and iterate characters to compare index positions dynamically.</li>
        </ol>
      </section>
    </div>
  );
}
