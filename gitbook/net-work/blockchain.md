# Blockchain

A shared record that no one owns and no one can quietly change: what problem it solves, how, and when it is the wrong tool.

### History

From clay tablets to shared ledgers: who keeps the record, and the people who set out to need no keeper at all.

#### Evolution of ledgers

People have kept records of who owes what for five thousand years. Each step changed who keeps the record, and so who must be trusted.

![Six steps in keeping records: clay tablets around 3000 BCE, double-entry bookkeeping published in 1494, banks as trusted keepers in the 1800s, computer databases in the 1970s, a ledger shared with no single keeper in 2009, and programmable ledgers from 2015](../.gitbook/assets/blockchain/blockchain-01.svg)

*Six steps. None has gone away: a farmer’s notebook, a bank and a blockchain can all record the same sale.*

##### Clay

*c. 3000 BCE*

In Mesopotamia, scribes pressed marks into clay to record grain, sheep and debts. Writing itself may have begun as bookkeeping.

##### Double entry

*1494*

Luca Pacioli set out the method Italian merchants used: every sum written twice, as a debit and a credit, so the books must balance. An error, or a theft, shows.

##### The bank

*1800s on*

Banks, clearing houses and central banks became the keepers of whole economies. Trust moved from people we know to institutions and the laws behind them.

##### Database

*1970s*

Edgar Codd at IBM described the relational database in 1970. Records moved into machines, fast and cheap, but still with one keeper who can change them.

##### Shared

*2009*

Bitcoin: a ledger copied by thousands of computers, with no keeper at all. Rules and computing take the keeper’s place.

##### Coded

*2015*

Ethereum: a shared ledger that also runs small programs, “smart contracts”, so agreements can carry themselves out.

##### Who keeps the record?

Every bank account, land registry and shop till is a database: a record someone keeps. The question blockchain answers is: what if there is no keeper everyone trusts?

|  | One keeper | A few known keepers | No keeper: an open blockchain |
| --- | --- | --- | --- |
| Example | Your bank’s database | Banks sharing a settlement system | Bitcoin, Ethereum |
| Who can add records | The keeper | Members | Anyone who follows the rules |
| You must trust | The keeper | Most of the members | The rules, the code, and that no one controls most of the computing or coins |
| Speed and cost | Fast, cheap | Fast | Slow and costly |
| If the keeper fails | Records can be frozen, changed or lost | The others carry on | Nothing to fail, but no one to appeal to |
| A mistake | Can be reversed | Can be reversed by agreement | Usually permanent |

##### Spending twice

A digital coin is just data, and data copies. Without a keeper, what stops me sending the same coin to two people at once? Everyone must agree which payment came first. Many tried to solve this from the 1980s on. In 2008, the pseudonymous Satoshi Nakamoto published Bitcoin, the first practical answer with no central keeper. See how the chain works.

#### A short history

From public keys and cypherpunks to a nine-page paper, and the booms and busts since. Through it all, an argument about whether we can, or should, replace trust with code.

![Illustrative line of hype and money in crypto from 2008. It rises in 2013, falls with Mt. Gox in 2014, peaks in the 2017 ICO boom, falls, peaks again with NFTs in 2021, crashes with Terra and FTX in 2022, and rises again with Wall Street funds in 2024](../.gitbook/assets/blockchain/blockchain-02.svg)

*Illustrative. Crypto has boomed and crashed roughly every four years.*

##### Roots, to 1991

###### Whitfield Diffie and Martin Hellman

*1976 · public keys*

Showed that two strangers can agree a secret over an open line, and that a lock can be public while its key stays private. With RSA, in 1977, this made digital signatures possible.

###### Ralph Merkle

*1979 · trees of hashes*

Invented the hash tree, which proves one item belongs to a large set using only a few fingerprints. Every block uses one. See Merkle trees.

###### Lamport, Shostak and Pease

*1982 · the generals*

Set out how computers can agree when some of them lie, and the one-in-three limit. See Byzantine Generals.

###### David Chaum

*1982 · private money*

His thesis described systems kept by “mutually suspicious groups”. His blind signatures allowed digital cash a bank could honour without seeing who spent it. His company DigiCash ran trials, and went bankrupt in 1998.

###### Stuart Haber and Scott Stornetta

*1991 · the first chain*

Proposed timestamping documents by chaining their hashes, each record sealing the one before. From 1995 their company printed the latest hash in the *New York Times* classifieds every week. The Bitcoin paper cites them three times.

##### Cypherpunks, the 1990s

###### Tim May

*1988 · crypto anarchy*

*The Crypto Anarchist Manifesto* foresaw anonymous markets and money beyond the reach of states. See [Virtual States](virtual-states.md).

###### Eric Hughes

*1993 · the manifesto*

“Privacy is necessary for an open society in the electronic age.” And: “Cypherpunks write code.” Not laws or protests, but tools anyone can use.

###### Phil Zimmermann

*1991 · PGP*

Released strong encryption for everyone. The US government investigated him for three years for exporting “munitions”; the case was dropped.

###### Nick Szabo

*1994 and 1998 · smart contracts*

Coined “smart contracts”, with a vending machine as the simplest one: rules carried out by the machine, not a clerk. His “bit gold” design was a near ancestor of Bitcoin.

###### Adam Back

*1997 · Hashcash*

Proof of work to stop spam: make each email cost a little computing. Harmless for one message, ruinous for a million. Bitcoin reused the idea for votes.

###### Wei Dai

*1998 · b-money*

Described money kept by a group of anonymous servers, created by solving puzzles. The first reference in the Bitcoin paper.

##### Bitcoin, 2008 to 2014

###### Satoshi Nakamoto

*31 October 2008 · the paper*

“A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution.” Nine pages, by an author never identified.

###### The genesis block

*3 January 2009*

The first block carries a headline from that day’s *Times*: “Chancellor on brink of second bailout for banks.” A timestamp, and a message.

###### Hal Finney

*January 2009 · the first payment*

A veteran cypherpunk, he ran the software in its first days and received the first bitcoin payment, ten coins, from Satoshi.

###### Two pizzas

*22 May 2010*

Laszlo Hanyecz paid 10,000 bitcoins for two pizzas: the first known purchase of goods. Still celebrated as Bitcoin Pizza Day.

###### Satoshi leaves

*2010 and 2011*

Handed the project to others and fell silent. Over a million early coins thought to be Satoshi’s have never moved.

###### Silk Road and Mt. Gox

*2011 to 2014*

A hidden market for drugs, paid in bitcoin, was shut by the FBI in 2013. Mt. Gox, which handled about 70% of bitcoin trading in 2013, collapsed in February 2014 with about 850,000 coins missing; about 200,000 were later found. The first lessons in what it attracts, and what keepers still do.

##### Platforms, 2014 to 2020

###### Vitalik Buterin

*2013 to 2015 · Ethereum*

A 19-year-old programmer proposed a blockchain that could run any program. Ethereum launched in July 2015. Smart contracts became real, and so did their bugs.

###### The DAO

*2016 · code is law?*

An investment fund run purely by code raised about $150 million; a flaw let an attacker drain a third of it. Ethereum rewrote its history to return the money. Those who refused kept the old chain, as Ethereum Classic.

###### Stablecoins

*2014 on*

Tokens tied to the dollar, such as Tether, backed by reserves, and DAI, backed by other coins. They became most of what blockchains are actually used for.

###### The block size war

*2015 to 2017*

Should Bitcoin grow its blocks for more payments, or stay small so anyone can run a copy? Years of argument ended in a split: Bitcoin Cash left in 2017.

###### The ICO boom

*2017*

Projects sold their own tokens to raise money, billions of dollars of it, often with nothing but a white paper. Many were scams; most tokens are now worthless.

###### DeFi

*2020*

“Decentralised finance”: exchanges and lending run as smart contracts, such as Uniswap. Open to anyone, and open to anyone who finds a flaw.

##### Booms and busts, the 2020s

###### NFTs

*2021*

Tokens recording ownership of a digital item. A work by Beeple sold at Christie’s for $69 million. Within two years most trading had collapsed.

###### El Salvador

*2021*

The first country to make bitcoin legal tender. Few people used it, and under a 2025 deal with the IMF accepting it became voluntary.

###### Terra and FTX

*2022*

A “stablecoin” backed only by its sister coin collapsed, wiping out tens of billions. Then FTX, a giant exchange, was found to have spent its customers’ money; its founder was jailed for 25 years. Both were failures of keepers and promises, not of the chains.

###### The Merge

*2022*

Ethereum switched from proof of work to proof of stake, cutting its energy use by about 99.95%.

###### Wall Street

*2024*

US regulators allowed funds that hold bitcoin to trade on the stock market. A rebel’s currency became an asset in pension portfolios.

###### Stablecoin laws

*2025*

The United States passed a law governing dollar stablecoins, following Europe’s rules of 2023. The keepers are back, now regulated.

##### What they thought would come

![A rough map of thinkers. Across: what they think blockchains are for, from sound money to a new internet. Up: how hopeful they are. Ammous, Andreessen and Finney sit high; Nakamoto, May and Hughes, Szabo and Buterin in the middle and upper; Schneier, Roubini, Krugman, White and Gerard low](../.gitbook/assets/blockchain/blockchain-03.svg)

*Our rough reading of where each stands, not their own words. Across: what they think blockchains are for. Up: how hopeful they are.*

###### Sound money

*Nakamoto, Finney, Ammous*

“The root problem with conventional currency is all the trust that’s required to make it work,” Satoshi wrote in 2009. Money no government can print more of.

###### Private cash, free people

*May, Hughes, Chaum*

Money as private as handing over a coin, and beyond the reach of states that would watch or censor.

###### A new internet

*Szabo, Buterin, Andreessen*

Contracts, companies and communities run as open code, owned by their users instead of platforms. Buterin himself now warns of its dangers too.

###### Mostly harm

*Schneier, Roubini, Krugman, White, Gerard*

A slow, costly database looking for a use, whose main products have been speculation, scams and crime. Trust, they argue, cannot be replaced by code.

###### Notice the pattern

Both sides were partly right. Bitcoin outlived every forecast of its death; most coins, and most “blockchain for everything” projects, did not. The great failures came from the old kind of keeper, exchanges and promoters, not from the chains themselves.

## How It Works

#### Hashes

A hash is a fingerprint for data. Any text goes in; a fixed-length code comes out. Change one letter and the whole code changes. No one can work backwards from the code to the text.

##### Try one

> Interactive on the website; anything shown below uses its default settings.

SHA-256 fingerprint

4f636d61c9037269c9cf92d6cfed4ecc6251b8a9d1cbc50f26647cd57e7195e6

###### Same in, same out

*Always*

Anyone can check a fingerprint by hashing the data again.

###### Tiny change, total change

*Tamper-evident*

Add a full stop above and watch it all change.

###### One way

*Cannot be reversed*

The only way to find text with a given hash is to guess, billions of times.

##### Where hashes are used

###### Passwords

*Stored as hashes*

A good site keeps only the hash of your password. When you log in, it hashes what you type and compares. A thief who steals the list gets fingerprints, not passwords.

###### Downloads

*Checking a file*

Publishers list the hash of a file. If your copy hashes the same, not a byte has changed on the way.

###### Code history

*Git*

The tool most programmers use names every saved version by its hash, each including the one before: a chain of hashes, long before Bitcoin.

###### Blockchains

*Sealing blocks*

Each block holds the hash of the last. And mining is a race to find a hash with enough zeros.

| Hash | Year | Status |
| --- | --- | --- |
| MD5 | 1992 | Broken: two files with the same hash can be made at will |
| SHA-1 | 1995 | Broken in practice in 2017 |
| SHA-256 | 2001 | Sound. Used by Bitcoin, and in this page’s demo |
| SHA-3 | 2015 | Sound. A different design, kept in reserve |

##### Why chain them?

![Four blocks in a row. Each holds the hash of the block before, its payments, a time and a nonce, and has its own hash, which the next block holds. Change one block and every link after it breaks](../.gitbook/assets/blockchain/blockchain-04.svg)

*A chain of hashes. History becomes tamper-evident: to change one block you must rebuild every block after it.*

###### Why chain them?

Each block includes the hash of the block before it. Alter an old block and its hash changes, which breaks the next block’s link, and the next. History becomes tamper-evident. Try it in Try a Chain.

#### Keys

There are no accounts with names. Owning a coin means holding a secret number, and proving it without ever showing it.

##### Two keys

![Top: a private key easily gives a public key, which easily gives an address, but no one can work back from the address or public key to the private key. Bottom: a payment message signed with the private key makes a signature that anyone can check with the public key](../.gitbook/assets/blockchain/blockchain-05.svg)

*Public-key cryptography: easy one way, impossible the other.*

###### The private key

*A secret number*

A random number so large, about 78 digits, that no one will ever guess yours. Whoever holds it controls the coins.

###### The public key

*Made from it*

Worked out from the private key by maths that cannot be run backwards. Bitcoin and Ethereum use elliptic curves.

###### The address

*A short form*

A hash of the public key: the string people send coins to.

###### The signature

*Proof without telling*

Each payment is signed with the private key. Everyone can check the signature fits the address, and no one learns the key.

##### Wallets

###### A wallet holds keys

*Not coins*

The coins are entries on the shared ledger. A wallet is software or a small device that keeps your private keys and signs for you.

###### Seed phrase

*Twelve or 24 words*

Your keys can be written as a list of ordinary words. Anyone who sees them owns your coins; lose them and no one can help.

###### Hot and cold

*Online or not*

A phone wallet is handy and exposed. A device kept offline is safer for savings.

###### Your keys, or theirs

*Exchanges*

Most people leave coins with an exchange, which holds the keys: a bank again, without a bank’s protections. Mt. Gox and FTX showed the cost.

###### Lost for good

There is no reset button. Chainalysis has estimated that between about 2.3 and 3.7 million bitcoins, 11 to 18% of the 21 million there will ever be, are lost for good: keys forgotten, drives thrown away, owners dead.

##### Private, or public?

###### Not anonymous

*Pseudonymous*

Addresses carry no names, but every payment is public, forever. Link one address to a person, at an exchange or a shop, and their whole history can follow.

###### Chain analysis

*Following coins*

Companies trace payments across the chain for police and exchanges. Many criminals have been caught this way.

###### Privacy coins

*Hidden by design*

Monero and Zcash hide amounts and who paid whom, using cryptography. Some exchanges refuse them for that reason.

#### Blocks

What a block holds, how thousands of payments are sealed under one fingerprint, and how coins are tracked.

##### Inside a block

![Inside a Bitcoin block. A small header holds the previous block’s hash, the Merkle root summing all payments, the time, the difficulty target and the nonce. Below come the payments, often a few thousand, starting with the coinbase payment that rewards the miner](../.gitbook/assets/blockchain/blockchain-06.svg)

*A Bitcoin block: a small header, and the payments it seals.*

###### Every ten minutes

*The pace*

Bitcoin aims for one block about every ten minutes, whatever the computing power. Ethereum makes one every twelve seconds.

###### Limited room

*Why fees exist*

Blocks hold only so much, so Bitcoin manages about seven payments a second; card networks are built to handle tens of thousands. Payers bid fees for space.

###### Settled, slowly

*Confirmations*

Each block on top makes a payment harder to undo. Six blocks, about an hour, is the usual rule for large sums.

##### Merkle trees

![A Merkle tree. Four payments are each hashed; pairs of hashes are hashed together; the two results are hashed into one root, which goes in the block header. Changing any payment changes the root](../.gitbook/assets/blockchain/blockchain-07.svg)

*A Merkle tree, Ralph Merkle’s 1979 idea: one hash that stands for thousands.*

###### Checking without copying

A phone cannot store the whole chain, hundreds of gigabytes. But given a block’s header and a dozen hashes, it can prove its payment is inside. This is how light wallets work, and why the root sits in the header.

##### Coins and contracts

![A Bitcoin payment. Ana holds two parcels of 0.5 and 0.3. A payment signed by her uses both and makes three new ones: 0.6 to Bo, 0.19 change back to Ana, and 0.01 left as a fee for the miner](../.gitbook/assets/blockchain/blockchain-08.svg)

*How Bitcoin tracks coins: unspent outputs, like notes in a wallet.*

###### Parcels

*Bitcoin*

Coins are parcels from past payments, each locked to an address. Spending one means proving you hold its key, and making new parcels.

###### Accounts

*Ethereum*

Ethereum keeps a balance for each address instead, like a bank, which makes programs simpler.

###### Smart contracts

*Code on the chain*

A program stored on Ethereum, run by every node, with its own balance. It does exactly what its code says, which is the promise, and the danger when the code is wrong.

###### Gas

*Paying to compute*

Each step a contract takes costs a fee, so no one can jam the network with an endless loop.

### Byzantine Generals

#### The Byzantine generals

A puzzle from 1982, by Leslie Lamport, Robert Shostak and Marshall Pease, about agreeing when some of those you hear from may lie.

##### The story

###### Attack or retreat?

Several divisions of an army surround a city. They win only if they all attack together; a half attack is a disaster. They can talk only by messenger. And some generals are traitors, who will send different orders to different people to split the army. How can the loyal generals be sure to agree?

##### In pictures

![Left: three generals with a traitorous commander who tells one lieutenant attack and the other retreat; they cannot tell who lied. Right: four generals with one traitorous lieutenant; the two loyal lieutenants each hear attack twice and retreat once, so the majority is attack and they agree.](../.gitbook/assets/blockchain/blockchain-09.svg)

*With messages that can be forged, agreement needs more than three times as many generals as traitors: four to survive one, seven to survive two.*

##### For computers

###### Generals are computers

*The same problem*

Aircraft controls, databases spread across the world, and payment networks all need parts to agree even when some fail or misbehave.

###### The open-door problem

*Fake voices*

Lamport’s answer counts votes. On an open network, one liar can create a million fake identities and outvote everyone.

###### Bitcoin’s answer

*Make votes cost*

A vote is not a person but proof of work done. Faking votes means paying for real computing. See Consensus.

###### Among known members

*Practical answers*

Where every member is known, as among banks or a company’s servers, votes can simply be counted. Methods such as Castro and Liskov’s of 1999 agree in a second, and tolerate up to a third of members lying.

#### Consensus

How thousands of strangers agree on one history.

##### Proof of work

![Mining as guessing. Nonce 1, 2, 3 and onwards each give a hash that does not start with enough zeros, until nonce 184,229 gives one starting 0000, which is accepted. Illustrative](../.gitbook/assets/blockchain/blockchain-10.svg)

*Proof of work: guess, check, repeat. Hard to find, instant to check.*

###### Gather and guess

*Mining*

Miners gather waiting payments into a block, then change the nonce, billions of times, until the hash starts with enough zeros. The first to find one announces it; anyone can check it at once.

###### Difficulty

*Ten minutes*

Every 2,016 blocks, about two weeks, the number of zeros needed adjusts, so blocks keep coming about every ten minutes however many miners join.

###### Reward

*Halving*

The winner earns new coins and the fees. The new coins halve every 210,000 blocks, about four years, so there will never be more than 21 million.

###### Pools

*Not so many miners*

Miners pool their machines to share rewards. A handful of pools find most blocks, a worry for a system meant to have no centre.

##### Forks

![A chain of blocks splits in two. One branch keeps growing and is accepted; the shorter branch is abandoned.](../.gitbook/assets/blockchain/blockchain-11.svg)

*Two miners sometimes find a block at once. The branch that grows longest, with the most work behind it, wins.*

###### The 51% rule

To rewrite history, a cheat must redo the work of every block since, faster than everyone else combined: more than half the network’s computing power. On a big network that costs billions. On a small one it has been done.

##### Proof of stake

|  | Proof of work | Proof of stake |
| --- | --- | --- |
| A vote is | Computing power | Coins locked up as a bond |
| Cheating costs | Electricity and machines | Your bond, taken away (“slashed”) |
| Energy | Very high: Bitcoin uses as much as a mid-sized country | Tiny: Ethereum cut its use by about 99.95% when it switched in 2022 |
| Worry | Waste, mining pools | Those with most coins have most say |

###### Validators

*Ethereum*

Anyone who locks up 32 ether can help make blocks. One is chosen at random every twelve seconds to propose a block; others vote on it.

###### Slashing

*The penalty*

A validator caught signing two different histories loses part of its stake, and is thrown out.

###### Finality

*Done is done*

After about thirteen minutes, a block is final: undoing it would cost attackers a third of all stake.

##### Other ways

Not every shared ledger is open to strangers. Where members are known, agreeing is far simpler.

|  | Who can take part | A vote is | Speed | Used by |
| --- | --- | --- | --- | --- |
| Proof of work | Anyone | Computing | About an hour to settle | Bitcoin |
| Proof of stake | Anyone with coins to lock | Coins at stake | Minutes | Ethereum |
| Known members | Invited members | One per member | Seconds | Bank networks, company systems |
| Authority | A few named keepers | Their signature | Seconds | Test networks, some business chains |

###### The hard trade-off

Open, secure and fast: so far, a chain picks two. Opening the door to strangers is what makes it slow and costly. If you know and trust the members, you may not need a blockchain at all. See Do You Need One?

#### Try a chain

Three real blocks, sealed with SHA-256. A block is valid when its hash starts with 00 and it points to the true hash of the block before. Change a payment and see what breaks. Then mine it again.

###### Block 1 Valid

Payment

*Points to*00000000000000000000…

*Nonce*115

*Hash*0084a75a8c762c6446ae459cf39cf64710f703730396b05f2c7f1aaccd0a4076

###### Block 2 Valid

Payment

*Points to*0084a75a8c762c6446ae…

*Nonce*101

*Hash*000e5e36e4d01b8ef6672174a8faaf95fa184ff33483b54fc67c4d1bc117351b

###### Block 3 Valid

Payment

*Points to*000e5e36e4d01b8ef667…

*Nonce*917

*Hash*00b7b753a02ce2bfe2246361237d2f03c094893a932188d15ef40dd8e5beaf57

##### What you just saw

Changing one old entry breaks every block after it. Repairing them takes new work for each. Here, a few hundred guesses. On Bitcoin, more computing than most countries own, while everyone else keeps adding blocks. That is what makes the history hard to rewrite.

##### Layers on top

A chain that everyone checks cannot be fast. So speed is added above it.

![Layers on a blockchain. At the bottom, the base chain is slow and costly but hard to change. Above it, Lightning channels, rollups and sidechains handle many fast payments and send only totals or proofs down to the base chain](../.gitbook/assets/blockchain/blockchain-12.svg)

*Many payments happen above; the chain below settles the totals.*

##### Lightning

*Bitcoin*

Two people lock coins in a shared channel and pay each other back and forth instantly, recording only the final balance on the chain.

##### Rollups

*Ethereum*

Thousands of payments are bundled off the chain and posted as one summary, with a proof, or a window for anyone to challenge it.

##### The catch

*New keepers*

Layers often bring back middlemen: the operators who bundle payments, and bridges, which have been among the most hacked parts of crypto.

## Weighing It

#### Why it is useful

Where no keeper can be trusted, or where keepers can be pressured, a shared record is a real gift.

##### Money no one can freeze

*Censorship resistance*

When WikiLeaks was cut off by card companies in 2010, and when banks failed people in crises, open networks kept payments flowing.

##### Shelter from inflation

*Stable digital dollars*

In Argentina, Nigeria and Turkey, many people hold stablecoins to escape a falling currency.

##### Sending home

*Remittances*

Money across borders in minutes, often for less than wire services charge.

##### Proof of existence

*Timestamps*

Put a document’s hash on a chain to prove it existed on that date, without revealing it.

##### Open shared rules

*Smart contracts*

Programs anyone can read that hold and move value exactly as written.

##### Self-custody

*Your keys*

Your savings held by you, not a bank or exchange.

#### Why it is silly

Most of what has been sold as blockchain did not need one, and much of the rest was speculation or fraud.

| Problem | What happened |
| --- | --- |
| Slow and costly | A shared database where everyone checks everything is far slower than one good server |
| Garbage in | A chain can prove a record was not changed, not that it was true. “Organic mango” on a chain is only as honest as whoever typed it |
| Corporate chains | IBM and Maersk closed their shipping blockchain, TradeLens, in 2023; Australia’s stock exchange wrote off its blockchain project in 2022 |
| The buzzword | In 2017, Long Island Iced Tea renamed itself Long Blockchain and its shares leapt. It made drinks |
| Bubbles | Most NFTs and many coins lost nearly all their value |
| Fraud | FTX, a large exchange, collapsed in 2022 with billions of customers’ money gone. It was a company holding keys, the very thing blockchains were meant to avoid |
| Lost keys | Lose your key and your money is gone forever. No one can help |

#### Do you need one?

Work down the questions. The first “no” means an ordinary database is better.

**Do several parties need to write to the same record?**If not: a database

**Is there no keeper they all trust?**If there is one: let them keep a database

**Do the writers distrust each other?**If they trust each other: a shared database

**Must it resist censorship, or be open to anyone?**If not: a few known parties signing a shared log

**Then a blockchain may help**Prefer an existing, well-tested one, and proof of stake

### Vision

A quiet tool for networks of communities: where trust has to stretch across many places and no centre should hold it.

#### Credit between villages

*Exchange*

A mutual credit system across a network, so a village with surplus grain can supply one with surplus tools, without a bank in the middle. See [Credit and Hours](alternatives.md).

#### Open treasuries

*Trust*

A community fund where every member can see every coin in and out.

#### Funding the commons

*Shared goods*

Pooled funds matched to the projects most people back, such as wells, seed banks and open software.

#### Records that outlast

*Memory*

Land agreements and decisions that no single office, flood or regime can erase.

#### People first

*Governance*

The chain records what people decide; it does not decide for them. Use it only where trust cannot be built face to face. See [Network Design](network-design.md).

### Sources

#### History

- [History of accounting](https://en.wikipedia.org/wiki/History_of_accounting)
  From clay to double entry.
- [Luca Pacioli](https://en.wikipedia.org/wiki/Luca_Pacioli)
  Double entry, 1494.
- [Relational model](https://en.wikipedia.org/wiki/Relational_model)
  Codd, 1970.
- [Diffie–Hellman key exchange](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange)
  1976.
- [Merkle tree](https://en.wikipedia.org/wiki/Merkle_tree)
  Merkle, 1979.
- [David Chaum](https://en.wikipedia.org/wiki/David_Chaum)
  Blind signatures and DigiCash.
- [Linked timestamping](https://en.wikipedia.org/wiki/Linked_timestamping)
  Haber and Stornetta, 1991.
- [Cypherpunk](https://en.wikipedia.org/wiki/Cypherpunk)
  The movement and its manifesto.
- [Pretty Good Privacy](https://en.wikipedia.org/wiki/Pretty_Good_Privacy)
  Zimmermann, 1991.
- [Nick Szabo](https://en.wikipedia.org/wiki/Nick_Szabo)
  Smart contracts and bit gold.
- [Hashcash](https://en.wikipedia.org/wiki/Hashcash)
  Back, 1997.
- [Wei Dai](https://en.wikipedia.org/wiki/Wei_Dai)
  b-money, 1998.
- [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf)
  Nakamoto, 2008.
- [History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
  Genesis block, Finney, the pizzas.
- [Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
  2014.
- [Ethereum](https://en.wikipedia.org/wiki/Ethereum)
  2015.
- [The DAO](https://en.wikipedia.org/wiki/The_DAO)
  2016.
- [Bitcoin scalability problem](https://en.wikipedia.org/wiki/Bitcoin_scalability_problem)
  The block size war.
- [Initial coin offering](https://en.wikipedia.org/wiki/Initial_coin_offering)
  2017.
- [Decentralized finance](https://en.wikipedia.org/wiki/Decentralized_finance)
  DeFi.
- [Non-fungible token](https://en.wikipedia.org/wiki/Non-fungible_token)
  NFTs.
- [Bitcoin in El Salvador](https://en.wikipedia.org/wiki/Bitcoin_in_El_Salvador)
  2021 to 2025.
- [Terra](https://en.wikipedia.org/wiki/Terra_(blockchain))
  2022.
- [Bankruptcy of FTX](https://en.wikipedia.org/wiki/Bankruptcy_of_FTX)
  2022.
- [GENIUS Act](https://en.wikipedia.org/wiki/GENIUS_Act)
  US stablecoin law, 2025.
- [The Bitcoin Standard](https://en.wikipedia.org/wiki/The_Bitcoin_Standard)
  Ammous, 2018.

#### Basics

- [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf)
  Satoshi Nakamoto, 2008. Nine pages.
- [Double-spending](https://en.wikipedia.org/wiki/Double-spending)
  The problem in detail.

#### Hashes, Keys and Blocks

- [SHA-2](https://en.wikipedia.org/wiki/SHA-2)
  SHA-256.
- [Public-key cryptography](https://en.wikipedia.org/wiki/Public-key_cryptography)
  Two keys.
- [ECDSA](https://en.wikipedia.org/wiki/Elliptic_Curve_Digital_Signature_Algorithm)
  Bitcoin’s signatures.
- [Cryptocurrency wallet](https://en.wikipedia.org/wiki/Cryptocurrency_wallet)
  Keys, seeds, hot and cold.
- [Unspent transaction output](https://en.wikipedia.org/wiki/Unspent_transaction_output)
  Coins as parcels.
- [Smart contract](https://en.wikipedia.org/wiki/Smart_contract)
  Code on the chain.
- [Monero](https://en.wikipedia.org/wiki/Monero)
  A privacy coin.
- [Practical Byzantine fault tolerance](https://en.wikipedia.org/wiki/Practical_Byzantine_fault_tolerance)
  Castro and Liskov, 1999.
- [Lightning Network](https://en.wikipedia.org/wiki/Lightning_Network)
  Payment channels.
- [Layer 2, at ethereum.org](https://ethereum.org/en/layer-2/)
  Rollups and layers.

#### Byzantine Generals

- [The Byzantine Generals Problem](https://lamport.azurewebsites.net/pubs/byz.pdf)
  Lamport, Shostak and Pease, 1982.
- [Byzantine fault](https://en.wikipedia.org/wiki/Byzantine_fault)
  Overview.
- [Sybil attack](https://en.wikipedia.org/wiki/Sybil_attack)
  Many fake identities.

#### Consensus

- [Cambridge Bitcoin Electricity Consumption Index](https://ccaf.io/cbnsi/cbeci)
  University of Cambridge.
- [The Merge](https://ethereum.org/en/roadmap/merge/)
  Ethereum’s move to proof of stake.

#### Why It Is Silly

- [Maersk and IBM to discontinue TradeLens](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens)
  Maersk, 2022.
- [Bankruptcy of FTX](https://en.wikipedia.org/wiki/Bankruptcy_of_FTX)
  What went wrong.
- [Web3 Is Going Just Great](https://www.web3isgoinggreat.com/)
  Molly White’s running record of failures.

#### Do You Need One?

- [Do you need a blockchain?](https://eprint.iacr.org/2017/375.pdf)
  Wüst and Gervais, 2017.

### Readings

- [*Mastering Bitcoin*](https://openlibrary.org/works/OL19547324W)
  Andreas M. Antonopoulos, 2014. How Bitcoin works, down to the code.
- [*Attack of the 50 Foot Blockchain*](https://openlibrary.org/works/OL22832079W)
  David Gerard, 2017. The sceptic’s case.
