# Source Code vs Bytecode vs Binary Code

## Overview

Every program you write goes through multiple transformations before the CPU can execute it. Understanding these layers helps you think clearly about performance, portability, and what the computer is actually doing.

---

## The Three Levels (Table View)

| Aspect | **Source Code** | **Bytecode** | **Binary / Machine Code** |
|---|---|---|---|
| **What it is** | Human-readable text written in a high-level language (JS, Python, C++, etc.) | Intermediate representation — a compact, platform-independent instruction set for a virtual machine | Raw instructions the CPU fetches and executes directly — 1s and 0s (hex shown in examples) |
| **Readable by humans?** | Yes — designed to be written and read by developers | Mostly no — looks like cryptic opcodes and operands | No — nearly impossible to understand without a disassembler |
| **Platform dependent?** | No — same `.js` file runs on Windows, macOS, Linux | No — bytecode is platform-independent (runs inside the VM) | Yes — x86 machine code will NOT run on ARM and vice versa |
| **Execution speed** | Slowest (must be parsed + interpreted each time) | Faster than source (pre-compiled, but still interpreted by a VM) | Fastest — native CPU execution |
| **Who / what runs it** | A parser or interpreter (e.g., V8 parser) | A virtual machine / interpreter (e.g., V8 Ignition) | The CPU directly (e.g., Intel Core i7) |
| **Tool that produces it** | You — a text editor | Compiler inside the engine (e.g., V8's Ignition) | Assembler or JIT compiler (e.g., V8's TurboFan) |
| **Typical file extension** | `.js`, `.py`, `.c`, `.java` | `.class` (Java), `.pyc` (Python), `.wasm` (WebAssembly) | `.exe`, `.dll`, `.so`, `.out` |
| **Example (for Hello World)** | `console.log("Hello World");` | `LdaGlobal "console"` → `Star0` → `LdaNamedProperty r0, "log"` → ... | `48 8b 05 a8 1b 00 00` (x86-64 mov) |

---

## Concrete Example: `console.log("Hello World");`

### 1. Source Code

```javascript
console.log("Hello World");
```

- Written by a human in JavaScript.
- Stored on disk as a `.js` file (plain text, ~30 bytes).
- Zero performance — the computer cannot execute this directly.

### 2. Bytecode (V8 Ignition bytecode — simplified)

When V8 parses the source, the Ignition interpreter produces bytecode like:

```
LdaGlobal          "console", [0]
Star0
LdaNamedProperty   r0, "log", [2]
Star1
Ldar               "Hello World"
CallNoFeedback     r1, r0
Return
```

- Each line is an **opcode** (instruction) + **operands** (arguments).
- The VM (Ignition) reads these one by one and executes them.
- Compact — roughly 50-100 bytes for this snippet.
- Still faster than re-parsing the source each time.

### 3. Binary / Machine Code (x86-64 — actual hex)

When TurboFan (V8's JIT compiler) decides this code is "hot" (runs often), it compiles the bytecode into native x86-64 instructions. A simplified segment might look like:

```
48 8b 05 a8 1b 00 00     mov  rax, [rip + 0x1ba8]    ; load "console" object
48 8b 40 28              mov  rax, [rax + 0x28]       ; load "log" property
48 85 c0                 test rax, rax                ; null check
74 0e                    je   <panic>                 ; jump if null
48 8b cf                 mov  rcx, rdi               ; pass "this"
48 8b 15 b4 1a 00 00     mov  rdx, [rip + 0x1ab4]    ; load "Hello World" string
ff 50 10                 call [rax + 0x10]            ; call the log function
```

- Each hex byte (e.g., `48`, `8b`, `05`) is a raw CPU instruction or operand.
- The CPU's fetch-decode-execute cycle reads these bytes straight from RAM.
- Blazing fast — no parsing, no interpretation.

---

## The Pipeline (Visual)

```
┌──────────────┐     Parsing     ┌──────────────┐   JIT Compile   ┌──────────────┐
│  Source Code │ ──────────────→ │  Bytecode    │ ──────────────→ │  Machine Code│
│  (text)      │                 │  (VM ops)    │                 │  (hex bytes) │
└──────────────┘                 └──────────────┘                 └──────────────┘
      ↑                                ↑                                ↑
   You write                       V8 Ignition                    V8 TurboFan
   console.log(                    runs bytecode                  generates native
   "Hello World");                 line by line                   x86 / ARM code
```

## Key Takeaways

- **Source code** is for **humans**. It emphasizes clarity and expressiveness.
- **Bytecode** is for **portability and speed**. One bytecode format runs on any CPU that has the right VM.
- **Binary code** is for **raw performance**. It speaks the CPU's native language — but every CPU family speaks a different dialect.
- JavaScript engines like V8 use **both** bytecode AND machine code: they start interpreting bytecode for fast startup, then JIT-compile hot paths to machine code for speed.
