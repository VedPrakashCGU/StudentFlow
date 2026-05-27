import React from 'react';

export default function OsIntro() {
  return (
    <div className="richTutorialPage">
      <div className="richTutorialHeader">
        <span className="tutorialBadge">Chapter 1 • Complete Guide</span>
        <h1>Introduction to Operating Systems</h1>
        <p className="leadText">
          An Operating System (OS) is the vital systems software that sits between computer hardware and user-facing applications. It governs resource allocation, program execution, memory layout, and peripheral communication.
        </p>
      </div>

      <hr className="divider" />

      {/* Section 1: The Core Function & Hardware Boundary */}
      <section className="tutorialSection">
        <h2>1. The System Architecture Boundary</h2>
        <p>
          Without an OS, every application would need to contain custom driver code for disk drives, keyboards, graphics, and memory chips. The OS provides logical abstractions over physical hardware:
        </p>

        <div className="flowchart">
          User Applications ➜ Shell / GUI ➜ System Call Interface ➜ OS Kernel ➜ Device Drivers ➜ Physical Hardware
        </div>

        <div className="dualPanel">
          <div className="panelCard">
            <h3>OS as a Resource Allocator</h3>
            <p>
              Manages and multiplexes access to physical CPU execution time, RAM address space, disk file storage, and I/O channels. It resolves resource conflicts between concurrent tasks fairly and securely.
            </p>
          </div>

          <div className="panelCard">
            <h3>OS as an Extended Machine</h3>
            <p>
              Provides a clean, unified abstract interface (like files, directories, socket descriptors, and virtual memory) that hides the messy, low-level complexity of registers, sector layouts, and physical address buses.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Kernel Space vs User Space */}
      <section className="tutorialSection">
        <h2>2. Kernel Space vs. User Space</h2>
        <p>
          To safeguard the computer from malicious or poorly-programmed applications, modern CPUs enforce strict hardware privileges. The OS exploits these privileges by splitting execution memory into two distinct zones:
        </p>

        <table className="tutorialTable">
          <thead>
            <tr>
              <th>Feature</th>
              <th>User Space (Ring 3)</th>
              <th>Kernel Space (Ring 0)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Privilege Level</strong></td>
              <td>Low privilege (Restricted execution).</td>
              <td>Highest privilege (Unrestricted execution).</td>
            </tr>
            <tr>
              <td><strong>Hardware Access</strong></td>
              <td>Indirect (Must go through system calls).</td>
              <td>Direct control of registers, CPU caches, &amp; devices.</td>
            </tr>
            <tr>
              <td><strong>Failure Impact</strong></td>
              <td>Only that specific application crashes.</td>
              <td>Entire computer crashes (Blue Screen of Death / Kernel Panic).</td>
            </tr>
            <tr>
              <td><strong>Used By</strong></td>
              <td>Web browsers, IDEs, databases, games.</td>
              <td>Kernel core, interrupt handlers, device drivers.</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 3: System Calls & Interrupts */}
      <section className="tutorialSection">
        <h2>3. System Calls &amp; Interrupt Handling</h2>
        <p>
          When a user program needs to read a file from the disk, print a log to the screen, or open a network socket, it cannot do so directly. It must request these operations from the kernel via a <strong>System Call (Syscall)</strong>.
        </p>

        <div className="highlightGrid">
          <div className="highlightCard">
            <h3>System Call Execution Flow</h3>
            <ol>
              <li>The user app loads syscall arguments into specific registers and executes a software trap/interrupt instruction (e.g., <code>int 0x80</code> or <code>syscall</code>).</li>
              <li>The CPU halts user space execution and switches hardware privilege level to <strong>Ring 0</strong>.</li>
              <li>The CPU jumps to the kernel's central <strong>Interrupt Vector Table</strong> and runs the appropriate system call handler.</li>
              <li>The kernel performs the task, stores the result, and context-switches back to **User Space (Ring 3)**.</li>
            </ol>
          </div>
        </div>

        <div className="exampleConsoleGrid">
          <div className="consoleBlock">
            <strong>C System Call Example</strong>
            <pre><code className="language-c">{`#include <unistd.h>
#include <fcntl.h>

int main() {
    // low-level write system call
    write(1, "Hello OS\\n", 9);
    return 0;
}`}</code></pre>
            <div className="consoleOutput">Hello OS</div>
          </div>
        </div>
      </section>

      {/* Section 4: Monolithic vs Microkernel */}
      <section className="tutorialSection">
        <h2>4. Kernel Architectures</h2>
        <p>
          OS Kernels are designed using different modular philosophies. The two primary competing architectures are:
        </p>

        <div className="dualPanel">
          <div className="panelCard" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h3>Monolithic Kernels</h3>
            <p>
              All core OS services (Scheduler, Memory Manager, File System, Network stack, and Drivers) run as a single, massive process in the same address space in <strong>Kernel Space</strong>.
            </p>
            <ul>
              <li><strong>Pros</strong>: High performance due to zero context-switching overhead between services.</li>
              <li><strong>Cons</strong>: A crash in any driver crashes the whole kernel. Extensibility is complex.</li>
              <li><strong>Examples</strong>: Linux, macOS (hybrid), Windows NT (hybrid).</li>
            </ul>
          </div>

          <div className="panelCard" style={{ borderLeft: '4px solid #6366f1' }}>
            <h3>Microkernels</h3>
            <p>
              The kernel's role is stripped to the bare minimum (IPC, low-level scheduling, and basic memory mapping). All other services (Drivers, File System, Network) run as **user-space servers**.
            </p>
            <ul>
              <li><strong>Pros</strong>: Highly robust and secure. If a file system server crashes, it can be rebooted safely.</li>
              <li><strong>Cons</strong>: Slower execution due to constant context switching and IPC message overhead.</li>
              <li><strong>Examples</strong>: Minix, QNX, L4.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practice Exercises */}
      <section className="tutorialSection practice">
        <h2>✍️ Placement Practice Exercises</h2>
        <ol>
          <li>Detail exactly what happens when a C program executes a statement like `printf()`. Highlight the transition between standard libraries, User Mode, and Kernel Mode.</li>
          <li>Contrast Monolithic Kernels and Microkernels in terms of modularity, memory protection, vulnerability, and performance speed. Explain why Linux opted for monolithic design.</li>
          <li>What are CPU Privilege Rings? Explain why separating User Space and Kernel Space prevents a standard user-mode script from accidentally locking or destroying computer RAM.</li>
        </ol>
      </section>
    </div>
  );
}
