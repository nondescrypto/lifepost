# The Case

## Why open

Open code is secure, transparent and collaborative by design, because anyone can check it, and no one can hide in it.

### How flaws are found

<figure><img src="../../.gitbook/assets/foss/foss-01.svg" alt="Closed code: hidden, checked only by the company, flaws found by the company or attackers, fixed when the company chooses, so you must trust. Open code: public, anyone can check, flaws found by many, anyone can fix, so you can verify."><figcaption><p>“Given enough eyeballs, all bugs are shallow.” Eric Raymond, after Linus Torvalds</p></figcaption></figure>

### Four reasons

**Secure** · *No hiding*  
Good security never depends on secrecy of the design, a rule cryptographers have held since 1883. Open code can be audited, and backdoors are hard to hide.

**Transparent** · *You can see*  
What data it collects, where it sends it, what it really does. No hidden tracking you cannot check.

**Collaborative** · *Built together*  
Thousands of people and companies improve the same code, and everyone gets the improvements.

**Lasting** · *No lock-in*  
If a company drops it or turns hostile, the community can fork it and carry on. Your files stay readable.

## An honest look

Open does not mean safe by itself. It means checkable. Someone still has to check, and someone has to pay them.

| Event | What happened | The lesson |
| --- | --- | --- |
| Heartbleed, 2014 | A flaw sat for two years in OpenSSL, which secured much of the web and was kept up by a handful of volunteers on tiny donations | Many eyes can look, but few did. Funding for key projects followed |
| Log4Shell, 2021 | A flaw in a small logging library ran inside countless programs | Everyone uses open source, few give back |
| xz backdoor, 2024 | An attacker spent about two years winning a tired maintainer’s trust, then hid a backdoor. An engineer, Andres Freund, caught it because a login ran half a second slow, and he could read the code | Both the risk and the strength. In closed code, he could not have looked |

**Burnout** · *People*  
Much of the world rests on unpaid volunteers. Donate to, or pay for, the projects you depend on.

**Polish** · *Ease*  
Some open tools are rougher to use, and some hardware lacks open drivers.

**Open is not private** · *Services*  
An open app can still send your data to someone else’s server. Check where it lives.
