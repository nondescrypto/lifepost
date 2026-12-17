# How It Works

## Neurons

A neural network is made of tiny, simple parts, loosely inspired by brain cells. Each one does almost nothing. Billions together do a great deal.

### One neuron

Each neuron does one small sum. Here is one, worked through with real numbers.

<figure><img src="../../.gitbook/assets/ai/ai-04.svg" alt="One neuron worked through. Inputs 0.5, 0.8 and 0.2 are multiplied by weights 0.9, minus 0.4 and 1.5, giving 0.45, minus 0.32 and 0.30. These add to 0.43, plus a bias of 0.1 makes 0.53. The squash rule turns anything below zero into zero, so 0.53 passes through as the output"><figcaption><p>Multiply each input by its weight, add them up with a bias, and squash the result. That is all one neuron does.</p></figcaption></figure>

**Inputs** · *Numbers in*  
Numbers from the world, such as the brightness of pixels, or the outputs of the neurons in the layer before.

**Weights** · *How much each matters*  
A weight above zero passes a signal on, below zero pushes against it, near zero ignores it. Training changes the weights, and nothing else.

**Bias** · *A starting lean*  
One more number added to the sum, so a neuron can lean towards firing, or away from it, before any input arrives.

**Squash** · *The activation*  
A simple rule bends the sum, here: anything below zero becomes zero. Without that bend, a stack of layers would add up to one plain sum, and could only draw straight lines.

{% hint style="success" %}

**Loosely like a brain cell**

A real neuron is a living cell that gathers signals through thousands of branches and fires in spikes over time, shaped by chemistry. The artificial neuron borrows only the outline: many inputs, weighed, one output. It is a few lines of arithmetic.

{% endhint %}

### A network

<figure><img src="../../.gitbook/assets/ai/ai-05.svg" alt="A small neural network: three inputs, two hidden layers of five, two outputs, every node joined to every node in the next layer"><figcaption><p>Every line is a weight. Learning means adjusting them. Large models have billions to trillions of weights.</p></figcaption></figure>

**Input layer** · *What it is given*  
One neuron for each number fed in: every pixel of a picture, or every number that stands for a word.

**Hidden layers** · *Where the work happens*  
Each layer takes the last one’s outputs as its inputs. “Deep” learning just means many hidden layers: tens, sometimes over a hundred.

**Output layer** · *Its answer*  
One neuron per possible answer, each giving a score: cat or dog, spam or not, or every word that could come next.

{% hint style="success" %}

**Layers find layers of meaning**

In a network that looks at pictures, early layers come to detect edges, middle layers textures and shapes, later layers eyes, wheels or faces. Nobody tells them to. It emerges from training, and researchers can see it by asking what makes each part fire.

{% endhint %}

### Kinds of network

The neurons are much the same. What differs is how they are wired, and that suits each kind to a kind of task.

**Feed-forward** · *The simplest*  
Each layer feeds the next, from input to output, as in the drawing. Still a part of almost every larger design.

**Convolutional** · *For pictures*  
Slides small pattern-finders across an image, so an edge or an eye is found wherever it appears. Behind face unlock and medical scans.

**Recurrent** · *For sequences*  
Reads one piece at a time, carrying a memory forward. Was used for speech and translation, but forgets over long passages and cannot be run in parallel.

**Transformer** · *For language, and more*  
Every piece looks at every other piece at once, through attention. Trains fast on many chips; now used for text, images, sound and code. See Language Models.

**Diffusion** · *For making images*  
Learns to remove noise from pictures. To make a new one, it starts from pure static and cleans it step by step towards a description.

**Mixture of experts** · *For size*  
Splits a big network into many smaller “experts” and sends each word to only a few, so a huge model costs less to run.

### Brains and networks

The comparison is everywhere, and it is only partly true.

|  | A human brain | A large network |
| --- | --- | --- |
| Parts | About 86 billion neurons | Millions of artificial neurons |
| Connections | Perhaps 100 trillion synapses | Billions to trillions of weights |
| Power | About 20 watts | Training uses data centres drawing millions of watts for months |
| Learning | All the time, often from a few examples | Mostly once, from vast data; then the weights are frozen |
| Signals | Spikes in time, chemistry, timing | Numbers passed through in one sweep |
| Knows it is learning | Yes | No |

{% hint style="success" %}

**Inspired by, not a copy**

Counting weights against synapses flatters the machine: a single real neuron may do the work of a small network on its own. Brains learn from little, run on a meal, and live in a body. Networks learn from far more than any person could read, and are good in different ways.

{% endhint %}

## Learning

A new network starts with random weights and guesses badly. Training nudges every weight, a tiny bit, billions of times, toward better guesses.

### The loop

<figure><img src="../../.gitbook/assets/ai/ai-06.svg" alt="A loop of four steps around a circle: guess, compare, blame, nudge, and back to guess. In the middle: repeat, over millions of examples"><figcaption><p>Training is one small loop, run again and again until the network’s guesses are good.</p></figcaption></figure>

### Backpropagation

How does a network know which of its billions of weights to blame for a wrong answer?

<figure><img src="../../.gitbook/assets/ai/ai-07.svg" alt="A network of four layers. Above, an arrow runs forward from inputs to outputs: the example makes a guess. The guess is compared with the answer to give an error. Below, an arrow runs backward from outputs to inputs: the error is shared back, so each weight learns its part of the blame"><figcaption><p>Forward to guess, backward to learn. One pass each way, for every batch of examples.</p></figcaption></figure>

{% hint style="success" %}

**Passing the blame backwards**

The output is wrong by some amount. Backpropagation uses the chain rule from calculus to share that error back through the layers: this weight pushed the answer too high by this much, that one too low. Each weight learns which way to move, and how far. It is one clean idea that makes training deep networks possible.

{% endhint %}

**The chain rule** · *Like gears*  
If one gear turns the next twice as fast, and that one turns a third three times as fast, the first turns the third six times as fast. Multiplying along the chain, layer by layer, tells each weight how much it moved the final answer.

**All at once** · *Why it is fast*  
One backward pass works out the blame for every weight together, not one at a time. That is what lets billions of weights be trained.

**Graphics chips** · *Why it took off*  
The sums are mostly multiplying large grids of numbers, the same work chips for video games were built for. From 2012 they made deep networks practical.

### Walking downhill

Once each weight knows which way is downhill, training takes a step. This is gradient descent.

<figure><img src="../../.gitbook/assets/ai/ai-08.svg" alt="Two valleys showing error. Left: a ball takes small steps down the slope and settles near the bottom. Right: with too large a step it leaps from one side of the valley to the other and never settles"><figcaption><p>Height is error. The aim is the bottom of the valley; the step size, the learning rate, decides whether you get there.</p></figcaption></figure>

**The landscape** · *Error*  
Picture every possible setting of the weights as a landscape, with height as error.

**In fog** · *Gradient descent*  
You cannot see the valley, only the slope under your feet. Step downhill, again and again.

**Step size** · *Learning rate*  
Too big and you leap over the valley, or climb out of it. Too small and you never arrive.

**A few at a time** · *Batches*  
Measuring the slope over all the data would take too long, so each step uses a small batch of examples. The slope is rough, but steps are quick, and the roughness can even help.

{% hint style="success" %}

**Billions of directions**

A real landscape has one direction for every weight: billions of them, impossible to picture. It was feared training would get stuck in small dips. In very large networks it seldom does: there is almost always some direction that still leads down.

{% endhint %}

### Data and overfitting

A network can learn the pattern, or just memorise the examples. Only the first is useful.

<figure><img src="../../.gitbook/assets/ai/ai-09.svg" alt="The same nine points fitted three ways. Too simple: a straight line misses the curve. About right: a smooth curve follows the trend. Too exact: a wiggly line passes through every point, memorising the noise, and will guess badly on new points"><figcaption><p>Too simple, about right, too exact. The wiggly line scores perfectly on these points and guesses badly on the next.</p></figcaption></figure>

**Training set** · *What it learns from*  
The examples whose answers it sees, over and over.

**Test set** · *What it is judged on*  
Examples kept back and never trained on. Only these show whether it has learned the pattern or memorised the answers.

**Overfitting** · *Learning the noise*  
Like a student who memorises last year’s exam: perfect on old questions, lost on new ones. More data, and stopping early, are the usual cures.

**In, out** · *Data decides*  
A network learns whatever is in its examples, including gaps and prejudice. If past hiring favoured men, a model trained on it will too. See [An Honest Look](living-with-it.md).

### Kinds of learning

The loop is the same. What changes is where the right answers come from.

| Kind | Where the answers come from | Used for |
| --- | --- | --- |
| Supervised | People label examples: this photo is a cat | Sorting photos, spam, reading scans |
| Self-supervised | The data marks itself: hide the next word, then guess it | Training language models on the written web |
| Reinforcement | Rewards for good outcomes, after trying | Games such as Go, robots, practising problems with checkable answers |
| Unsupervised | None: it finds groups and shapes on its own | Grouping customers, spotting the unusual |

{% hint style="success" %}

**Why self-supervised changed everything**

Labelling by hand is slow and costly, so labelled data was always scarce. Text labels itself: every sentence is a lesson in what word comes next. That opened the whole written web as training data, and made today’s language models possible.

{% endhint %}

## Language models

A large language model is a very big network trained on one task: given some text, predict what comes next. Nearly everything else follows from that.

### How it works

Four steps, from your words to its next word, then round again.

<figure><img src="../../.gitbook/assets/ai/ai-10.svg" alt="How a language model reads. One: the text the goats ate the is cut into tokens. Two: each token becomes a long list of numbers. Three: the lists pass through dozens of layers of attention and feed-forward. Four: out comes a score for every possible next token, here grass 41 percent, hay 22, leaves 12, fence 5. Illustrative numbers"><figcaption><p>Illustrative numbers. A real model scores every token it knows, often over a hundred thousand of them.</p></figcaption></figure>

**1 · Tokens** · *Cut*  
Text is cut into pieces: words and parts of words. See Tokens.

**2 · Numbers** · *Embed*  
Each piece becomes a long list of numbers, thousands long, where pieces with similar meanings sit close together.

**3 · Layers** · *Attend and think*  
Dozens of layers, each with attention, where pieces look at one another, and a feed-forward part, where much of what it knows is stored.

**4 · Scores** · *Predict*  
The last layer gives a score to every possible next token. One is picked; see The Next Word.

{% hint style="success" %}

**One token at a time**

The chosen token is added to the text, and the whole thing runs again to choose the next. A page-long answer is that loop run hundreds of times. The model never plans the whole reply in advance in words; any plan lives only in its numbers.

{% endhint %}

### Tokens

A model does not see letters or words. It sees tokens.

<figure><img src="../../.gitbook/assets/ai/ai-11.svg" alt="The sentence the farmer’s unbelievably patient goats, cut into tokens: The, farmer, apostrophe s, un, believ, ably, patient, goats, full stop. Each has a number. Illustrative: every model cuts text its own way"><figcaption><p>Illustrative: every model cuts text its own way, and the numbers here are made up.</p></figcaption></figure>

**Why pieces** · *A fixed vocabulary*  
With a set list of common pieces, any word, name or typo can still be spelled out, without a dictionary of every word.

**How long** · *About three quarters of a word*  
In English, a token is on average about four letters. A thousand tokens is roughly 750 words.

**Not all languages alike** · *Fair cost*  
Languages less common in the training text are cut into more pieces, so the same message can cost several times as many tokens, and so more time and money.

**Blind to letters** · *Why it miscounts*  
Seeing *strawberry* as two or three pieces, not ten letters, is why models long stumbled when asked how many r’s it has.

### Attention

The key idea of the 2017 transformer: let every word look at every other word.

<figure><img src="../../.gitbook/assets/ai/ai-12.svg" alt="The sentence the farmer fed the goats because they were hungry. From the word they, curved lines reach back to each earlier word. The thickest goes to goats, about two thirds of its attention; a thinner one to farmer; the rest are faint. Illustrative numbers"><figcaption><p>Illustrative. One attention head in one layer: “they” looks back and gives most of its attention to “goats”.</p></figcaption></figure>

{% hint style="success" %}

**Who are “they”?**

In “the farmer fed the goats because they were hungry”, the word “they” must look back to “goats”, not “farmer”. Attention lets each word weigh every other word and take in what it needs from them. Stacked dozens of times, it captures grammar, facts, style and patterns of reasoning.

{% endhint %}

**Many heads** · *Many questions at once*  
Each layer has many attention heads. One may track who “they” is, another the tense, another a bracket left open many lines ago.

**Meaning shifts** · *Context*  
The same token starts with the same numbers, but after attention “bank” by a river and “bank” with money carry different meanings.

**Context window** · *How much it can see*  
Everything it attends to must fit in its window. GPT-3, in 2020, saw about 2,000 tokens; many models now take hundreds of thousands, and some a million. Each new token looks at all before it, so long texts cost more.

### How it is trained

A modern assistant is made in stages. The first is enormous; the rest shape how it behaves.

<figure><img src="../../.gitbook/assets/ai/ai-13.svg" alt="Four stages of training a language model. Pretraining: predict the next word across trillions of tokens, which takes by far the most computing and gives knowledge of language but no manners. Fine-tuning: copy thousands of examples of good answers, so it follows instructions. Feedback: people or another model rate answers, making it more helpful and careful. Practice: solve problems whose answers can be checked, so it reasons through harder tasks"><figcaption><p>The stages vary between companies, and the later ones are often repeated and mixed.</p></figcaption></figure>

| Stage | What happens | Gives |
| --- | --- | --- |
| Pretraining | Predict the next token across trillions of tokens of books, websites and code | Knowledge of language and the world, but no manners: it continues text rather than answering |
| Fine-tuning | Learn from many thousands of examples of good questions and answers | An assistant that follows instructions |
| Feedback | People, or other models following written principles, compare answers; the model learns to prefer the better ones | More helpful, more honest, more careful |
| Practice | Reinforcement learning on problems whose answers can be checked, such as maths and code | Working through harder problems step by step |

**The scale** · *Then*  
GPT-3, in 2020, had 175 billion weights and was trained on about 300 billion tokens.

**The scale** · *Now*  
Meta’s Llama 3, in 2024, was trained on over 15 trillion tokens. The largest training runs are reported to cost over a hundred million dollars.

**Scaling laws** · *Why so big*  
Researchers found error falls steadily as weights, data and computing grow together. That finding drove the race to build ever larger models.

### Patterns, not lookup

What is inside, and why it can be both brilliant and wrong.

{% hint style="success" %}

**It does not search its memory**

There is no database of sentences inside. Everything it learned is spread across its weights as patterns: how words follow words, how arguments run, how code fits together. When it writes, it is generating the most fitting continuation of the patterns it has seen, one token at a time. That is why it can write things no one has written, and why it can state falsehoods fluently.

{% endhint %}

**Hallucination** · *Fluent, and false*  
It was trained to sound right, which is not the same as being right. Asked for a source it does not know, it may invent one that looks real. Check anything that matters.

**Knowledge cutoff** · *Frozen in time*  
It knows nothing that happened after its training text was gathered, unless it is told, or given search.

**Can we see inside?** · *Interpretability*  
Researchers are learning to find “features” in the numbers, such as one for the Golden Gate Bridge in an Anthropic model, in 2024. Turned up, the model talked of little else. It is early work: most of what happens inside is still not understood.

### Reasoning and tools

On its own, a model only predicts text. Much of what assistants now do comes from what is built around it.

<figure><img src="../../.gitbook/assets/ai/ai-14.svg" alt="A question goes to the model, which decides what it needs. It can call out to tools such as search, a calculator or running code, read what comes back, and then answer"><figcaption><p>The model writes a request, a program runs the tool, and the result is added to its text before it carries on.</p></figcaption></figure>

**Thinking out loud** · *Reasoning*  
Writing out working before the answer helps, as it does for people. “Reasoning” models are trained in the practice stage to do this at length, and do far better at maths and code.

**Tools** · *Search, sums, code*  
A model is unreliable at long arithmetic and does not know today’s news. Given tools, it can look things up, calculate exactly, and run code to test it.

**Bringing documents** · *Retrieval*  
Your own files can be searched and the relevant parts placed in its window, so it answers from them rather than memory.

**Agents** · *Many steps*  
Run in a loop, plan, act, look at the result, act again, a model can carry out long tasks. Each step can go wrong, and errors add up, so people still need to check.

## The next word

A toy version of the last step. The model has scored possible next words. Temperature decides how boldly it picks among them.

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/ai.html#tok).

{% endhint %}

The farmer planted the …

seeds*35%*

trees*24%*

corn*16%*

rice*11%*

field*7%*

garden*6%*

wrong*2%*

moon*0%*

**Low temperature** · *Safe*  
Almost always the likeliest word. Predictable, sometimes dull.

**High temperature** · *Bold*  
Unlikely words get a real chance. Creative, sometimes nonsense.

**Over and over** · *A whole answer*  
A long reply is this step repeated thousands of times, each word chosen in the light of all before it.

### Ways to choose

**Greedy** · *Always the top*  
Take the highest score every time. Repeatable, but prone to dull loops of the same phrase.

**Temperature** · *Sharpen or flatten*  
Divide the scores before turning them into chances. Below 1 the favourite grows stronger; above 1 the long shots catch up.

**Top-p** · *Cut the long tail*  
Keep only the likeliest words that together make up, say, 90% of the chance, and pick among those. Bold, without picking nonsense.

**Same question, new answer** · *Why it varies*  
Because a word is drawn by chance at each step, one early difference leads the whole reply down another path. Ask twice, and you may get two answers.
