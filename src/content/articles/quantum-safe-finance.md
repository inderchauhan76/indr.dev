---
title: "How do you make a bank payment safe for the quantum era?"
description: "Follow one payment through the cryptography that protects it, the central-bank trials testing replacements, and the decisions financial institutions face."
date: 2027-01-01T00:00:00+13:00
category: Technology Experiments
tags: [Finance, Post-quantum cryptography, Payment systems]
draft: false
---

Imagine a bank sends another bank an instruction to move $50,000. Two questions matter immediately. Who can read the instruction? How does the receiving bank know who signed it and whether the amount changed on the way? A quantum computer powerful enough to undermine widely used public-key cryptography would put both promises at risk. Researchers have already tested replacements for each job. A payment that arrives on time, verifies correctly and works across institutions is a much more demanding test than a calculation that succeeds on one laptop. [BIS Project Leap](https://www.bis.org/project/leap)

## Why a future computer changes a decision today

Consider a confidential file sent between banks today. Someone who records its encrypted transmission can keep a copy. If a future computer can defeat the method that protected the session key, and the file still contains sensitive information, improving the bank's systems ten years from now comes too late for that copy. This is the concern behind **harvest now, decrypt later**. A bank deciding what to upgrade first needs to know how long each kind of information must stay private and how long replacing the systems that handle it will take. The date a capable machine might arrive remains uncertain. [G7 Cyber Expert Group roadmap, January 2026](https://www.gov.uk/government/publications/advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector/g7-cyber-expert-group-statement-on-advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector-january-20)

Signatures raise a different concern. A receiving bank uses a public verification key to check that the holder of the corresponding private key signed particular instructions. If that trust fails, the bank could accept a false instruction as genuine. Encryption alone does not tell a bank that the signer had authority to release funds. The bank still needs its identity, approval and transaction controls. [NIST overview of the standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)

## Follow the $50,000 instruction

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

**Establishing a secret.** In 2024 the US National Institute of Standards and Technology (NIST) finalized ML-KEM. It gives two computers a way to establish a shared secret across a public network. The computers can derive a session key from that secret and use fast symmetric encryption, where both sides hold the same key, to protect the actual data. The bank can keep using ordinary computers and networks. [NIST FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)

**Signing an instruction.** NIST also finalized ML-DSA and SLH-DSA, two methods for digital signatures. Think of a signature as a seal tied to the exact contents of the instruction. Change $50,000 to $500,000 and the original signature will fail verification. A perfectly preserved copy, however, can still carry a valid signature. That is why Figure 1 ends with a duplicate check. Choosing a standardized algorithm settles which operation to implement. It leaves the bank to test the complete workflow. [NIST announcement and links to all three standards](https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips)

## What happened when institutions tried it?

**A private channel between two systems.** In its first phase, reported in 2023, Project Leap combined conventional and post-quantum methods to protect payment messages sent between geographically separated systems. This is called a *hybrid* arrangement. In a properly designed hybrid key exchange, the session key depends on secrets contributed by both methods. That gives institutions a way to introduce a new method while retaining an established one. Both ends must agree on the arrangement. Upgrading only the sender cannot deliver that protection. [BIS Project Leap, phase one](https://www.bis.org/project/leap)

**A signed transfer inside payment infrastructure.** In December 2025, the BIS Innovation Hub, three European central banks, Nexi-Colt and Swift reported a second experiment. They replaced conventional signatures with post-quantum signatures while sending liquidity transfers, the transfers institutions use to position funds where payments must settle. Multiple components needed changes to work with the updated cryptographic libraries. The team observed performance differences among algorithms. A bank planning its own migration would still need to measure how its signing equipment and message processors behave at peak traffic. The experiment demonstrates feasibility in the tested system. It does not establish a processing rate every bank can expect. [Project Leap phase two report](https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems)

**An email between central banks.** In 2024 the Banque de France and the Monetary Authority of Singapore exchanged signed, encrypted emails across continents using Outlook and a plug-in. The experiment used a hybrid approach over conventional internet connections. Its significance is easy to miss. A staff member could keep a familiar application while both institutions changed how the messages were protected. A successful exchange between two configured participants still leaves the question of how to enroll, update and support thousands of correspondents. [France–Singapore experiment report](https://www.banque-france.fr/system/files/2024-11/BDFxMAS%20report%20final.pdf)

**A digital claim on physical gold.** HSBC reported a 2024 trial involving tokenised gold, where a digital token represents an interest in physical gold. It tested moving tokens between ledger environments using post-quantum protection. This adds another question to the payment example. Can the receiving platform recognize and use the asset after the transfer? The evidence here is the bank's account of its own pilot. Its scope was the tested gold-token workflow. [HSBC trial announcement](https://www.hsbc.com/news-and-views/news/media-releases/2024/hsbc-pilots-quantum-safe-technology-for-tokenised-gold)

## How does a whole financial network move?

```mermaid
flowchart TD
  A["Trace one service from customer to settlement"] --> B["List the keys, certificates, devices and suppliers it uses"]
  B --> C["Rank data lifetime, service importance and replacement time"]
  C --> D["Pilot the change with a partner"]
  D --> E["Measure delays and test recovery during an interruption"]
  E --> F["Roll out in stages and retire the old configuration"]
```

*Figure 2. An illustrative migration sequence based on the G7 roadmap. Tracing one service makes dependencies visible. The bank that sends a payment, its equipment supplier and the institution receiving it may each own a different step.* [G7 roadmap overview](https://www.bancaditalia.it/media/notizia/the-g7-cyber-expert-group-publishes-the-roadmap-for-the-transition-of-the-financial-sector-to-post-quantum-cryptography/)

Consider an online banking connection and a shared settlement service. A bank may be able to pilot hybrid protection on its website with a compatible browser. Changing how a settlement instruction is signed also requires the recipient to recognize the signature and the equipment holding the signing key to support it. A service that takes years to replace may deserve early attention even if a faster upgrade elsewhere is easier to announce. The financial-sector prioritisation framework published by Europol describes this trade-off between exposure and migration complexity. [Financial-sector migration priorities](https://www.europol.europa.eu/media-press/newsroom/news/joint-report-outlines-practical-approach-to-prioritising-post-quantum-cryptography-migration-in-financial-services)

One aim of this work is **cryptographic agility**. In everyday terms, a bank should know where it uses a cryptographic method, who else depends on it and how to replace it while payments continue. Europol's 2026 work on coordinated quantum security extends the question across shared providers and public authorities. One institution's successful upgrade covers only part of a transaction that crosses several organisations. [Europol's 2026 coordination framework](https://www.europol.europa.eu/publications-events/publications/towards-coordinated-quantum-security-in-financial-sector)

## What remains a research question?

For my Project Quantum Shield research, I would start with two simulated banks sending fictional payments. Both would use the same established post-quantum protection. In one run, the payment fields would always use the same format. In another, the banks would switch between agreed formats, called *dialects*. Suppose a connection drops halfway through a switch. Can both sides recover, agree on what the instruction means and execute the payment exactly once? Recording rejected valid messages, duplicate executions, recovery time and processing delays would make the result interpretable.

That proposed experiment addresses reliability and message handling. Quantum resistance would come from the underlying cryptography. Whether the extra format changes offer a measurable benefit is open. The published banking pilots give us a sensible starting point for that question. Establish a private channel, authenticate the instruction, then follow it all the way to the institution that must act on it.
