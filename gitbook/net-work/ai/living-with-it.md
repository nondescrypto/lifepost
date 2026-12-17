# Living With It

## An honest look

Remarkable tools, real costs, and open questions.

## Does it understand?

{% hint style="success" %}

**Still argued**

Some researchers call language models “stochastic parrots”: stitching together patterns with no grasp of meaning. Others point to studies where models build internal maps of what they read, such as the state of a board game they were never shown. Most likely the truth is in between, and the word “understand” needs new care.

{% endhint %}

{% hint style="success" %}

**The costs**

Energy, water, money, materials and hidden work: see The Costs.

{% endhint %}

## The costs

A single answer costs very little. Billions of them, and the race to build ever larger models, cost a great deal: in energy, water, money, materials and people’s work.

### Energy

<figure><img src="../../.gitbook/assets/ai/ai-15.svg" alt="Bar chart of electricity used. One AI text answer: 0.24 watt-hours, Google’s 2025 median for Gemini. An LED bulb for an hour: 10. Charging a phone: about 15. Boiling a litre of water: about 95"><figcaption><p>One answer, against everyday things. Google’s figure is its own, for a median text prompt in May 2025, and has not been independently checked.</p></figcaption></figure>

**All data centres** · *The world*  
About 415 terawatt-hours in 2024, roughly 1.5% of the world’s electricity. The IEA expects that to more than double, to about 945, by 2030, with AI the main driver.

**Where they cluster** · *Places*  
In the US, data centres used about 4.4% of electricity in 2023, and could use 6.7 to 12% by 2028. In Ireland they used 22% in 2024, up from 5% in 2015.

**Training** · *Once, but huge*  
Training GPT-3, in 2020, was estimated at about 1,300 megawatt-hours, as much as over a hundred American homes use in a year. Today’s largest models use many times more.

**Answering** · *Small, but endless*  
Once a model is popular, answering questions soon uses more energy than training it did. Reasoning models, which write long working before they answer, use far more per question.

{% hint style="success" %}

**Cheaper each, more in all**

Google says the energy per answer fell 33-fold in a single year. But when something gets cheaper, we use more of it: the Jevons paradox. So far, total use is rising fast. Much of the new power comes from gas; some companies are reopening nuclear plants.

{% endhint %}

### Water

**Cooling** · *Why water*  
Chips run hot. Many data centres cool them by evaporating water, which leaves the area as vapour. Power plants that supply them use water too.

**Per answer** · *Five drops*  
Google puts a median text prompt at about 0.26 millilitres, five drops. Critics say this leaves out the water used to make its electricity, which can be far more.

**In all** · *The US*  
American data centres used about 66 billion litres of water directly in 2023, three times as much as in 2014, most of it in the largest sites.

**Where it hurts** · *Dry places*  
The total is small next to farming. The trouble is local: data centres have been built in dry regions of the US, Chile, Uruguay and Spain, where residents have protested over scarce water.

### Money

**Training** · *Rising fast*  
The cost of the final training run for the largest models has grown about 2.4 times a year since 2016. GPT-4’s was estimated at about $40 million in chips and power, before staff and experiments.

**Building** · *Hundreds of billions*  
Microsoft, Alphabet, Amazon and Meta spent around $410 billion on buildings and machines in 2025, much of it for AI.

**Per answer** · *Falling fast*  
Epoch AI found the price of reaching GPT-4’s score on a hard science test fell about 40-fold a year; across tasks, the fall ranged from 9-fold to 900-fold a year.

**Who pays** · *Not yet clear*  
Subscriptions and business fees do not yet cover the spending. Investors are betting it will pay off. If it does not, the bill falls on them, on pension funds, and on towns left with empty buildings.

{% hint style="success" %}

**A bubble?**

Railways in the 1840s and the internet in the late 1990s both drew far more money than they earned at first. Both crashed, and both changed the world anyway. Whether AI follows that path, is a real boom, or a bubble, is argued by serious people on all sides.

{% endhint %}

### Chips and materials

<figure><img src="../../.gitbook/assets/ai/ai-16.svg" alt="Five steps in the life of an AI system: mine and make chips, costing minerals and water; build data centres, costing land and grid; train once, for months, costing vast energy; answer billions of times, costing energy and water; replace chips every few years, leaving e-waste"><figcaption><p>Each step leaves its own cost, long before and after any answer.</p></figcaption></figure>

**Chips** · *Few makers*  
Most AI chips are designed by one company, Nvidia, and nearly all the most advanced are made by one, TSMC, in Taiwan. A fragile chain, and a cause of rivalry between nations.

**Metals** · *From the ground*  
Copper, silicon, gallium, rare earths, and metals for the batteries and power lines, mined with real costs to land and people.

**Short lives** · *E-waste*  
AI chips are run hard and replaced every few years by faster ones. Much of the old hardware is not recycled.

**Land and grid** · *Local strain*  
A large data centre can need as much power as a city. New ones wait years for grid connections, and some places, such as Dublin, have paused them.

### Hidden work

**Labelling** · *Behind the curtain*  
Models are shaped by people who label data and rate answers, often in Kenya, the Philippines, India and Venezuela, paid by the task.

**The worst of it** · *Content moderation*  
In 2023, *Time* reported that Kenyan workers paid about $1.32 to $2 an hour read descriptions of violence and abuse, to teach ChatGPT what to refuse. Several described lasting harm.

**Writers and artists** · *Consent*  
Models were trained on books, art, music and code, mostly without asking or paying. Dozens of lawsuits followed. In 2025, Anthropic agreed to pay $1.5 billion to authors whose books it had copied from pirate sites.

**Jobs** · *Change*  
Some work changes, some vanishes, some appears. Translators, illustrators and call centres felt it first.

### Other costs

| Cost | What |
| --- | --- |
| Made-up facts | Fluent, confident and wrong. Check anything that matters |
| Bias | It learns the slants of its training text |
| Power | The largest models are held by a few companies and states |
| Thinking | Easy answers can weaken the skills they replace |
| Attention | Endless generated content, some of it made to deceive, makes the real harder to find |

## Using it well

A brilliant, tireless assistant that sometimes makes things up. Treat it that way.

**Think first** · *Your mind*  
Draft your own idea, then ask. Use it to sharpen thinking, not skip it.

**Check** · *Facts*  
Ask for sources and open them. Never trust a number you did not verify.

**Guard secrets** · *Privacy*  
What you paste may be stored and read. See [Privacy](../foss/privacy.md).

**Run it yourself** · *Local*  
Open-weight models such as Llama, Mistral, Qwen and DeepSeek run on your own computer with tools like Ollama or llama.cpp. Nothing leaves the room.
