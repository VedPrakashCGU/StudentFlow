import { useMemo, useState } from 'react'
import './StudyPlanner.css'
import PythonIntro from './tutorials/Python/PythonIntro'
import PythonVariables from './tutorials/Python/PythonVariables'
import PythonDataTypes from './tutorials/Python/PythonDataTypes'
import PythonInputOutput from './tutorials/Python/PythonInputOutput'
import PythonOperators from './tutorials/Python/PythonOperators'
import PythonConditions from './tutorials/Python/PythonConditions'
import PythonLoops from './tutorials/Python/PythonLoops'
import PythonFunctions from './tutorials/Python/PythonFunctions'
import PythonLists from './tutorials/Python/PythonLists'
import PythonStrings from './tutorials/Python/PythonStrings'
import JavaIntro from './tutorials/Java/JavaIntro'
import JavaVariables from './tutorials/Java/JavaVariables'
import JavaDataTypes from './tutorials/Java/JavaDataTypes'
import JavaInputOutput from './tutorials/Java/JavaInputOutput'
import JavaOperators from './tutorials/Java/JavaOperators'
import JavaConditions from './tutorials/Java/JavaConditions'
import JavaLoops from './tutorials/Java/JavaLoops'
import JavaFunctions from './tutorials/Java/JavaFunctions'
import JavaLists from './tutorials/Java/JavaLists'
import JavaStrings from './tutorials/Java/JavaStrings'
import JavaScriptIntro from './tutorials/JavaScript/JavaScriptIntro'
import JavaScriptVariables from './tutorials/JavaScript/JavaScriptVariables'
import JavaScriptDataTypes from './tutorials/JavaScript/JavaScriptDataTypes'
import JavaScriptInputOutput from './tutorials/JavaScript/JavaScriptInputOutput'
import JavaScriptOperators from './tutorials/JavaScript/JavaScriptOperators'
import JavaScriptConditions from './tutorials/JavaScript/JavaScriptConditions'
import JavaScriptLoops from './tutorials/JavaScript/JavaScriptLoops'
import JavaScriptFunctions from './tutorials/JavaScript/JavaScriptFunctions'
import JavaScriptLists from './tutorials/JavaScript/JavaScriptLists'
import JavaScriptStrings from './tutorials/JavaScript/JavaScriptStrings'
import CIntro from './tutorials/C/CIntro'
import CVariables from './tutorials/C/CVariables'
import CDataTypes from './tutorials/C/CDataTypes'
import CInputOutput from './tutorials/C/CInputOutput'
import COperators from './tutorials/C/COperators'
import CConditions from './tutorials/C/CConditions'
import CLoops from './tutorials/C/CLoops'
import CFunctions from './tutorials/C/CFunctions'
import CLists from './tutorials/C/CLists'
import CStrings from './tutorials/C/CStrings'
import CppIntro from './tutorials/CPlusPlus/CppIntro'
import CppVariables from './tutorials/CPlusPlus/CppVariables'
import CppDataTypes from './tutorials/CPlusPlus/CppDataTypes'
import CppInputOutput from './tutorials/CPlusPlus/CppInputOutput'
import CppOperators from './tutorials/CPlusPlus/CppOperators'
import CppConditions from './tutorials/CPlusPlus/CppConditions'
import CppLoops from './tutorials/CPlusPlus/CppLoops'
import CppFunctions from './tutorials/CPlusPlus/CppFunctions'
import CppLists from './tutorials/CPlusPlus/CppLists'
import CppStrings from './tutorials/CPlusPlus/CppStrings'
import GoIntro from './tutorials/Go/GoIntro'
import GoVariables from './tutorials/Go/GoVariables'
import GoDataTypes from './tutorials/Go/GoDataTypes'
import GoInputOutput from './tutorials/Go/GoInputOutput'
import GoOperators from './tutorials/Go/GoOperators'
import GoConditions from './tutorials/Go/GoConditions'
import GoLoops from './tutorials/Go/GoLoops'
import GoFunctions from './tutorials/Go/GoFunctions'
import GoLists from './tutorials/Go/GoLists'
import GoStrings from './tutorials/Go/GoStrings'
import OopCppIntro from './tutorials/OOP/CPlusPlus/OopCppIntro'

import OsIntro from './tutorials/OS/OsIntro'
import ProcessManagement from './tutorials/OS/ProcessManagement'
import CpuScheduling from './tutorials/OS/CpuScheduling'
import ProcessSync from './tutorials/OS/ProcessSync'
import Deadlocks from './tutorials/OS/Deadlocks'
import MemoryManagement from './tutorials/OS/MemoryManagement'
import VirtualMemory from './tutorials/OS/VirtualMemory'
import DiskScheduling from './tutorials/OS/DiskScheduling'

import DbmsIntro from './tutorials/DBMS/DbmsIntro'
import ErModel from './tutorials/DBMS/ErModel'
import RelationalAlgebra from './tutorials/DBMS/RelationalAlgebra'
import SqlQuerying from './tutorials/DBMS/SqlQuerying'
import Normalization from './tutorials/DBMS/Normalization'
import TransactionConcurrency from './tutorials/DBMS/TransactionConcurrency'
import IndexingHashing from './tutorials/DBMS/IndexingHashing'
import NoSqlBasics from './tutorials/DBMS/NoSqlBasics'

import CnIntro from './tutorials/CN/CnIntro'
import PhysicalLayer from './tutorials/CN/PhysicalLayer'
import DataLinkLayer from './tutorials/CN/DataLinkLayer'
import NetworkLayer from './tutorials/CN/NetworkLayer'
import TransportLayer from './tutorials/CN/TransportLayer'
import ApplicationLayer from './tutorials/CN/ApplicationLayer'
import NetworkSecurity from './tutorials/CN/NetworkSecurity'
import DiagnosticTools from './tutorials/CN/DiagnosticTools'

import CoaIntro from './tutorials/COA/CoaIntro'
import InstructionFormats from './tutorials/COA/InstructionFormats'
import AluArithmetic from './tutorials/COA/AluArithmetic'
import ControlUnit from './tutorials/COA/ControlUnit'
import CacheMapping from './tutorials/COA/CacheMapping'
import Pipelining from './tutorials/COA/Pipelining'
import InputOutputOrg from './tutorials/COA/InputOutputOrg'
import Multiprocessors from './tutorials/COA/Multiprocessors'

import TestCenter from './tutorials/TestCenter'



function createTask() {
  return {
    id: crypto.randomUUID(),
    subject: '',
    title: '',
    type: 'Study',
    priority: 'Medium',
    dueDate: '',
    duration: '60',
    notes: '',
    done: false,
  }
}

function getLanguageBasicsStorageKey(language) {
  return `studyPlannerCompletedBasics:${language}`
}

const languageCards = [
  { name: 'Python', icon: 'Py', description: 'Fast learning curve and powerful libraries.' },
  { name: 'Java', icon: 'Jv', description: 'Strong OOP foundation for enterprise + Android.' },
  { name: 'JavaScript', icon: 'JS', description: 'Web-first language with great problem-solving patterns.' },
  { name: 'C', icon: 'C', description: 'Core systems programming basics.' },
  { name: 'C++', icon: 'C+', description: 'Competitive coding-ready language with OOP support.' },
  { name: 'Go', icon: 'Go', description: 'Simple syntax + concurrency basics.' },
]

const languages = languageCards.map((c) => c.name)

const codeSnippets = {
  'Python': {
    'Introduction to Programming': `# Hello World in Python
print("Hello, World!")`,
    'Variables': `x = 5
y = "Python"
print(x)
print(y)`,
    'Data Types': `a = 10         # Integer
b = 3.14       # Float
c = "Text"     # String
d = True       # Boolean`,
    'Input and Output': `# Reading input
name = input("Enter name: ")
print(f"Hello, {name}!")`,
    'Operators': `sum = 10 + 5
is_equal = (10 == 10)
and_op = True and False`,
    'Conditions (Decision Making)': `x = 10
if x > 5:
    print("Greater")
else:
    print("Lesser or Equal")`,
    'Loops': `for i in range(5):
    print(i)`,
    'Functions': `def greet(name):
    return f"Hello, {name}!"

print(greet("Alice"))`,
    'Arrays / Lists': `fruits = ["apple", "banana", "cherry"]
fruits.append("orange")
print(fruits[0])`,
    'Strings': `s = "Hello Python"
print(s.upper())
print(s[0:5])`
  },
  'Java': {
    'Introduction to Programming': `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    'Variables': `int x = 5;
String y = "Java";
System.out.println(x);
System.out.println(y);`,
    'Data Types': `int a = 10;
double b = 3.14;
String c = "Text";
boolean d = true;`,
    'Input and Output': `import java.util.Scanner;

public class InputOutput {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter name: ");
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
    }
}`,
    'Operators': `int sum = 10 + 5;
boolean isEqual = (10 == 10);
boolean andOp = true && false;`,
    'Conditions (Decision Making)': `int x = 10;
if (x > 5) {
    System.out.println("Greater");
} else {
    System.out.println("Lesser or Equal");
}`,
    'Loops': `for (int i = 0; i < 5; i++) {
    System.out.println(i);
}`,
    'Functions': `public class Main {
    public static String greet(String name) {
        return "Hello, " + name;
    }
    public static void main(String[] args) {
        System.out.println(greet("Alice"));
    }
}`,
    'Arrays / Lists': `String[] fruits = {"apple", "banana", "cherry"};
System.out.println(fruits[0]);`,
    'Strings': `String s = "Hello Java";
System.out.println(s.toUpperCase());
System.out.println(s.substring(0, 5));`
  },
  'JavaScript': {
    'Introduction to Programming': `// Hello World in JavaScript
console.log("Hello, World!");`,
    'Variables': `let x = 5;
const y = "JavaScript";
console.log(x);
console.log(y);`,
    'Data Types': `let a = 10;        // Number
let b = 3.14;      // Number
let c = "Text";    // String
let d = true;      // Boolean`,
    'Input and Output': `// Reading input (in browser environment)
let name = prompt("Enter name:");
console.log(\`Hello, \${name}!\`);`,
    'Operators': `let sum = 10 + 5;
let isEqual = (10 === 10);
let andOp = true && false;`,
    'Conditions (Decision Making)': `let x = 10;
if (x > 5) {
    console.log("Greater");
} else {
    console.log("Lesser or Equal");
}`,
    'Loops': `for (let i = 0; i < 5; i++) {
    console.log(i);
}`,
    'Functions': `function greet(name) {
    return \`Hello, \${name}!\`;
}
console.log(greet("Alice"));`,
    'Arrays / Lists': `let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");
console.log(fruits[0]);`,
    'Strings': `let s = "Hello JavaScript";
console.log(s.toUpperCase());
console.log(s.slice(0, 5));`
  },
  'C': {
    'Introduction to Programming': `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    'Variables': `#include <stdio.h>

int main() {
    int x = 5;
    char y[] = "C";
    printf("%d\\n", x);
    printf("%s\\n", y);
    return 0;
}`,
    'Data Types': `int a = 10;
float b = 3.14;
char c = 'A';
// No native boolean in standard C`,
    'Input and Output': `#include <stdio.h>

int main() {
    char name[50];
    printf("Enter name: ");
    scanf("%s", name);
    printf("Hello, %s!\\n", name);
    return 0;
}`,
    'Operators': `int sum = 10 + 5;
int isEqual = (10 == 10);
int andOp = 1 && 0;`,
    'Conditions (Decision Making)': `int x = 10;
if (x > 5) {
    printf("Greater\\n");
} else {
    printf("Lesser or Equal\\n");
}`,
    'Loops': `for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}`,
    'Functions': `#include <stdio.h>

void greet() {
    printf("Hello, Alice!\\n");
}

int main() {
    greet();
    return 0;
}`,
    'Arrays / Lists': `int numbers[] = {10, 20, 30};
printf("%d\\n", numbers[0]);`,
    'Strings': `char s[] = "Hello C";
printf("%s\\n", s);
// Requires <string.h> for helper functions`
  },
  'C++': {
    'Introduction to Programming': `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
    'Variables': `#include <iostream>
#include <string>
using namespace std;

int main() {
    int x = 5;
    string y = "C++";
    cout << x << endl;
    cout << y << endl;
    return 0;
}`,
    'Data Types': `int a = 10;
double b = 3.14;
string c = "Text";
bool d = true;`,
    'Input and Output': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cout << "Enter name: ";
    cin >> name;
    cout << "Hello, " << name << endl;
    return 0;
}`,
    'Operators': `int sum = 10 + 5;
bool isEqual = (10 == 10);
bool andOp = true && false;`,
    'Conditions (Decision Making)': `int x = 10;
if (x > 5) {
    cout << "Greater" << endl;
} else {
    cout << "Lesser or Equal" << endl;
}`,
    'Loops': `for (int i = 0; i < 5; i++) {
    cout << i << endl;
}`,
    'Functions': `#include <iostream>
#include <string>
using namespace std;

string greet(string name) {
    return "Hello, " + name;
}

int main() {
    cout << greet("Alice") << endl;
    return 0;
}`,
    'Arrays / Lists': `int numbers[] = {10, 20, 30};
cout << numbers[0] << endl;
// Or vector:
#include <vector>
vector<int> vec = {10, 20};`,
    'Strings': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Hello C++";
    cout << s.length() << endl;
    cout << s.substr(0, 5) << endl;
    return 0;
}`
  },
  'Go': {
    'Introduction to Programming': `package main
import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
    'Variables': `package main
import "fmt"

func main() {
    x := 5
    y := "Go"
    fmt.Println(x)
    fmt.Println(y)
}`,
    'Data Types': `var a int = 10
var b float64 = 3.14
var c string = "Text"
var d bool = true`,
    'Input and Output': `package main
import "fmt"

func main() {
    var name string
    fmt.Print("Enter name: ")
    fmt.Scan(&name)
    fmt.Printf("Hello, %s!\\n", name)
}`,
    'Operators': `sum := 10 + 5
isEqual := (10 == 10)
andOp := true && false`,
    'Conditions (Decision Making)': `x := 10
if x > 5 {
    fmt.Println("Greater")
} else {
    fmt.Println("Lesser or Equal")
}`,
    'Loops': `for i := 0; i < 5; i++ {
    fmt.Println(i)
}`,
    'Functions': `package main
import "fmt"

func greet(name string) string {
    return "Hello, " + name
}

func main() {
    fmt.Println(greet("Alice"))
}`,
    'Arrays / Lists': `numbers := []int{10, 20, 30}
fmt.Println(numbers[0])`,
    'Strings': `package main
import (
    "fmt"
    "strings"
)

func main() {
    s := "Hello Go"
    fmt.Println(strings.ToUpper(s))
    fmt.Println(s[0:5])
}`
  }
}

const basicsByLanguage = {
  'Python': {
    'Introduction to Programming': ['What is Python?', 'Python interpreter vs compiler', 'Writing first program', 'Executing scripts'],
    'Variables': ['Declaring variables', 'Dynamic typing', 'Naming conventions', 'Scope in Python'],
    'Data Types': ['Numeric types (int, float)', 'Strings & booleans', 'Lists & tuples', 'Dicts & sets'],
    'Input and Output': ['print() function', 'Formatted outputs (f-strings)', 'input() function', 'Type casting inputs'],
    'Operators': ['Arithmetic operators', 'Comparison operators', 'Logical (and, or, not)', 'Assignment operators'],
    'Conditions (Decision Making)': ['if statements', 'elif clauses', 'else conditions', 'Nested conditions'],
    'Loops': ['while loops', 'for in loops', 'range() function', 'break and continue'],
    'Functions': ['def keyword', 'Arguments & return values', 'Default parameters', 'Recursion basics'],
    'Arrays / Lists': ['List creation', 'List indexing & slicing', 'List methods (append, pop)', 'Iterating lists'],
    'Strings': ['String indexing', 'Slicing & concatenation', 'String methods (upper, replace)', 'String formatting'],
  },
  'Java': {
    'Introduction to Programming': ['What is Java?', 'JVM, JRE, and JDK', 'Public static void main', 'Compiling & running (.class)'],
    'Variables': ['Static typing', 'Variable declarations', 'Naming rules', 'Local vs class variables'],
    'Data Types': ['Primitives (int, double, char)', 'Reference types (String)', 'Wrapper classes', 'Type casting rules'],
    'Input and Output': ['System.out.println', 'System.out.printf', 'Scanner class', 'Reading different types'],
    'Operators': ['Arithmetic operators', 'Relational operators', 'Logical (&&, ||, !)', 'Short-circuit evaluation'],
    'Conditions (Decision Making)': ['if / else if / else', 'Switch statements', 'Ternary operator', 'Nested checks'],
    'Loops': ['while loops', 'do-while loops', 'for loops', 'enhanced for loop (foreach)'],
    'Functions': ['Method declarations', 'Static vs instance methods', 'Parameters & return values', 'Method overloading'],
    'Arrays / Lists': ['Single dimensional arrays', 'Multidimensional arrays', 'Array initialization', 'ArrayList basics'],
    'Strings': ['String class immutability', 'String pool', 'String comparison (equals)', 'StringBuilder & methods'],
  },
  'JavaScript': {
    'Introduction to Programming': ['What is JavaScript?', 'Browser engine & console', 'Running JS (Node vs Browser)', 'Basic syntax structure'],
    'Variables': ['let, const, and var', 'Dynamic typing & declaration', 'Scope differences (block vs function)', 'Variable hoisting'],
    'Data Types': ['Primitives (Number, String, Boolean)', 'Null and Undefined', 'Arrays and Objects', 'Dynamic type coercion'],
    'Input and Output': ['console.log()', 'prompt() dialog', 'alert() output', 'DOM input/output basics'],
    'Operators': ['Arithmetic operators', 'Strict equality (=== vs ==)', 'Logical (&&, ||, !)', 'Nullish coalescing'],
    'Conditions (Decision Making)': ['if, else if, else', 'Switch case syntax', 'Ternary statement', 'Logical short-circuiting'],
    'Loops': ['while loops', 'for loops', 'for...of and for...in', 'Array.forEach() method'],
    'Functions': ['Function declarations', 'Arrow functions', 'Parameters & return scope', 'Callback functions intro'],
    'Arrays / Lists': ['Array creation', 'Common methods (push, pop, shift)', 'Map, filter, reduce intro', 'Array indexing & length'],
    'Strings': ['String literals', 'Template literals (``)', 'String methods (split, slice)', 'Concatenation methods'],
  },
  'C': {
    'Introduction to Programming': ['What is C?', 'C compiler (GCC)', 'Main function & header files', 'C program compilation flow'],
    'Variables': ['Declaring variables', 'Data types constraints', 'Naming conventions', 'Global vs local static variables'],
    'Data Types': ['Basic types (int, float, char, double)', 'Size of types (sizeof)', 'Type conversion', 'No native boolean type'],
    'Input and Output': ['printf() function', 'scanf() function', 'Format specifiers (%d, %s)', 'Buffer considerations'],
    'Operators': ['Arithmetic operators', 'Relational & conditional', 'Logical (&&, ||, !)', 'Bitwise operators'],
    'Conditions (Decision Making)': ['if / else clauses', 'Switch case statement', 'Conditional operator (?:)', 'Nested decisions'],
    'Loops': ['for loops', 'while loops', 'do-while loops', 'infinite loop precautions'],
    'Functions': ['Function declarations (prototypes)', 'Pass by value', 'Return statement', 'Scope of variables'],
    'Arrays / Lists': ['One-dimensional arrays', 'Array indexing & bounds', 'Multidimensional arrays', 'Passing arrays to functions'],
    'Strings': ['Null-terminated char arrays', 'String functions (<string.h>)', 'strcmp, strcpy, strlen', 'String input/output safety'],
  },
  'C++': {
    'Introduction to Programming': ['What is C++?', 'Standard C++ library', 'Header files & namespace std', 'Compilation & linking'],
    'Variables': ['Variable declarations', 'Static strong typing', 'Constants (const)', 'Naming conventions'],
    'Data Types': ['Built-in types (int, float, double)', 'Characters & std::string', 'Booleans (bool)', 'Type conversion'],
    'Input and Output': ['std::cout stream', 'std::cin stream', 'endl vs \\n', 'getline() for strings'],
    'Operators': ['Arithmetic operators', 'Relational operators', 'Logical (&&, ||, !)', 'Precedence and associativity'],
    'Conditions (Decision Making)': ['if, else if, else', 'Nested conditions', 'Switch statement', 'Ternary operator'],
    'Loops': ['for loops', 'while loops', 'do-while loops', 'Range-based for loops'],
    'Functions': ['Function declaration & definition', 'Parameters & return values', 'Pass by value vs reference', 'Function overloading'],
    'Arrays / Lists': ['Static C-style arrays', 'std::vector basics', 'Vector push_back/pop_back', 'Vector iteration'],
    'Strings': ['std::string class', 'String concatenation (+)', 'String methods (length, substr)', 'String comparisons'],
  },
  'Go': {
    'Introduction to Programming': ['What is Go?', 'Go workspace and modules', 'Main package & main function', 'Running go files (go run)'],
    'Variables': ['Explicit declaration (var)', 'Short declaration (:=)', 'Type inference', 'Constants (const)'],
    'Data Types': ['Numeric types (int, float64)', 'Booleans & strings', 'Runes & byte types', 'Zero values'],
    'Input and Output': ['fmt package (Println, Printf)', 'fmt.Scan and Scanf', 'Reading multi-word strings', 'Custom formatting specifiers'],
    'Operators': ['Arithmetic operators', 'Comparison operators', 'Logical (&&, ||, !)', 'Increment/decrement rules'],
    'Conditions (Decision Making)': ['if statements (no parentheses)', 'if with short statement initialization', 'Switch statement', 'No implicit fallthrough'],
    'Loops': ['For loop (only loop in Go)', 'Go while loop equivalent', 'Infinite loops', 'for range loops'],
    'Functions': ['func keyword', 'Multiple return values', 'Named return values', 'Functions as values'],
    'Arrays / Lists': ['Fixed size arrays', 'Slices (dynamic arrays)', 'Slice appending', 'Slice range iteration'],
    'Strings': ['Strings as read-only slices of bytes', 'UTF-8 support', 'Strings package helpers', 'String indexing & slicing'],
  },
}

const oopByLanguage = {
  'C++': {
    'Introduction to OOP': ['Classes & Objects', 'Instance fields & methods', 'The "this" pointer', 'Memory layout of objects'],
    'Access Control': ['Public access modifier', 'Private & Protected access', 'Data encapsulation principles', 'Friend classes and functions'],
    'Constructors & Destructors': ['Default constructors', 'Parameterized constructors', 'Copy constructor', 'Destructors & resource cleanup'],
    'Inheritance & Composition': ['Base vs Derived classes', 'Inheritance modes (public/private/protected)', 'Multiple inheritance & Diamond Problem', 'Virtual base classes'],
    'Polymorphism': ['Method overloading', 'Operator overloading', 'Virtual functions & runtime overriding', 'VTABLES & dynamic dispatch'],
    'Abstraction': ['Pure virtual functions', 'Abstract base classes', 'Concrete implementation bindings', 'Interfaces in C++'],
    'Object Relationships': ['Association models', 'Aggregation structures', 'Composition architectures ("Has-A")', 'Class coupling rules'],
    'Exception Handling': ['Try, catch, throw in objects', 'OOP Exception hierarchies', 'Custom exception classes', 'Resource Acquisition Is Initialization (RAII)'],
    'Memory Management': ['Stack vs Heap allocation', 'new and delete operators', 'Smart pointers (unique_ptr, shared_ptr)', 'Memory leak prevention'],
    'SOLID Principles': ['Single Responsibility (SRP)', 'Open/Closed & Liskov Substitution', 'Interface Segregation', 'Dependency Inversion (DIP)']
  },
  'Java': {
    'Introduction to OOP': ['Java classes & instances', 'Heap allocation & garbage collection reference', 'Instance methods', 'The "this" keyword'],
    'Access Modifiers': ['Private and Default modifiers', 'Protected access specs', 'Public API specifications', 'Encapsulation & package scope'],
    'Constructors & Lifecycle': ['Default & Parameterized constructors', 'Constructor overloading', 'super() and this() chaining', 'Object finalize methods'],
    'Inheritance & Interfaces': ['Single & Multilevel inheritance (extends)', 'Interface contracts (interface)', 'Default and static methods', 'super keyword references'],
    'Polymorphism': ['Method overloading (compile-time)', 'Method overriding (runtime dispatch)', '@Override annotation rules', 'Covariant return types'],
    'Abstraction': ['Abstract classes (abstract)', 'Abstract methods', 'Java interfaces vs abstract classes', 'Multiple interface satisfaction'],
    'Object Relationships': ['Association relationships', 'Aggregation references', 'Composition structures', 'UML class relationship representations'],
    'Exception Handling': ['Checked vs Unchecked exceptions', 'Exception throwing & custom subclasses', 'Try-catch-finally bounds', 'Try-with-resources resource management'],
    'Memory Management': ['Stack frames vs GC heap', 'Strong, weak, soft references', 'Garbage collection generations', 'JVM heap sizing parameters'],
    'SOLID Principles': ['SRP & OCP Java architectures', 'Liskov Substitution Principle', 'Interface Segregation Principle', 'Dependency Injection & Inversion']
  },
  'Python': {
    'Introduction to OOP': ['Python class statement', 'Instance variables vs Class variables', 'The self parameter explained', 'Dynamic object __dict__ attributes'],
    'Access Control': ['Name mangling (double underscore)', 'Single underscore prefix conventions', 'Getter/Setter decorators (@property)', 'Encapsulation boundaries'],
    'Constructors & Initializers': ['__init__ initializer', '__new__ constructor instantiation', '__del__ destructor methods', 'Object life tracking'],
    'Inheritance & MRO': ['Single & Multiple inheritance', 'Method Resolution Order (MRO)', 'super() method bindings', 'Attribute lookup pathing'],
    'Polymorphism': ['Duck typing philosophy', 'Magic methods (__str__, __repr__)', 'Operator overloading (__add__, __eq__)', 'Method overriding in subclasses'],
    'Abstraction': ['The abc library module', 'ABC class base specifications', '@abstractmethod decorator implementations', 'Interface-like validation'],
    'Object Relationships': ['Python component association', 'Aggregation object linkages', 'Composition has-a models', 'Loose class coupling'],
    'Exception Handling': ['Python built-in exception classes', 'Defining custom Exception subclasses', 'try-except-finally blocks', 'Context managers (__enter__ / __exit__)'],
    'Memory Management': ['CPython reference counting', 'Circular references', 'The gc module and custom garbage collection', 'Weakref object parameters'],
    'SOLID Principles': ['Single Responsibility implementations', 'Open/Closed dynamic architectures', 'Liskov Substitution validations', 'Dependency Inversion in dynamic types']
  },
  'JavaScript': {
    'Introduction to OOP': ['Object literals & Constructor functions', 'ES6 class definitions', 'Instance properties & methods', 'The executing "this" context binding'],
    'Access Control': ['ES2022 Private fields (#)', 'Public fields and methods', 'Access getters and setters', 'Encapsulation patterns'],
    'Constructors & Statics': ['The constructor method', 'Instantiating with new', 'Static fields & static blocks', 'Class constants'],
    'Prototypes & Chain': ['The prototype property', 'Prototypical Chain traversal', '__proto__ reference mappings', 'Performance of prototype attributes'],
    'Polymorphism': ['Dynamic method overriding', 'Simulating overloading via argument checks', 'Constructor overload simulations', 'Polymorphic iterations'],
    'Abstraction': ['Abstract class simulation models', 'Abstract method validation throw traps', 'Interface implementations protocols', 'Design pattern abstractions'],
    'Object Relationships': ['Composition patterns (Object.assign)', 'Mixins and dynamic traits', 'Factory functions vs ES6 classes', 'Loose coupling models'],
    'Exception Handling': ['The Error class hierarchy', 'Defining custom Error subclasses', 'try-catch-finally block rules', 'Promise error catching'],
    'Memory Management': ['JS stack frames vs V8 heap', 'Closures & hidden memory leakage', 'V8 Mark-and-Sweep garbage collection', 'WeakMap & WeakSet reference wrappers'],
    'SOLID Principles': ['SOLID paradigms in functional/OOP JS', 'OCP prototype extensions', 'Liskov validation checks', 'Dynamic Dependency Injection']
  },
  'Go': {
    'Introduction to OOP': ['Go Struct declarations', 'Methods on structs', 'Receiver functions (value receivers)', 'Pointer receivers'],
    'Composition': ['Struct embedding (Has-A)', 'Composition over inheritance', 'Field promotion in embedded structs', 'Overriding embedded fields'],
    'Interfaces': ['Interface types declarations', 'Implicit interface satisfaction', 'Polymorphic assignment states', 'Empty interface interface{} / any'],
    'Polymorphism': ['Interface polymorphic calls', 'Type assertions (val.(Type))', 'Type switch logic', 'Flexible architecture patterns']
  },
  'C': {
    'Introduction to OOP': ['C structures representing classes', 'Function pointers inside structs', 'Simulating instance methods', 'Memory layouts'],
    'Access Control': ['Opaque structures definition', 'Header declarations vs concrete implementation types', 'Data hiding simulation', 'Public APIs'],
    'Inheritance': ['Base structs embedding', 'Type-casting to base pointers', 'Offset boundaries of struct members', 'Code reuse patterns'],
    'Polymorphism': ['Custom vtable structures', 'Virtual method dispatch simulations', 'Runtime function pointer calls', 'Dynamic casting simulations']
  }
}

const osTopics = {
  'Introduction to OS': [
    'What is an Operating System?',
    'Kernel vs User Space',
    'System Calls & Interrupts',
    'Monolithic vs Microkernel Architectures'
  ],
  'Process & Thread Management': [
    'Process States & Lifecycle',
    'Process Control Block (PCB)',
    'Context Switching Mechanics',
    'Threads vs Processes & Multi-threading'
  ],
  'CPU Scheduling Algorithms': [
    'First Come First Served (FCFS)',
    'Shortest Job First (SJF & SRTF)',
    'Round Robin (RR) with Time Quanta',
    'Priority-based & Multi-level Queue'
  ],
  'Process Synchronization': [
    'Critical Section & Race Conditions',
    'Mutex vs Semaphores (Binary & Counting)',
    'Producer-Consumer & Dining Philosophers',
    'Peterson\'s Solution & Hardware locks'
  ],
  'Deadlocks': [
    'The 4 Coffman Conditions',
    'Resource Allocation Graphs (RAG)',
    'Deadlock Prevention & Avoidance',
    'Banker\'s Algorithm calculation'
  ],
  'Memory Management': [
    'Logical vs Physical Address Space',
    'Internal vs External Fragmentation',
    'Paging and Segmentation models',
    'Translation Lookaside Buffer (TLB)'
  ],
  'Virtual Memory & Page Replacement': [
    'Demand Paging & Page Faults',
    'FIFO & Optimal Page Replacement',
    'Least Recently Used (LRU) Algorithm',
    'Thrashing & Working Set Model'
  ],
  'Disk Scheduling & File Systems': [
    'Directory and File Allocation Methods',
    'FCFS & SSTF Disk Scheduling',
    'SCAN, C-SCAN, and LOOK Algorithms',
    'RAID levels and structures'
  ]
}

const dbmsTopics = {
  'Introduction to DBMS': [
    'What is a Database System?',
    '3-Schema Architecture model',
    'Schema Mapping levels',
    'Logical & Physical Data Independence'
  ],
  'ER Model & Keys': [
    'Entities and Relationship sets',
    'Simple, Composite, Multi-valued attributes',
    'Super, Candidate, Primary, Foreign keys',
    'Enforcing Referential Integrity limits'
  ],
  'Relational Algebra Operations': [
    'Selection and Projection formulas',
    'Cartesian Product operations',
    'Natural and Equi Join operators',
    'Left, Right, Full Outer Joins'
  ],
  'SQL Querying': [
    'DDL, DML, DCL, and TCL commands',
    'Aggregate calculations & Group By',
    'Having vs Where clause priorities',
    'Logical Query execution timelines'
  ],
  'Normalization': [
    'Anomalies (Insertion, Deletion, Update)',
    'Attribute Closures calculations',
    'Finding Candidate Keys of a relation',
    'Evaluating 1NF, 2NF, 3NF, BCNF rules'
  ],
  'Transactions & Concurrency': [
    'ACID properties transaction logs',
    'Conflict operations criteria',
    'Checking Conflict Serializability graphs',
    'Two-Phase Locking (2PL) locking types'
  ],
  'Indexing & B+ Trees': [
    'Dense vs Sparse index files',
    'Primary, Secondary, Clustering indices',
    'B-Trees and B+ Trees node fan-out',
    'Doubly linked lists range queries'
  ],
  'NoSQL & CAP Theorem': [
    'Document, Key-Value, Column family structures',
    'CAP Theorem distributed nodes',
    'Sacrificing Consistency vs Availability',
    'ACID relational vs BASE NoSQL models'
  ]
}

const cnTopics = {
  'Introduction to Networks': [
    'LAN/WAN scale differences',
    'Network Topologies layouts',
    'OSI 7-Layer reference model',
    'TCP/IP 4-Layer reference stack'
  ],
  'Physical Layer': [
    'Guided vs Unguided transmission media',
    'Analog vs Digital signaling parameters',
    'Nyquist & Shannon channel limits',
    'Packet Switching vs Circuit Switching'
  ],
  'Data Link Layer': [
    'Framing and bit stuffing methods',
    'Error control (CRC checksum & Hamming)',
    'Stop-and-Wait vs Sliding Window flow',
    'ALOHA, CSMA/CD, CSMA/CA MAC protocols'
  ],
  'Network Layer': [
    'IPv4 & IPv6 addressing classifications',
    'Subnetting CIDR subnet host boundaries',
    'IP Subnet host calculations',
    'RIP, OSPF, BGP routing protocols'
  ],
  'Transport Layer': [
    'Connectionless UDP port multiplexing',
    'TCP 3-Way & 4-Way socket handshakes',
    'Flow pacing vs congestion thresholds',
    'Slow Start & Congestion Avoidance algorithms'
  ],
  'Application Layer': [
    'DNS recursive namespace translations',
    'Plaintext HTTP vs secure HTTPS tunnels',
    'DHCP, SMTP, FTP port parameters',
    'Application socket bindings APIs'
  ],
  'Network Security': [
    'Symmetric vs Asymmetric cryptography',
    'AES, DES vs public key cryptosystems',
    'Mathematical RSA encryption modular inverse',
    'Digital Signatures non-repudiation integrity'
  ],
  'Hardware & Diagnostic Tools': [
    'Hub, L2 Switch, L3 Router hardware boundaries',
    'Switch MAC learning CAM tables lookups',
    'Ping RTT round-trip audits',
    'Traceroute TTL path discovery CLI diagnostics'
  ]
}

const coaTopics = {
  'Data Representation & Floating-Point Standards': [
    'Signed Integer fixed-point formats',
    'Duplicate zero in Sign-Magnitude and 1\'s Complement',
    'Single-precision IEEE 754 Converter calculations',
    'Benefits of 2\'s Complement arithmetic'
  ],
  'Instruction Formats & Addressing Modes': [
    'CPU Clock cycles, Instruction Cycle phases',
    '3, 2, 1, and 0-Address instruction layouts',
    'Direct, Indirect, Immediate, and Register addressing',
    'Indexed, Auto-increment, and PC-relative addressing'
  ],
  'ALU Arithmetic & Multiplier Booth Trace': [
    'Booth\'s Multiplication logic flow',
    'Tracing multiplier/multiplicand registers step-by-step',
    'Restoring division subtraction checks',
    'Non-Restoring division shifting algorithms'
  ],
  'Control Unit & Microprogramming Fields': [
    'Hardwired vs Microprogrammed control units',
    'Control Word sequences and memory arrays',
    'Horizontal microprogramming control width',
    'Vertical microprogramming encoded fields'
  ],
  'Cache Memory & Address Mapping': [
    'Temporal & Spatial locality principles',
    'Direct, Set-Associative, and Fully-Associative maps',
    'Splitting address bits into Tag, Index, and Offset',
    'Write-Through and Write-Back dirty-bit policies'
  ],
  'Instruction Pipelining & Hazard Matrices': [
    'Standard 5-stage RISC pipelines (IF, ID, EX, MEM, WB)',
    'Computing pipeline speedup & throughput rates',
    'Structural, Data (RAW, WAR, WAW), and Control Hazards',
    'Operand Forwarding/Bypassing and branch flush mitigation'
  ],
  'I/O Organization & DMA Controllers': [
    'Programmed polling vs Interrupt-driven transfers',
    'Direct Memory Access (DMA) Bus control cycles',
    'Word Count and Address registers in DMA',
    'Isolated vs Memory-Mapped I/O address ranges'
  ],
  'Multiprocessor Architectures & Cache Coherence': [
    'CISC complex vs RISC reduced instructions',
    'Flynn\'s SISD, SIMD, MISD, MIMD taxonomy',
    'Cache Coherence problem in MIMD multi-cores',
    'MESI Protocol (Modified, Exclusive, Shared, Invalid) transitions'
  ]
}




function getSavedTasks() {
  const saved = window.localStorage.getItem('studyPlannerTasks')
  if (!saved) return [createTask()]

  try {
    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed) && parsed.length) {
      return parsed.map((task) => ({
        ...createTask(),
        ...task,
      }))
    }
  } catch {
    window.localStorage.removeItem('studyPlannerTasks')
  }

  return [createTask()]
}

function getDateStatus(task) {
  if (!task.dueDate || task.done) return 'upcoming'

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const due = new Date(`${task.dueDate}T00:00:00`)
  if (due < today) return 'overdue'
  if (due.getTime() === today.getTime()) return 'today'
  return 'upcoming'
}

export default function StudyPlanner({ onBack, onLogout }) {
  const [tasks, setTasks] = useState(() => getSavedTasks())
  const [view, setView] = useState('planner')
  const [message, setMessage] = useState('')

  const [language, setLanguage] = useState(() => {
    const saved = window.localStorage.getItem('studyPlannerBasicsLanguage')
    return saved && languages.includes(saved) ? saved : 'Python'
  })

  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const raw = window.localStorage.getItem(getLanguageBasicsStorageKey(language))
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeDetailTopic, setActiveDetailTopic] = useState(null)

  const [oopLanguage, setOopLanguage] = useState(() => {
    const saved = window.localStorage.getItem('studyPlannerOopLanguage')
    return saved && languages.includes(saved) ? saved : 'C++'
  })

  const [completedOopTopics, setCompletedOopTopics] = useState(() => {
    try {
      const savedLang = window.localStorage.getItem('studyPlannerOopLanguage') || 'C++'
      const raw = window.localStorage.getItem(`studyPlannerOopComplete:${savedLang}`)
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeOopTopic, setActiveOopTopic] = useState(null)

  const [completedOsTopics, setCompletedOsTopics] = useState(() => {
    try {
      const raw = window.localStorage.getItem('studyPlannerOsComplete')
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeOsTopic, setActiveOsTopic] = useState(null)

  const [completedDbmsTopics, setCompletedDbmsTopics] = useState(() => {
    try {
      const raw = window.localStorage.getItem('studyPlannerDbmsComplete')
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeDbmsTopic, setActiveDbmsTopic] = useState(null)

  const [completedCnTopics, setCompletedCnTopics] = useState(() => {
    try {
      const raw = window.localStorage.getItem('studyPlannerCnComplete')
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeCnTopic, setActiveCnTopic] = useState(null)

  const [completedCoaTopics, setCompletedCoaTopics] = useState(() => {
    try {
      const raw = window.localStorage.getItem('studyPlannerCoaComplete')
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeCoaTopic, setActiveCoaTopic] = useState(null)

  const [testScores, setTestScores] = useState(() => {
    try {
      const raw = window.localStorage.getItem('studyPlannerTestScores')
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // ignore
    }
    return {}
  })

  const [activeTestSubject, setActiveTestSubject] = useState(null)




  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.done).length
    const today = tasks.filter((task) => getDateStatus(task) === 'today').length
    const overdue = tasks.filter((task) => getDateStatus(task) === 'overdue').length
    const progress = total ? Math.round((done / total) * 100) : 0
    return { total, done, today, overdue, progress }
  }, [tasks])

  function updateTask(taskId, field, value) {
    setMessage('')
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, [field]: value } : task)))
  }

  function addTask() {
    setMessage('')
    setTasks((current) => [...current, createTask()])
  }



  function removeTask(taskId) {
    setMessage('')
    setTasks((current) => {
      const remaining = current.filter((task) => task.id !== taskId)
      return remaining.length ? remaining : [createTask()]
    })
  }

  function savePlanner() {
    window.localStorage.setItem('studyPlannerTasks', JSON.stringify(tasks))
    setMessage('Study planner saved successfully.')
  }

  function toggleTopicDone(topicKey) {
    setMessage('')
    setCompletedTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem(getLanguageBasicsStorageKey(language), JSON.stringify(next))
      return next
    })
  }

  function handleChangeLanguage(nextLanguage) {
    window.localStorage.setItem('studyPlannerBasicsLanguage', nextLanguage)
    setLanguage(nextLanguage)

    try {
      const raw = window.localStorage.getItem(getLanguageBasicsStorageKey(nextLanguage))
      if (!raw) {
        setCompletedTopics({})
        return
      }
      const parsed = JSON.parse(raw)
      setCompletedTopics(parsed && typeof parsed === 'object' ? parsed : {})
    } catch {
      setCompletedTopics({})
    }
  }

  function handleChangeOopLanguage(nextLanguage) {
    window.localStorage.setItem('studyPlannerOopLanguage', nextLanguage)
    setOopLanguage(nextLanguage)

    try {
      const raw = window.localStorage.getItem(`studyPlannerOopComplete:${nextLanguage}`)
      if (!raw) {
        setCompletedOopTopics({})
        return
      }
      const parsed = JSON.parse(raw)
      setCompletedOopTopics(parsed && typeof parsed === 'object' ? parsed : {})
    } catch {
      setCompletedOopTopics({})
    }
  }

  function toggleOopTopicDone(topicKey) {
    setMessage('')
    setCompletedOopTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem(`studyPlannerOopComplete:${oopLanguage}`, JSON.stringify(next))
      return next
    })
  }

  function toggleOsTopicDone(topicKey) {
    setMessage('')
    setCompletedOsTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem('studyPlannerOsComplete', JSON.stringify(next))
      return next
    })
  }

  function toggleDbmsTopicDone(topicKey) {
    setMessage('')
    setCompletedDbmsTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem('studyPlannerDbmsComplete', JSON.stringify(next))
      return next
    })
  }

  function toggleCnTopicDone(topicKey) {
    setMessage('')
    setCompletedCnTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem('studyPlannerCnComplete', JSON.stringify(next))
      return next
    })
  }

  function toggleCoaTopicDone(topicKey) {
    setMessage('')
    setCompletedCoaTopics((current) => {
      const next = { ...current, [topicKey]: !current[topicKey] }
      window.localStorage.setItem('studyPlannerCoaComplete', JSON.stringify(next))
      return next
    })
  }

  function handleSaveTestScore(subj, score) {
    setTestScores((current) => {
      const best = current[subj] !== undefined ? Math.max(current[subj], score) : score
      const next = { ...current, [subj]: best }
      window.localStorage.setItem('studyPlannerTestScores', JSON.stringify(next))
      return next
    })
  }

  function handleReviewSyllabus(subj) {
    if (subj === 'Programming') {
      setActiveDetailTopic(null)
      setView('learning')
    } else if (subj === 'OOPs') {
      setActiveOopTopic(null)
      setView('oop')
    } else if (subj === 'OS') {
      setActiveOsTopic(null)
      setView('os')
    } else if (subj === 'DBMS') {
      setActiveDbmsTopic(null)
      setView('dbms')
    } else if (subj === 'CN') {
      setActiveCnTopic(null)
      setView('cn')
    } else if (subj === 'COA') {
      setActiveCoaTopic(null)
      setView('coa')
    }
  }




  if (view === 'learning') {
    const topicKeys = Object.keys(basicsByLanguage[language] || {}).map((k) => k)
    const done = topicKeys.filter((k) => completedTopics[k]).length
    const percent = topicKeys.length ? Math.round((done / topicKeys.length) * 100) : 0

    return (
      <main className="learningPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">Language Learning Workspace</span>
          </header>

          <section className="learningHero" data-language={language.toLowerCase()}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge">{language} Foundation</div>
              <h1>Mastering {language} Basics</h1>
              <p>Learn structural programming foundations, Object-Oriented Principles, and version control setups to prepare for placements and projects.</p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle">
                <strong>{percent}%</strong>
                <span>Completed</span>
              </div>
              <p className="progressDetailText">{done} of {topicKeys.length} foundation modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your foundation progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(basicsByLanguage[language]).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedTopics[topicTitle])
                  return (
                     <div
                      key={topicTitle}
                      className="learningChecklistCard"
                      data-complete={checked}
                      data-active={activeDetailTopic === topicTitle}
                      onClick={() => setActiveDetailTopic(topicTitle)}
                    >
                      <div className="checklistCardTop">
                        <h3>{topicTitle}</h3>
                        <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked} onChange={() => toggleTopicDone(topicTitle)} />
                          <span>Done</span>
                        </label>
                      </div>
                      <ul>
                        {bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Coding environment details & active topic sidebar */}
            <aside className="learningDetailPanel">
              {activeDetailTopic ? (
                <div className="learningDetailCard">
                  {language === 'Python' && activeDetailTopic === 'Introduction to Programming' ? (
                    <PythonIntro />
                  ) : language === 'Python' && activeDetailTopic === 'Variables' ? (
                    <PythonVariables />
                  ) : language === 'Python' && activeDetailTopic === 'Data Types' ? (
                    <PythonDataTypes />
                  ) : language === 'Python' && activeDetailTopic === 'Input and Output' ? (
                    <PythonInputOutput />
                  ) : language === 'Python' && activeDetailTopic === 'Operators' ? (
                    <PythonOperators />
                  ) : language === 'Python' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <PythonConditions />
                  ) : language === 'Python' && activeDetailTopic === 'Loops' ? (
                    <PythonLoops />
                  ) : language === 'Python' && activeDetailTopic === 'Functions' ? (
                    <PythonFunctions />
                  ) : language === 'Python' && activeDetailTopic === 'Arrays / Lists' ? (
                    <PythonLists />
                  ) : language === 'Python' && activeDetailTopic === 'Strings' ? (
                    <PythonStrings />
                  ) : language === 'Java' && activeDetailTopic === 'Introduction to Programming' ? (
                    <JavaIntro />
                  ) : language === 'Java' && activeDetailTopic === 'Variables' ? (
                    <JavaVariables />
                  ) : language === 'Java' && activeDetailTopic === 'Data Types' ? (
                    <JavaDataTypes />
                  ) : language === 'Java' && activeDetailTopic === 'Input and Output' ? (
                    <JavaInputOutput />
                  ) : language === 'Java' && activeDetailTopic === 'Operators' ? (
                    <JavaOperators />
                  ) : language === 'Java' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <JavaConditions />
                  ) : language === 'Java' && activeDetailTopic === 'Loops' ? (
                    <JavaLoops />
                  ) : language === 'Java' && activeDetailTopic === 'Functions' ? (
                    <JavaFunctions />
                  ) : language === 'Java' && activeDetailTopic === 'Arrays / Lists' ? (
                    <JavaLists />
                  ) : language === 'Java' && activeDetailTopic === 'Strings' ? (
                    <JavaStrings />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Introduction to Programming' ? (
                    <JavaScriptIntro />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Variables' ? (
                    <JavaScriptVariables />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Data Types' ? (
                    <JavaScriptDataTypes />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Input and Output' ? (
                    <JavaScriptInputOutput />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Operators' ? (
                    <JavaScriptOperators />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <JavaScriptConditions />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Loops' ? (
                    <JavaScriptLoops />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Functions' ? (
                    <JavaScriptFunctions />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Arrays / Lists' ? (
                    <JavaScriptLists />
                  ) : language === 'JavaScript' && activeDetailTopic === 'Strings' ? (
                    <JavaScriptStrings />
                  ) : language === 'C' && activeDetailTopic === 'Introduction to Programming' ? (
                    <CIntro />
                  ) : language === 'C' && activeDetailTopic === 'Variables' ? (
                    <CVariables />
                  ) : language === 'C' && activeDetailTopic === 'Data Types' ? (
                    <CDataTypes />
                  ) : language === 'C' && activeDetailTopic === 'Input and Output' ? (
                    <CInputOutput />
                  ) : language === 'C' && activeDetailTopic === 'Operators' ? (
                    <COperators />
                  ) : language === 'C' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <CConditions />
                  ) : language === 'C' && activeDetailTopic === 'Loops' ? (
                    <CLoops />
                  ) : language === 'C' && activeDetailTopic === 'Functions' ? (
                    <CFunctions />
                  ) : language === 'C' && activeDetailTopic === 'Arrays / Lists' ? (
                    <CLists />
                  ) : language === 'C' && activeDetailTopic === 'Strings' ? (
                    <CStrings />
                  ) : language === 'C++' && activeDetailTopic === 'Introduction to Programming' ? (
                    <CppIntro />
                  ) : language === 'C++' && activeDetailTopic === 'Variables' ? (
                    <CppVariables />
                  ) : language === 'C++' && activeDetailTopic === 'Data Types' ? (
                    <CppDataTypes />
                  ) : language === 'C++' && activeDetailTopic === 'Input and Output' ? (
                    <CppInputOutput />
                  ) : language === 'C++' && activeDetailTopic === 'Operators' ? (
                    <CppOperators />
                  ) : language === 'C++' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <CppConditions />
                  ) : language === 'C++' && activeDetailTopic === 'Loops' ? (
                    <CppLoops />
                  ) : language === 'C++' && activeDetailTopic === 'Functions' ? (
                    <CppFunctions />
                  ) : language === 'C++' && activeDetailTopic === 'Arrays / Lists' ? (
                    <CppLists />
                  ) : language === 'C++' && activeDetailTopic === 'Strings' ? (
                    <CppStrings />
                  ) : language === 'Go' && activeDetailTopic === 'Introduction to Programming' ? (
                    <GoIntro />
                  ) : language === 'Go' && activeDetailTopic === 'Variables' ? (
                    <GoVariables />
                  ) : language === 'Go' && activeDetailTopic === 'Data Types' ? (
                    <GoDataTypes />
                  ) : language === 'Go' && activeDetailTopic === 'Input and Output' ? (
                    <GoInputOutput />
                  ) : language === 'Go' && activeDetailTopic === 'Operators' ? (
                    <GoOperators />
                  ) : language === 'Go' && activeDetailTopic === 'Conditions (Decision Making)' ? (
                    <GoConditions />
                  ) : language === 'Go' && activeDetailTopic === 'Loops' ? (
                    <GoLoops />
                  ) : language === 'Go' && activeDetailTopic === 'Functions' ? (
                    <GoFunctions />
                  ) : language === 'Go' && activeDetailTopic === 'Arrays / Lists' ? (
                    <GoLists />
                  ) : language === 'Go' && activeDetailTopic === 'Strings' ? (
                    <GoStrings />
                  ) : (
                    <>
                      <h2>{language} • {activeDetailTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {basicsByLanguage[language][activeDetailTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="learningStudyPlan">
                        <h3>Mini study plan</h3>
                        <ol>
                          <li>Study the key syntaxes and examples (30 min)</li>
                          <li>Run sample codes in a playground/IDE (45 min)</li>
                          <li>Solve 3 practice questions on recursion/OOP (45 min)</li>
                        </ol>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig">
                    <input
                      type="checkbox"
                      checked={Boolean(completedTopics[activeDetailTopic])}
                      onChange={() => toggleTopicDone(activeDetailTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select a Module</h2>
                  <p>Click any study module card on the left to see detailed concepts, mini study plans, and live code highlights.</p>
                </div>
              )}

              {/* Code highlights tailored to the active language! */}
              <div className="learningCodeHighlights">
                <h3>Live Code Reference ({language})</h3>
                <pre className="codePreview">
                  <code>{codeSnippets[language][activeDetailTopic || 'Introduction to Programming']}</code>
                </pre>
              </div>
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'oop') {
    const oopTopicKeys = Object.keys(oopByLanguage[oopLanguage] || {}).map((k) => k)
    const oopDone = oopTopicKeys.filter((k) => completedOopTopics[k]).length
    const oopPercent = oopTopicKeys.length ? Math.round((oopDone / oopTopicKeys.length) * 100) : 0

    return (
      <main className="learningPage oopPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">OOP Workspace</span>
          </header>

          <section className="learningHero" data-language={oopLanguage.toLowerCase()} style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge">{oopLanguage} OOPs</div>
              <h1>Mastering {oopLanguage} Object-Oriented Programming</h1>
              <p>Learn advanced Class structures, encapsulation boundaries, inheritance modes, runtime dynamic dispatch polymorphism, memory allocation, and SOLID architectures.</p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle">
                <strong style={{ color: '#ffffff' }}>{oopPercent}%</strong>
                <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Completed</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{oopDone} of {oopTopicKeys.length} OOP modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your OOP progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(oopByLanguage[oopLanguage]).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedOopTopics[topicTitle])
                  return (
                     <div
                      key={topicTitle}
                      className="learningChecklistCard"
                      data-complete={checked}
                      data-active={activeOopTopic === topicTitle}
                      onClick={() => setActiveOopTopic(topicTitle)}
                    >
                      <div className="checklistCardTop">
                        <h3>{topicTitle}</h3>
                        <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked} onChange={() => toggleOopTopicDone(topicTitle)} />
                          <span>Done</span>
                        </label>
                      </div>
                      <ul>
                        {bullets.map((b) => (
                           <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Detailed presentation panel on the right */}
            <aside className="learningDetailPanel">
              {activeOopTopic ? (
                <div className="learningDetailCard">
                  {oopLanguage === 'C++' && activeOopTopic === 'Introduction to OOP' ? (
                    <OopCppIntro />
                  ) : (
                    <>
                      <h2>{oopLanguage} • {activeOopTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {oopByLanguage[oopLanguage][activeOopTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="learningStudyPlan">
                        <h3>Mini study plan</h3>
                        <ol>
                          <li>Read core paradigms & examples (40 min)</li>
                          <li>Trace object models on the whiteboard (30 min)</li>
                          <li>Code a concrete implementation in your IDE (50 min)</li>
                        </ol>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig">
                    <input
                      type="checkbox"
                      checked={Boolean(completedOopTopics[activeOopTopic])}
                      onChange={() => toggleOopTopicDone(activeOopTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select an OOP Module</h2>
                  <p>Click any OOP study module card on the left to see detailed concepts, checklists, and study plans.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'os') {
    const osTopicKeys = Object.keys(osTopics).map((k) => k)
    const osDone = osTopicKeys.filter((k) => completedOsTopics[k]).length
    const osPercent = osTopicKeys.length ? Math.round((osDone / osTopicKeys.length) * 100) : 0

    return (
      <main className="learningPage osPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">Operating Systems Workspace</span>
          </header>

          <section className="learningHero" style={{ background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Phase 3 • CS Core</div>
              <h1 style={{ color: 'white' }}>Mastering Operating Systems (OS)</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Learn processes, CPU scheduling, thread synchronization, deadlocks, physical paging structures, virtual memory paging ejections, and storage tracks.
              </p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle" style={{ border: '4px solid #ffffff', boxShadow: '0 8px 16px rgba(16, 185, 129, 0.2)' }}>
                <strong style={{ color: '#10b981' }}>{osPercent}%</strong>
                <span style={{ color: '#64748b' }}>Completed</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{osDone} of {osTopicKeys.length} OS modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your OS progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(osTopics).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedOsTopics[topicTitle])
                  return (
                     <div
                      key={topicTitle}
                      className="learningChecklistCard"
                      data-complete={checked}
                      data-active={activeOsTopic === topicTitle}
                      onClick={() => setActiveOsTopic(topicTitle)}
                    >
                      <div className="checklistCardTop">
                        <h3>{topicTitle}</h3>
                        <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked} onChange={() => toggleOsTopicDone(topicTitle)} />
                          <span>Done</span>
                        </label>
                      </div>
                      <ul>
                        {bullets.map((b) => (
                           <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Detailed presentation panel on the right */}
            <aside className="learningDetailPanel">
              {activeOsTopic ? (
                <div className="learningDetailCard">
                  {activeOsTopic === 'Introduction to OS' ? (
                    <OsIntro />
                  ) : activeOsTopic === 'Process & Thread Management' ? (
                    <ProcessManagement />
                  ) : activeOsTopic === 'CPU Scheduling Algorithms' ? (
                    <CpuScheduling />
                  ) : activeOsTopic === 'Process Synchronization' ? (
                    <ProcessSync />
                  ) : activeOsTopic === 'Deadlocks' ? (
                    <Deadlocks />
                  ) : activeOsTopic === 'Memory Management' ? (
                    <MemoryManagement />
                  ) : activeOsTopic === 'Virtual Memory & Page Replacement' ? (
                    <VirtualMemory />
                  ) : activeOsTopic === 'Disk Scheduling & File Systems' ? (
                    <DiskScheduling />
                  ) : (
                    <>
                      <h2>{activeOsTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {osTopics[activeOsTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig" style={{ marginTop: '16px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(completedOsTopics[activeOsTopic])}
                      onChange={() => toggleOsTopicDone(activeOsTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select an OS Module</h2>
                  <p>Click any OS study module card on the left to see detailed concepts, visual timelines, and algorithm calculators.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'dbms') {
    const dbmsTopicKeys = Object.keys(dbmsTopics).map((k) => k)
    const dbmsDone = dbmsTopicKeys.filter((k) => completedDbmsTopics[k]).length
    const dbmsPercent = dbmsTopicKeys.length ? Math.round((dbmsDone / dbmsTopicKeys.length) * 100) : 0

    return (
      <main className="learningPage dbmsPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">DBMS Workspace</span>
          </header>

          <section className="learningHero" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #312e81 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Phase 4 • CS Core</div>
              <h1 style={{ color: 'white' }}>Mastering Database Management Systems (DBMS)</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Learn schema mappings, entity key structures, relational algebraic filters, SQL logical query execution order, functional dependency normalization keys, and concurrent transaction locking schedules.
              </p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle" style={{ border: '4px solid #ffffff', boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)' }}>
                <strong style={{ color: '#6366f1' }}>{dbmsPercent}%</strong>
                <span style={{ color: '#64748b' }}>Completed</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{dbmsDone} of {dbmsTopicKeys.length} DBMS modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your DBMS progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(dbmsTopics).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedDbmsTopics[topicTitle])
                  return (
                     <div
                      key={topicTitle}
                      className="learningChecklistCard"
                      data-complete={checked}
                      data-active={activeDbmsTopic === topicTitle}
                      onClick={() => setActiveDbmsTopic(topicTitle)}
                    >
                      <div className="checklistCardTop">
                        <h3>{topicTitle}</h3>
                        <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked} onChange={() => toggleDbmsTopicDone(topicTitle)} />
                          <span>Done</span>
                        </label>
                      </div>
                      <ul>
                        {bullets.map((b) => (
                           <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Detailed presentation panel on the right */}
            <aside className="learningDetailPanel">
              {activeDbmsTopic ? (
                <div className="learningDetailCard">
                  {activeDbmsTopic === 'Introduction to DBMS' ? (
                    <DbmsIntro />
                  ) : activeDbmsTopic === 'ER Model & Keys' ? (
                    <ErModel />
                  ) : activeDbmsTopic === 'Relational Algebra Operations' ? (
                    <RelationalAlgebra />
                  ) : activeDbmsTopic === 'SQL Querying' ? (
                    <SqlQuerying />
                  ) : activeDbmsTopic === 'Normalization' ? (
                    <Normalization />
                  ) : activeDbmsTopic === 'Transactions & Concurrency' ? (
                    <TransactionConcurrency />
                  ) : activeDbmsTopic === 'Indexing & B+ Trees' ? (
                    <IndexingHashing />
                  ) : activeDbmsTopic === 'NoSQL & CAP Theorem' ? (
                    <NoSqlBasics />
                  ) : (
                    <>
                      <h2>{activeDbmsTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {dbmsTopics[activeDbmsTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig" style={{ marginTop: '16px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(completedDbmsTopics[activeDbmsTopic])}
                      onChange={() => toggleDbmsTopicDone(activeDbmsTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select a DBMS Module</h2>
                  <p>Click any DBMS study module card on the left to see detailed concepts, visual order selectors, and transaction precedence graphs.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'cn') {
    const cnTopicKeys = Object.keys(cnTopics).map((k) => k)
    const cnDone = cnTopicKeys.filter((k) => completedCnTopics[k]).length
    const cnPercent = cnTopicKeys.length ? Math.round((cnDone / cnTopicKeys.length) * 100) : 0

    return (
      <main className="learningPage cnPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">Computer Networks Workspace</span>
          </header>

          <section className="learningHero" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Phase 5 • CS Core</div>
              <h1 style={{ color: 'white' }}>Mastering Computer Networks (CN)</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Learn layered OSI stacks, signal metrics, error parities, subnet mask boundaries, TCP congestion windows, DNS lookup hops, and secure cryptographic handshakes.
              </p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle" style={{ border: '4px solid #ffffff', boxShadow: '0 8px 16px rgba(14, 165, 233, 0.2)' }}>
                <strong style={{ color: '#0ea5e9' }}>{cnPercent}%</strong>
                <span style={{ color: '#64748b' }}>Completed</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{cnDone} of {cnTopicKeys.length} CN modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your CN progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(cnTopics).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedCnTopics[topicTitle])
                  return (
                     <div
                      key={topicTitle}
                      className="learningChecklistCard"
                      data-complete={checked}
                      data-active={activeCnTopic === topicTitle}
                      onClick={() => setActiveCnTopic(topicTitle)}
                    >
                      <div className="checklistCardTop">
                        <h3>{topicTitle}</h3>
                        <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked} onChange={() => toggleCnTopicDone(topicTitle)} />
                          <span>Done</span>
                        </label>
                      </div>
                      <ul>
                        {bullets.map((b) => (
                           <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Detailed presentation panel on the right */}
            <aside className="learningDetailPanel">
              {activeCnTopic ? (
                <div className="learningDetailCard">
                  {activeCnTopic === 'Introduction to Networks' ? (
                    <CnIntro />
                  ) : activeCnTopic === 'Physical Layer' ? (
                    <PhysicalLayer />
                  ) : activeCnTopic === 'Data Link Layer' ? (
                    <DataLinkLayer />
                  ) : activeCnTopic === 'Network Layer' ? (
                    <NetworkLayer />
                  ) : activeCnTopic === 'Transport Layer' ? (
                    <TransportLayer />
                  ) : activeCnTopic === 'Application Layer' ? (
                    <ApplicationLayer />
                  ) : activeCnTopic === 'Network Security' ? (
                    <NetworkSecurity />
                  ) : activeCnTopic === 'Hardware & Diagnostic Tools' ? (
                    <DiagnosticTools />
                  ) : (
                    <>
                      <h2>{activeCnTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {cnTopics[activeCnTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig" style={{ marginTop: '16px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(completedCnTopics[activeCnTopic])}
                      onChange={() => toggleCnTopicDone(activeCnTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select a CN Module</h2>
                  <p>Click any CN study module card on the left to see detailed concepts, visual timelines, and IP subnet calculators.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'coa') {
    const coaTopicKeys = Object.keys(coaTopics).map((k) => k)
    const coaDone = coaTopicKeys.filter((k) => completedCoaTopics[k]).length
    const coaPercent = coaTopicKeys.length ? Math.round((coaDone / coaTopicKeys.length) * 100) : 0

    return (
      <main className="learningPage coaPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setView('planner')}>
              ← Back to Study Planner
            </button>
            <span className="learningHeaderTitle">COA Workspace</span>
          </header>

          <section className="learningHero" style={{ background: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Phase 6 • CS Core</div>
              <h1 style={{ color: 'white' }}>Mastering Computer Organization &amp; Architecture (COA)</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Learn physical processor datapath designs, addressing modes, ALU Booth multipliers, hardwired control blocks, cache mapping calculators, instruction RAW pipeline hazard grids, and multi-core MESI cache coherence protocols.
              </p>
            </div>
            
            <div className="learningHeroProgress">
              <div className="progressCircle" style={{ border: '4px solid #ffffff', boxShadow: '0 8px 16px rgba(71, 85, 105, 0.2)' }}>
                <strong style={{ color: '#475569' }}>{coaPercent}%</strong>
                <span style={{ color: '#64748b' }}>Completed</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{coaDone} of {coaTopicKeys.length} COA modules done</p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Checklist items panel */}
            <section className="learningChecklistPanel">
              <h2>Study Modules</h2>
              <p className="subtitle">Tick topics complete to advance your COA progress.</p>
              
              <div className="learningChecklistGrid">
                {Object.entries(coaTopics).map(([topicTitle, bullets]) => {
                  const checked = Boolean(completedCoaTopics[topicTitle])
                   return (
                      <div
                       key={topicTitle}
                       className="learningChecklistCard"
                       data-complete={checked}
                       data-active={activeCoaTopic === topicTitle}
                       onClick={() => setActiveCoaTopic(topicTitle)}
                     >
                       <div className="checklistCardTop">
                         <h3>{topicTitle}</h3>
                         <label className="checklistCheckbox" onClick={(e) => e.stopPropagation()}>
                           <input type="checkbox" checked={checked} onChange={() => toggleCoaTopicDone(topicTitle)} />
                           <span>Done</span>
                         </label>
                       </div>
                       <ul>
                         {bullets.map((b) => (
                            <li key={b}>{b}</li>
                         ))}
                       </ul>
                     </div>
                   )
                 })}
              </div>
            </section>

            {/* Detailed presentation panel on the right */}
            <aside className="learningDetailPanel">
              {activeCoaTopic ? (
                <div className="learningDetailCard">
                   {activeCoaTopic === 'Data Representation & Floating-Point Standards' ? (
                     <CoaIntro />
                   ) : activeCoaTopic === 'Instruction Formats & Addressing Modes' ? (
                     <InstructionFormats />
                   ) : activeCoaTopic === 'ALU Arithmetic & Multiplier Booth Trace' ? (
                     <AluArithmetic />
                   ) : activeCoaTopic === 'Control Unit & Microprogramming Fields' ? (
                     <ControlUnit />
                   ) : activeCoaTopic === 'Cache Memory & Address Mapping' ? (
                     <CacheMapping />
                   ) : activeCoaTopic === 'Instruction Pipelining & Hazard Matrices' ? (
                     <Pipelining />
                   ) : activeCoaTopic === 'I/O Organization & DMA Controllers' ? (
                     <InputOutputOrg />
                   ) : activeCoaTopic === 'Multiprocessor Architectures & Cache Coherence' ? (
                     <Multiprocessors />
                   ) : (
                    <>
                      <h2>{activeCoaTopic}</h2>
                      
                      <div className="learningTopicBullets">
                        <h3>Curriculum checklist</h3>
                        <ul>
                          {coaTopics[activeCoaTopic].map((b) => (
                            <li key={b}>✅ {b}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <label className="learningDoneBig" style={{ marginTop: '16px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(completedCoaTopics[activeCoaTopic])}
                      onChange={() => toggleCoaTopicDone(activeCoaTopic)}
                    />
                    <span>Mark this module as fully complete</span>
                  </label>
                </div>
              ) : (
                <div className="learningDetailPlaceholder">
                  <h2>Select a COA Module</h2>
                  <p>Click any COA study module card on the left to see detailed concepts, visual simulators, and interactive calculation blocks.</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
    )
  }

  if (view === 'test') {
    return (
      <TestCenter
        subject={activeTestSubject}
        userBestScores={testScores}
        onSaveScore={handleSaveTestScore}
        onClose={() => setView('planner')}
        onReviewSyllabus={(subj) => {
          setView('planner')
          handleReviewSyllabus(subj)
        }}
      />
    )
  }




  return (
    <main className="plannerPage">
      <div className="plannerShell">
        <header className="plannerTopBar">
          <button className="plannerSecondaryButton" type="button" onClick={onBack}>
            Back to home
          </button>
          <button className="plannerSecondaryButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="plannerHero">
          <div>
            <p className="plannerEyebrow">Study planner</p>
            <h1>Plan your study work</h1>
            <p>Track assignments, exams, revision sessions, and daily study blocks by priority.</p>
          </div>
          <div className="plannerProgressCard">
            <span>{stats.progress}% complete</span>
            <div className="plannerProgressTrack" role="progressbar" aria-valuenow={stats.progress}>
              <i style={{ width: `${stats.progress}%` }} />
            </div>
          </div>
        </section>

        <section className="plannerStats" aria-label="Study stats">
          <div>
            <strong>{stats.total}</strong>
            <span>Total tasks</span>
          </div>
          <div>
            <strong>{stats.done}</strong>
            <span>Completed</span>
          </div>
          <div>
            <strong>{stats.today}</strong>
            <span>Due today</span>
          </div>
          <div>
            <strong>{stats.overdue}</strong>
            <span>Overdue</span>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Programming basics selection">
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow">Phase 1: Programming Foundation</span>
            <h2>Select Your Foundation Language</h2>
            <p>Pick a programming language to enter a dedicated learning space. Complete structural fundamentals, OOP principles, and Git setup to unlock placement readiness.</p>
            
            <div className="basicsLaunchSelector">
              {languageCards.map((card) => {
                const selected = language === card.name
                return (
                  <button
                    key={card.name}
                    type="button"
                    className="basicsLaunchOption"
                    data-selected={selected}
                    onClick={() => handleChangeLanguage(card.name)}
                  >
                    <strong>{card.icon}</strong>
                    <span>{card.name}</span>
                  </button>
                )
              })}
            </div>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveDetailTopic(null)
                setView('learning')
              }}
            >
              Start Learning {language} Foundations 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Object-Oriented Programming selection" style={{ borderTop: '4px solid #6366f1' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#6366f1' }}>Phase 2: Object-Oriented Programming (OOPs)</span>
            <h2>Select Your OOP Learning Language</h2>
            <p>Pick a programming language to enter a specialized, high-fidelity OOP learning workspace. Master classes, constructors, encapsulation, polymorphism, inheritance, dynamic memory, and SOLID architectures.</p>
            
            <div className="basicsLaunchSelector">
              {languageCards.map((card) => {
                const selected = oopLanguage === card.name
                return (
                  <button
                    key={card.name}
                    type="button"
                    className="basicsLaunchOption"
                    data-selected={selected}
                    onClick={() => handleChangeOopLanguage(card.name)}
                  >
                    <strong>{card.icon}</strong>
                    <span>{card.name}</span>
                  </button>
                )
              })}
            </div>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveOopTopic(null)
                setView('oop')
              }}
              style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}
            >
              Start Learning {oopLanguage} OOPs 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Operating Systems selection" style={{ borderTop: '4px solid #10b981', marginTop: '24px' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#10b981' }}>Phase 3: Operating Systems (OS)</span>
            <h2>Master Core Operating System Concepts</h2>
            <p>Enter the dedicated operating systems workspace. Master processes, context switching, CPU scheduling Gantt charts, mutual exclusion semaphores, deadlock safety states, physical paging, virtual page evictions, and secondary storage tracks.</p>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveOsTopic(null)
                setView('os')
              }}
              style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
            >
              Start Learning Operating Systems (OS) 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Database Management Systems selection" style={{ borderTop: '4px solid #6366f1', marginTop: '24px' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#6366f1' }}>Phase 4: Database Management Systems (DBMS)</span>
            <h2>Master Core DBMS &amp; Querying Architectures</h2>
            <p>Enter the dedicated database management systems workspace. Master 3-schema architectures, key systems constraints, relational algebraic math filters, SQL execution order pipelines, functional dependency normalization keys, and concurrent transaction locking schedules.</p>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveDbmsTopic(null)
                setView('dbms')
              }}
              style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}
            >
              Start Learning DBMS 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Computer Networks selection" style={{ borderTop: '4px solid #0ea5e9', marginTop: '24px' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#0ea5e9' }}>Phase 5: Computer Networks (CN)</span>
            <h2>Master Core Networking &amp; Systems Architectures</h2>
            <p>Enter the dedicated computer networks workspace. Master layered reference stacks, physical signal limits, CRC checksum framing, IP Subnetting host blocks, TCP sliding congestion windows, DNS recursive paths, and RSA key cryptosystems.</p>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveCnTopic(null)
                setView('cn')
              }}
              style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)' }}
            >
              Start Learning Computer Networks 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Computer Organization &amp; Architecture selection" style={{ borderTop: '4px solid #475569', marginTop: '24px' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#475569' }}>Phase 6: Computer Organization &amp; Architecture (COA)</span>
            <h2>Master Core Computer Architecture &amp; Logic Designs</h2>
            <p>Enter the dedicated computer organization &amp; architecture workspace. Master physical datapath, addressing format decoding, ALU Booth registers, cache splits, pipeline RAW hazards, and multi-core MESI coherence configurations.</p>

            <button
              className="basicsEnterButton"
              type="button"
              onClick={() => {
                setActiveCoaTopic(null)
                setView('coa')
              }}
              style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)' }}
            >
              Start Learning Computer Organization (COA) 🚀
            </button>
          </div>
        </section>

        <section className="basicsLaunchCard" aria-label="Placement Test Center selection" style={{ borderTop: '4px solid #10b981', marginTop: '24px', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', color: 'white' }}>
          <div className="basicsLaunchContent">
            <span className="basicsLaunchEyebrow" style={{ color: '#fbbf24' }}>🏆 CS Core Placement Test Center</span>
            <h2 style={{ color: 'white' }}>Evaluate Your Placement Readiness</h2>
            <p style={{ color: '#94a3b8' }}>Test your knowledge under real exam conditions with high-probability placement multiple choice questions. Scores &gt;= 80% indicate Placement Readiness.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '20px', width: '100%' }}>
              {[
                { key: 'Programming', label: 'Programming Foundation' },
                { key: 'OOPs', label: 'Object-Oriented Programming' },
                { key: 'OS', label: 'Operating Systems (OS)' },
                { key: 'DBMS', label: 'Database Systems (DBMS)' },
                { key: 'CN', label: 'Computer Networks (CN)' },
                { key: 'COA', label: 'Computer Organization (COA)' }
              ].map((subj) => {
                const bestScore = testScores[subj.key];
                const isReady = bestScore !== undefined && bestScore >= 4; // 4/5 is 80%
                
                return (
                  <div key={subj.key} style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
                    <div>
                      <h4 style={{ margin: '0', fontSize: '14px', color: '#38bdf8' }}>{subj.label}</h4>
                      <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#94a3b8' }}>
                        Best Score: {bestScore !== undefined ? (
                          <strong style={{ color: isReady ? '#34d399' : '#f59e0b' }}>
                            {bestScore}/5 {isReady ? '(Placement Ready 🚀)' : '(Needs Revision 📚)'}
                          </strong>
                        ) : 'None (Not Attempted)'}
                      </p>
                    </div>
                    <button
                      className="learningBackButton"
                      type="button"
                      onClick={() => {
                        setActiveTestSubject(subj.key)
                        setView('test')
                      }}
                      style={{ 
                        margin: '0', 
                        width: '100%', 
                        padding: '8px', 
                        fontSize: '12px',
                        background: '#fbbf24', 
                        color: '#1e293b', 
                        fontWeight: 'bold',
                        borderColor: '#fbbf24',
                        cursor: 'pointer'
                      }}
                    >
                      Start Assessment ➜
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </section>





        <section className="plannerWorkspace">
          <div className="plannerListHeader">
            <div>
              <h2>Tasks</h2>
              <p>Add subjects, deadlines, and study notes.</p>
            </div>
            <div className="plannerActions">
              <button className="plannerSecondaryButton" type="button" onClick={addTask}>
                Add task
              </button>
              <button className="plannerPrimaryButton" type="button" onClick={savePlanner}>
                Save planner
              </button>
            </div>
          </div>

          {message ? <div className="plannerMessage">{message}</div> : null}

          <div className="plannerTaskGrid">
            {tasks.map((task, index) => (
              <article className="plannerTaskCard" data-status={getDateStatus(task)} key={task.id}>
                <div className="plannerTaskTop">
                  <strong>Task {index + 1}</strong>
                  <label className="plannerDone">
                    <input type="checkbox" checked={task.done} onChange={(event) => updateTask(task.id, 'done', event.target.checked)} />
                    Done
                  </label>
                </div>

                <label className="plannerField">
                  <span>Subject</span>
                  <input type="text" value={task.subject} onChange={(event) => updateTask(task.id, 'subject', event.target.value)} placeholder="Mathematics" />
                </label>

                <label className="plannerField">
                  <span>Task title</span>
                  <input type="text" value={task.title} onChange={(event) => updateTask(task.id, 'title', event.target.value)} placeholder="Revise integration formulas" />
                </label>

                <div className="plannerInlineFields">
                  <label className="plannerField">
                    <span>Type</span>
                    <select value={task.type} onChange={(event) => updateTask(task.id, 'type', event.target.value)}>
                      <option>Study</option>
                      <option>Assignment</option>
                      <option>Exam</option>
                      <option>Revision</option>
                      <option>Project</option>
                    </select>
                  </label>

                  <label className="plannerField">
                    <span>Priority</span>
                    <select value={task.priority} onChange={(event) => updateTask(task.id, 'priority', event.target.value)}>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </label>
                </div>

                <div className="plannerInlineFields">
                  <label className="plannerField">
                    <span>Due date</span>
                    <input type="date" value={task.dueDate} onChange={(event) => updateTask(task.id, 'dueDate', event.target.value)} />
                  </label>

                  <label className="plannerField">
                    <span>Minutes</span>
                    <input
                      type="number"
                      min="5"
                      step="5"
                      value={task.duration}
                      onChange={(event) => updateTask(task.id, 'duration', event.target.value)}
                    />
                  </label>
                </div>

                <label className="plannerField">
                  <span>Notes</span>
                  <textarea value={task.notes} onChange={(event) => updateTask(task.id, 'notes', event.target.value)} placeholder="Important chapters, resources, or reminders." rows="3" />
                </label>

                <button className="plannerRemoveButton" type="button" onClick={() => removeTask(task.id)}>
                  Remove task
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
