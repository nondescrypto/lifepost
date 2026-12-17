# How It Works

## Hashes

A hash is a fingerprint for data. Any text goes in; a fixed-length code comes out. Change one letter and the whole code changes. No one can work backwards from the code to the text.

### Try one

{% hint style="info" %}

This part is interactive on the website. [Try it on lifepost.xyz](https://lifepost.xyz/net-work/blockchain.html#hashes-try).

{% endhint %}

SHA-256 fingerprint

**Same in, same out** · *Always*  
Anyone can check a fingerprint by hashing the data again.

**Tiny change, total change** · *Tamper-evident*  
Add a full stop above and watch it all change.

**One way** · *Cannot be reversed*  
The only way to find text with a given hash is to guess, billions of times.

### Where hashes are used

**Passwords** · *Stored as hashes*  
A good site keeps only the hash of your password. When you log in, it hashes what you type and compares. A thief who steals the list gets fingerprints, not passwords.

**Downloads** · *Checking a file*  
Publishers list the hash of a file. If your copy hashes the same, not a byte has changed on the way.

**Code history** · *Git*  
The tool most programmers use names every saved version by its hash, each including the one before: a chain of hashes, long before Bitcoin.

**Blockchains** · *Sealing blocks*  
Each block holds the hash of the last. And mining is a race to find a hash with enough zeros.

| Hash | Year | Status |
| --- | --- | --- |
| MD5 | 1992 | Broken: two files with the same hash can be made at will |
| SHA-1 | 1995 | Broken in practice in 2017 |
| SHA-256 | 2001 | Sound. Used by Bitcoin, and in this page’s demo |
| SHA-3 | 2015 | Sound. A different design, kept in reserve |

### Why chain them?

<figure><img src="../../.gitbook/assets/blockchain/blockchain-04.svg" alt="Four blocks in a row. Each holds the hash of the block before, its payments, a time and a nonce, and has its own hash, which the next block holds. Change one block and every link after it breaks"><figcaption><p>A chain of hashes. History becomes tamper-evident: to change one block you must rebuild every block after it.</p></figcaption></figure>

{% hint style="success" %}

**Why chain them?**

Each block includes the hash of the block before it. Alter an old block and its hash changes, which breaks the next block’s link, and the next. History becomes tamper-evident. Try it in Try a Chain.

{% endhint %}

## Keys

There are no accounts with names. Owning a coin means holding a secret number, and proving it without ever showing it.

### Two keys

<figure><img src="../../.gitbook/assets/blockchain/blockchain-05.svg" alt="Top: a private key easily gives a public key, which easily gives an address, but no one can work back from the address or public key to the private key. Bottom: a payment message signed with the private key makes a signature that anyone can check with the public key"><figcaption><p>Public-key cryptography: easy one way, impossible the other.</p></figcaption></figure>

**The private key** · *A secret number*  
A random number so large, about 78 digits, that no one will ever guess yours. Whoever holds it controls the coins.

**The public key** · *Made from it*  
Worked out from the private key by maths that cannot be run backwards. Bitcoin and Ethereum use elliptic curves.

**The address** · *A short form*  
A hash of the public key: the string people send coins to.

**The signature** · *Proof without telling*  
Each payment is signed with the private key. Everyone can check the signature fits the address, and no one learns the key.

### Wallets

**A wallet holds keys** · *Not coins*  
The coins are entries on the shared ledger. A wallet is software or a small device that keeps your private keys and signs for you.

**Seed phrase** · *Twelve or 24 words*  
Your keys can be written as a list of ordinary words. Anyone who sees them owns your coins; lose them and no one can help.

**Hot and cold** · *Online or not*  
A phone wallet is handy and exposed. A device kept offline is safer for savings.

**Your keys, or theirs** · *Exchanges*  
Most people leave coins with an exchange, which holds the keys: a bank again, without a bank’s protections. Mt. Gox and FTX showed the cost.

{% hint style="success" %}

**Lost for good**

There is no reset button. Chainalysis has estimated that between about 2.3 and 3.7 million bitcoins, 11 to 18% of the 21 million there will ever be, are lost for good: keys forgotten, drives thrown away, owners dead.

{% endhint %}

### Private, or public?

**Not anonymous** · *Pseudonymous*  
Addresses carry no names, but every payment is public, forever. Link one address to a person, at an exchange or a shop, and their whole history can follow.

**Chain analysis** · *Following coins*  
Companies trace payments across the chain for police and exchanges. Many criminals have been caught this way.

**Privacy coins** · *Hidden by design*  
Monero and Zcash hide amounts and who paid whom, using cryptography. Some exchanges refuse them for that reason.

## Blocks

What a block holds, how thousands of payments are sealed under one fingerprint, and how coins are tracked.

### Inside a block

<figure><img src="../../.gitbook/assets/blockchain/blockchain-06.svg" alt="Inside a Bitcoin block. A small header holds the previous block’s hash, the Merkle root summing all payments, the time, the difficulty target and the nonce. Below come the payments, often a few thousand, starting with the coinbase payment that rewards the miner"><figcaption><p>A Bitcoin block: a small header, and the payments it seals.</p></figcaption></figure>

**Every ten minutes** · *The pace*  
Bitcoin aims for one block about every ten minutes, whatever the computing power. Ethereum makes one every twelve seconds.

**Limited room** · *Why fees exist*  
Blocks hold only so much, so Bitcoin manages about seven payments a second; card networks are built to handle tens of thousands. Payers bid fees for space.

**Settled, slowly** · *Confirmations*  
Each block on top makes a payment harder to undo. Six blocks, about an hour, is the usual rule for large sums.

### Merkle trees

<figure><img src="../../.gitbook/assets/blockchain/blockchain-07.svg" alt="A Merkle tree. Four payments are each hashed; pairs of hashes are hashed together; the two results are hashed into one root, which goes in the block header. Changing any payment changes the root"><figcaption><p>A Merkle tree, Ralph Merkle’s 1979 idea: one hash that stands for thousands.</p></figcaption></figure>

{% hint style="success" %}

**Checking without copying**

A phone cannot store the whole chain, hundreds of gigabytes. But given a block’s header and a dozen hashes, it can prove its payment is inside. This is how light wallets work, and why the root sits in the header.

{% endhint %}

### Coins and contracts

<figure><img src="../../.gitbook/assets/blockchain/blockchain-08.svg" alt="A Bitcoin payment. Ana holds two parcels of 0.5 and 0.3. A payment signed by her uses both and makes three new ones: 0.6 to Bo, 0.19 change back to Ana, and 0.01 left as a fee for the miner"><figcaption><p>How Bitcoin tracks coins: unspent outputs, like notes in a wallet.</p></figcaption></figure>

**Parcels** · *Bitcoin*  
Coins are parcels from past payments, each locked to an address. Spending one means proving you hold its key, and making new parcels.

**Accounts** · *Ethereum*  
Ethereum keeps a balance for each address instead, like a bank, which makes programs simpler.

**Smart contracts** · *Code on the chain*  
A program stored on Ethereum, run by every node, with its own balance. It does exactly what its code says, which is the promise, and the danger when the code is wrong.

**Gas** · *Paying to compute*  
Each step a contract takes costs a fee, so no one can jam the network with an endless loop.

## The Byzantine generals

A puzzle from 1982, by Leslie Lamport, Robert Shostak and Marshall Pease, about agreeing when some of those you hear from may lie.

### The story

{% hint style="success" %}

**Attack or retreat?**

Several divisions of an army surround a city. They win only if they all attack together; a half attack is a disaster. They can talk only by messenger. And some generals are traitors, who will send different orders to different people to split the army. How can the loyal generals be sure to agree?

{% endhint %}

### In pictures

<figure><img src="../../.gitbook/assets/blockchain/blockchain-09.svg" alt="Left: three generals with a traitorous commander who tells one lieutenant attack and the other retreat; they cannot tell who lied. Right: four generals with one traitorous lieutenant; the two loyal lieutenants each hear attack twice and retreat once, so the majority is attack and they agree."><figcaption><p>With messages that can be forged, agreement needs more than three times as many generals as traitors: four to survive one, seven to survive two.</p></figcaption></figure>

### For computers

**Generals are computers** · *The same problem*  
Aircraft controls, databases spread across the world, and payment networks all need parts to agree even when some fail or misbehave.

**The open-door problem** · *Fake voices*  
Lamport’s answer counts votes. On an open network, one liar can create a million fake identities and outvote everyone.

**Bitcoin’s answer** · *Make votes cost*  
A vote is not a person but proof of work done. Faking votes means paying for real computing. See Consensus.

**Among known members** · *Practical answers*  
Where every member is known, as among banks or a company’s servers, votes can simply be counted. Methods such as Castro and Liskov’s of 1999 agree in a second, and tolerate up to a third of members lying.

## Consensus

How thousands of strangers agree on one history.

### Proof of work

<figure><img src="../../.gitbook/assets/blockchain/blockchain-10.svg" alt="Mining as guessing. Nonce 1, 2, 3 and onwards each give a hash that does not start with enough zeros, until nonce 184,229 gives one starting 0000, which is accepted. Illustrative"><figcaption><p>Proof of work: guess, check, repeat. Hard to find, instant to check.</p></figcaption></figure>

**Gather and guess** · *Mining*  
Miners gather waiting payments into a block, then change the nonce, billions of times, until the hash starts with enough zeros. The first to find one announces it; anyone can check it at once.

**Difficulty** · *Ten minutes*  
Every 2,016 blocks, about two weeks, the number of zeros needed adjusts, so blocks keep coming about every ten minutes however many miners join.

**Reward** · *Halving*  
The winner earns new coins and the fees. The new coins halve every 210,000 blocks, about four years, so there will never be more than 21 million.

**Pools** · *Not so many miners*  
Miners pool their machines to share rewards. A handful of pools find most blocks, a worry for a system meant to have no centre.

### Forks

<figure><img src="../../.gitbook/assets/blockchain/blockchain-11.svg" alt="A chain of blocks splits in two. One branch keeps growing and is accepted; the shorter branch is abandoned."><figcaption><p>Two miners sometimes find a block at once. The branch that grows longest, with the most work behind it, wins.</p></figcaption></figure>

{% hint style="success" %}

**The 51% rule**

To rewrite history, a cheat must redo the work of every block since, faster than everyone else combined: more than half the network’s computing power. On a big network that costs billions. On a small one it has been done.

{% endhint %}

### Proof of stake

|  | Proof of work | Proof of stake |
| --- | --- | --- |
| A vote is | Computing power | Coins locked up as a bond |
| Cheating costs | Electricity and machines | Your bond, taken away (“slashed”) |
| Energy | Very high: Bitcoin uses as much as a mid-sized country | Tiny: Ethereum cut its use by about 99.95% when it switched in 2022 |
| Worry | Waste, mining pools | Those with most coins have most say |

**Validators** · *Ethereum*  
Anyone who locks up 32 ether can help make blocks. One is chosen at random every twelve seconds to propose a block; others vote on it.

**Slashing** · *The penalty*  
A validator caught signing two different histories loses part of its stake, and is thrown out.

**Finality** · *Done is done*  
After about thirteen minutes, a block is final: undoing it would cost attackers a third of all stake.

### Other ways

Not every shared ledger is open to strangers. Where members are known, agreeing is far simpler.

|  | Who can take part | A vote is | Speed | Used by |
| --- | --- | --- | --- | --- |
| Proof of work | Anyone | Computing | About an hour to settle | Bitcoin |
| Proof of stake | Anyone with coins to lock | Coins at stake | Minutes | Ethereum |
| Known members | Invited members | One per member | Seconds | Bank networks, company systems |
| Authority | A few named keepers | Their signature | Seconds | Test networks, some business chains |

{% hint style="success" %}

**The hard trade-off**

Open, secure and fast: so far, a chain picks two. Opening the door to strangers is what makes it slow and costly. If you know and trust the members, you may not need a blockchain at all. See [Do You Need One?](weighing-it.md)

{% endhint %}

## Try a chain

Three real blocks, sealed with SHA-256. A block is valid when its hash starts with and it points to the true hash of the block before. Change a payment and see what breaks. Then mine it again.

#### Block 1 Valid

Payment

#### Block 2 Valid

Payment

#### Block 3 Valid

Payment

{% hint style="success" %}

**What you just saw**

Changing one old entry breaks every block after it. Repairing them takes new work for each. Here, a few hundred guesses. On Bitcoin, more computing than most countries own, while everyone else keeps adding blocks. That is what makes the history hard to rewrite.

{% endhint %}

### Layers on top

A chain that everyone checks cannot be fast. So speed is added above it.

<figure><img src="../../.gitbook/assets/blockchain/blockchain-12.svg" alt="Layers on a blockchain. At the bottom, the base chain is slow and costly but hard to change. Above it, Lightning channels, rollups and sidechains handle many fast payments and send only totals or proofs down to the base chain"><figcaption><p>Many payments happen above; the chain below settles the totals.</p></figcaption></figure>

**Lightning** · *Bitcoin*  
Two people lock coins in a shared channel and pay each other back and forth instantly, recording only the final balance on the chain.

**Rollups** · *Ethereum*  
Thousands of payments are bundled off the chain and posted as one summary, with a proof, or a window for anyone to challenge it.

**The catch** · *New keepers*  
Layers often bring back middlemen: the operators who bundle payments, and bridges, which have been among the most hacked parts of crypto.
