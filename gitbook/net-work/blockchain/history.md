# History

From clay tablets to shared ledgers: who keeps the record, and the people who set out to need no keeper at all.

## Evolution of ledgers

People have kept records of who owes what for five thousand years. Each step changed who keeps the record, and so who must be trusted.

<figure><img src="../../.gitbook/assets/blockchain/blockchain-01.svg" alt="Six steps in keeping records: clay tablets around 3000 BCE, double-entry bookkeeping published in 1494, banks as trusted keepers in the 1800s, computer databases in the 1970s, a ledger shared with no single keeper in 2009, and programmable ledgers from 2015"><figcaption><p>Six steps. None has gone away: a farmer’s notebook, a bank and a blockchain can all record the same sale.</p></figcaption></figure>

**Clay** · *c. 3000 BCE*  
In Mesopotamia, scribes pressed marks into clay to record grain, sheep and debts. Writing itself may have begun as bookkeeping.

**Double entry** · *1494*  
Luca Pacioli set out the method Italian merchants used: every sum written twice, as a debit and a credit, so the books must balance. An error, or a theft, shows.

**The bank** · *1800s on*  
Banks, clearing houses and central banks became the keepers of whole economies. Trust moved from people we know to institutions and the laws behind them.

**Database** · *1970s*  
Edgar Codd at IBM described the relational database in 1970. Records moved into machines, fast and cheap, but still with one keeper who can change them.

**Shared** · *2009*  
Bitcoin: a ledger copied by thousands of computers, with no keeper at all. Rules and computing take the keeper’s place.

**Coded** · *2015*  
Ethereum: a shared ledger that also runs small programs, “smart contracts”, so agreements can carry themselves out.

### Who keeps the record?

Every bank account, land registry and shop till is a database: a record someone keeps. The question blockchain answers is: what if there is no keeper everyone trusts?

|  | One keeper | A few known keepers | No keeper: an open blockchain |
| --- | --- | --- | --- |
| Example | Your bank’s database | Banks sharing a settlement system | Bitcoin, Ethereum |
| Who can add records | The keeper | Members | Anyone who follows the rules |
| You must trust | The keeper | Most of the members | The rules, the code, and that no one controls most of the computing or coins |
| Speed and cost | Fast, cheap | Fast | Slow and costly |
| If the keeper fails | Records can be frozen, changed or lost | The others carry on | Nothing to fail, but no one to appeal to |
| A mistake | Can be reversed | Can be reversed by agreement | Usually permanent |

{% hint style="success" %}

**Spending twice**

A digital coin is just data, and data copies. Without a keeper, what stops me sending the same coin to two people at once? Everyone must agree which payment came first. Many tried to solve this from the 1980s on. In 2008, the pseudonymous Satoshi Nakamoto published Bitcoin, the first practical answer with no central keeper. See [how the chain works](how-it-works.md).

{% endhint %}

## A short history

From public keys and cypherpunks to a nine-page paper, and the booms and busts since. Through it all, an argument about whether we can, or should, replace trust with code.

<figure><img src="../../.gitbook/assets/blockchain/blockchain-02.svg" alt="Illustrative line of hype and money in crypto from 2008. It rises in 2013, falls with Mt. Gox in 2014, peaks in the 2017 ICO boom, falls, peaks again with NFTs in 2021, crashes with Terra and FTX in 2022, and rises again with Wall Street funds in 2024"><figcaption><p>Illustrative. Crypto has boomed and crashed roughly every four years.</p></figcaption></figure>

### Roots, to 1991

**Whitfield Diffie and Martin Hellman** · *1976 · public keys*  
Showed that two strangers can agree a secret over an open line, and that a lock can be public while its key stays private. With RSA, in 1977, this made digital signatures possible.

**Ralph Merkle** · *1979 · trees of hashes*  
Invented the hash tree, which proves one item belongs to a large set using only a few fingerprints. Every block uses one. See [Merkle trees](how-it-works.md).

**Lamport, Shostak and Pease** · *1982 · the generals*  
Set out how computers can agree when some of them lie, and the one-in-three limit. See [Byzantine Generals](how-it-works.md).

**David Chaum** · *1982 · private money*  
His thesis described systems kept by “mutually suspicious groups”. His blind signatures allowed digital cash a bank could honour without seeing who spent it. His company DigiCash ran trials, and went bankrupt in 1998.

**Stuart Haber and Scott Stornetta** · *1991 · the first chain*  
Proposed timestamping documents by chaining their hashes, each record sealing the one before. From 1995 their company printed the latest hash in the *New York Times* classifieds every week. The Bitcoin paper cites them three times.

### Cypherpunks, the 1990s

**Tim May** · *1988 · crypto anarchy*  
*The Crypto Anarchist Manifesto* foresaw anonymous markets and money beyond the reach of states. See [Virtual States](../virtual-states/README.md).

**Eric Hughes** · *1993 · the manifesto*  
“Privacy is necessary for an open society in the electronic age.” And: “Cypherpunks write code.” Not laws or protests, but tools anyone can use.

**Phil Zimmermann** · *1991 · PGP*  
Released strong encryption for everyone. The US government investigated him for three years for exporting “munitions”; the case was dropped.

**Nick Szabo** · *1994 and 1998 · smart contracts*  
Coined “smart contracts”, with a vending machine as the simplest one: rules carried out by the machine, not a clerk. His “bit gold” design was a near ancestor of Bitcoin.

**Adam Back** · *1997 · Hashcash*  
Proof of work to stop spam: make each email cost a little computing. Harmless for one message, ruinous for a million. Bitcoin reused the idea for votes.

**Wei Dai** · *1998 · b-money*  
Described money kept by a group of anonymous servers, created by solving puzzles. The first reference in the Bitcoin paper.

### Bitcoin, 2008 to 2014

**Satoshi Nakamoto** · *31 October 2008 · the paper*  
“A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution.” Nine pages, by an author never identified.

**The genesis block** · *3 January 2009*  
The first block carries a headline from that day’s *Times*: “Chancellor on brink of second bailout for banks.” A timestamp, and a message.

**Hal Finney** · *January 2009 · the first payment*  
A veteran cypherpunk, he ran the software in its first days and received the first bitcoin payment, ten coins, from Satoshi.

**Two pizzas** · *22 May 2010*  
Laszlo Hanyecz paid 10,000 bitcoins for two pizzas: the first known purchase of goods. Still celebrated as Bitcoin Pizza Day.

**Satoshi leaves** · *2010 and 2011*  
Handed the project to others and fell silent. Over a million early coins thought to be Satoshi’s have never moved.

**Silk Road and Mt. Gox** · *2011 to 2014*  
A hidden market for drugs, paid in bitcoin, was shut by the FBI in 2013. Mt. Gox, which handled about 70% of bitcoin trading in 2013, collapsed in February 2014 with about 850,000 coins missing; about 200,000 were later found. The first lessons in what it attracts, and what keepers still do.

### Platforms, 2014 to 2020

**Vitalik Buterin** · *2013 to 2015 · Ethereum*  
A 19-year-old programmer proposed a blockchain that could run any program. Ethereum launched in July 2015. Smart contracts became real, and so did their bugs.

**The DAO** · *2016 · code is law?*  
An investment fund run purely by code raised about $150 million; a flaw let an attacker drain a third of it. Ethereum rewrote its history to return the money. Those who refused kept the old chain, as Ethereum Classic.

**Stablecoins** · *2014 on*  
Tokens tied to the dollar, such as Tether, backed by reserves, and DAI, backed by other coins. They became most of what blockchains are actually used for.

**The block size war** · *2015 to 2017*  
Should Bitcoin grow its blocks for more payments, or stay small so anyone can run a copy? Years of argument ended in a split: Bitcoin Cash left in 2017.

**The ICO boom** · *2017*  
Projects sold their own tokens to raise money, billions of dollars of it, often with nothing but a white paper. Many were scams; most tokens are now worthless.

**DeFi** · *2020*  
“Decentralised finance”: exchanges and lending run as smart contracts, such as Uniswap. Open to anyone, and open to anyone who finds a flaw.

### Booms and busts, the 2020s

**NFTs** · *2021*  
Tokens recording ownership of a digital item. A work by Beeple sold at Christie’s for $69 million. Within two years most trading had collapsed.

**El Salvador** · *2021*  
The first country to make bitcoin legal tender. Few people used it, and under a 2025 deal with the IMF accepting it became voluntary.

**Terra and FTX** · *2022*  
A “stablecoin” backed only by its sister coin collapsed, wiping out tens of billions. Then FTX, a giant exchange, was found to have spent its customers’ money; its founder was jailed for 25 years. Both were failures of keepers and promises, not of the chains.

**The Merge** · *2022*  
Ethereum switched from proof of work to proof of stake, cutting its energy use by about 99.95%.

**Wall Street** · *2024*  
US regulators allowed funds that hold bitcoin to trade on the stock market. A rebel’s currency became an asset in pension portfolios.

**Stablecoin laws** · *2025*  
The United States passed a law governing dollar stablecoins, following Europe’s rules of 2023. The keepers are back, now regulated.

### What they thought would come

<figure><img src="../../.gitbook/assets/blockchain/blockchain-03.svg" alt="A rough map of thinkers. Across: what they think blockchains are for, from sound money to a new internet. Up: how hopeful they are. Ammous, Andreessen and Finney sit high; Nakamoto, May and Hughes, Szabo and Buterin in the middle and upper; Schneier, Roubini, Krugman, White and Gerard low"><figcaption><p>Our rough reading of where each stands, not their own words. Across: what they think blockchains are for. Up: how hopeful they are.</p></figcaption></figure>

**Sound money** · *Nakamoto, Finney, Ammous*  
“The root problem with conventional currency is all the trust that’s required to make it work,” Satoshi wrote in 2009. Money no government can print more of.

**Private cash, free people** · *May, Hughes, Chaum*  
Money as private as handing over a coin, and beyond the reach of states that would watch or censor.

**A new internet** · *Szabo, Buterin, Andreessen*  
Contracts, companies and communities run as open code, owned by their users instead of platforms. Buterin himself now warns of its dangers too.

**Mostly harm** · *Schneier, Roubini, Krugman, White, Gerard*  
A slow, costly database looking for a use, whose main products have been speculation, scams and crime. Trust, they argue, cannot be replaced by code.

{% hint style="success" %}

**Notice the pattern**

Both sides were partly right. Bitcoin outlived every forecast of its death; most coins, and most “blockchain for everything” projects, did not. The great failures came from the old kind of keeper, exchanges and promoters, not from the chains themselves.

{% endhint %}
