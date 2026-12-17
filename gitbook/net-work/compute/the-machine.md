# The Machine

## Memory

So far, circuits forget the moment the switches change. Feed a gate’s output back into its own input and it can hold a state: it remembers.

### A loop remembers

<figure><img src="../../.gitbook/assets/compute/compute-12.svg" alt="A latch made of two NOR gates. A set wire and a reset wire come in; each gate’s output loops back to the other gate’s input. The output Q holds 1 after set and 0 after reset, and keeps its value between pulses"><figcaption><p>A latch: the simplest memory, one bit.</p></figcaption></figure>

**Feedback** · *The loop*  
Two gates wired to feed each other settle into one of two steady states.

**Flip-flop** · *On the tick*  
Add a clock, so the latch changes only when the clock ticks, and every part changes in step.

**A byte** · *Eight in a row*  
Eight flip-flops side by side hold one byte.

**Registers** · *The fastest store*  
A processor holds a few dozen of these rows, for what it is working on right now.

### Memory chips

**Addresses** · *Finding a byte*  
A decoder takes a number and switches on just one row of memory, so any byte can be read or written by its address.

**RAM** · *Leaky buckets*  
Main memory stores each bit as a tiny charge that leaks away, so every bit is read and rewritten about every 64 thousandths of a second.

**Forgetful** · *Volatile*  
Turn off the power and RAM forgets. That is why unsaved work is lost.

**Flash** · *Remembering*  
Phones and SSDs trap charge behind an insulator, so it stays put for years without power.

### The clock

{% hint style="success" %}

**The clock**

Wire a NOT gate’s output to its own input and it flips forever: an oscillator. Its steady tick, now billions of times a second, keeps every part of the computer in step. Count the ticks with flip-flops and you have a counter.

{% endhint %}

**Gigahertz** · *Ticks a second*  
A 3 gigahertz chip ticks three billion times a second.

**Light is slow** · *Ten centimetres*  
In one such tick, light travels about ten centimetres. Distance on a chip matters.

**Quartz** · *The heartbeat*  
The beat is set by a quartz crystal vibrating at a steady rate, as in a watch; circuits on the chip multiply it up to billions of ticks.

### Fast and slow

<figure><img src="../../.gitbook/assets/compute/compute-13.svg" alt="Levels of memory, from fast and small to slow and large: registers, cache, RAM, SSD and hard disk, with rough sizes and times to reach each, and what those times would be if reaching a register took one second"><figcaption><p>The memory hierarchy, in rough figures.</p></figcaption></figure>

{% hint style="success" %}

**Keep it close**

Most of a processor’s time would be spent waiting for memory. So it keeps copies of what it is using in small, fast caches beside it, and guesses what it will need next. Much of a modern chip is cache.

{% endhint %}

## The processor

The great idea: store the instructions in memory too, as numbers. A circuit reads a number, does what it says, and moves to the next.

### The cycle

<figure><img src="../../.gitbook/assets/compute/compute-14.svg" alt="The processor’s cycle around a circle: fetch the next instruction, decode it, execute it, step the counter on, and fetch again. In the middle: tick, billions of times a second"><figcaption><p>Fetch, decode, execute, next: the beat of every processor since 1945.</p></figcaption></figure>

### A tiny program

A program that counts down from three. Each line is one instruction, stored at an address in memory.

| Address | Instruction | What it does |
| --- | --- | --- |
| 0 | LOAD 3 | Put 3 in the register |
| 1 | SUBTRACT 1 | Take one away: now 2, then 1, then 0 |
| 2 | JUMP IF ZERO to 4 | If the register is 0, go to address 4 |
| 3 | JUMP to 1 | Otherwise, go back to address 1 |
| 4 | STOP | Done |

{% hint style="success" %}

**Loops and choices**

Addresses 1 to 3 run three times. The conditional jump is what lets a machine repeat and decide. Everything from spreadsheets to games is built from instructions this simple, billions of them a second.

{% endhint %}

### The parts

**Registers** · *Hands*  
A few flip-flop stores inside the processor, holding what it is working on.

**The ALU** · *Arithmetic*  
The adder and its cousins. See [Adding](foundations.md).

**Control unit** · *Decoding*  
Gates that turn each instruction’s number into signals: open this path, run that sum.

**Program counter** · *Where am I?*  
A register holding the address of the next instruction.

**Jumps** · *Decisions*  
“If the last result was zero, go to address 40.” With this, a machine can loop and choose.

**Universal** · *Turing, 1936*  
With memory, arithmetic and conditional jumps, a machine can compute anything computable, given time.

### Modern tricks

**Pipelining** · *An assembly line*  
While one instruction executes, the next is decoded and the one after fetched.

**Many cores** · *Since about 2005*  
Speeds stopped rising, so chips hold many processors working side by side.

**Graphics chips** · *Thousands at once*  
Thousands of simple cores doing the same sum on different numbers: pictures, science and AI.

**Specialists** · *Built for one job*  
Phones hold separate circuits for video, security and AI, each far more efficient at its task.

|  | A main processor | A graphics chip |
| --- | --- | --- |
| Cores | A few to a few dozen, each clever | Thousands, each simple |
| Best at | Varied tasks, one after another | The same sum on millions of numbers |
| Used for | Running programs and the system | Games, video, science, AI |

## Software

Writing numbers by hand is slow. So people wrote programs that write programs, layer upon layer.

### Layers

<figure><img src="../../.gitbook/assets/compute/compute-15.svg" alt="Layers of software, from top to bottom: apps, programming languages, the operating system, assembly, machine code, and the hardware: switches"><figcaption><p>Each layer is built on the one below, and hides it.</p></figcaption></figure>

### Languages

The same sum, two plus three, at four levels.

| Level | Written as | Read by |
| --- | --- | --- |
| Machine code |  | The processor |
| Assembly |  | An assembler |
| C, 1972 |  | A compiler |
| Python, 1991 |  | An interpreter |

**Compilers** · *Translate once*  
Turn a whole program into machine code before it runs. Grace Hopper built one of the first, in 1952.

**Interpreters** · *Translate as you go*  
Read and run a program line by line: slower, but quick to try things.

**Thousands of languages** · *Each for something*  
Fortran for science, COBOL for banks, C for systems, JavaScript for the web, Python for nearly everything.

### The operating system

**Taking turns** · *Processes*  
Switches between programs many times a second, so they seem to run at once.

**Fences** · *Memory*  
Gives each program its own memory, so one crash does not bring down the rest.

**Files** · *Storage*  
Turns blocks on a disk into named files and folders.

**Drivers** · *Devices*  
Speaks to keyboards, screens and networks, so programs need not.

{% hint style="success" %}

**Free to read**

Linux, which runs most of the internet, can be read and changed by anyone. So can much of what runs on top of it. See [FOSS & Privacy](../foss/README.md).

{% endhint %}

### All the way down

{% hint style="success" %}

**Nothing hidden**

A photo is a grid of numbers for colors. A song is a list of numbers for air pressure. This page is numbers for letters. From flashlights to the internet, it is the same idea all the way down: patterns of two states, and switches that act on them.

{% endhint %}

**Bugs** · *Mistakes*  
Programs do exactly what they say, not what was meant. In 1947, a real moth was found in a relay of the Harvard Mark II and taped into the logbook.

**Networks** · *Machines talking*  
Computers send each other bits in small packets, each finding its own way. The internet is that, worldwide.

**Understandable** · *Every step*  
None of it is magic. Each layer is simple; there are just a great many of them.

## Quantum

Every computer so far is built on bits that are 0 or 1. Quantum computers use the strange rules of atoms and light to work with something richer.

### The qubit

<figure><img src="../../.gitbook/assets/compute/compute-16.svg" alt="Left: a bit is either 1 or 0. Right: a qubit drawn as a sphere, with 0 at the top and 1 at the bottom; its state is an arrow that can point anywhere, a blend of both until it is measured"><figcaption><p>A bit is a switch; a qubit is more like an arrow that can point anywhere on a sphere, until it is measured.</p></figcaption></figure>

**Superposition** · *Both, until looked at*  
A qubit holds a blend of 0 and 1, each with an amplitude. Measure it and it becomes one or the other, with chances set by the blend.

**Entanglement** · *Linked*  
Qubits can share one state, so measuring one tells you about the other, however far apart.

**Interference** · *The real trick*  
Amplitudes can add or cancel like waves. A good algorithm makes wrong answers cancel and right ones grow.

{% hint style="success" %}

**Why it scales**

Describing 300 qubits fully takes more numbers than there are atoms in the observable universe. But you can never read them all out: a measurement gives just 300 bits. The art is in arranging interference so those bits are the answer.

{% endhint %}

### Measure one

Set the blend, then measure a hundred identical qubits. Each answer is random; the pattern is not.

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/compute.html#quantum-try).

{% endhint %}

0*52*

1*48*

### What it is good for

| Task | Gain | Note |
| --- | --- | --- |
| Simulating molecules and materials | Large | Richard Feynman’s original reason: nature is quantum. Drugs, batteries, fertiliser, catalysts |
| Factoring large numbers (Shor, 1994) | Enormous | Breaks most of today’s public-key encryption |
| Searching (Grover, 1996) | Modest | A square-root speed-up |
| Optimisation, machine learning | Unproven | Much hope, little evidence yet |
| Email, video, games | None | It will not replace your laptop |

### Building them

| Approach | Qubits are | Who |
| --- | --- | --- |
| Superconducting | Tiny circuits cooled near absolute zero | Google, IBM |
| Trapped ions | Charged atoms held by electric fields | Quantinuum, IonQ |
| Neutral atoms | Atoms held by lasers | QuEra, Pasqal, Atom Computing |
| Photons | Particles of light | PsiQuantum, Xanadu |
| Topological | Exotic states of matter | Microsoft; early, and its claims are disputed |

{% hint style="success" %}

**The real enemy: noise**

Qubits are knocked off course by heat, vibration and stray signals within a fraction of a second. Error correction spreads one reliable “logical” qubit across many physical ones. In late 2024, Google’s Willow chip showed errors falling as its codes grew larger, a key milestone. Useful machines will need thousands of logical qubits, and so very many physical ones.

{% endhint %}

### Encryption

{% hint style="success" %}

**Harvest now, decrypt later**

A large quantum computer could break the encryption that guards most web traffic and messages today. A 2025 estimate put it at under a million noisy qubits running for under a week, far beyond today’s machines. But data stolen today could be read then. So in 2024 the US standards body NIST published new “post-quantum” methods, and Signal and Apple’s iMessage have already added them.

{% endhint %}

### An honest look

{% hint style="success" %}

**Real science, much hype**

Claims of quantum “supremacy” are usually for contrived tasks, and classical computers have often caught up. No quantum computer has yet done a useful job that ordinary ones could not. The physics is real and progress is fast; timelines from companies selling them deserve doubt.

{% endhint %}
