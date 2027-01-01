---
title: "How do you make a bank payment safe for the quantum era?"
description: "What Visa, central banks and HSBC are doing to protect card purchases, interbank transfers, digital cash and tokenised assets in the quantum era."
date: 2027-01-01T00:00:00+13:00
category: Technology Experiments
tags: [Finance, Post-quantum cryptography, Payment systems]
cover: "/images/pip-quantum-payments.svg"
draft: false
---

![Pip checks a payment between banks.](/images/pip-quantum-payments.svg)

A shopper taps a card for groceries. Two central banks move funds between accounts. A customer spends a digital coin without revealing which wallet withdrew it. All three are payments, but the receiver needs different evidence before accepting each one. That is why the financial industry is pursuing several routes to quantum-safe transactions. Visa is changing how systems connect to its network. Central banks have tested new signatures on transfer instructions. Digital-cash researchers are testing whether a merchant can accept a genuine coin while its owner remains private.

**Why start now?** A sufficiently powerful quantum computer could recover private keys from public information for widely used systems such as RSA and elliptic-curve cryptography. Depending on the key's job, that could expose recorded communications or let a forged instruction pass a signature check. Confidential records may retain their value for years, and replacing payment infrastructure across several institutions also takes years. These two clocks give banks a reason to act even though the arrival date of such a computer is uncertain. [G7 financial-sector roadmap](https://www.bancaditalia.it/media/notizia/the-g7-cyber-expert-group-publishes-the-roadmap-for-the-transition-of-the-financial-sector-to-post-quantum-cryptography/) · [NIST standards overview](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)

## An online card purchase: protect the connections around the payment

At a checkout, the merchant wants an answer from the card issuer while the customer is still standing there. The underlying technology varies across that journey. In its December 2026 account, Visa says its core processing and tokenisation already rely on **symmetric cryptography**, in which authorised systems hold a shared secret. Tokenisation lets a substitute value travel in place of a card number. Visa reports it has already removed most asymmetric cryptography from its online processing stack. That narrows the work considerably. [Visa’s account of its payment architecture and transition](https://corporate.visa.com/en/sites/visa-perspectives/security-trust/post-quantum-cryptography-payment-security.html)

Where does the upgrade happen, then? Consider the connection a client opens to Visa. Before sending traffic, the two endpoints need to establish keys and check whom they are talking to. Visa describes a phased move to TLS 1.3, the protocol for securing that connection, so it can introduce quantum-resistant algorithms across relevant client links. TLS 1.3 is an enabling step. The algorithms actually selected by both endpoints determine the protection a particular connection gets. Visa describes a migration underway; its account covers its own infrastructure, and an individual card, terminal or merchant can have additional dependencies. [Visa’s transition plan](https://corporate.visa.com/en/sites/visa-perspectives/security-trust/post-quantum-cryptography-payment-security.html)

## A bank-to-bank transfer: protect the channel and sign the order

Suppose Bank A instructs Bank B to move $50,000. A private channel keeps a bystander from reading the message. A digital signature lets Bank B check who signed these exact instructions, including the amount and destination. Project Leap tested those two jobs in successive experiments.

**A private channel between two systems.** In its first phase, reported in 2023, Project Leap combined conventional and post-quantum methods to protect payment messages sent between geographically separated systems. This is called a *hybrid* arrangement. In a properly designed hybrid key exchange, the session key depends on secrets contributed by both methods. That gives institutions a way to introduce a new method while retaining an established one. Both ends must agree on the arrangement. Upgrading only the sender cannot deliver that protection. [BIS Project Leap, phase one](https://www.bis.org/project/leap)

**A signed transfer inside payment infrastructure.** In December 2025, the BIS Innovation Hub, three European central banks, Nexi-Colt and Swift reported a second experiment. They replaced conventional signatures with post-quantum signatures while sending liquidity transfers, the transfers institutions use to position funds where payments must settle. Multiple components needed changes to work with the updated cryptographic libraries. The team observed performance differences among algorithms. A bank planning its own migration would still need to measure how its signing equipment and message processors behave at peak traffic. The experiment demonstrates feasibility in the tested system. It does not establish a processing rate every bank can expect. [Project Leap phase two report](https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems)

```mermaid
flowchart TD
  A["Bank A prepares the payment"] --> B["Signs the amount, recipient and transaction details"]
  B --> C["Encrypts the signed instruction with a session key"]
  K["Banks establish a shared secret"] --> C
  C --> D["Bank B decrypts the instruction"]
  D --> E["Checks the signature and the identity behind the key"]
  E --> F["Applies payment approvals and duplicate checks"]
```

*Figure 1. A simplified payment path. The shared secret protects the conversation. The signature travels with the instruction. The final decision to move money belongs to the payment system.*

## A private digital-cash payment: prove the coin is genuine

Imagine withdrawing a digital $20 coin on Monday and spending it at a shop on Friday. The shop needs assurance that the coin is genuine and can be redeemed. The customer might also want the same privacy as someone spending a banknote. If the issuer records a visible serial number at withdrawal and sees it again at redemption, it can link the two events. The BIS Innovation Hub’s **Project Tourbillon** explored a way to authenticate the coin while keeping those events separate. [BIS research report on the two digital-cash prototypes](https://www.bis.org/publications/project-tourbillon-exploring-privacy-security-and-scalability-cbdcs)

```mermaid
flowchart TD
  A["Wallet creates a coin and hides its identifier"] --> B["Issuer signs the hidden coin at withdrawal"]
  B --> C["Wallet removes the masking and keeps the valid signature"]
  C --> D["Customer pays the shop with the signed coin"]
  D --> E["Coin is checked at redemption"]
```

*Figure 2. A blind signature lets the issuer recognise its approval on a coin without seeing the coin’s identifier when it signs. The simplified path shows one withdrawal and one purchase.* [Technical report, Box B](https://www.snb.ch/dam/jcr%3A54401d68-c224-4936-95ea-ea98c44d7ea3/project_tourbillon_report.en.pdf#page=18)

Tourbillon tested a quantum-safe version of that signature. The researchers got it working, then measured what it cost. In their scalability tests a payment took **about five times as long**, and the system processed **about one two-hundredth as many payments per unit of time** as the conventional version. For a shopper, the first number concerns the wait for a single purchase. For a payment operator, the second concerns how many shoppers can pay during a rush. Those measurements belong to Tourbillon’s experimental digital-cash design. They tell us why a working privacy-preserving prototype still needs engineering before a central bank could use it at retail scale. [BIS results and scope](https://www.bis.org/project/tourbillon)

## A tokenised asset: carry the right to redeem across systems

**A digital claim on physical gold.** HSBC reported a 2024 trial involving tokenised gold, where a digital token represents an interest in physical gold. It tested moving tokens between ledger environments using post-quantum protection. This adds another question to the payment example. Can the receiving platform recognize and use the asset after the transfer? The evidence here is the bank's account of its own pilot. Its scope was the tested gold-token workflow. [HSBC trial announcement](https://www.hsbc.com/news-and-views/news/media-releases/2024/hsbc-pilots-quantum-safe-technology-for-tokenised-gold)

The financial question in this case is who controls the claim after it moves. Protecting the network connection can keep transfer details private. The receiving ledger and wallet must also recognise the transferred token under their own rules. A successful transfer between the environments in HSBC’s trial is evidence about that particular route. A custodian considering another route would need evidence about both endpoints and the connecting service. [HSBC’s description of the token and interoperability test](https://www.business.hsbc.com/en-gb/insights/asset-tokenisation-in-the-quantum-age)

## What the evidence supports

| Transaction | What the recipient needs to trust | Where the evidence stands |
| --- | --- | --- |
| Online card purchase | The issuer and network can exchange protected authorisation messages. | Visa describes an existing shared-key core and a phased client-connection upgrade. |
| Interbank transfer | The authorised sender signed the exact instruction received. | Project Leap exercised replacement signatures on liquidity transfers in payment infrastructure. |
| Private digital cash | A valid coin can be accepted while its withdrawal stays unlinkable to its use. | Tourbillon demonstrated the mechanism and measured a substantial capacity cost. |
| Tokenised gold transfer | The receiving system recognises the claim being transferred. | HSBC reported interoperability in a specific cross-ledger trial. |

The strongest practical lesson from these projects is to define what counts as a successful **transaction** before choosing a cryptographic upgrade. For an interbank transfer, that includes verifying the sender and preserving the amount. For private cash, a design that reveals who spent each coin has already lost one of the properties it set out to protect. For either system, a payment that verifies eventually can still miss its settlement or checkout deadline.

## How does a whole financial network move?

```mermaid
flowchart TD
  A["Trace one service from customer to settlement"] --> B["List the keys, certificates, devices and suppliers it uses"]
  B --> C["Rank data lifetime, service importance and replacement time"]
  C --> D["Pilot the change with a partner"]
  D --> E["Measure delays and test recovery during an interruption"]
  E --> F["Roll out in stages and retire the old configuration"]
```

*Figure 3. An illustrative migration sequence based on the G7 roadmap. Tracing one service makes dependencies visible. The bank that sends a payment, its equipment supplier and the institution receiving it may each own a different step.* [G7 roadmap overview](https://www.bancaditalia.it/media/notizia/the-g7-cyber-expert-group-publishes-the-roadmap-for-the-transition-of-the-financial-sector-to-post-quantum-cryptography/)

Consider an online banking connection and a shared settlement service. A bank may be able to pilot hybrid protection on its website with a compatible browser. Changing how a settlement instruction is signed also requires the recipient to recognize the signature and the equipment holding the signing key to support it. A service that takes years to replace may deserve early attention even if a faster upgrade elsewhere is easier to announce. The financial-sector prioritisation framework published by Europol describes this trade-off between exposure and migration complexity. [Financial-sector migration priorities](https://www.europol.europa.eu/media-press/newsroom/news/joint-report-outlines-practical-approach-to-prioritising-post-quantum-cryptography-migration-in-financial-services)

One aim of this work is **cryptographic agility**. In everyday terms, a bank should know where it uses a cryptographic method, who else depends on it and how to replace it while payments continue. Europol's 2026 work on coordinated quantum security extends the question across shared providers and public authorities. One institution's successful upgrade covers only part of a transaction that crosses several organisations. [Europol's 2026 coordination framework](https://www.europol.europa.eu/publications-events/publications/towards-coordinated-quantum-security-in-financial-sector)

## What remains a research question?

For my Project Quantum Shield research, I would start with two simulated banks sending fictional payments. Both would use the same established post-quantum protection. In one run, the payment fields would always use the same format. In another, the banks would switch between agreed formats, called *dialects*. Suppose a connection drops halfway through a switch. Can both sides recover, agree on what the instruction means and execute the payment exactly once? Recording rejected valid messages, duplicate executions, recovery time and processing delays would make the result interpretable.

That proposed experiment addresses reliability and message handling. Quantum resistance would come from the underlying cryptography. Whether the extra format changes offer a measurable benefit is open. The published banking pilots give us a sensible starting point for that question. Establish a private channel, authenticate the instruction, then follow it all the way to the institution that must act on it.
