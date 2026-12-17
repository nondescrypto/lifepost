# Privacy

## How the internet works

The internet is a network of networks. Everything you send is cut into small packets, each labelled with where it came from and where it is going, and passed hand to hand.

### The path

<figure><img src="../../.gitbook/assets/foss/foss-02.svg" alt="The path of a web request: your device, the Wi-Fi router, your internet provider, the DNS address book, the backbone of cables and exchanges, and the website’s server. Under each, what it can see: your device knows everything; the Wi-Fi and provider see who, when and how much; DNS sees every site you name; the backbone sees where traffic goes; the server sees you, by name if you log in"><figcaption><p>A single page can load from dozens of servers, each with its own path, and each a chance to be seen.</p></figcaption></figure>

**Packets** · *Small parcels*  
Data travels in packets of about 1,500 bytes each. A photo is thousands of them, each finding its own way and put back together at the end.

**Addresses** · *Your IP*  
Every connection carries your IP address. Your provider knows which customer had it, and when; it can be handed over on request.

**The address book** · *DNS*  
Before each visit, your device asks a DNS server for the site’s number. By default the lookup is unencrypted and goes to your provider, who sees every name you look up.

**Under the sea** · *Cables*  
Nearly all traffic between continents runs through a few hundred undersea cables, which come ashore at a few landing points: natural places to listen.

### Envelope and letter

<figure><img src="../../.gitbook/assets/foss/foss-03.svg" alt="A packet as an envelope. On the outside, readable by every machine on the way: your IP address, the server’s address, often the site name, and the time and size. Inside, sealed by https: the pages, passwords, messages and card numbers"><figcaption><p>What the padlock does, and does not, hide.</p></figcaption></figure>

{% hint style="success" %}

**The padlock protects the letter, not the envelope**

Encryption hides what you say. It does not hide who you talk to, when, from where, and how often. That “metadata” tells a great deal. As a former head of the US National Security Agency put it, “we kill people based on metadata.”

{% endhint %}

**The padlock** · *https*  
Over 90% of pages now load with https, which seals what you send and receive. Without it, anyone on the path can read and change it.

**Names leak** · *The site you visit*  
Even with https, the site’s name usually shows, in the DNS lookup and as the connection starts. Encrypted DNS and newer standards are slowly closing this.

**Patterns tell** · *Metadata*  
In a 2016 Stanford study, phone records alone, who called whom and when, revealed volunteers’ health conditions, gun ownership and more.

### Who sees what

<figure><img src="../../.gitbook/assets/foss/foss-04.svg" alt="A grid of who sees how much. Wi-Fi owner and provider: a lot on the plain web, some with https, little with a VPN or Tor. VPN company: some, only when used. Tor relays: little. The website: a lot, a lot, some, little. Trackers: a lot in every case except Tor, where little"><figcaption><p>Rough levels. Each tool moves the view, rather than removing it.</p></figcaption></figure>

| Who | Plain web | With https (the padlock) | With a VPN | With Tor |
| --- | --- | --- | --- | --- |
| Wi-Fi owner and provider | Everything | Which sites, when, how much | Only that you use a VPN | Only that you use Tor |
| VPN company | – | – | Which sites, when: you moved your trust to them | – |
| The website | You, your IP, what you do | The same | What you do, not your IP | What you do, not who you are, unless you log in |
| Trackers on the page | You, across many sites | The same | The same, by other means | Much less |

**A VPN** · *A tunnel*  
Your traffic goes sealed to the VPN company, which sends it on. Your provider sees only the tunnel; the VPN company now sees what your provider did.

**Tor** · *Three relays*  
Traffic is wrapped in three layers and bounced through three volunteer relays. The first knows who you are, the last where you are going; none knows both.

**Logging in** · *Undoing it all*  
Sign in to an account and the site knows who you are, whatever tunnel you came through.

## Surveillance

How much of what you do online is watched, who makes money from it, how it is used to steer you, and what states do with it.

### How little is private

Most of what you do online, and much of where you go offline, is recorded, combined and sold.

**Trackers** · *On the web*  
Cookies, invisible pixels and scripts from ad companies sit on most websites and follow you between them.

**Fingerprints** · *No cookies needed*  
Your screen size, fonts, settings and device together are often unique, and identify you anyway.

**Apps** · *On your phone*  
Free apps carry code from ad and data firms that collects your location and habits, often many times an hour.

**Data brokers** · *The hidden market*  
Companies you have never heard of buy, merge and sell profiles: name, address, health guesses, income, where you sleep and pray.

{% hint style="success" %}

**Sold hundreds of times a day**

Each time an ad loads, details about you and the page are sent to many bidders in an instant auction. A 2022 report by the Irish Council for Civil Liberties estimated this exposes the average American’s data 747 times a day, and the average European’s 376 times. The industry disputes the method; no one disputes the system.

{% endhint %}

### Where you go

Your phone reports where it is, all day, to your provider, to the apps on it, and through them to others.

**Four points** · *Unique in the crowd*  
In a 2013 study of 1.5 million phone users, just four places and times were enough to single out 95% of them. “Anonymous” location data rarely is.

**Sold on** · *Location brokers*  
Apps sell location to brokers, who sell it on. In 2024 the US Federal Trade Commission banned one, X-Mode, from selling sensitive locations such as clinics and places of worship.

**Cars** · *On wheels*  
In 2023 Mozilla reviewed 25 car brands: every one failed its privacy test, and 84% said they share or sell drivers’ data.

**Faces** · *In the street*  
Clearview AI scraped tens of billions of photos from the web, by its own count over 50 billion, to let police name a face. European regulators have fined it repeatedly, including €30.5 million in the Netherlands in 2024.

### The business

“If you are not paying for the product, you are the product.” Close, but sharper: your attention is sold, and predictions about you are the product.

<figure><img src="../../.gitbook/assets/foss/foss-05.svg" alt="Five steps: you search, scroll, walk and buy; it is collected by apps, sites, cards and cars; combined into a profile; used to predict what you want, fear and believe; and sold to advertisers, insurers and police"><figcaption><p>Your attention is sold now; predictions about you are sold for later.</p></figcaption></figure>

{% hint style="success" %}

**Surveillance capitalism**

Shoshana Zuboff’s name for it (2019). Most of Google’s income and nearly all of Meta’s comes from advertising built on this. The more they know and the longer you stay, the more they earn, so products are designed for both.

{% endhint %}

### Manipulation

Knowing someone well enough lets you steer them. These systems are built to do it at scale.

| Case | What happened |
| --- | --- |
| Emotional contagion, 2014 | Facebook altered the feeds of about 689,000 users to see if it could change their mood. It could, slightly |
| Cambridge Analytica, 2018 | Data from up to 87 million Facebook profiles was taken through a quiz app and used for political targeting |
| The Facebook Files, 2021 | Leaked internal research showed the company knew Instagram worsened body image for many teenage girls |
| Dark patterns | Buttons and wording designed to make you agree, buy or stay: “Accept all” bright, “Manage options” buried |
| Endless feeds | Recommendations tuned for engagement learn that anger and fear keep people watching |

### The state

<figure><img src="../../.gitbook/assets/foss/foss-06.svg" alt="Five ways states watch: tapping cables at landing points, ordering companies to hand over data, buying data from brokers without a warrant, planting spyware on phones, and matching faces from cameras in crowds, all flowing to intelligence agencies and police"><figcaption><p>Five doors to the same room. Most need no knock.</p></figcaption></figure>

| Case | What happened |
| --- | --- |
| Snowden, 2013 | Leaked files showed the US National Security Agency collecting phone records of millions of Americans in bulk, taking data from large tech companies under a program called PRISM, and tapping cables with Britain’s GCHQ |
| Five Eyes | The US, UK, Canada, Australia and New Zealand share intelligence, and critics warn they can pass each other what each is barred from collecting at home |
| Investigatory Powers Act, 2016 | Britain requires providers to keep a year of every customer’s connection records, for access by many agencies |
| Bought, not seized | A report written in 2022 and declassified in 2023 by the US intelligence chief confirmed agencies buy data on millions of Americans from brokers; critics say this sidesteps the warrants needed to collect it directly |
| Pegasus, 2021 | Reporters found NSO Group’s spyware, sold to governments, on the phones of journalists, activists and politicians |
| Xinjiang | Human Rights Watch documented a police app that logged residents’ phone use, travel and religious activity, flagging “suspicious” behaviour for detention |

{% hint style="success" %}

**From targeted to total**

Old surveillance followed suspects. The new kind collects everyone, keeps it, and searches it later. The question is no longer whether you are watched, but who can look, and with what checks.

{% endhint %}

## Protecting it

Why privacy matters, what you are protecting and from whom, how encryption works, how far to go, and what the law gives you.

### Why it matters

“I have nothing to hide.” Everyone closes the bathroom door. Privacy is not about hiding wrongs; it is about who holds power over you.

**Freedom of mind** · *Thinking*  
People watched behave differently. After the 2013 Snowden revelations, visits to Wikipedia articles on sensitive topics fell. A watched mind narrows.

**Future uses** · *Time*  
Data lasts. Laws, governments and employers change. What is harmless now may not be later.

**Leaks** · *Security*  
Everything stored is eventually breached. Most people’s details are already out there.

**Fairness** · *Prices and chances*  
Profiles quietly shape the prices, loans, jobs and insurance you are offered.

**Others** · *Not only you*  
Journalists, activists, people escaping abuse depend on privacy being normal, so they do not stand out.

{% hint style="success" %}

**Nothing to say**

“Arguing that you don’t care about the right to privacy because you have nothing to hide is no different than saying you don’t care about free speech because you have nothing to say.” Edward Snowden.

{% endhint %}

### Know your threat

No one can hide from everyone. Ask: what am I protecting, from whom, how bad would it be if they got it, how likely is that, and how much trouble will I go to? That is a threat model.

| Who | Wants | What helps most |
| --- | --- | --- |
| Advertisers and brokers | Your habits, to sell | Tracker blockers, fewer apps, opting out, privacy settings |
| Criminals | Your money and accounts | Updates, a password manager, two-step login, care with links |
| People who know you | Your messages and where you are | A screen lock, your own accounts, checking location sharing and unknown apps |
| Governments | Who you talk to, what you say | End-to-end encryption, Tor, keeping less, and laws that limit them |

{% hint style="success" %}

**Start with the likely**

For most people the real risks are scams and leaks, not spies. Level 1 below stops most of them. Those facing a stalker or a state need more, and expert help.

{% endhint %}

### How encryption protects

<figure><img src="../../.gitbook/assets/foss/foss-07.svg" alt="Two rows. Ordinary encryption: Ana’s message is locked to the server, which can read it, then re-locked to Bo. End-to-end: Ana locks it with Bo’s key, the server sees only scramble, and only Bo can unlock it"><figcaption><p>Not all encryption is equal. Ask who holds the key.</p></figcaption></figure>

**Two keys** · *Lock and unlock*  
A public key locks; only the matching private key unlocks. The same idea as in [Blockchain](../blockchain/how-it-works.md).

**The Signal protocol** · *2013*  
Built by Moxie Marlinspike and Trevor Perrin. WhatsApp adopted it in 2016, bringing end-to-end encryption to over a billion people.

**Forward secrecy** · *Fresh keys*  
Keys change with every message, so stealing one today cannot unlock what was said before.

**Locked devices** · *At rest*  
Modern phones encrypt everything by default. On a computer, turn on BitLocker, FileVault or LUKS.

{% hint style="success" %}

**A door for one is a door for all**

Governments ask for a way in “only for the good guys”. Cryptographers agree there is no such thing: a back door can be found or forced by anyone. In 2025, after a secret British order, Apple withdrew its strongest encryption for iCloud from UK users rather than build one.

{% endhint %}

### Levels

Privacy is a dial, not a switch. Ask first: what am I protecting, from whom, and how much effort is it worth? Then climb only as far as you need.

**1**Peace of mind

Turn on automatic updates. Use a password manager and different passwords everywhere. Add two-step login with an app, not text messages. Use Firefox with uBlock Origin. Give apps location only while in use. Check your email at Have I Been Pwned.

An afternoon. Stops most everyday harm.

**2**Careful

Move chats to Signal. Use email aliases for sign-ups, and a private email provider. Block trackers for the whole home with a filtering DNS or a Pi-hole. Switch off your phone’s advertising ID. Search with DuckDuckGo or Startpage. Ask data brokers to delete you.

A weekend. Far less is collected about you.

**3**Serious

GrapheneOS on your phone and Linux on your computer. Your own cloud. Encrypt every disk. A hardware security key. Keep separate identities for separate parts of life. Pay cash where you can. Leave most social media.

A month, then habits. See [Your Stack](your-stack.md).

**4**Full paranoid

Tails or Qubes OS. Tor for everything. No smartphone, or one kept in a signal-blocking bag. Prepaid numbers. A computer that never touches the internet for secrets. Advice from security professionals.

A way of life, for journalists, activists, and people facing stalkers or states. It costs convenience and connection. For most people it is more than needed.

{% hint style="success" %}

**A VPN is not a cloak**

A VPN hides your browsing from your Wi-Fi and provider, and moves that view to the VPN company. Useful on public Wi-Fi or to get round blocks. It does not stop trackers, logins or fingerprints. Choose one that takes no personal details, and do not expect magic.

{% endhint %}

### Laws and rights

| Law | Where | What it gives |
| --- | --- | --- |
| GDPR, 2018 | European Union | The right to see, correct and delete your data; consent must be real; fines up to 4% of global turnover. The largest so far: €1.2 billion against Meta, in 2023 |
| CCPA, 2020 | California | The right to know what is collected, to delete it, and to stop its sale |
| Digital Markets Act, 2022 | European Union | Stops the largest platforms combining your data across their services without consent |
| Investigatory Powers Act, 2016 | United Kingdom | Wide powers for the state to collect, keep and hack, with judges approving warrants |

**Ask** · *Access*  
In Europe and Britain, anyone can ask a company for all the data it holds on them. It must answer within a month.

**Delete** · *Erasure*  
You can ask for it to be deleted, and object to its use for marketing.

**Complain** · *Regulators*  
Each country has a data protection authority that takes complaints, free.

### Privacy for sale

Having taken our privacy, the industry now sells it back as a feature, a subscription and a slogan.

| The pitch | The catch |
| --- | --- |
| “What happens on your iPhone, stays on your iPhone”: Apple’s 2019 billboard | Apple runs its own ad business, and Google pays it many billions a year to be the default search engine on its devices |
| “Pay for no ads”: Meta’s subscription in Europe | Pay, or be tracked. In 2025 the EU fined Meta €200 million, finding it was not a free choice |
| VPN adverts | “Military-grade” fear selling. Several big brands are owned by one company that began in adware |
| Data removal services | A monthly fee to ask brokers to undo what they should never have done |
| “Privacy-first” on the box | A word on the label, while the app still collects |

{% hint style="success" %}

**A right, not a premium**

It is a little absurd: pay a fee to stop being watched by those who chose to watch you. Some paid tools are genuinely good, and paying for software can free it from the ad model. But privacy belongs in the design and the law, for everyone, not in a higher price tier.

{% endhint %}

## Vision

Two futures for the same tools: one where the screens watch us, and one where we hold the keys.

### The surveillance state

<figure><img src="../../.gitbook/assets/foss/foss-08.svg" alt="Two dystopias. Left, Orwell’s 1984: a telescreen with an eye watches a person; control by fear. Right, Huxley’s Brave New World: a person happily watches a glowing screen; control by pleasure. Below, Neil Postman’s line contrasting the two"><figcaption><p>Orwell feared control by pain; Huxley, control by pleasure.</p></figcaption></figure>

**1984** · *George Orwell, 1949*  
Big Brother watches through telescreens that cannot be switched off. The Thought Police punish even private doubt. Newspeak shrinks the words people have to think with, and the past is rewritten daily: “Who controls the past controls the future: who controls the present controls the past.”

**Brave New World** · *Aldous Huxley, 1932*  
No one needs watching. People are bred and conditioned into their places, kept content with the drug soma, games and easy pleasure. They do not want freedom, because they have never missed it.

**The Panopticon** · *Jeremy Bentham, 1791*  
A prison designed so a single guard might watch any cell, unseen. Prisoners who cannot tell when they are watched behave as if always. The philosopher Michel Foucault, in 1975, saw it as the model for modern power.

**Both at once** · *Today*  
We are watched through the screens we enjoy watching. The feed entertains, and records; the phone comforts, and reports. Orwell’s eye inside Huxley’s pleasure.

| Sign | Orwell’s kind | Huxley’s kind |
| --- | --- | --- |
| Watching | Cameras, face recognition, spyware on phones | Feeds and apps that learn you to keep you |
| Truth | Censorship, rewritten records, state media | So much content that truth is drowned out |
| Control | Fear of being seen | Pleasure, comfort and distraction |
| You notice it | Yes, and fear it | Seldom, and like it |

### A sovereign society

The same mathematics that lets states and companies watch can put the keys back in people’s hands. A society where privacy is the default, and transparency is owed by the powerful, not the people.

<figure><img src="../../.gitbook/assets/foss/foss-09.svg" alt="Six layers of a sovereign, cryptographic society: keys you hold; encrypted by default; prove without revealing; local first; community networks; open protocols"><figcaption><p>Six layers, all of which exist today, in pieces.</p></figcaption></figure>

**Keys you hold** · *Identity*  
Your identity is a key on your own device, not an account on someone’s server. The EU is building digital identity wallets on this idea.

**Prove, don’t reveal** · *Zero knowledge*  
Proofs, first described in 1985, that show a statement is true while revealing nothing else: that you are over 18, a resident, or have paid, without your name or birthday.

**Encrypted by default** · *Speech*  
Every message and call sealed end to end, as Signal does today, so no company or state can read them in bulk.

**Local first** · *Your data*  
Software that keeps your data on your devices and syncs between them, working without a company in the middle.

**Community networks** · *Owned together*  
Meshes and servers run by neighbours. Guifi.net in Catalonia links tens of thousands of nodes. See [Tech for Networks](../network-design/networks.md).

**Open money** · *Payments*  
Cash-like digital payments that cannot be frozen or watched at will. See [Blockchain](../blockchain/README.md).

|  | The surveillance state | A sovereign society |
| --- | --- | --- |
| Who holds the keys | Platforms and the state | Each person |
| Identity | An account they can close | A key you hold |
| By default | Collected and kept | Encrypted and forgotten |
| Who is transparent | The people | The powerful: budgets, contracts, decisions |
| Watching | Everyone, in bulk | A suspect, with a judge’s warrant |
| If it fails | Total control | Some crime harder to catch |

{% hint style="success" %}

**The hard part**

Strong privacy also shelters crime, and a society of sealed keys can splinter into the private realms that worry us in [Virtual States](../virtual-states/README.md). The answer is not to weaken the locks, but to keep courts, warrants and open government strong: privacy for people, accountability for power.

{% endhint %}

### Getting there

A net where you are a person, not a product: private by design, local by default, and as open as you choose.

**Private by design** · *Build*  
Collect only what is needed, keep it only as long as needed, and encrypt it end to end.

**Local first** · *Your data*  
Software that keeps your data on your own devices and syncs between them, working offline and without a company in the middle.

**Community networks** · *Owned together*  
A village mesh and server, where the people who run it are neighbours. See [Tech for Networks](../network-design/networks.md).

**Laws with teeth** · *Rights*  
Europe’s GDPR is a start. Ban the sale of location and health data, and make tracking opt-in by default.

**The right to be let alone** · *1890*  
Samuel Warren and Louis Brandeis named it when cameras and newspapers first threatened it. Each new tool needs it named again.
