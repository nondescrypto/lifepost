# AI

How machines learn from examples, how language models write one word at a time, and what that means for us.

### History

How we went from rewiring machines by hand to asking them questions in plain words, and what the people who built them thought would happen.

#### Evolution of programs

A program is how we tell a machine what to do. In eighty years we have gone from plugging in cables to asking in plain words, and each step handed more of the work, and more of the understanding, to the machine.

![Six rising steps: wire the machine in the 1940s, store the program in 1945, write the rules by hand from the 1950s to 80s, learn the rules from labelled examples in the 1990s, learn the features from raw data from 2012, and ask in plain words in the 2020s](../.gitbook/assets/ai/ai-01.svg)

*Six steps, each built on the one before. None has gone away: all six are still in use.*

##### Wire it

*1940s*

Early machines such as ENIAC (1945) were programmed by setting switches and plugging cables. A new task could take days of rewiring.

##### Store it

*1945*

John von Neumann’s report on the EDVAC described keeping the program in memory beside the data, so a new program is just new data. Nearly every computer since works this way. See [Compute](compute.md).

##### Write the rules

*1950s to 80s*

Languages such as FORTRAN (1957) let people write steps in something close to maths and English. The first AI wrote knowledge as rules too: the expert systems of the 1980s held thousands of if-then rules taken from specialists.

##### Learn the rules

*1990s*

Instead of rules, give examples with the right answers. Statistical methods find the pattern. Spam filters learned from emails people had marked as spam.

##### Learn the features

*2012 on*

Earlier learning needed people to choose what to measure. Deep networks take raw pixels, sound or text and work out what matters themselves, given enough data and chips. See Learning.

##### Ask it

*2020s*

A model trained on much of the written web can do many tasks with no new training. You describe what you want in words. The program is the request; the rules are hidden in billions of weights.

##### The two ways today

Underneath, programs are still either written or learned. Asking a model is the newest form of learning.

|  | Writing the rules | Learning from examples | Asking a model |
| --- | --- | --- | --- |
| You give it | Rules, step by step | Examples with answers | A request in words |
| Who knows why | The programmer | No one, fully | No one, fully |
| Strengths | Clear, checkable, cheap to run | Copes with messy, real cases | One model, many tasks |
| Weaknesses | Brittle when the world changes | Needs data, and copies its biases | Can be confidently wrong; costly to build |
| A spam filter | “If it says *free money*, block it” | Trained on millions of marked emails | “Is this email a scam? Why?” |
| Used for | Banking, tax, safety systems | Search, feeds, photos, speech | Writing, coding, chat, search |

##### Most systems mix them

A bank may use a learned model to flag a strange payment, and written rules to decide what happens next. Rules are kept where we need to check every step; learning where the world is too messy to write down.

#### A short history

From a poet’s daughter imagining a machine that could compose music, to systems that write. And through it all, an argument about what such machines are, and what they will become.

![A line of hope and money for AI from 1940 to today. It rises after the 1956 Dartmouth meeting, falls into a first winter from about 1974 to 1980, rises with expert systems in the mid-1980s, falls into a second winter around 1987 to 1993, then climbs with Deep Blue, deep learning from 2012 and chatbots from 2022. Illustrative](../.gitbook/assets/ai/ai-02.svg)

*Illustrative. AI has risen and fallen twice on promises it could not yet keep. The winters came when hope ran ahead of results.*

##### Dreams, to 1950

###### Ada Lovelace

*1843 · the first program*

Writing on Charles Babbage’s Analytical Engine, she published what is often called the first program, and saw it could work on any symbols, even music. But she drew a line: “The Analytical Engine has no pretensions whatever to originate anything. It can do whatever we know how to order it to perform.”

###### Alan Turing

*1936 and 1950 · can machines think?*

In 1936 he described a universal machine that could carry out any procedure. In 1950 he asked “Can machines think?” and proposed a test: can it pass for a person in conversation? He suggested building a “child machine” and teaching it, and answered Lovelace: machines might surprise us.

###### Warren McCulloch and Walter Pitts

*1943 · the model neuron*

Showed that simple on-off units, wired like neurons, could compute logic. The seed of every neural network since.

###### John von Neumann

*1945 to 1958 · the stored program*

Laid out the design of the modern computer, studied machines that could copy themselves, and compared computers with brains in *The Computer and the Brain*. His friend Stanislaw Ulam recalled him speaking of “ever accelerating progress of technology” approaching “some essential singularity”, beyond which human affairs “could not continue”. It is the earliest known use of “singularity” in this sense.

###### Norbert Wiener

*1948 · cybernetics*

Founded the study of feedback and control in animals and machines. In 1960 he warned: “we had better be quite sure that the purpose put into the machine is the purpose which we really desire.”

###### Claude Shannon

*1948 to 1950 · information*

Founded information theory, the maths of signals and bits, and in 1950 described how a computer might be programmed to play chess.

##### The birth, 1950s and 60s

###### The Dartmouth workshop

*1956 · a field is named*

John McCarthy coined “artificial intelligence” for a summer meeting with Marvin Minsky, Claude Shannon and Nathaniel Rochester. Their proposal claimed “every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it.”

###### Allen Newell and Herbert Simon

*1956 · reasoning by rules*

Their Logic Theorist proved theorems from *Principia Mathematica*. Simon predicted in 1965 that “machines will be capable, within twenty years, of doing any work a man can do.”

###### Frank Rosenblatt

*1958 · the perceptron*

A machine that learned to sort simple images by adjusting its own weights. The press reported the Navy expected it to “walk, talk, see, write, reproduce itself and be conscious of its existence.”

###### I. J. Good

*1965 · the intelligence explosion*

A codebreaker with Turing, he reasoned that a machine better than us at designing machines would design better ones still: “the first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control.”

###### Joseph Weizenbaum

*1966 · ELIZA*

Wrote a simple program that mimicked a therapist by turning statements into questions. People confided in it as if it understood. Alarmed, he argued in *Computer Power and Human Reason* (1976) that some choices should never be handed to machines.

###### Marvin Minsky and Seymour Papert

*1969 · the limits*

Their book *Perceptrons* proved what single-layer networks could not learn. Interest and money for neural networks faded for more than a decade.

##### Winters and rules, 1970s to 90s

###### The first winter

*1973 · promises unkept*

In Britain the Lighthill report found AI had fallen far short of its promises, and funding was cut there and in the United States.

###### Hubert Dreyfus

*1972 · what computers can’t do*

A philosopher who argued that much of what we know is know-how, body and context, which cannot be written down as rules. Derided at the time; much of it proved right about rule-based AI.

###### John Searle

*1980 · the Chinese room*

A person following rules to answer notes in Chinese, without knowing Chinese, would pass for a speaker. Following rules for symbols, he argued, is not understanding.

###### Expert systems

*1980s · boom and bust*

Rule-based systems such as XCON, which configured computer orders for DEC, made money and drew investment. They proved costly to keep up to date, and the market collapsed in the late 1980s: the second winter.

###### Rumelhart, Hinton and Williams

*1986 · backpropagation*

Showed how to train networks with many layers by passing the error backwards. See Backpropagation.

###### Yann LeCun

*1989 · reading handwriting*

A convolutional network read handwritten postcodes; its descendants read cheques for banks.

###### Vernor Vinge

*1993 · the singularity*

A mathematician and novelist: “Within thirty years, we will have the technological means to create superhuman intelligence. Shortly after, the human era will be ended.”

###### Deep Blue

*1997 · chess*

IBM’s machine beat the world champion Garry Kasparov, by searching millions of positions a second rather than learning.

##### Deep learning, 2000s and 10s

###### Ray Kurzweil

*2005 · the singularity is near*

Predicted machines would pass human intelligence and that we would merge with them, around 2045: the hopeful version of Vinge’s idea.

###### Fei-Fei Li

*2009 · ImageNet*

Gathered millions of labelled images into one set and a yearly contest. It showed that data, not only clever methods, drives progress.

###### AlexNet

*2012 · deep learning arrives*

Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton trained a deep network on graphics chips and cut the error in the ImageNet contest sharply. The field turned almost overnight.

###### Nick Bostrom

*2014 · superintelligence*

A philosopher who argued that intelligence and goals are separate: a very capable system could pursue an aim harmless-sounding to us, his example was making paperclips, and turn everything to it. In *Superintelligence* he called solving the problem of controlling it “the essential task of our age”.

###### AlphaGo

*2016 · Go*

DeepMind’s system beat Lee Sedol at Go, a game long thought too subtle for machines, with moves experts called creative.

###### The transformer

*2017 · attention*

Google researchers published “Attention Is All You Need”: a design that reads whole passages at once. Nearly every large language model is built on it. See Language Models.

###### Hinton, Bengio and LeCun

*2018 · the Turing Award*

Computing’s highest prize, for deep learning: three who kept at neural networks through the winters.

###### Stuart Russell

*2019 · human compatible*

Co-author of the standard AI textbook. He argues machines should be built uncertain about what we want, so they defer to us and accept being switched off.

##### The race, 2020s

###### Chatbots

*2022 on*

ChatGPT, built on a large language model, reached an estimated 100 million monthly users within about two months of its launch in November 2022, by an analysts’ estimate from UBS. Rivals followed from many companies and countries.

###### Emily Bender, Timnit Gebru and others

*2021 · stochastic parrots*

Warned that huge language models repeat the biases of their data, cost much energy, and produce fluent text that people mistake for understanding. Harms now, not in the future.

###### Geoffrey Hinton

*2023 and 2024*

Left Google in 2023 to speak freely about the risks of the systems he helped make possible. Shared the 2024 Nobel prize in physics with John Hopfield for the foundations of neural networks.

###### Eliezer Yudkowsky

*2023 · shut it down*

A long-time writer on AI risk. In *Time* he called for an indefinite worldwide halt to training larger systems, arguing that we do not know how to control them.

###### The extinction statement

*2023*

Hundreds of researchers and company heads signed one sentence: “Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.”

###### Yann LeCun

*The other side*

Argues today’s systems are far from human intelligence, that fears of takeover are overblown, and that open models spread the benefits and the checks.

##### What they thought would come

![A rough map of thinkers. Across: how far they think AI will go, from a limited tool to beyond us. Up: how worried they are. Lovelace, Dreyfus and Searle sit low and to the left; Bender and Gebru to the left but worried about harms now; Simon, Minsky, LeCun and Kurzweil far to the right and calm; Good, Vinge, Russell, Hinton, Bostrom and Yudkowsky far to the right and worried](../.gitbook/assets/ai/ai-03.svg)

*Our rough reading of where each stands, not their own words. Across: how far they expect AI to go. Up: how worried they are, about the future or about harms now.*

###### It will stay a tool

*Lovelace, Dreyfus, Searle*

Machines do what we order, or imitate understanding without having it. The danger is in how people use them.

###### It will lift us

*Simon, Minsky, Kurzweil*

Machines will match and pass us, and we will be better for it, perhaps by merging with them.

###### It could escape us

*von Neumann, Good, Vinge, Bostrom, Yudkowsky, Russell, Hinton*

A machine smarter than us, with goals not quite ours, may be the last thing we control. The question is whether we can align it first.

###### Watch the harms now

*Wiener, Weizenbaum, Bender, Gebru*

Before any superintelligence: bias, surveillance, lost work, and choices handed to systems no one can question.

###### Notice the pattern

The pioneers were wrong about timing in both directions. Simon expected human-level machines by 1985; Minsky and Papert’s doubts held back the networks that later worked. Confident forecasts, hopeful or fearful, have rarely been good guides. Better to watch what systems actually do, and who controls them.

## How It Works

#### Neurons

A neural network is made of tiny, simple parts, loosely inspired by brain cells. Each one does almost nothing. Billions together do a great deal.

##### One neuron

Each neuron does one small sum. Here is one, worked through with real numbers.

![One neuron worked through. Inputs 0.5, 0.8 and 0.2 are multiplied by weights 0.9, minus 0.4 and 1.5, giving 0.45, minus 0.32 and 0.30. These add to 0.43, plus a bias of 0.1 makes 0.53. The squash rule turns anything below zero into zero, so 0.53 passes through as the output](../.gitbook/assets/ai/ai-04.svg)

*Multiply each input by its weight, add them up with a bias, and squash the result. That is all one neuron does.*

###### Inputs

*Numbers in*

Numbers from the world, such as the brightness of pixels, or the outputs of the neurons in the layer before.

###### Weights

*How much each matters*

A weight above zero passes a signal on, below zero pushes against it, near zero ignores it. Training changes the weights, and nothing else.

###### Bias

*A starting lean*

One more number added to the sum, so a neuron can lean towards firing, or away from it, before any input arrives.

###### Squash

*The activation*

A simple rule bends the sum, here: anything below zero becomes zero. Without that bend, a stack of layers would add up to one plain sum, and could only draw straight lines.

###### Loosely like a brain cell

A real neuron is a living cell that gathers signals through thousands of branches and fires in spikes over time, shaped by chemistry. The artificial neuron borrows only the outline: many inputs, weighed, one output. It is a few lines of arithmetic.

##### A network

![A small neural network: three inputs, two hidden layers of five, two outputs, every node joined to every node in the next layer](../.gitbook/assets/ai/ai-05.svg)

*Every line is a weight. Learning means adjusting them. Large models have billions to trillions of weights.*

###### Input layer

*What it is given*

One neuron for each number fed in: every pixel of a picture, or every number that stands for a word.

###### Hidden layers

*Where the work happens*

Each layer takes the last one’s outputs as its inputs. “Deep” learning just means many hidden layers: tens, sometimes over a hundred.

###### Output layer

*Its answer*

One neuron per possible answer, each giving a score: cat or dog, spam or not, or every word that could come next.

###### Layers find layers of meaning

In a network that looks at pictures, early layers come to detect edges, middle layers textures and shapes, later layers eyes, wheels or faces. Nobody tells them to. It emerges from training, and researchers can see it by asking what makes each part fire.

##### Kinds of network

The neurons are much the same. What differs is how they are wired, and that suits each kind to a kind of task.

###### Feed-forward

*The simplest*

Each layer feeds the next, from input to output, as in the drawing. Still a part of almost every larger design.

###### Convolutional

*For pictures*

Slides small pattern-finders across an image, so an edge or an eye is found wherever it appears. Behind face unlock and medical scans.

###### Recurrent

*For sequences*

Reads one piece at a time, carrying a memory forward. Was used for speech and translation, but forgets over long passages and cannot be run in parallel.

###### Transformer

*For language, and more*

Every piece looks at every other piece at once, through attention. Trains fast on many chips; now used for text, images, sound and code. See Language Models.

###### Diffusion

*For making images*

Learns to remove noise from pictures. To make a new one, it starts from pure static and cleans it step by step towards a description.

###### Mixture of experts

*For size*

Splits a big network into many smaller “experts” and sends each word to only a few, so a huge model costs less to run.

##### Brains and networks

The comparison is everywhere, and it is only partly true.

|  | A human brain | A large network |
| --- | --- | --- |
| Parts | About 86 billion neurons | Millions of artificial neurons |
| Connections | Perhaps 100 trillion synapses | Billions to trillions of weights |
| Power | About 20 watts | Training uses data centres drawing millions of watts for months |
| Learning | All the time, often from a few examples | Mostly once, from vast data; then the weights are frozen |
| Signals | Spikes in time, chemistry, timing | Numbers passed through in one sweep |
| Knows it is learning | Yes | No |

###### Inspired by, not a copy

Counting weights against synapses flatters the machine: a single real neuron may do the work of a small network on its own. Brains learn from little, run on a meal, and live in a body. Networks learn from far more than any person could read, and are good in different ways.

#### Learning

A new network starts with random weights and guesses badly. Training nudges every weight, a tiny bit, billions of times, toward better guesses.

##### The loop

![A loop of four steps around a circle: guess, compare, blame, nudge, and back to guess. In the middle: repeat, over millions of examples](../.gitbook/assets/ai/ai-06.svg)

*Training is one small loop, run again and again until the network’s guesses are good.*

##### Backpropagation

How does a network know which of its billions of weights to blame for a wrong answer?

![A network of four layers. Above, an arrow runs forward from inputs to outputs: the example makes a guess. The guess is compared with the answer to give an error. Below, an arrow runs backward from outputs to inputs: the error is shared back, so each weight learns its part of the blame](../.gitbook/assets/ai/ai-07.svg)

*Forward to guess, backward to learn. One pass each way, for every batch of examples.*

###### Passing the blame backwards

The output is wrong by some amount. Backpropagation uses the chain rule from calculus to share that error back through the layers: this weight pushed the answer too high by this much, that one too low. Each weight learns which way to move, and how far. It is one clean idea that makes training deep networks possible.

###### The chain rule

*Like gears*

If one gear turns the next twice as fast, and that one turns a third three times as fast, the first turns the third six times as fast. Multiplying along the chain, layer by layer, tells each weight how much it moved the final answer.

###### All at once

*Why it is fast*

One backward pass works out the blame for every weight together, not one at a time. That is what lets billions of weights be trained.

###### Graphics chips

*Why it took off*

The sums are mostly multiplying large grids of numbers, the same work chips for video games were built for. From 2012 they made deep networks practical.

##### Walking downhill

Once each weight knows which way is downhill, training takes a step. This is gradient descent.

![Two valleys showing error. Left: a ball takes small steps down the slope and settles near the bottom. Right: with too large a step it leaps from one side of the valley to the other and never settles](../.gitbook/assets/ai/ai-08.svg)

*Height is error. The aim is the bottom of the valley; the step size, the learning rate, decides whether you get there.*

###### The landscape

*Error*

Picture every possible setting of the weights as a landscape, with height as error.

###### In fog

*Gradient descent*

You cannot see the valley, only the slope under your feet. Step downhill, again and again.

###### Step size

*Learning rate*

Too big and you leap over the valley, or climb out of it. Too small and you never arrive.

###### A few at a time

*Batches*

Measuring the slope over all the data would take too long, so each step uses a small batch of examples. The slope is rough, but steps are quick, and the roughness can even help.

###### Billions of directions

A real landscape has one direction for every weight: billions of them, impossible to picture. It was feared training would get stuck in small dips. In very large networks it seldom does: there is almost always some direction that still leads down.

##### Data and overfitting

A network can learn the pattern, or just memorise the examples. Only the first is useful.

![The same nine points fitted three ways. Too simple: a straight line misses the curve. About right: a smooth curve follows the trend. Too exact: a wiggly line passes through every point, memorising the noise, and will guess badly on new points](../.gitbook/assets/ai/ai-09.svg)

*Too simple, about right, too exact. The wiggly line scores perfectly on these points and guesses badly on the next.*

###### Training set

*What it learns from*

The examples whose answers it sees, over and over.

###### Test set

*What it is judged on*

Examples kept back and never trained on. Only these show whether it has learned the pattern or memorised the answers.

###### Overfitting

*Learning the noise*

Like a student who memorises last year’s exam: perfect on old questions, lost on new ones. More data, and stopping early, are the usual cures.

###### In, out

*Data decides*

A network learns whatever is in its examples, including gaps and prejudice. If past hiring favoured men, a model trained on it will too. See An Honest Look.

##### Kinds of learning

The loop is the same. What changes is where the right answers come from.

| Kind | Where the answers come from | Used for |
| --- | --- | --- |
| Supervised | People label examples: this photo is a cat | Sorting photos, spam, reading scans |
| Self-supervised | The data marks itself: hide the next word, then guess it | Training language models on the written web |
| Reinforcement | Rewards for good outcomes, after trying | Games such as Go, robots, practising problems with checkable answers |
| Unsupervised | None: it finds groups and shapes on its own | Grouping customers, spotting the unusual |

###### Why self-supervised changed everything

Labelling by hand is slow and costly, so labelled data was always scarce. Text labels itself: every sentence is a lesson in what word comes next. That opened the whole written web as training data, and made today’s language models possible.

#### Language models

A large language model is a very big network trained on one task: given some text, predict what comes next. Nearly everything else follows from that.

##### How it works

Four steps, from your words to its next word, then round again.

![How a language model reads. One: the text the goats ate the is cut into tokens. Two: each token becomes a long list of numbers. Three: the lists pass through dozens of layers of attention and feed-forward. Four: out comes a score for every possible next token, here grass 41 percent, hay 22, leaves 12, fence 5. Illustrative numbers](../.gitbook/assets/ai/ai-10.svg)

*Illustrative numbers. A real model scores every token it knows, often over a hundred thousand of them.*

###### 1 · Tokens

*Cut*

Text is cut into pieces: words and parts of words. See Tokens.

###### 2 · Numbers

*Embed*

Each piece becomes a long list of numbers, thousands long, where pieces with similar meanings sit close together.

###### 3 · Layers

*Attend and think*

Dozens of layers, each with attention, where pieces look at one another, and a feed-forward part, where much of what it knows is stored.

###### 4 · Scores

*Predict*

The last layer gives a score to every possible next token. One is picked; see The Next Word.

###### One token at a time

The chosen token is added to the text, and the whole thing runs again to choose the next. A page-long answer is that loop run hundreds of times. The model never plans the whole reply in advance in words; any plan lives only in its numbers.

##### Tokens

A model does not see letters or words. It sees tokens.

![The sentence the farmer’s unbelievably patient goats, cut into tokens: The, farmer, apostrophe s, un, believ, ably, patient, goats, full stop. Each has a number. Illustrative: every model cuts text its own way](../.gitbook/assets/ai/ai-11.svg)

*Illustrative: every model cuts text its own way, and the numbers here are made up.*

###### Why pieces

*A fixed vocabulary*

With a set list of common pieces, any word, name or typo can still be spelled out, without a dictionary of every word.

###### How long

*About three quarters of a word*

In English, a token is on average about four letters. A thousand tokens is roughly 750 words.

###### Not all languages alike

*Fair cost*

Languages less common in the training text are cut into more pieces, so the same message can cost several times as many tokens, and so more time and money.

###### Blind to letters

*Why it miscounts*

Seeing *strawberry* as two or three pieces, not ten letters, is why models long stumbled when asked how many r’s it has.

##### Attention

The key idea of the 2017 transformer: let every word look at every other word.

![The sentence the farmer fed the goats because they were hungry. From the word they, curved lines reach back to each earlier word. The thickest goes to goats, about two thirds of its attention; a thinner one to farmer; the rest are faint. Illustrative numbers](../.gitbook/assets/ai/ai-12.svg)

*Illustrative. One attention head in one layer: “they” looks back and gives most of its attention to “goats”.*

###### Who are “they”?

In “the farmer fed the goats because they were hungry”, the word “they” must look back to “goats”, not “farmer”. Attention lets each word weigh every other word and take in what it needs from them. Stacked dozens of times, it captures grammar, facts, style and patterns of reasoning.

###### Many heads

*Many questions at once*

Each layer has many attention heads. One may track who “they” is, another the tense, another a bracket left open many lines ago.

###### Meaning shifts

*Context*

The same token starts with the same numbers, but after attention “bank” by a river and “bank” with money carry different meanings.

###### Context window

*How much it can see*

Everything it attends to must fit in its window. GPT-3, in 2020, saw about 2,000 tokens; many models now take hundreds of thousands, and some a million. Each new token looks at all before it, so long texts cost more.

##### How it is trained

A modern assistant is made in stages. The first is enormous; the rest shape how it behaves.

![Four stages of training a language model. Pretraining: predict the next word across trillions of tokens, which takes by far the most computing and gives knowledge of language but no manners. Fine-tuning: copy thousands of examples of good answers, so it follows instructions. Feedback: people or another model rate answers, making it more helpful and careful. Practice: solve problems whose answers can be checked, so it reasons through harder tasks](../.gitbook/assets/ai/ai-13.svg)

*The stages vary between companies, and the later ones are often repeated and mixed.*

| Stage | What happens | Gives |
| --- | --- | --- |
| Pretraining | Predict the next token across trillions of tokens of books, websites and code | Knowledge of language and the world, but no manners: it continues text rather than answering |
| Fine-tuning | Learn from many thousands of examples of good questions and answers | An assistant that follows instructions |
| Feedback | People, or other models following written principles, compare answers; the model learns to prefer the better ones | More helpful, more honest, more careful |
| Practice | Reinforcement learning on problems whose answers can be checked, such as maths and code | Working through harder problems step by step |

###### The scale

*Then*

GPT-3, in 2020, had 175 billion weights and was trained on about 300 billion tokens.

###### The scale

*Now*

Meta’s Llama 3, in 2024, was trained on over 15 trillion tokens. The largest training runs are reported to cost over a hundred million dollars.

###### Scaling laws

*Why so big*

Researchers found error falls steadily as weights, data and computing grow together. That finding drove the race to build ever larger models.

##### Patterns, not lookup

What is inside, and why it can be both brilliant and wrong.

###### It does not search its memory

There is no database of sentences inside. Everything it learned is spread across its weights as patterns: how words follow words, how arguments run, how code fits together. When it writes, it is generating the most fitting continuation of the patterns it has seen, one token at a time. That is why it can write things no one has written, and why it can state falsehoods fluently.

###### Hallucination

*Fluent, and false*

It was trained to sound right, which is not the same as being right. Asked for a source it does not know, it may invent one that looks real. Check anything that matters.

###### Knowledge cutoff

*Frozen in time*

It knows nothing that happened after its training text was gathered, unless it is told, or given search.

###### Can we see inside?

*Interpretability*

Researchers are learning to find “features” in the numbers, such as one for the Golden Gate Bridge in an Anthropic model, in 2024. Turned up, the model talked of little else. It is early work: most of what happens inside is still not understood.

##### Reasoning and tools

On its own, a model only predicts text. Much of what assistants now do comes from what is built around it.

![A question goes to the model, which decides what it needs. It can call out to tools such as search, a calculator or running code, read what comes back, and then answer](../.gitbook/assets/ai/ai-14.svg)

*The model writes a request, a program runs the tool, and the result is added to its text before it carries on.*

###### Thinking out loud

*Reasoning*

Writing out working before the answer helps, as it does for people. “Reasoning” models are trained in the practice stage to do this at length, and do far better at maths and code.

###### Tools

*Search, sums, code*

A model is unreliable at long arithmetic and does not know today’s news. Given tools, it can look things up, calculate exactly, and run code to test it.

###### Bringing documents

*Retrieval*

Your own files can be searched and the relevant parts placed in its window, so it answers from them rather than memory.

###### Agents

*Many steps*

Run in a loop, plan, act, look at the result, act again, a model can carry out long tasks. Each step can go wrong, and errors add up, so people still need to check.

#### The next word

A toy version of the last step. The model has scored possible next words. Temperature decides how boldly it picks among them.

> Interactive on the website; anything shown below uses its default settings.

The farmer planted the …

seeds*35%*

trees*24%*

corn*16%*

rice*11%*

field*7%*

garden*6%*

wrong*2%*

moon*0%*

##### Low temperature

*Safe*

Almost always the likeliest word. Predictable, sometimes dull.

##### High temperature

*Bold*

Unlikely words get a real chance. Creative, sometimes nonsense.

##### Over and over

*A whole answer*

A long reply is this step repeated thousands of times, each word chosen in the light of all before it.

##### Greedy

*Always the top*

Take the highest score every time. Repeatable, but prone to dull loops of the same phrase.

##### Temperature

*Sharpen or flatten*

Divide the scores before turning them into chances. Below 1 the favourite grows stronger; above 1 the long shots catch up.

##### Top-p

*Cut the long tail*

Keep only the likeliest words that together make up, say, 90% of the chance, and pick among those. Bold, without picking nonsense.

##### Same question, new answer

*Why it varies*

Because a word is drawn by chance at each step, one early difference leads the whole reply down another path. Ask twice, and you may get two answers.

## Living With It

#### An honest look

Remarkable tools, real costs, and open questions.

#### Does it understand?

##### Still argued

Some researchers call language models “stochastic parrots”: stitching together patterns with no grasp of meaning. Others point to studies where models build internal maps of what they read, such as the state of a board game they were never shown. Most likely the truth is in between, and the word “understand” needs new care.

##### The costs

Energy, water, money, materials and hidden work: see The Costs.

#### The costs

A single answer costs very little. Billions of them, and the race to build ever larger models, cost a great deal: in energy, water, money, materials and people’s work.

##### Energy

![Bar chart of electricity used. One AI text answer: 0.24 watt-hours, Google’s 2025 median for Gemini. An LED bulb for an hour: 10. Charging a phone: about 15. Boiling a litre of water: about 95](../.gitbook/assets/ai/ai-15.svg)

*One answer, against everyday things. Google’s figure is its own, for a median text prompt in May 2025, and has not been independently checked.*

###### All data centres

*The world*

About 415 terawatt-hours in 2024, roughly 1.5% of the world’s electricity. The IEA expects that to more than double, to about 945, by 2030, with AI the main driver.

###### Where they cluster

*Places*

In the US, data centres used about 4.4% of electricity in 2023, and could use 6.7 to 12% by 2028. In Ireland they used 22% in 2024, up from 5% in 2015.

###### Training

*Once, but huge*

Training GPT-3, in 2020, was estimated at about 1,300 megawatt-hours, as much as over a hundred American homes use in a year. Today’s largest models use many times more.

###### Answering

*Small, but endless*

Once a model is popular, answering questions soon uses more energy than training it did. Reasoning models, which write long working before they answer, use far more per question.

###### Cheaper each, more in all

Google says the energy per answer fell 33-fold in a single year. But when something gets cheaper, we use more of it: the Jevons paradox. So far, total use is rising fast. Much of the new power comes from gas; some companies are reopening nuclear plants.

##### Water

###### Cooling

*Why water*

Chips run hot. Many data centres cool them by evaporating water, which leaves the area as vapour. Power plants that supply them use water too.

###### Per answer

*Five drops*

Google puts a median text prompt at about 0.26 millilitres, five drops. Critics say this leaves out the water used to make its electricity, which can be far more.

###### In all

*The US*

American data centres used about 66 billion litres of water directly in 2023, three times as much as in 2014, most of it in the largest sites.

###### Where it hurts

*Dry places*

The total is small next to farming. The trouble is local: data centres have been built in dry regions of the US, Chile, Uruguay and Spain, where residents have protested over scarce water.

##### Money

###### Training

*Rising fast*

The cost of the final training run for the largest models has grown about 2.4 times a year since 2016. GPT-4’s was estimated at about $40 million in chips and power, before staff and experiments.

###### Building

*Hundreds of billions*

Microsoft, Alphabet, Amazon and Meta spent around $410 billion on buildings and machines in 2025, much of it for AI.

###### Per answer

*Falling fast*

Epoch AI found the price of reaching GPT-4’s score on a hard science test fell about 40-fold a year; across tasks, the fall ranged from 9-fold to 900-fold a year.

###### Who pays

*Not yet clear*

Subscriptions and business fees do not yet cover the spending. Investors are betting it will pay off. If it does not, the bill falls on them, on pension funds, and on towns left with empty buildings.

###### A bubble?

Railways in the 1840s and the internet in the late 1990s both drew far more money than they earned at first. Both crashed, and both changed the world anyway. Whether AI follows that path, is a real boom, or a bubble, is argued by serious people on all sides.

##### Chips and materials

![Five steps in the life of an AI system: mine and make chips, costing minerals and water; build data centres, costing land and grid; train once, for months, costing vast energy; answer billions of times, costing energy and water; replace chips every few years, leaving e-waste](../.gitbook/assets/ai/ai-16.svg)

*Each step leaves its own cost, long before and after any answer.*

###### Chips

*Few makers*

Most AI chips are designed by one company, Nvidia, and nearly all the most advanced are made by one, TSMC, in Taiwan. A fragile chain, and a cause of rivalry between nations.

###### Metals

*From the ground*

Copper, silicon, gallium, rare earths, and metals for the batteries and power lines, mined with real costs to land and people.

###### Short lives

*E-waste*

AI chips are run hard and replaced every few years by faster ones. Much of the old hardware is not recycled.

###### Land and grid

*Local strain*

A large data centre can need as much power as a city. New ones wait years for grid connections, and some places, such as Dublin, have paused them.

##### Hidden work

###### Labelling

*Behind the curtain*

Models are shaped by people who label data and rate answers, often in Kenya, the Philippines, India and Venezuela, paid by the task.

###### The worst of it

*Content moderation*

In 2023, *Time* reported that Kenyan workers paid about $1.32 to $2 an hour read descriptions of violence and abuse, to teach ChatGPT what to refuse. Several described lasting harm.

###### Writers and artists

*Consent*

Models were trained on books, art, music and code, mostly without asking or paying. Dozens of lawsuits followed. In 2025, Anthropic agreed to pay $1.5 billion to authors whose books it had copied from pirate sites.

###### Jobs

*Change*

Some work changes, some vanishes, some appears. Translators, illustrators and call centres felt it first.

##### Other costs

| Cost | What |
| --- | --- |
| Made-up facts | Fluent, confident and wrong. Check anything that matters |
| Bias | It learns the slants of its training text |
| Power | The largest models are held by a few companies and states |
| Thinking | Easy answers can weaken the skills they replace |
| Attention | Endless generated content, some of it made to deceive, makes the real harder to find |

#### Using it well

A brilliant, tireless assistant that sometimes makes things up. Treat it that way.

##### Think first

*Your mind*

Draft your own idea, then ask. Use it to sharpen thinking, not skip it.

##### Check

*Facts*

Ask for sources and open them. Never trust a number you did not verify.

##### Guard secrets

*Privacy*

What you paste may be stored and read. See [Privacy](foss.md).

##### Run it yourself

*Local*

Open-weight models such as Llama, Mistral, Qwen and DeepSeek run on your own computer with tools like Ollama or llama.cpp. Nothing leaves the room.

### Vision

AI in the oceanic circle: small, open and local, serving people and places rather than gathering them up.

#### A village model

*Local*

An open model on a solar-powered server, owned by the community, answering in the local language, with no data leaving the valley.

#### Knowledge on tap

*Learning*

A patient tutor for every child, a guide for every farmer and builder, a first opinion before the clinic: always pointing back to people and sources.

#### Tools, not masters

*Judgement*

Machines draft, humans decide. Skills kept alive, not handed over.

#### Within limits

*Energy*

Models sized to the job and the sun, not ever bigger for their own sake.

#### Shared like code

*Commons*

Open weights, open data and open research, so no one company holds the keys. See [FOSS & Privacy](foss.md).

### Sources

#### History

- [ENIAC](https://en.wikipedia.org/wiki/ENIAC)
  Programmed by cables and switches.
- [First Draft of a Report on the EDVAC](https://en.wikipedia.org/wiki/First_Draft_of_a_Report_on_the_EDVAC)
  Von Neumann, 1945.
- [Expert system](https://en.wikipedia.org/wiki/Expert_system)
  Rules from specialists.
- [Ada Lovelace](https://en.wikipedia.org/wiki/Ada_Lovelace)
  Notes on the Analytical Engine, 1843.
- [Computing Machinery and Intelligence](https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence)
  Turing, 1950.
- [Technological singularity](https://en.wikipedia.org/wiki/Technological_singularity)
  From von Neumann and Ulam to Vinge and Kurzweil.
- [Cybernetics](https://en.wikipedia.org/wiki/Cybernetics:_Or_Control_and_Communication_in_the_Animal_and_the_Machine)
  Wiener, 1948.
- [Dartmouth workshop](https://en.wikipedia.org/wiki/Dartmouth_workshop)
  1956.
- [Logic Theorist](https://en.wikipedia.org/wiki/Logic_Theorist)
  Newell and Simon.
- [Perceptron](https://en.wikipedia.org/wiki/Perceptron)
  Rosenblatt, 1958.
- [ELIZA](https://en.wikipedia.org/wiki/ELIZA)
  Weizenbaum, 1966.
- [I. J. Good](https://en.wikipedia.org/wiki/I._J._Good)
  The intelligence explosion.
- [Perceptrons](https://en.wikipedia.org/wiki/Perceptrons_(book))
  Minsky and Papert, 1969.
- [Lighthill report](https://en.wikipedia.org/wiki/Lighthill_report)
  1973.
- [AI winter](https://en.wikipedia.org/wiki/AI_winter)
  Both of them.
- [Hubert Dreyfus](https://en.wikipedia.org/wiki/Hubert_Dreyfus%27s_views_on_artificial_intelligence)
  What computers can’t do.
- [Chinese room](https://en.wikipedia.org/wiki/Chinese_room)
  Searle, 1980.
- [Vernor Vinge](https://en.wikipedia.org/wiki/Vernor_Vinge)
  The coming singularity, 1993.
- [Deep Blue versus Kasparov](https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov)
  1997.
- [ImageNet](https://en.wikipedia.org/wiki/ImageNet)
  Fei-Fei Li, 2009.
- [AlexNet](https://en.wikipedia.org/wiki/AlexNet)
  2012.
- [The Singularity Is Near](https://en.wikipedia.org/wiki/The_Singularity_Is_Near)
  Kurzweil, 2005.
- [Superintelligence](https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies)
  Bostrom, 2014.
- [Instrumental convergence](https://en.wikipedia.org/wiki/Instrumental_convergence)
  The paperclip example.
- [AlphaGo versus Lee Sedol](https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol)
  2016.
- [Attention Is All You Need](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need)
  2017.
- [Human Compatible](https://en.wikipedia.org/wiki/Human_Compatible)
  Russell, 2019.
- [Stochastic parrot](https://en.wikipedia.org/wiki/Stochastic_parrot)
  Bender, Gebru and others, 2021.
- [Statement on AI risk](https://en.wikipedia.org/wiki/Statement_on_AI_risk_of_extinction)
  2023.
- [Eliezer Yudkowsky](https://en.wikipedia.org/wiki/Eliezer_Yudkowsky)
  AI risk.

#### Neurons

- [History of artificial intelligence](https://en.wikipedia.org/wiki/History_of_artificial_intelligence)
  From the 1950s on.
- [Neural networks](https://www.3blue1brown.com/topics/neural-networks)
  3Blue1Brown’s visual series. The best place to go deeper.
- [Artificial neuron](https://en.wikipedia.org/wiki/Artificial_neuron)
  Inputs, weights, bias, activation.
- [Activation function](https://en.wikipedia.org/wiki/Activation_function)
  The squash, and why it is needed.
- [Convolutional neural network](https://en.wikipedia.org/wiki/Convolutional_neural_network)
  For images.
- [Recurrent neural network](https://en.wikipedia.org/wiki/Recurrent_neural_network)
  For sequences.
- [Diffusion model](https://en.wikipedia.org/wiki/Diffusion_model)
  Images from noise.
- [Mixture of experts](https://en.wikipedia.org/wiki/Mixture_of_experts)
  Sending each token to a few parts.
- [Human brain](https://en.wikipedia.org/wiki/Human_brain)
  Neurons, synapses and power.

#### Learning

- [Backpropagation](https://en.wikipedia.org/wiki/Backpropagation)
  The method and its history.
- [Gradient descent](https://en.wikipedia.org/wiki/Gradient_descent)
  Walking downhill on error.
- [Stochastic gradient descent](https://en.wikipedia.org/wiki/Stochastic_gradient_descent)
  Steps from small batches.
- [Overfitting](https://en.wikipedia.org/wiki/Overfitting)
  Memorising the noise.
- [Training and test sets](https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets)
  Keeping examples back.
- [Self-supervised learning](https://en.wikipedia.org/wiki/Self-supervised_learning)
  Data that labels itself.
- [Reinforcement learning](https://en.wikipedia.org/wiki/Reinforcement_learning)
  Learning from rewards.

#### Language Models

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
  Vaswani and others, 2017. The transformer.
- [Large language model](https://en.wikipedia.org/wiki/Large_language_model)
  Overview.
- [LLM visualisation](https://bbycroft.net/llm)
  Brendan Bycroft’s 3D walk-through of a small model.
- [Byte pair encoding](https://en.wikipedia.org/wiki/Byte_pair_encoding)
  How text is cut into tokens.
- [GPT-3](https://en.wikipedia.org/wiki/GPT-3)
  175 billion weights, 2020.
- [Llama](https://en.wikipedia.org/wiki/Llama_(language_model))
  Llama 3 and its 15 trillion tokens.
- [Neural scaling law](https://en.wikipedia.org/wiki/Neural_scaling_law)
  Bigger, better, predictably.
- [Reinforcement learning from human feedback](https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback)
  The feedback stage.
- [Reasoning language model](https://en.wikipedia.org/wiki/Reasoning_language_model)
  Trained to think out loud.
- [Hallucination](https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence))
  Fluent and false.
- [Retrieval-augmented generation](https://en.wikipedia.org/wiki/Retrieval-augmented_generation)
  Bringing documents in.
- [Mechanistic interpretability](https://en.wikipedia.org/wiki/Mechanistic_interpretability)
  Looking inside.
- [Top-p sampling](https://en.wikipedia.org/wiki/Top-p_sampling)
  Cutting the long tail.

#### The Costs

- [Energy and AI](https://www.iea.org/reports/energy-and-ai)
  IEA, 2025: 415 TWh in 2024, about 945 by 2030.
- [Measuring the environmental impact of AI inference](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
  Google, 2025: 0.24 Wh and 0.26 mL per median prompt.
- [US data center energy use](https://newscenter.lbl.gov/2025/01/15/berkeley-lab-report-evaluates-increase-in-electricity-demand-from-data-centers/)
  Berkeley Lab, 2024: 4.4% of US electricity; water use.
- [Data centres in Ireland](https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2024/keyfindings/)
  CSO, 2024: 22% of metered electricity.
- [Carbon emissions and large neural network training](https://arxiv.org/abs/2104.10350)
  Patterson and others, 2021: GPT-3’s training energy.
- [How much does it cost to train frontier AI models?](https://epoch.ai/blog/how-much-does-it-cost-to-train-frontier-ai-models)
  Epoch AI: 2.4 times a year; GPT-4.
- [LLM inference price trends](https://epoch.ai/data-insights/llm-inference-price-trends)
  Epoch AI: falling prices for the same skill.
- [Data centers, power and water](https://www.datacenterdynamics.com/en/news/doe-data-centers-consumed-44-of-us-power-in-2023-could-hit-12-by-2028)
  DatacenterDynamics, on the Berkeley Lab report.
- [OpenAI used Kenyan workers on less than $2 per hour](https://time.com/6247678/openai-chatgpt-kenya-workers/)
  *Time*, 2023.
- [Jevons paradox](https://en.wikipedia.org/wiki/Jevons_paradox)
  Cheaper each, more in all.
- [Bartz v. Anthropic](https://en.wikipedia.org/wiki/Bartz_v._Anthropic)
  The 2025 authors’ settlement.

#### An Honest Look

- [On the Dangers of Stochastic Parrots](https://dl.acm.org/doi/10.1145/3442188.3445922)
  Bender, Gebru and others, 2021.
- [Emergent World Representations](https://arxiv.org/abs/2210.13382)
  Li and others: a model that learned the board of Othello.
- [Energy and AI](https://www.iea.org/reports/energy-and-ai)
  International Energy Agency, 2025.

#### Using It Well

- [Ollama](https://ollama.com/)
  Run open models locally.
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
  Open source engine for local models.

### Readings

- [*Artificial Intelligence: A Guide for Thinking Humans*](https://openlibrary.org/works/OL20666330W)
  Melanie Mitchell, 2019. What these systems can and cannot do, from a researcher in the field.
- [*The Alignment Problem*](https://openlibrary.org/works/OL20781447W)
  Brian Christian, 2020. Teaching machines what we value, and how it goes wrong.
