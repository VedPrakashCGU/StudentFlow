import React, { useState, useEffect, useRef } from 'react';

// Question Bank: 10 placement questions per subject = 60 total static questions.
const STATIC_QUESTIONS = {
  'Programming': [
    {
      id: 'p1',
      question: 'What is the output of the following recursive function if called with printNos(3)?\n\nvoid printNos(int n) {\n  if (n <= 0) return;\n  printNos(n - 1);\n  printf("%d ", n);\n}',
      options: ['3 2 1', '1 2 3', '3 2 1 0', '0 1 2 3'],
      correctIndex: 1,
      explanation: 'In this recursive function, the print statement printNos(n - 1) is executed BEFORE the printf statement. This is called Head Recursion. Therefore, the print statements are pushed onto the activation stack until the base case n <= 0 is hit. Upon stack unwinding (backtracking), print statements execute in reverse order of invocation, resulting in "1 2 3".'
    },
    {
      id: 'p2',
      question: 'Which of the following describes a Closure in JavaScript?',
      options: [
        'A function having access to its own local variables only.',
        'A combination of a function bundled together with references to its surrounding state (lexical environment).',
        'A block of code executing synchronously after all asynchronous promises settle.',
        'A design pattern that completely blocks variable mutation inside subclass methods.'
      ],
      correctIndex: 1,
      explanation: 'A closure is a feature in JavaScript where an inner function retains access to variables of its outer (enclosing) scope even after the outer function has finished executing. This lexical binding allows functions to maintain state across invocations.'
    },
    {
      id: 'p3',
      question: 'In C/C++, where are local variables that are declared inside a standard function body stored in memory?',
      options: ['Heap memory segment', 'Data memory segment', 'Stack memory segment', 'Code/Text segment'],
      correctIndex: 2,
      explanation: 'Local variables declared inside function blocks are active only during function execution. They are stored inside stack frames (Stack segment). When the function returns, its stack frame is popped off and the memory is reclaimed automatically. Dynamic memory allocations (using new/malloc) reside in the Heap segment.'
    },
    {
      id: 'p4',
      question: 'What is the worst-case time complexity of searching a target element inside a sorted array of size N using Binary Search?',
      options: ['O(N)', 'O(N log N)', 'O(log N)', 'O(1)'],
      correctIndex: 2,
      explanation: 'Binary Search halves the search space at each iteration. The recurrence relation is T(N) = T(N/2) + O(1). Solving this using the Master Theorem yields a time complexity of O(log N) in both average and worst cases.'
    },
    {
      id: 'p5',
      question: 'Which operator in C/C++ is used to get the direct physical memory address of a variable?',
      options: ['* operator', '& operator', '-> operator', '. operator'],
      correctIndex: 1,
      explanation: 'The ampersand (&) operator is the Address-of operator in C/C++. It extracts the memory address where the variable is stored. The asterisk (*) is the dereference operator used to access the value at a pointer address.'
    },
    {
      id: 'p6',
      question: 'What is the space complexity of a recursive binary search implementation over a sorted array of size N in the worst case?',
      options: ['O(1)', 'O(N)', 'O(log N)', 'O(N log N)'],
      correctIndex: 2,
      explanation: 'Each recursive call in binary search allocates a stack frame. Since binary search has a maximum depth of log2(N) recursive steps, the worst-case recursion stack size (space complexity) is O(log N). An iterative implementation would be O(1) space.'
    },
    {
      id: 'p7',
      question: 'What is the outcome of attempting to deallocate heap memory using the free() function on a pointer that has already been deallocated?',
      options: [
        'Memory leak occurs.',
        'Triggering a Double Free compiler warning / runtime crash.',
        'Automatic garbage collection triggers to resolve references.',
        'The operation is ignored silently.'
      ],
      correctIndex: 1,
      explanation: 'Freeing the same pointer twice without reallocating it triggers a Double Free vulnerability or crash. It corrupts the memory allocator data structures, creating serious security hazards and memory leaks.'
    },
    {
      id: 'p8',
      question: 'What is the functionality of the "volatile" keyword in C/C++ variable declarations?',
      options: [
        'It forces the compiler to store the variable inside physical CPU registers.',
        'It tells the compiler that the variable value can change unexpectedly outside of program control, preventing register optimization.',
        'It locks the variable, making it completely thread-safe.',
        'It ensures that memory leaks are automatically cleaned up.'
      ],
      correctIndex: 1,
      explanation: 'The volatile keyword tells the compiler to reload the variable\'s value from RAM every single time it is accessed, rather than caching it inside registers. This is crucial for hardware driver registers or shared memory values modified by separate threads.'
    },
    {
      id: 'p9',
      question: 'Which of the following is true about static variables declared inside a C++ function?',
      options: [
        'They are re-initialized to default values every time the function is called.',
        'They are stored on the Stack frame and destroyed when the function returns.',
        'They are initialized only once and retain their values across multiple function calls.',
        'They must be declared as virtual pointers.'
      ],
      correctIndex: 2,
      explanation: 'Static local variables inside functions are initialized exactly once when execution first passes through their declaration. They persist in the Data Segment for the entire duration of the program, retaining their states across invocations.'
    },
    {
      id: 'p10',
      question: 'What does a "dangling pointer" reference in systems programming languages?',
      options: [
        'A pointer containing a NULL or empty target address.',
        'A pointer that points to a memory location that has already been freed or deallocated.',
        'A pointer that hasn\'t been initialized to any specific type.',
        'A pointer pointing to a read-only code segment.'
      ],
      correctIndex: 1,
      explanation: 'A dangling pointer arises when memory is deallocated without clearing the reference. The pointer still holds the physical address of the freed memory. Dereferencing it yields unpredictable behavior or segmentation faults.'
    }
  ],
  'OOPs': [
    {
      id: 'o1',
      question: 'Which keyword must be used in a C++ base class function to enable runtime (dynamic dispatch) polymorphism in derived subclasses?',
      options: ['static', 'friend', 'virtual', 'override'],
      correctIndex: 2,
      explanation: 'Declaring a base class member function as virtual alerts the compiler to perform dynamic binding. The compiler creates a Virtual Table (VTABLE) to look up the correct subclass function address at runtime based on the actual object type, rather than the pointer type.'
    },
    {
      id: 'o2',
      question: 'How is the Multiple Inheritance "Diamond Problem" resolved in C++ to avoid duplicate base class subobject allocation?',
      options: [
        'By using static friend methods inside intermediate derived classes.',
        'By using virtual inheritance (declaring class Intermediate : virtual public Base).',
        'By overriding all virtual base destructors as private members.',
        'Multiple inheritance is not permitted under any circumstances in C++.'
      ],
      correctIndex: 1,
      explanation: 'In the Diamond Problem, a subclass D inherits from B and C, which both inherit from A, causing D to receive two duplicate copies of A. Declaring B and C to inherit virtually from A ensures D receives only a single shared instance of A, resolving address ambiguity.'
    },
    {
      id: 'o3',
      question: 'When an object of a derived class is deleted, in what sequence are the base and derived class destructors executed?',
      options: [
        'Derived class destructor executes first, followed by the Base class destructor.',
        'Base class destructor executes first, followed by the Derived class destructor.',
        'They are executed concurrently using parallel thread registers.',
        'Only the derived destructor executes; the base destructor must be called manually.'
      ],
      correctIndex: 0,
      explanation: 'Destructors are executed in the exact REVERSE order of constructors. During subclass destruction, the Derived class destructor executes first to clean up its local attributes, followed by the Base class destructor.'
    },
    {
      id: 'o4',
      question: 'What is the Liskov Substitution Principle (the "L" in SOLID design guidelines)?',
      options: [
        'Classes must be open for extension but closed for modification.',
        'Objects of a superclass should be replaceable with objects of its subclasses without affecting the correctness of the program.',
        'No client should be forced to depend on methods it does not use.',
        'Every class must have a single unique responsibility or reason to change.'
      ],
      correctIndex: 1,
      explanation: 'The Liskov Substitution Principle (LSP) states that subclasses must behave consistently with their parent class. You must be able to replace instances of a base class with subclass instances without breaking program logic or causing unexpected runtime exceptions.'
    },
    {
      id: 'o5',
      question: 'Which access modifier restricts access to class members to only the declaring class itself and any subclasses inheriting from it?',
      options: ['private', 'protected', 'public', 'internal'],
      correctIndex: 1,
      explanation: 'The protected access specifier hides members from external client objects (similar to private) but allows derived child subclasses to access and inherit them. The private specifier blocks access even for child subclasses.'
    },
    {
      id: 'o6',
      question: 'What is the primary role of a "Copy Constructor" in Object-Oriented C++?',
      options: [
        'To duplicate code blocks during compilation processes.',
        'To initialize a newly declared object using the values of an existing object of the same class.',
        'To copy local function variables into class static variables.',
        'To allocate memory dynamic heaps for object arrays.'
      ],
      correctIndex: 1,
      explanation: 'A copy constructor is a special constructor that instantiates a new object as a carbon copy of an existing object. Syntax: ClassName(const ClassName &source). If not defined, the compiler supplies a default shallow memberwise copy constructor.'
    },
    {
      id: 'o7',
      question: 'What is the core difference between a "Shallow Copy" and a "Deep Copy" of an object?',
      options: [
        'Shallow copies allocate double heap memory ranges.',
        'Shallow copy duplicates member variables exactly, copying pointers directly; Deep copy allocates new memory blocks for dynamic data and copies values.',
        'Deep copy only supports static classes, whereas shallow copy works on virtual objects.',
        'There is no distinction; they are compile-time synonym terms.'
      ],
      correctIndex: 1,
      explanation: 'A shallow copy copies pointer addresses, causing both objects to share the same dynamic memory addresses. A deep copy allocates fresh heap blocks and copies the actual values, ensuring modification to one copy does not affect the other.'
    },
    {
      id: 'o8',
      question: 'Which SOLID principle states that "Software components should be open for extension, but closed for modification"?',
      options: ['Single Responsibility Principle', 'Open/Closed Principle', 'Liskov Substitution', 'Dependency Inversion'],
      correctIndex: 1,
      explanation: 'The Open/Closed Principle (OCP) indicates that you should design components to allow new behaviors to be added (extension) without altering the existing, verified source code (modification), typically achieved via inheritance and abstraction.'
    },
    {
      id: 'o9',
      question: 'Why are base class destructors declared as "virtual" in polymorphically derived inheritance trees?',
      options: [
        'To speed up subclass memory compilation.',
        'To ensure that derived subclass destructors are executed when a derived object is deleted through a base class pointer.',
        'To make destructors accessible to public client calls.',
        'To allocate structural virtual registers.'
      ],
      correctIndex: 1,
      explanation: 'If a derived class object is deleted using a base class pointer and the base class destructor is NOT virtual, the compiler performs static binding and calls only the base class destructor, leading to memory leaks of derived-class resources.'
    },
    {
      id: 'o10',
      question: 'What does "Abstraction" refer to in object-oriented system engineering?',
      options: [
        'Hiding the internal implementation details of an object and exposing only standard interface boundaries.',
        'Restricting variables access using double underscores.',
        'Inheriting functions from multiple base classes simultaneously.',
        'Converting structural source code into binary assembly words.'
      ],
      correctIndex: 0,
      explanation: 'Abstraction is the design paradigm of hiding back-end mechanical complexity and exposing only necessary operations (like an API). It reduces system complexity and increases modularity.'
    }
  ],
  'OS': [
    {
      id: 's1',
      question: 'Which of the following is NOT one of the four Coffman conditions necessary for a system deadlock to occur?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption allowed', 'Circular Wait'],
      correctIndex: 2,
      explanation: 'The four Coffman conditions are: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption (meaning resources cannot be forcibly seized), and (4) Circular Wait. Preemption being allowed actually PREVENTS deadlocks.'
    },
    {
      id: 's2',
      question: 'What is Thrashing in virtual memory operating systems?',
      options: [
        'A crash caused by disk hardware physical read-head failures.',
        'A condition where the CPU spends more time swapping pages in/out of secondary disk storage than executing actual processes.',
        'The process of compressing heap registers to resolve memory leaks.',
        'Running dynamic thread allocations without declaring critical Mutex locks.'
      ],
      correctIndex: 1,
      explanation: 'Thrashing occurs when a process has insufficient physical memory page frames allocated. It triggers continuous page faults, forcing the OS to spend all its execution cycles swapping pages between RAM and disk, reducing overall system throughput to near zero.'
    },
    {
      id: 's3',
      question: 'Which CPU scheduling algorithm is mathematically optimal, yielding the absolute minimum average waiting time for a set of stationary processes?',
      options: ['Round Robin (RR)', 'First Come First Served (FCFS)', 'Shortest Job First (SJF)', 'Priority Scheduling'],
      correctIndex: 2,
      explanation: 'Shortest Job First (SJF) is mathematically optimal because scheduling the shortest process first minimizes the waiting time for all subsequent processes in the queue, yielding the lowest possible average waiting time.'
    },
    {
      id: 's4',
      question: 'What is the primary difference between a Mutex and a Counting Semaphore?',
      options: [
        'Semaphores have ownership models; Mutexes can be released by any thread.',
        'Mutexes are locking mechanisms with ownership; Counting Semaphores are signaling variables with counter values.',
        'Mutexes only support multi-threaded processes; Semaphores are for single threads.',
        'Mutexes are physical hardware gates; Semaphores are pure compiler variables.'
      ],
      correctIndex: 1,
      explanation: 'A Mutex is a locking mechanism designed to serialize access to a shared resource. The thread that acquires the Mutex owns it and must release it. A Semaphore is a signaling variable that allows multiple threads to access resource slots concurrently based on its counter value, and has no ownership model.'
    },
    {
      id: 's5',
      question: 'Which disk scheduling algorithm behaves like an Elevator, sweeping back and forth across tracks to service requests in one direction before reversing?',
      options: ['FCFS', 'SSTF (Shortest Seek Time First)', 'SCAN', 'C-LOOK'],
      correctIndex: 2,
      explanation: 'The SCAN algorithm is also known as the Elevator Algorithm. The disk arm starts at one end of the disk and moves toward the other, servicing requests along the way, until it reaches the last track, where it reverses direction and repeats the sweep.'
    },
    {
      id: 's6',
      question: 'What does the "Translation Lookaside Buffer" (TLB) do inside memory management units?',
      options: [
        'To coordinate dynamic heap variables.',
        'A high-speed cache of page table entries designed to reduce logical-to-physical address translation delays.',
        'To resolve deadlocks in counting processes.',
        'To hold disk schedules waiting queues.'
      ],
      correctIndex: 1,
      explanation: 'The TLB is a dedicated associative cache register. Instead of accessing physical RAM twice for every instruction (once to query page tables and once to load bytes), the CPU checks the TLB first. A TLB hit resolves the frame address in a fraction of a cycle.'
    },
    {
      id: 's7',
      question: 'What is the "Critical Section" in multi-process synchronization?',
      options: [
        'The main function entry frame.',
        'A code segment where processes access and modify shared resources that must not be accessed by more than one thread concurrently.',
        'The memory code block containing physical device drivers.',
        'The deadlock state where all CPU threads halt.'
      ],
      correctIndex: 1,
      explanation: 'The critical section contains code that accesses shared objects (like buffers or tables). If multiple threads write to it concurrently, race conditions will arise, leading to data corruption. Access must be managed via Mutex locks.'
    },
    {
      id: 's8',
      question: 'What is a "System Call" inside standard computing operating systems?',
      options: [
        'An interrupt generated by disk controllers.',
        'The programmatic interface where user-level application code requests operations directly from the protected OS Kernel.',
        'A network function calling external APIs.',
        'A hardware register reset sequence.'
      ],
      correctIndex: 1,
      explanation: 'System Calls (like fork, read, or write) serve as the bridge between user applications and the privileged kernel mode. The CPU triggers a trap instruction, shifting execution authority to OS kernel handlers.'
    },
    {
      id: 's9',
      question: 'What represents the primary benefit of a "Microkernel" OS architecture compared to a Monolithic system?',
      options: [
        'Vastly increased speed of execution due to minimized context switches.',
        'Enhanced stability and security by running most OS services (like file systems and drivers) in user space as servers.',
        'Direct hardware register access without system calls.',
        'Lower disk storage size limits.'
      ],
      correctIndex: 1,
      explanation: 'In a microkernel (like Minix), only minimal, critical services (like IPC and scheduling) run in the kernel space. If a file system server crashes, it doesn\'t crash the entire machine, as it would in monolithic setups (like Linux), boosting modularity and reliability.'
    },
    {
      id: 's10',
      question: 'What represents the Banker\'s Algorithm principal function in OS structures?',
      options: [
        'To optimize CPU wait cycles.',
        'To calculate disk track seek times.',
        'To dynamically detect and avoid deadlock states by evaluating safety matrices before resource allocation.',
        'To synchronize counting processes.'
      ],
      correctIndex: 2,
      explanation: 'The Banker\'s Algorithm is a deadlock avoidance method. Whenever a process requests resources, the OS evaluates if allocating them leaves the system in a "Safe State" (where there is some sequence allowing all processes to complete). If unsafe, the request is deferred.'
    }
  ],
  'DBMS': [
    {
      id: 'd1',
      question: 'A relational schema is in Third Normal Form (3NF) if, for every non-trivial functional dependency X ➜ Y, which of the following holds true?',
      options: [
        'X must be a candidate key, or Y must be a prime attribute.',
        'X must be a prime attribute, and Y must be a primary key.',
        'Y must be a foreign key pointing to a composite superkey.',
        'There must be no partial dependencies of any kind.'
      ],
      correctIndex: 0,
      explanation: 'By mathematical definition, a relation is in 3NF if, for every non-trivial functional dependency X ➜ Y, either X is a superkey (which ensures BCNF compliance) or Y is a prime attribute (part of some candidate key), allowing transitive dependencies on prime attributes.'
    },
    {
      id: 'd2',
      question: 'Which relational algebra operation acts as a horizontal filter, selecting specific rows from a relation based on a logical predicate?',
      options: ['Projection (π)', 'Selection (σ)', 'Cartesian Product (x)', 'Natural Join (⋈)'],
      correctIndex: 1,
      explanation: 'The Selection operator (sigma, σ) acts as a horizontal filter, extracting rows that satisfy a logical condition. The Projection operator (pi, π) acts as a vertical filter, selecting specific columns and eliminating duplicate rows.'
    },
    {
      id: 'd3',
      question: 'Which ACID property of transaction management guarantees that committed updates will never be lost, even in the event of a total system crash or power failure?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      correctIndex: 3,
      explanation: 'Durability ensures that once a transaction commits, its changes are written to non-volatile storage (like disk logs), making them permanent and resilient to subsequent system crashes or power failures.'
    },
    {
      id: 'd4',
      question: 'What is a major limitation of the basic Two-Phase Locking (2PL) protocol in database concurrency controls?',
      options: [
        'It does not guarantee conflict serializability.',
        'It cannot prevent deadlocks, meaning transaction cycles can still lock up.',
        'It requires dedicated hardware locks, slowing down memory pipelines.',
        'It restricts database reads to single-user accesses.'
      ],
      correctIndex: 1,
      explanation: 'While basic 2PL guarantees conflict serializability, it does NOT prevent deadlocks. Transactions can still enter cyclic wait states during lock acquisitions. Protocols like Strict 2PL or deadlock detection algorithms are required to mitigate this.'
    },
    {
      id: 'd5',
      question: 'Why are B+ Trees preferred over standard B-Trees for physical database indexing?',
      options: [
        'B+ Trees store actual data pointers in all nodes, maximizing index lookups.',
        'B+ Trees store all actual record data exclusively in leaf nodes linked sequentially, optimizing range queries and sequential scans.',
        'B+ Trees use half the memory space of B-Trees due to single-child constraints.',
        'B+ Trees are binary search structures, yielding faster logarithmic times.'
      ],
      correctIndex: 1,
      explanation: 'In B+ Trees, non-leaf internal nodes contain only routing keys (no data pointers), allowing higher fan-out. All actual record data pointers are stored in the leaf nodes, which are linked together in a doubly linked list. This allows sequential range queries to be executed by simply traversing the leaf layer, rather than performing costly tree traversals.'
    },
    {
      id: 'd6',
      question: 'Which Normal Form completely eliminates all transitive dependencies on non-prime attributes?',
      options: ['1NF', '2NF', '3NF', 'BCNF'],
      correctIndex: 2,
      explanation: '3NF ensures that no non-prime attribute is transitively dependent on any candidate key. If any dependency X ➜ Y exists, X must be a superkey or Y must be a prime attribute, completely removing transitive dependencies among non-prime fields.'
    },
    {
      id: 'd7',
      question: 'In a transaction schedule, what represents a "Dirty Read" conflict?',
      options: [
        'Reading standard index keys.',
        'A transaction reads data that has been modified by another concurrent transaction that has not yet committed.',
        'Reading multiple table values concurrently.',
        'Writing values that duplicate primary keys.'
      ],
      correctIndex: 1,
      explanation: 'A dirty read occurs when Transaction T1 updates a row, T2 reads the row, and T1 aborts/rolls back. The values T2 read are stale/fictional, invalidating T2\'s computations.'
    },
    {
      id: 'd8',
      question: 'What represents the primary benefit of declaring a relation as a "Foreign Key"?',
      options: [
        'Enforcing Referential Integrity constraints between tables.',
        'Speeding up data selection pipelines.',
        'Automatically normalizing tables to BCNF.',
        'Encapsulating columns into private registers.'
      ],
      correctIndex: 0,
      explanation: 'A Foreign Key points to a primary key in another table. It enforces referential integrity: the system rejects insertions of invalid keys and blocks deletions of rows that are still referenced by foreign fields.'
    },
    {
      id: 'd9',
      question: 'Which SQL operator is used to filter records in a grouping query, applying checks AFTER aggregate calculations are computed?',
      options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
      correctIndex: 1,
      explanation: 'The WHERE clause filters individual rows BEFORE they are grouped. The HAVING clause applies checks and filters groups AFTER aggregate functions (like COUNT, SUM) are computed via GROUP BY.'
    },
    {
      id: 'd10',
      question: 'What represents the functionality of a "Candidate Key" inside database schemas?',
      options: [
        'Any key that points to secondary indices.',
        'A minimal superkey—a minimal set of attributes that uniquely identifies every tuple in the relation.',
        'Any composite key containing primary attributes.',
        'A key pointing to external tables.'
      ],
      correctIndex: 1,
      explanation: 'A candidate key is a minimal set of attributes uniquely identifying rows. The primary key is chosen from the candidate keys pool, while the rest are called alternate keys.'
    }
  ],
  'CN': [
    {
      id: 'n1',
      question: 'For an assigned classless IP block 192.168.1.0/26, how many usable host IP addresses can be configured for networking endpoints?',
      options: ['64', '62', '32', '30'],
      correctIndex: 1,
      explanation: 'A /26 prefix allocates 32 - 26 = 6 bits for hosts. Total possible IP configurations is 2^6 = 64. However, we must subtract 2 addresses: one for the Network ID (first address) and one for the Broadcast ID (last address). This leaves 62 usable host IPs.'
    },
    {
      id: 'n2',
      question: 'What are the three TCP segments transmitted during a standard TCP connection establishment handshake?',
      options: ['SYN ➜ SYN-ACK ➜ ACK', 'SYN ➜ ACK ➜ FIN', 'PING ➜ PONG ➜ CONNECT', 'SYN ➜ DATA ➜ ACK'],
      correctIndex: 0,
      explanation: 'The TCP 3-Way Handshake is SYN (Synchronize from client), followed by SYN-ACK (Synchronize-Acknowledge from server), and finally ACK (Acknowledge from client). Once complete, a secure, reliable socket connection is established.'
    },
    {
      id: 'n3',
      question: 'At which layer of the standard OSI 7-layer reference model does a hardware Layer-2 Switch operate to forward frames?',
      options: ['Physical Layer (Layer 1)', 'Data Link Layer (Layer 2)', 'Network Layer (Layer 3)', 'Transport Layer (Layer 4)'],
      correctIndex: 1,
      explanation: 'A Layer-2 Switch operates at the Data Link Layer (Layer 2). It reads the MAC (Media Access Control) address header from incoming frames and uses its CAM table to switch frames to the target port. Routers operate at Layer 3 (Network Layer) using IP addresses.'
    },
    {
      id: 'n4',
      question: 'Which routing protocol is an Exterior Gateway Protocol (EGP) used to exchange routing paths between autonomous systems across the global Internet?',
      options: ['OSPF (Open Shortest Path First)', 'RIP (Routing Information Protocol)', 'BGP (Border Gateway Protocol)', 'EIGRP'],
      correctIndex: 2,
      explanation: 'Border Gateway Protocol (BGP) is the core Exterior Gateway Protocol of the Internet. It path-vectors packets between different Autonomous Systems (AS). RIP and OSPF are Interior Gateway Protocols (IGPs) operating within individual network scopes.'
    },
    {
      id: 'n5',
      question: 'Which mathematical trapdoor function forms the core security foundation of the RSA asymmetric cryptosystem?',
      options: [
        'Finding the discrete logarithm of modular arithmetic matrices.',
        'The extreme computational difficulty of factorizing the product of two large prime numbers.',
        'Computing the bitwise SHA-256 hash of cyclic blocks.',
        'Solving polynomial equations over infinite Galois fields.'
      ],
      correctIndex: 1,
      explanation: 'RSA security is based on the prime factorization problem. While multiplying two large prime numbers to get a product is computationally trivial, reversing the process—finding the prime factors of a massive composite number—is computationally infeasible within realistic timeframes without the private key.'
    },
    {
      id: 'n6',
      question: 'What is the primary role of the Address Resolution Protocol (ARP)?',
      options: [
        'To resolve hostnames to IP addresses.',
        'To resolve a known IP address to its corresponding physical MAC hardware address.',
        'To dynamic allocate IP subnet shields.',
        'To secure routing sockets.'
      ],
      correctIndex: 1,
      explanation: 'ARP operates at the boundary of Layer 2 and Layer 3. When a host wants to send data to an IP on its local network, it broadcasts an ARP request. The target host replies with its physical MAC address, allowing frame encapsulation.'
    },
    {
      id: 'n7',
      question: 'Which UDP port is reserved for the Domain Name System (DNS) query resolutions?',
      options: ['80', '443', '53', '22'],
      correctIndex: 2,
      explanation: 'DNS queries operate primarily over port 53 using the lightweight, low-overhead UDP protocol. Ports 80 and 443 are for HTTP/HTTPS, and port 22 is for secure shell (SSH).'
    },
    {
      id: 'n8',
      question: 'Which TCP Congestion Control phase dictates that the Congestion Window (cwnd) size grow exponentially at every round-trip time?',
      options: ['Congestion Avoidance', 'Slow Start', 'Fast Recovery', 'Timeout Reset'],
      correctIndex: 1,
      explanation: 'During the Slow Start phase, the cwnd size grows exponentially (doubling every round-trip time where ACKs are received) until it reaches the Slow Start Threshold (ssthresh), where it transitions to linear Congestion Avoidance.'
    },
    {
      id: 'n9',
      question: 'What is the minimum Hamming Distance needed between valid codewords to detect up to "d" independent single-bit errors?',
      options: ['d', 'd + 1', '2d', '2d + 1'],
      correctIndex: 1,
      explanation: 'To detect up to d errors, a code must have a minimum Hamming Distance of d + 1. If a codeword undergoes up to d bit corruptions, it cannot match any other valid codeword. To *correct* d errors, the distance must be 2d + 1.'
    },
    {
      id: 'n10',
      question: 'What is the primary reason the standard IPv6 address length was expanded to 128 bits?',
      options: [
        'To speed up router bitwise masking checks.',
        'To resolve global IPv4 address exhaustion, offering an virtually infinite number of unique IP registers.',
        'To accommodate secure SSL cryptographic handshakes.',
        'To standardize LAN network speeds.'
      ],
      correctIndex: 1,
      explanation: 'IPv4 addresses are 32-bit (about 4.3 billion addresses), which has run out globally. IPv6 uses 128-bit addresses (2^128, or ~3.4 x 10^38 unique addresses), resolving address exhaustion for the foreseeable future.'
    }
  ],
  'COA': [
    {
      id: 'c1',
      question: 'What is the 8-bit 2\'s complement binary representation of the decimal integer -5?',
      options: ['11111011', '10000101', '11111010', '00000101'],
      correctIndex: 0,
      explanation: 'To find the 2\'s complement of -5: (1) Find 8-bit binary of +5: 00000101. (2) Invert all bits (1\'s complement): 11111010. (3) Add 1: 11111011. This representation enables simple addition hardware inside the ALU.'
    },
    {
      id: 'c2',
      question: 'In a 5-stage CPU pipeline, if an instruction requires an operand from a register that is yet to be written back by a previous instruction, which hazard is triggered?',
      options: ['Structural Hazard', 'Data Hazard (RAW)', 'Control Hazard', 'Data Hazard (WAR)'],
      correctIndex: 1,
      explanation: 'This triggers a RAW (Read After Write) Data Hazard. The subsequent instruction attempts to read the register value before the previous instruction has committed its write in the WB stage. This requires stalling cycles or operand forwarding/bypassing.'
    },
    {
      id: 'c3',
      question: 'In a physical Direct-Mapped cache organization, which bitfields of a memory address are used by the cache controller to select the specific cache line?',
      options: ['Tag and Word Offset bits', 'Index bits only', 'Tag bits only', 'Set Index and Offset bits'],
      correctIndex: 1,
      explanation: 'In Direct Mapping, each physical RAM block maps to exactly one cache line. The cache controller extracts the Index bits from the memory address to identify which cache line slot to check. The Tag bits are then compared to verify a cache hit.'
    },
    {
      id: 'c4',
      question: 'Which microprogramming architecture uses completely unencoded control words, where each bit directly maps to and triggers a single hardware control line?',
      options: [
        'Horizontal Microprogramming',
        'Vertical Microprogramming',
        'Direct Hardwired microprogramming',
        'Static Pipeline microprogramming'
      ],
      correctIndex: 0,
      explanation: 'Horizontal Microprogramming uses wide control words where each bit represents a single control signal. No decoding logic is needed, maximizing execution speeds. Vertical Microprogramming encodes signals into narrower fields, requiring decoders but reducing memory costs.'
    },
    {
      id: 'c5',
      question: 'In the MESI snoopy-bus cache coherence protocol, what does the Exclusive (E) state represent?',
      options: [
        'The cache line is modified (dirty) and present in only one private L1 cache.',
        'The cache line is clean (matches RAM) and present in only one private L1 cache.',
        'The cache line is present in multiple caches and matches main RAM.',
        'The cache line contains stale, unusable data and triggers a cache miss.'
      ],
      correctIndex: 1,
      explanation: 'The Exclusive (E) state means the cache block is clean (matches main memory RAM) and is present ONLY in the current private cache. If the local processor writes to it, it can transition directly to the Modified (M) state without broadcasting invalidation signals on the bus.'
    },
    {
      id: 'c6',
      question: 'What is the principal computational bottleneck of a standard Hardwired Control Unit compared to a Microprogrammed one?',
      options: [
        'Slow speeds of gate transfers.',
        'Extremely rigid design—modifying instruction sets requires physically redesigning and rewiring logic gates.',
        'High control storage cost parameters.',
        'Inability to handle pipeline hazards.'
      ],
      correctIndex: 1,
      explanation: 'Hardwired Control Units utilize physical combinational circuits and decoders, making them incredibly fast. However, because they are hard-wired in silicon, modifying instruction specifications is extremely costly, unlike microprogrammed units that store sequences in ROM.'
    },
    {
      id: 'c7',
      question: 'What does a "dirty bit" signify inside cache controller directories?',
      options: [
        'The block contains duplicate data.',
        'The cache line has been modified locally by the CPU and differs from the copy stored in main RAM.',
        'The index splits have overflowed.',
        'The block is invalid and must be evicted.'
      ],
      correctIndex: 1,
      explanation: 'Under a Write-Back cache policy, changes are written to L1 cache lines first. If modified, the dirty bit is flagged `1`. Upon block eviction, if dirty is `1`, the controller writes the block back to main RAM first to prevent data loss.'
    },
    {
      id: 'c8',
      question: 'In computer architectures, what represents the primary role of "Instruction-Level Parallelism" (ILP)?',
      options: [
        'Running separate programs on different cores.',
        'Overlapping instruction execution phases (like pipelining) to execute multiple instructions concurrently.',
        'Converting complex codes into simple variables.',
        'Doubling main memory bus widths.'
      ],
      correctIndex: 1,
      explanation: 'ILP focuses on executing multiple instructions within a single program cycle using pipelines, multiple instruction issue, or out-of-order execution, maximizing processor throughput.'
    },
    {
      id: 'c9',
      question: 'What does Flynn\'s "SIMD" classification stand for in processor taxonomy grids?',
      options: [
        'Single Instruction Multiple Data',
        'Shared Index Memory Division',
        'State Integration Machine Design',
        'Static Instruction Mode Division'
      ],
      correctIndex: 0,
      explanation: 'SIMD stands for Single Instruction Multiple Data. It represents architectures (like modern GPU shaders or vector execution registers SSE/AVX) where a single command is applied concurrently across a large data stream.'
    },
    {
      id: 'c10',
      question: 'What is the speedup factor of an ideal K-stage instruction pipeline executing N instructions compared to an unpipelined CPU, as N approaches infinity?',
      options: ['k / N', 'k', '1', 'N * k'],
      correctIndex: 1,
      explanation: 'In a pipelined CPU, once the pipeline is full, one instruction finishes every clock cycle. An unpipelined CPU takes k cycles per instruction. Thus, the theoretical speedup factor for a large number of instructions approaches the number of pipeline stages k.'
    }
  ]
};

// Algorithmic Placements Generator Engine: Generates randomized questions procedurally!
// Provides virtually infinite questions, easily covering the "50 to 80" goal.
const generateDynamicQuestion = (subject) => {
  const seed = Math.floor(Math.random() * 10000);
  
  if (subject === 'Programming') {
    const val = (seed % 4) + 3; // 3 to 6
    const base = val * 2;
    return {
      id: `dyn_p_${seed}`,
      question: `[Dynamic Practice] What is the exact mathematical return value of the following recursive function if called with recur(${val})?\n\nint recur(int n) {\n  if (n <= 1) return 1;\n  return n + recur(n - 1);\n}`,
      options: [
        `${(val * (val + 1)) / 2}`,
        `${(val * (val + 1)) / 2 + 1}`,
        `${val * 2}`,
        `${(val - 1) * 2}`
      ],
      correctIndex: 0,
      explanation: `This recursive function calculates the sum of natural numbers from 1 up to n. For n = ${val}, it returns ${val} + recur(${val - 1}) + ... + 1. The formula for the sum of the first N natural numbers is (N * (N + 1)) / 2. For ${val}, it is (${val} * ${val + 1}) / 2 = ${(val * (val + 1)) / 2}.`
    };
  }
  
  if (subject === 'OOPs') {
    const className1 = ['Manager', 'Developer', 'Engineer', 'Architect'][seed % 4];
    const className2 = ['Employee', 'Staff', 'Person', 'User'][(seed + 1) % 4];
    return {
      id: `dyn_o_${seed}`,
      question: `[Dynamic Practice] If Class ${className1} is publicly derived from Class ${className2} (class ${className1} : public ${className2}), in what sequence are constructors executed when an object of Class ${className1} is instantiated?`,
      options: [
        `Only the ${className1} constructor is executed.`,
        `The ${className1} constructor executes first, followed by ${className2}.`,
        `The ${className2} constructor executes first, followed by ${className1}.`,
        `The destructors execute first, followed by constructors.`
      ],
      correctIndex: 2,
      explanation: `During object instantiation in inheritance hierarchies, parent/base constructors are always executed first to initialize core fields before child/derived constructors execute. Therefore, the base class ${className2} constructor runs first, followed by derived class ${className1}.`
    };
  }

  if (subject === 'OS') {
    const b1 = (seed % 5) + 2; // 2 to 6
    const b2 = ((seed + 2) % 6) + 3; // 3 to 8
    const b3 = ((seed + 4) % 7) + 4; // 4 to 10
    const avgFcfsWait = ((0 + b1 + (b1 + b2)) / 3).toFixed(2);
    
    return {
      id: `dyn_s_${seed}`,
      question: `[Dynamic Practice] Three processes P1, P2, and P3 arrive at time t = 0 in a CPU queue with burst times P1 = ${b1} ms, P2 = ${b2} ms, and P3 = ${b3} ms respectively. Under the non-preemptive First-Come-First-Served (FCFS) scheduling algorithm, what is the exact average waiting time (in ms)?`,
      options: [
        `${avgFcfsWait} ms`,
        `${(parseFloat(avgFcfsWait) + 1.5).toFixed(2)} ms`,
        `${(b1 + b2 + b3) / 3} ms`,
        `0.00 ms`
      ],
      correctIndex: 0,
      explanation: `Under FCFS: P1 starts at t = 0, waits 0 ms. P2 starts at t = ${b1}, waits ${b1} ms. P3 starts at t = ${b1 + b2}, waits ${b1 + b2} ms. Total waiting time = 0 + ${b1} + ${b1 + b2} = ${b1 + b1 + b2} ms. The average waiting time is (${b1 + b1 + b2}) / 3 = ${avgFcfsWait} ms.`
    };
  }

  if (subject === 'DBMS') {
    const rNames = ['ABC', 'XYZ', 'PQR', 'MNO'][seed % 4];
    return {
      id: `dyn_d_${seed}`,
      question: `[Dynamic Practice] Given a relation R(${rNames.split('').join(', ')}) with functional dependencies { ${rNames[0]} ➜ ${rNames[1]}, ${rNames[1]} ➜ ${rNames[2]} }. What is the Candidate Key of this relation?`,
      options: [
        `${rNames[0]}`,
        `${rNames[1]}`,
        `${rNames[2]}`,
        `{ ${rNames[0]}, ${rNames[1]} }`
      ],
      correctIndex: 0,
      explanation: `To find the Candidate Key, we calculate the attribute closures: (${rNames[0]})+ includes ${rNames[0]} (self), ${rNames[1]} (via ${rNames[0]} ➜ ${rNames[1]}), and ${rNames[2]} (via transitive dependency ${rNames[1]} ➜ ${rNames[2]}). Since the closure of ${rNames[0]} covers all attributes of relation R, ${rNames[0]} is the unique minimal Candidate Key.`
    };
  }

  if (subject === 'CN') {
    const ipLast = (seed % 10) * 16; // e.g. 0, 16, 32, 48
    const cidr = 28; // subnet has 16 IPs
    const subnetMask = '255.255.255.240';
    const totalHosts = 16;
    const usableHosts = 14;

    return {
      id: `dyn_n_${seed}`,
      question: `[Dynamic Practice] For a classless IP subnet address 192.168.1.${ipLast}/${cidr}, what is the exact number of usable host IP addresses that can be allocated for end-point devices?`,
      options: [
        `${usableHosts}`,
        `${totalHosts}`,
        `30`,
        `32`
      ],
      correctIndex: 0,
      explanation: `A /${cidr} prefix allocates 32 - ${cidr} = 4 bits for hosts. The total IP block capacity is 2^4 = ${totalHosts}. Subtracting 2 IP addresses (the Network ID 192.168.1.${ipLast} and the Broadcast ID 192.168.1.${ipLast + totalHosts - 1}) yields exactly ${usableHosts} usable host IPs.`
    };
  }

  // COA cache bitfields splits
  const addrBits = 24;
  const blockSizes = [16, 32, 64];
  const bSize = blockSizes[seed % 3]; // 16, 32, 64 B
  const offsetBits = Math.round(Math.log2(bSize));
  const cSizes = [1024, 2048, 4096];
  const cSize = cSizes[(seed + 1) % 3]; // 1, 2, 4 KB
  const totalLines = cSize / bSize;
  const indexBits = Math.round(Math.log2(totalLines));
  const tagBits = addrBits - indexBits - offsetBits;

  return {
    id: `dyn_c_${seed}`,
    question: `[Dynamic Practice] In a Direct-Mapped cache organization on a processor with a 24-bit physical address space, cache memory size is ${cSize} bytes, and block size is ${bSize} bytes. Calculate the exact number of Tag Bits needed in the address split.`,
    options: [
      `${tagBits} bits`,
      `${tagBits + 2} bits`,
      `${tagBits - 2} bits`,
      `${offsetBits} bits`
    ],
    correctIndex: 0,
    explanation: `Calculations: (1) Offset bits = log2(block size ${bSize}) = ${offsetBits} bits. (2) Total Cache Lines = cache size ${cSize} / block size ${bSize} = ${totalLines} lines. (3) Index bits = log2(lines ${totalLines}) = ${indexBits} bits. (4) Tag bits = Total Address (${addrBits}) - Index (${indexBits}) - Offset (${offsetBits}) = ${tagBits} bits.`
  };
};

export default function TestCenter({ subject, userBestScores, onSaveScore, onClose, onReviewSyllabus }) {
  const [examQuestions, setExamQuestions] = useState([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  
  // Single active practice question for endless mode
  const [practiceQuestion, setPracticeQuestion] = useState(null);
  const [practiceAnswer, setPracticeAnswer] = useState(null);
  const [practiceSubmitted, setPracticeSubmitted] = useState(false);

  // Performance timer states
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const timerRef = useRef(null);

  // Initialize a fresh 10-question Placement Exam (5 static + 5 dynamic generators)
  const initializeExam = () => {
    const statics = [...(STATIC_QUESTIONS[subject] || [])];
    // Shuffle statics
    const shuffledStatics = statics.sort(() => 0.5 - Math.random()).slice(0, 5);
    
    // Generate 5 dynamic ones
    const dynamics = [];
    for (let i = 0; i < 5; i++) {
      dynamics.push(generateDynamicQuestion(subject));
    }

    const compiled = [...shuffledStatics, ...dynamics].sort(() => 0.5 - Math.random());
    setExamQuestions(compiled);
    setSelectedAnswers(Array(10).fill(null));
    setActiveQuestionIdx(0);
    setIsSubmitted(false);
    setIsPracticeMode(false);
    setSecondsElapsed(0);
    setIsTimerActive(true);
  };

  useEffect(() => {
    initializeExam();
  }, [subject]);

  // Live timer tick
  useEffect(() => {
    if (isTimerActive && !isSubmitted && !isPracticeMode) {
      timerRef.current = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerActive, isSubmitted, isPracticeMode]);

  const handleSelectOption = (optIdx) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => {
      const next = [...prev];
      next[activeQuestionIdx] = optIdx;
      return next;
    });
  };

  const handleNext = () => {
    if (activeQuestionIdx < examQuestions.length - 1) {
      setActiveQuestionIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeQuestionIdx > 0) {
      setActiveQuestionIdx(prev => prev - 1);
    }
  };

  const calculateResults = () => {
    let score = 0;
    examQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    const unansweredCount = selectedAnswers.filter(ans => ans === null).length;
    if (unansweredCount > 0) {
      const confirmSubmit = window.confirm(`You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`);
      if (!confirmSubmit) return;
    }

    setIsSubmitted(true);
    setIsTimerActive(false);
    
    const finalScore = calculateResults();
    // Convert 10-question score to matching 5-scale base for saving compatibility
    const savedScore = Math.round(finalScore / 2); 
    onSaveScore(subject, savedScore);
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // Practice mode helpers
  const handleLoadPracticeQuestion = () => {
    setPracticeQuestion(generateDynamicQuestion(subject));
    setPracticeAnswer(null);
    setPracticeSubmitted(false);
  };

  const handleSelectPracticeOption = (optIdx) => {
    if (practiceSubmitted) return;
    setPracticeAnswer(optIdx);
  };

  const handleSubmitPractice = () => {
    if (practiceAnswer === null) {
      alert('Please select an answer option first!');
      return;
    }
    setPracticeSubmitted(true);
  };

  // Switch to Practice Mode
  const startPracticeMode = () => {
    setIsPracticeMode(true);
    setIsTimerActive(false);
    handleLoadPracticeQuestion();
  };

  if (isPracticeMode) {
    const isPracticeCorrect = practiceAnswer === practiceQuestion?.correctIndex;
    return (
      <main className="learningPage testViewPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={() => setIsPracticeMode(false)}>
              ← Back to Main Menu
            </button>
            <span className="learningHeaderTitle">Infinite Practice Mode • {subject}</span>
            <button 
              className="learningBackButton" 
              style={{ marginLeft: 'auto', background: '#10b981', color: 'white', fontWeight: 'bold' }}
              onClick={initializeExam}
            >
              Take Placements Exam (10 Qs) 🏆
            </button>
          </header>

          <section className="learningHero" style={{ background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)', padding: '20px 40px', minHeight: '120px' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: '#ffffff', color: '#10b981' }}>Infinite Sandbox Mode</div>
              <h1 style={{ color: 'white', fontSize: '24px', margin: '4px 0' }}>Dynamic Placements Generator</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '13px' }}>
                Practice mathematically generated placement questions endlessly. Answers are evaluated instantly with detailed solutions.
              </p>
            </div>
          </section>

          <div className="learningGrid">
            {/* Practice Card */}
            <section className="learningChecklistPanel" style={{ flex: '2' }}>
              <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ color: '#475569', fontSize: '12px', textTransform: 'uppercase', margin: '0 0 12px' }}>Endless Procedural Question</h3>
                  <h2 style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.5', margin: '0 0 20px', whiteSpace: 'pre-wrap' }}>
                    {practiceQuestion?.question}
                  </h2>

                  {/* Options */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {practiceQuestion?.options.map((opt, oIdx) => {
                      const isSelected = practiceAnswer === oIdx;
                      let bg = 'white';
                      let border = '1px solid #cbd5e1';
                      let color = '#1e293b';

                      if (isSelected) {
                        bg = '#fffdf5';
                        border = '2px solid #fbbf24';
                      }

                      if (practiceSubmitted) {
                        if (oIdx === practiceQuestion.correctIndex) {
                          bg = '#ecfdf5';
                          border = '2px solid #10b981';
                          color = '#065f46';
                        } else if (isSelected) {
                          bg = '#fef2f2';
                          border = '2px solid #ef4444';
                          color = '#991b1b';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          style={{
                            textAlign: 'left',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: border,
                            background: bg,
                            color: color,
                            fontSize: '14px',
                            cursor: practiceSubmitted ? 'default' : 'pointer',
                            fontWeight: isSelected ? 'bold' : 'normal',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                          onClick={() => handleSelectPracticeOption(oIdx)}
                          disabled={practiceSubmitted}
                        >
                          <span style={{ 
                            width: '24px', 
                            height: '24px', 
                            borderRadius: '50%', 
                            background: isSelected ? '#fbbf24' : '#f1f5f9',
                            color: isSelected ? '#1e293b' : '#64748b',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 'bold'
                          }}>
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span style={{ flex: 1 }}>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ marginTop: '24px', borderTop: '1px solid #e2e8f0', paddingTop: '16px', display: 'flex', justifyContent: 'space-between' }}>
                  {practiceSubmitted ? (
                    <button 
                      className="learningBackButton" 
                      style={{ background: '#10b981', color: 'white', fontWeight: 'bold', margin: '0' }}
                      onClick={handleLoadPracticeQuestion}
                    >
                      Next Dynamic Question ➜
                    </button>
                  ) : (
                    <button 
                      className="learningBackButton" 
                      style={{ background: '#fbbf24', color: '#1e293b', fontWeight: 'bold', borderColor: '#fbbf24', margin: '0' }}
                      onClick={handleSubmitPractice}
                    >
                      Submit Answer Check ✔
                    </button>
                  )}
                  <button className="learningBackButton" style={{ margin: '0' }} onClick={onClose}>
                    Exit Sandbox
                  </button>
                </div>
              </div>
            </section>

            {/* Right Practice Sidebar Solutions panel */}
            <aside className="learningDetailPanel" style={{ flex: '1', minWidth: '220px' }}>
              <div style={{ padding: '16px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ margin: '0', fontSize: '14px', color: '#1e293b' }}>Sandbox Status</h3>
                
                {practiceSubmitted ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ 
                      padding: '8px 12px', 
                      borderRadius: '6px', 
                      background: isPracticeCorrect ? '#ecfdf5' : '#fef2f2',
                      color: isPracticeCorrect ? '#137333' : '#c5221f',
                      fontWeight: 'bold',
                      fontSize: '13px',
                      textAlign: 'center'
                    }}>
                      {isPracticeCorrect ? 'Correct Answer! 🎉' : 'Incorrect Try! ❌'}
                    </div>

                    <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '6px', border: '1px dashed #cbd5e1' }}>
                      <strong style={{ display: 'block', fontSize: '11px', color: '#475569', marginBottom: '4px' }}>SOLUTION BREAKDOWN:</strong>
                      <p style={{ margin: '0', fontSize: '12px', color: '#334155', lineHeight: '1.5' }}>
                        {practiceQuestion?.explanation}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p style={{ margin: '0', fontSize: '12px', color: '#64748b', lineHeight: '1.5' }}>
                    Select an answer option on the left and click **Submit Answer Check** to reveal step-by-step mathematical calculations and concepts!
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
    );
  }

  if (isSubmitted) {
    const score = calculateResults();
    const percent = Math.round((score / 10) * 100);
    const isPlacementReady = percent >= 80;

    return (
      <main className="learningPage testResultsPage">
        <div className="learningShell">
          <header className="learningTopBar">
            <button className="learningBackButton" type="button" onClick={onClose}>
              ← Return to Dashboard
            </button>
            <span className="learningHeaderTitle">Placement Test Center • Analytics</span>
          </header>

          <section className="learningHero" style={{ background: isPlacementReady ? 'linear-gradient(135deg, #10b981 0%, #047857 100%)' : 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' }}>
            <div className="learningHeroContent">
              <div className="learningHeroBadge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Test Completed</div>
              <h1 style={{ color: 'white' }}>{subject} Placement Evaluation</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Your exam answers have been evaluated against standard CS placement assessment guidelines. Review your performance matrix and explanations below.
              </p>
            </div>

            <div className="learningHeroProgress">
              <div className="progressCircle" style={{ border: '4px solid #ffffff', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)' }}>
                <strong style={{ color: isPlacementReady ? '#10b981' : '#d97706' }}>{percent}%</strong>
                <span style={{ color: '#64748b' }}>Score</span>
              </div>
              <p className="progressDetailText" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                {score} of 10 correct • Time: {formatTime(secondsElapsed)}
              </p>
            </div>
          </section>

          <div className="learningGrid" style={{ gridTemplateColumns: '1fr' }}>
            <section className="learningChecklistPanel" style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ margin: '0' }}>Performance Review</h2>
                  <p className="subtitle" style={{ margin: '4px 0 0' }}>Review placement traps, correct answers, and physical computer concepts.</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', fontWeight: 'bold' }}
                    onClick={initializeExam}
                  >
                    Try Again (Fresh Questions) 🔄
                  </button>
                  <button 
                    className="learningBackButton" 
                    style={{ padding: '8px 16px', background: '#10b981', color: 'white', fontWeight: 'bold' }}
                    onClick={startPracticeMode}
                  >
                    Infinite Practice Mode 🚀
                  </button>
                  {!isPlacementReady && (
                    <button 
                      className="learningBackButton" 
                      style={{ padding: '8px 16px', background: '#fbbf24', color: '#1e293b', fontWeight: 'bold', borderColor: '#fbbf24' }}
                      onClick={() => onReviewSyllabus(subject)}
                    >
                      Review Syllabus 📚
                    </button>
                  )}
                </div>
              </div>

              {/* Question list with detailed feedback */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {examQuestions.map((q, idx) => {
                  const userAns = selectedAnswers[idx];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div 
                      key={q.id} 
                      style={{ 
                        border: '1px solid #e2e8f0', 
                        borderRadius: '8px', 
                        padding: '16px', 
                        background: '#f8fafc',
                        borderLeft: isCorrect ? '5px solid #10b981' : '5px solid #ef4444'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                        <h3 style={{ margin: '0', fontSize: '14px', color: '#1e293b', flex: '1', whiteSpace: 'pre-wrap' }}>
                          Question {idx + 1}: {q.question}
                        </h3>
                        <span 
                          style={{ 
                            padding: '4px 8px', 
                            fontSize: '11px', 
                            fontWeight: 'bold', 
                            borderRadius: '4px', 
                            color: 'white', 
                            background: isCorrect ? '#10b981' : '#ef4444' 
                          }}
                        >
                          {isCorrect ? 'Correct ✅' : 'Incorrect ❌'}
                        </span>
                      </div>

                      {/* Options listing */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '12px 0' }}>
                        {q.options.map((opt, oIdx) => {
                          let optStyle = { padding: '8px 12px', borderRadius: '6px', fontSize: '13px', background: 'white', border: '1px solid #cbd5e1' };
                          
                          if (oIdx === q.correctIndex) {
                            optStyle = { ...optStyle, background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', fontWeight: 'bold' };
                          } else if (oIdx === userAns) {
                            optStyle = { ...optStyle, background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b' };
                          }

                          return (
                            <div key={oIdx} style={optStyle}>
                              {opt} {oIdx === q.correctIndex && ' ➜ (Correct Answer)'} {oIdx === userAns && oIdx !== q.correctIndex && ' ➜ (Your Answer)'}
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation panel */}
                      <div style={{ background: 'white', border: '1px dashed #cbd5e1', padding: '12px', borderRadius: '6px', marginTop: '12px' }}>
                        <strong style={{ display: 'block', color: '#475569', fontSize: '12px', marginBottom: '4px' }}>📚 PLACEMENT STUDY GUIDE EXPLANATION:</strong>
                        <p style={{ margin: '0', fontSize: '12.5px', color: '#334155', lineHeight: '1.6' }}>{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  }

  // Active testing viewport
  const currentQ = examQuestions[activeQuestionIdx];

  return (
    <main className="learningPage testViewPage">
      <div className="learningShell">
        <header className="learningTopBar">
          <button className="learningBackButton" type="button" onClick={onClose}>
            ← Exit Test Center
          </button>
          <span className="learningHeaderTitle">Placement Test Workspace</span>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto', background: '#1e293b', color: '#38bdf8', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', fontFamily: 'monospace' }}>
            ⏱️ {formatTime(secondsElapsed)}
          </div>
        </header>

        <section className="learningHero" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', minHeight: '130px', padding: '20px 40px' }}>
          <div className="learningHeroContent">
            <div className="learningHeroBadge" style={{ background: '#38bdf8', color: '#0f172a' }}>Assessment Active</div>
            <h1 style={{ color: 'white', fontSize: '24px', margin: '4px 0' }}>{subject} Placement Exam</h1>
            <p style={{ color: '#94a3b8', fontSize: '13px' }}>
              Answer all conceptual assessment questions carefully. The timer is running. Click submit once fully completed.
            </p>
          </div>
        </section>

        <div className="learningGrid">
          {/* Main Question Card on the Left */}
          <section className="learningChecklistPanel" style={{ flex: '2', display: 'flex', flexDirection: 'column' }}>
            <div className="learningDetailCard" style={{ flex: 1, padding: '24px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', minHeight: '360px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b', background: '#f1f5f9', padding: '4px 8px', borderRadius: '4px' }}>
                    Question {activeQuestionIdx + 1} of 10
                  </span>
                  <span style={{ fontSize: '11px', color: selectedAnswers[activeQuestionIdx] !== null ? '#10b981' : '#f59e0b', fontWeight: 'bold' }}>
                    {selectedAnswers[activeQuestionIdx] !== null ? '● Answer Saved' : '○ Unanswered'}
                  </span>
                </div>

                <h2 style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.5', margin: '0 0 20px', whiteSpace: 'pre-wrap' }}>
                  {currentQ?.question}
                </h2>

                {/* Option selector list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {currentQ?.options.map((opt, oIdx) => {
                    const isSelected = selectedAnswers[activeQuestionIdx] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        style={{
                          textAlign: 'left',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          border: isSelected ? '2px solid #fbbf24' : '1px solid #cbd5e1',
                          background: isSelected ? '#fffdf5' : 'white',
                          color: '#1e293b',
                          fontSize: '14.5px',
                          cursor: 'pointer',
                          fontWeight: isSelected ? 'bold' : 'normal',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px'
                        }}
                        onClick={() => handleSelectOption(oIdx)}
                      >
                        <span 
                          style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            width: '24px', 
                            height: '24px', 
                            borderRadius: '50%', 
                            background: isSelected ? '#fbbf24' : '#f1f5f9',
                            color: isSelected ? '#1e293b' : '#64748b',
                            fontSize: '11px',
                            fontWeight: 'bold'
                          }}
                        >
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span style={{ flex: 1 }}>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                <button
                  className="learningBackButton"
                  type="button"
                  onClick={handlePrev}
                  disabled={activeQuestionIdx === 0}
                  style={{ opacity: activeQuestionIdx === 0 ? '0.5' : '1', margin: '0' }}
                >
                  ◀ Previous
                </button>
                
                {activeQuestionIdx === examQuestions.length - 1 ? (
                  <button
                    className="learningBackButton"
                    type="button"
                    onClick={handleSubmit}
                    style={{ background: '#fbbf24', color: '#1e293b', fontWeight: 'bold', borderColor: '#fbbf24', margin: '0' }}
                  >
                    Submit Test 🏁
                  </button>
                ) : (
                  <button
                    className="learningBackButton"
                    type="button"
                    onClick={handleNext}
                    style={{ margin: '0' }}
                  >
                    Next Question ▶
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Right Question Bubble Navigator Sidebar */}
          <aside className="learningDetailPanel" style={{ flex: '1', minWidth: '220px' }}>
            <div style={{ padding: '16px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ margin: '0', fontSize: '14px', color: '#1e293b' }}>Subject Navigation Map</h3>
              <p style={{ margin: '0', fontSize: '11.5px', color: '#64748b' }}>Jump directly to any placement question bubble below:</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', margin: '8px 0' }}>
                {examQuestions.map((_, idx) => {
                  const isAnswered = selectedAnswers[idx] !== null;
                  const isActive = idx === activeQuestionIdx;
                  
                  let bg = 'white';
                  let border = '1px solid #cbd5e1';
                  let color = '#475569';
                  
                  if (isActive) {
                    bg = '#1e293b';
                    border = '1px solid #1e293b';
                    color = 'white';
                  } else if (isAnswered) {
                    bg = '#e6f4ea';
                    border = '1px solid #a7f3d0';
                    color = '#137333';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '12px',
                        background: bg,
                        border: border,
                        color: color,
                        transition: 'all 0.2s',
                        justifySelf: 'center'
                      }}
                      onClick={() => setActiveQuestionIdx(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: '#64748b', borderTop: '1px solid #e2e8f0', paddingTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#1e293b' }} />
                  <span>Current Question</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e6f4ea', border: '1px solid #a7f3d0' }} />
                  <span>Answered / Saved</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'white', border: '1px solid #cbd5e1' }} />
                  <span>Unattempted</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
