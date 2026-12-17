# History

How we went from rewiring machines by hand to asking them questions in plain words, and what the people who built them thought would happen.

## Evolution of programs

A program is how we tell a machine what to do. In eighty years we have gone from plugging in cables to asking in plain words, and each step handed more of the work, and more of the understanding, to the machine.

<figure><img src="../../.gitbook/assets/ai/ai-01.svg" alt="Six rising steps: wire the machine in the 1940s, store the program in 1945, write the rules by hand from the 1950s to 80s, learn the rules from labelled examples in the 1990s, learn the features from raw data from 2012, and ask in plain words in the 2020s"><figcaption><p>Six steps, each built on the one before. None has gone away: all six are still in use.</p></figcaption></figure>

**Wire it** · *1940s*  
Early machines such as ENIAC (1945) were programmed by setting switches and plugging cables. A new task could take days of rewiring.

**Store it** · *1945*  
John von Neumann’s report on the EDVAC described keeping the program in memory beside the data, so a new program is just new data. Nearly every computer since works this way. See [Compute](../compute/the-machine.md).

**Write the rules** · *1950s to 80s*  
Languages such as FORTRAN (1957) let people write steps in something close to maths and English. The first AI wrote knowledge as rules too: the expert systems of the 1980s held thousands of if-then rules taken from specialists.

**Learn the rules** · *1990s*  
Instead of rules, give examples with the right answers. Statistical methods find the pattern. Spam filters learned from emails people had marked as spam.

**Learn the features** · *2012 on*  
Earlier learning needed people to choose what to measure. Deep networks take raw pixels, sound or text and work out what matters themselves, given enough data and chips. See [Learning](how-it-works.md).

**Ask it** · *2020s*  
A model trained on much of the written web can do many tasks with no new training. You describe what you want in words. The program is the request; the rules are hidden in billions of weights.

### The two ways today

Underneath, programs are still either written or learned. Asking a model is the newest form of learning.

|  | Writing the rules | Learning from examples | Asking a model |
| --- | --- | --- | --- |
| You give it | Rules, step by step | Examples with answers | A request in words |
| Who knows why | The programmer | No one, fully | No one, fully |
| Strengths | Clear, checkable, cheap to run | Copes with messy, real cases | One model, many tasks |
| Weaknesses | Brittle when the world changes | Needs data, and copies its biases | Can be confidently wrong; costly to build |
| A spam filter | “If it says *free money*, block it” | Trained on millions of marked emails | “Is this email a scam? Why?” |
| Used for | Banking, tax, safety systems | Search, feeds, photos, speech | Writing, coding, chat, search |

{% hint style="success" %}

**Most systems mix them**

A bank may use a learned model to flag a strange payment, and written rules to decide what happens next. Rules are kept where we need to check every step; learning where the world is too messy to write down.

{% endhint %}

## A short history

From a poet’s daughter imagining a machine that could compose music, to systems that write. And through it all, an argument about what such machines are, and what they will become.

<figure><img src="../../.gitbook/assets/ai/ai-02.svg" alt="A line of hope and money for AI from 1940 to today. It rises after the 1956 Dartmouth meeting, falls into a first winter from about 1974 to 1980, rises with expert systems in the mid-1980s, falls into a second winter around 1987 to 1993, then climbs with Deep Blue, deep learning from 2012 and chatbots from 2022. Illustrative"><figcaption><p>Illustrative. AI has risen and fallen twice on promises it could not yet keep. The winters came when hope ran ahead of results.</p></figcaption></figure>

### Dreams, to 1950

**Ada Lovelace** · *1843 · the first program*  
Writing on Charles Babbage’s Analytical Engine, she published what is often called the first program, and saw it could work on any symbols, even music. But she drew a line: “The Analytical Engine has no pretensions whatever to originate anything. It can do whatever we know how to order it to perform.”

**Alan Turing** · *1936 and 1950 · can machines think?*  
In 1936 he described a universal machine that could carry out any procedure. In 1950 he asked “Can machines think?” and proposed a test: can it pass for a person in conversation? He suggested building a “child machine” and teaching it, and answered Lovelace: machines might surprise us.

**Warren McCulloch and Walter Pitts** · *1943 · the model neuron*  
Showed that simple on-off units, wired like neurons, could compute logic. The seed of every neural network since.

**John von Neumann** · *1945 to 1958 · the stored program*  
Laid out the design of the modern computer, studied machines that could copy themselves, and compared computers with brains in *The Computer and the Brain*. His friend Stanislaw Ulam recalled him speaking of “ever accelerating progress of technology” approaching “some essential singularity”, beyond which human affairs “could not continue”. It is the earliest known use of “singularity” in this sense.

**Norbert Wiener** · *1948 · cybernetics*  
Founded the study of feedback and control in animals and machines. In 1960 he warned: “we had better be quite sure that the purpose put into the machine is the purpose which we really desire.”

**Claude Shannon** · *1948 to 1950 · information*  
Founded information theory, the maths of signals and bits, and in 1950 described how a computer might be programmed to play chess.

### The birth, 1950s and 60s

**The Dartmouth workshop** · *1956 · a field is named*  
John McCarthy coined “artificial intelligence” for a summer meeting with Marvin Minsky, Claude Shannon and Nathaniel Rochester. Their proposal claimed “every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it.”

**Allen Newell and Herbert Simon** · *1956 · reasoning by rules*  
Their Logic Theorist proved theorems from *Principia Mathematica*. Simon predicted in 1965 that “machines will be capable, within twenty years, of doing any work a man can do.”

**Frank Rosenblatt** · *1958 · the perceptron*  
A machine that learned to sort simple images by adjusting its own weights. The press reported the Navy expected it to “walk, talk, see, write, reproduce itself and be conscious of its existence.”

**I. J. Good** · *1965 · the intelligence explosion*  
A codebreaker with Turing, he reasoned that a machine better than us at designing machines would design better ones still: “the first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control.”

**Joseph Weizenbaum** · *1966 · ELIZA*  
Wrote a simple program that mimicked a therapist by turning statements into questions. People confided in it as if it understood. Alarmed, he argued in *Computer Power and Human Reason* (1976) that some choices should never be handed to machines.

**Marvin Minsky and Seymour Papert** · *1969 · the limits*  
Their book *Perceptrons* proved what single-layer networks could not learn. Interest and money for neural networks faded for more than a decade.

### Winters and rules, 1970s to 90s

**The first winter** · *1973 · promises unkept*  
In Britain the Lighthill report found AI had fallen far short of its promises, and funding was cut there and in the United States.

**Hubert Dreyfus** · *1972 · what computers can’t do*  
A philosopher who argued that much of what we know is know-how, body and context, which cannot be written down as rules. Derided at the time; much of it proved right about rule-based AI.

**John Searle** · *1980 · the Chinese room*  
A person following rules to answer notes in Chinese, without knowing Chinese, would pass for a speaker. Following rules for symbols, he argued, is not understanding.

**Expert systems** · *1980s · boom and bust*  
Rule-based systems such as XCON, which configured computer orders for DEC, made money and drew investment. They proved costly to keep up to date, and the market collapsed in the late 1980s: the second winter.

**Rumelhart, Hinton and Williams** · *1986 · backpropagation*  
Showed how to train networks with many layers by passing the error backwards. See [Backpropagation](how-it-works.md).

**Yann LeCun** · *1989 · reading handwriting*  
A convolutional network read handwritten postcodes; its descendants read cheques for banks.

**Vernor Vinge** · *1993 · the singularity*  
A mathematician and novelist: “Within thirty years, we will have the technological means to create superhuman intelligence. Shortly after, the human era will be ended.”

**Deep Blue** · *1997 · chess*  
IBM’s machine beat the world champion Garry Kasparov, by searching millions of positions a second rather than learning.

### Deep learning, 2000s and 10s

**Ray Kurzweil** · *2005 · the singularity is near*  
Predicted machines would pass human intelligence and that we would merge with them, around 2045: the hopeful version of Vinge’s idea.

**Fei-Fei Li** · *2009 · ImageNet*  
Gathered millions of labelled images into one set and a yearly contest. It showed that data, not only clever methods, drives progress.

**AlexNet** · *2012 · deep learning arrives*  
Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton trained a deep network on graphics chips and cut the error in the ImageNet contest sharply. The field turned almost overnight.

**Nick Bostrom** · *2014 · superintelligence*  
A philosopher who argued that intelligence and goals are separate: a very capable system could pursue an aim harmless-sounding to us, his example was making paperclips, and turn everything to it. In *Superintelligence* he called solving the problem of controlling it “the essential task of our age”.

**AlphaGo** · *2016 · Go*  
DeepMind’s system beat Lee Sedol at Go, a game long thought too subtle for machines, with moves experts called creative.

**The transformer** · *2017 · attention*  
Google researchers published “Attention Is All You Need”: a design that reads whole passages at once. Nearly every large language model is built on it. See [Language Models](how-it-works.md).

**Hinton, Bengio and LeCun** · *2018 · the Turing Award*  
Computing’s highest prize, for deep learning: three who kept at neural networks through the winters.

**Stuart Russell** · *2019 · human compatible*  
Co-author of the standard AI textbook. He argues machines should be built uncertain about what we want, so they defer to us and accept being switched off.

### The race, 2020s

**Chatbots** · *2022 on*  
ChatGPT, built on a large language model, reached an estimated 100 million monthly users within about two months of its launch in November 2022, by an analysts’ estimate from UBS. Rivals followed from many companies and countries.

**Emily Bender, Timnit Gebru and others** · *2021 · stochastic parrots*  
Warned that huge language models repeat the biases of their data, cost much energy, and produce fluent text that people mistake for understanding. Harms now, not in the future.

**Geoffrey Hinton** · *2023 and 2024*  
Left Google in 2023 to speak freely about the risks of the systems he helped make possible. Shared the 2024 Nobel prize in physics with John Hopfield for the foundations of neural networks.

**Eliezer Yudkowsky** · *2023 · shut it down*  
A long-time writer on AI risk. In *Time* he called for an indefinite worldwide halt to training larger systems, arguing that we do not know how to control them.

**The extinction statement** · *2023*  
Hundreds of researchers and company heads signed one sentence: “Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.”

**Yann LeCun** · *The other side*  
Argues today’s systems are far from human intelligence, that fears of takeover are overblown, and that open models spread the benefits and the checks.

### What they thought would come

<figure><img src="../../.gitbook/assets/ai/ai-03.svg" alt="A rough map of thinkers. Across: how far they think AI will go, from a limited tool to beyond us. Up: how worried they are. Lovelace, Dreyfus and Searle sit low and to the left; Bender and Gebru to the left but worried about harms now; Simon, Minsky, LeCun and Kurzweil far to the right and calm; Good, Vinge, Russell, Hinton, Bostrom and Yudkowsky far to the right and worried"><figcaption><p>Our rough reading of where each stands, not their own words. Across: how far they expect AI to go. Up: how worried they are, about the future or about harms now.</p></figcaption></figure>

**It will stay a tool** · *Lovelace, Dreyfus, Searle*  
Machines do what we order, or imitate understanding without having it. The danger is in how people use them.

**It will lift us** · *Simon, Minsky, Kurzweil*  
Machines will match and pass us, and we will be better for it, perhaps by merging with them.

**It could escape us** · *von Neumann, Good, Vinge, Bostrom, Yudkowsky, Russell, Hinton*  
A machine smarter than us, with goals not quite ours, may be the last thing we control. The question is whether we can align it first.

**Watch the harms now** · *Wiener, Weizenbaum, Bender, Gebru*  
Before any superintelligence: bias, surveillance, lost work, and choices handed to systems no one can question.

{% hint style="success" %}

**Notice the pattern**

The pioneers were wrong about timing in both directions. Simon expected human-level machines by 1985; Minsky and Papert’s doubts held back the networks that later worked. Confident forecasts, hopeful or fearful, have rarely been good guides. Better to watch what systems actually do, and who controls them.

{% endhint %}
