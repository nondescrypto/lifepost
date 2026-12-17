# Foundations

## Codes

Before electronics, people learned that anything can be said with just two kinds of signal, if you combine enough of them.

### Two signals

**Morse code** · *1830s and 40s*  
Short and long: dot and dash. Letters are patterns of them. A flashlight, a drum or a wire will carry it. The first long telegraph line, in 1844, sent “What hath God wrought”.

**Braille** · *1824*  
Louis Braille’s six dots, each raised or flat: 64 patterns, enough for letters, numbers and more.

**Punched cards** · *1804 on*  
A hole or no hole. They steered looms, counted censuses, and fed programs to computers into the 1970s.

**Barcodes** · *1974*  
Thick and thin bars, read by a laser. The first scanned in a shop was a packet of chewing gum.

### The doubling

Each extra two-way signal doubles what you can say.

<figure><img src="../../.gitbook/assets/compute/compute-05.svg" alt="A branching tree. One two-way choice gives 2 patterns, two give 4, three give 8: 000, 001, 010, 011, 100, 101, 110 and 111"><figcaption><p>Every extra choice doubles the patterns. Ten choices give 1,024; thirty, over a billion.</p></figcaption></figure>

| Two-way signals | Patterns | Enough for |
| --- | --- | --- |
| 1 | 2 | Yes or no |
| 3 | 8 | The days of the week, nearly |
| 6 | 64 | Braille |
| 8 | 256 | Every letter, digit and mark on a keyboard: one byte |
| 32 | About 4 billion | Every color your screen can show, many times over |

### Bits and bytes

{% hint style="success" %}

**The bit**

One two-way choice is a bit: a binary digit. In 1948 Claude Shannon showed that all information, words, pictures and sound, can be measured in bits.

{% endhint %}

| Unit | Size | About enough for |
| --- | --- | --- |
| Bit | One 0 or 1 | Yes or no |
| Byte | 8 bits | One letter |
| Kilobyte | A thousand bytes | Half a page of text |
| Megabyte | A million bytes | A long novel, or a minute of music |
| Gigabyte | A billion bytes | An hour of video |
| Terabyte | A trillion bytes | Hundreds of hours of video |

{% hint style="success" %}

**A thousand, or 1,024?**

Computers like powers of two, so memory comes in 1,024s. Strictly, 1,024 bytes is a kibibyte. That is why a drive sold as a terabyte shows as about 931 “gigabytes” on some computers.

{% endhint %}

## Switches

A battery, a wire, a lamp and a switch. Closed, the lamp lights: a one. Open, it is dark: a zero.

### Wiring decides

<figure><img src="../../.gitbook/assets/compute/compute-06.svg" alt="Two circuits. In the first, two switches in a row must both close to light the lamp. In the second, two switches side by side: either one lights the lamp."><figcaption><p>Already, wiring decides. This is logic made of copper.</p></figcaption></figure>

**In a row** · *AND*  
Two switches one after another: the lamp lights only if both are closed.

**Side by side** · *OR*  
Two switches on parallel paths: either one lights it.

**Automatic** · *The next step*  
A switch you press by hand cannot compute. A switch flipped by another circuit can.

### The relay

<figure><img src="../../.gitbook/assets/compute/compute-07.svg" alt="A relay. Current in a control circuit flows through a coil, which becomes a magnet and pulls an iron arm down to touch a contact, closing a second circuit and lighting a lamp. With no current, a spring lifts the arm and the lamp goes out"><figcaption><p>A relay: one circuit flipping another, with a click.</p></figcaption></figure>

{% hint style="success" %}

**The relay**

Telegraph signals faded over long wires. The fix was the relay: a coil of wire becomes a magnet when current flows, and pulls a metal arm that closes another switch. Now one circuit can control another. That is the heart of every computer.

{% endhint %}

| Switch | Years | How it switches | Trouble |
| --- | --- | --- | --- |
| Relay | 1930s and 40s | A magnet pulls a metal arm | Slow, loud, wears out |
| Vacuum tube | 1940s and 50s | A charged grid lets electrons through a hot vacuum | Hot, power-hungry, burns out |
| Transistor | From 1947 | A voltage opens a path in crystal | Very little |
| Chip | From 1959 | Billions of transistors etched together | Heat, and costly factories |

### The transistor

<figure><img src="../../.gitbook/assets/compute/compute-08.svg" alt="A transistor as a switch, twice. Left: with the gate off, there is no path between source and drain. Right: with a voltage on the gate, a channel opens and current flows from source to drain"><figcaption><p>The switch inside every chip.</p></figcaption></figure>

**Silicon** · *The material*  
Pure silicon barely conducts. Add a trace of other atoms and it becomes a semiconductor: a voltage can turn it on and off.

**Tiny** · *Tens of atoms*  
Today’s smallest features are a few tens of atoms wide. Names like “3 nanometre” are labels for a generation, not real sizes.

**Factories** · *Few and costly*  
A leading chip factory costs over $20 billion. Most of the most advanced chips are made by one company, TSMC, in Taiwan.

**Doubling** · *Moore’s law*  
For fifty years, the number on a chip doubled about every two years. See [Then and now](history.md).

## Logic

In 1854, George Boole wrote an algebra of true and false. In 1937, Claude Shannon showed relay circuits could do it. Switches became gates.

### Try the gates

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/compute.html#gates).

{% endhint %}

**0**AND  
both

**0**OR  
either

**0**XOR  
one, not both

**1**NAND  
not both

**1**NOT A  
the opposite

| A | B | AND | OR | XOR | NAND |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |

### One gate

<figure><img src="../../.gitbook/assets/compute/compute-09.svg" alt="Gates built only from NAND. NOT: one NAND with its two inputs joined. AND: a NAND, then a second NAND used as NOT. OR takes three NANDs"><figcaption><p>Any circuit can be built from NAND gates alone.</p></figcaption></figure>

{% hint style="success" %}

**One gate to build them all**

NAND alone can be wired to make every other gate, and so every circuit in a computer. Whole processors could be built from nothing else. The Apollo guidance computer, which flew to the Moon, was built almost entirely from one kind of NOR gate, which can do the same.

{% endhint %}

### Gates decide

**George Boole** · *1854*  
Showed that reasoning, such as “if this and not that”, follows rules like algebra, with 1 for true and 0 for false.

**Claude Shannon** · *1937*  
Saw that relay circuits follow the same rules. Any logical statement could be wired, and wiring could be designed on paper.

**A burglar alarm** · *An example*  
Ring if the alarm is set AND (the door is open OR the window is open). Three gates, and a decision.

**Billions** · *In a chip*  
A processor holds billions of gates. Each answers a tiny question; together, any question that can be put precisely.

## Binary

We count in tens because we have ten fingers. A switch has two positions, so a computer counts in twos. Each place is worth double the one to its right.

### Count in twos

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/compute.html#binary-count).

{% endhint %}

**Numbers** · *Decimal*  
Add the place values of the switches that are on.

**Hexadecimal** · *Shorthand*  
Each group of four bits as one symbol, 0 to 9 then A to F.

**Letters** · *ASCII, 1963*  
An agreed table: 65 is A, 97 is a. Unicode now extends it to every script on Earth.

### Letters, pictures, sound

<figure><img src="../../.gitbook/assets/compute/compute-10.svg" alt="Left: the letters H, i and exclamation mark become the numbers 72, 105 and 33, and then the bits 01001000, 01101001 and 00100001. Right: a grid of coloured pixels; each pixel is three numbers for red, green and blue, each from 0 to 255"><figcaption><p>Everything a computer holds is numbers, and every number is bits.</p></figcaption></figure>

**Letters** · *Unicode*  
ASCII had 128 characters, for English. Unicode, from 1991, now has over 150,000, for every script, and emoji.

**Pictures** · *Pixels*  
A grid of dots, each three numbers for red, green and blue light.

**Sound** · *Samples*  
The height of a sound wave, measured 44,100 times a second on a CD.

**Squeezing** · *Compression*  
Photos, music and video are shrunk by leaving out what we barely notice. That is how a film fits through a phone line.

### When bits run out

A number in a computer has a fixed number of bits. Go past the end, and strange things happen.

**Rounding** · *0.1 + 0.2*  
Most computers cannot store 0.1 exactly in binary, as we cannot write a third exactly in decimal. Ask many programs for 0.1 + 0.2 and they say 0.30000000000000004.

**Overflow** · *Ariane 5, 1996*  
A rocket’s software squeezed a large number into 16 bits. It overflowed, the guidance failed, and the rocket broke up and destroyed itself about 40 seconds after launch.

**The year 2000** · *Two digits*  
Years stored as two digits would turn 1999 into 1900. Years of work fixed most systems in time.

**2038** · *Next*  
Many systems count seconds from 1970 in 32 bits. On 19 January 2038, the count runs out. Most are being moved to 64 bits.

## Adding

Add two bits: 0+0 is 0, 0+1 is 1, and 1+1 is 10, which is two in binary. Look at the gates: the sum digit is XOR, the carry is AND.

### Two bits

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/compute.html#adder).

{% endhint %}

{% hint style="success" %}

**A half adder**

Two gates are enough: XOR gives the sum digit, AND gives the carry. It is called a half adder because it cannot take in a carry from the column before.

{% endhint %}

### A row of adders

<figure><img src="../../.gitbook/assets/compute/compute-11.svg" alt="Four full adders in a row. Each adds two bits and a carry from the adder to its right, outputs a sum bit, and passes its carry to the left"><figcaption><p>Adding long numbers, column by column, as you learned at school.</p></figcaption></figure>

**Full adder** · *Three in*  
Two half adders and an OR gate add two bits and an incoming carry.

**In a row** · *The carry ripples*  
Each column passes its carry to the next, like carrying the one by hand.

**Faster** · *Looking ahead*  
Waiting for a carry to ripple across 64 columns is slow, so real chips use extra gates to work out the carries in advance.

### Everything else

**Subtract** · *Add a flipped number*  
Flip every bit of a number and add one, and you have its negative. Then subtracting is just adding.

**Multiply** · *Shift and add*  
As in long multiplication: shift one number left a place for each digit, and add up the rows.

**Compare** · *Subtract and look*  
Is A bigger? Subtract and see if the result is negative.

**The ALU** · *All in one*  
The arithmetic logic unit holds all of these; a few control bits pick which one runs.

{% hint style="success" %}

**Arithmetic from switches**

Nothing here knows what a number is. Switches open and close, and the pattern that comes out happens to be the sum. That is the whole trick of computing.

{% endhint %}
