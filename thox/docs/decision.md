# Why THOX changed direction

Decision 01 · 23 December 2026 · THOXed 1.0.0 · Experience standard TXF 5.1

A private document is on the desk. A USB connection succeeds. The person still needs to know which computer will read that document. Our old demonstration asked permission to use a generic hosted class. Someone could agree without knowing the destination. It also offered no way to rehearse a lost connection.

## What we kept

Our company builds local-first AI for people whose work comes with a responsibility to someone else. Start with document-heavy teams, researchers and builders who need to check a source while retaining control over where it goes. A prospect should be able to try a representative task, inspect its limits and decline a transfer. This is the basis on which we want to compete.

Our enduring signature is **Your AI. Your Data. Your Rules.™**. Our product language stays native to THOX. A short explanation for a verified on-device task is “Ask about a file without uploading it.” A hosted task must instead identify what goes where. The same sentence would mislead there.

## Which decisions belong where

| Layer | Decision | Example of an observable failure |
| --- | --- | --- |
| Brand strategy | Choose the audience, the burden and the promise of control. | The only way to finish a local-only task is to send the file away. |
| Identity and guidelines | Make the promise recognizable in the object, words, photograph and sequence. | A package calls a cable connection “Ready” or hides that a screen is simulated. |
| TXF and its consumers | Encode roles, tokens, native behavior, service checks and accessible recovery. | A retry advances from lost state to approval with the old destination. |
| Research | Check understanding, matching and reliance independently. | A nicer-looking prompt wins preference while more readers choose the wrong destination. |

## Why the fork exists

We compared three paths. A wholesale visual reskin would weaken the identity people already know and introduce separate asset terms. Installing a complete upstream wrapper would also bring an initialization and delivery model outside our local experience. Documentation alone leaves two implementations of the same interaction free to drift.

We chose a third path. Preserve upstream history. Adapt two small pieces of source behavior under their license. Keep THOX semantics, platform controls, voice and industrial decisions in TXF. Use the same tested source in the gallery and the walkthrough, with an explicit copy check. An engineering choice should have a visible benefit or a measurable maintenance benefit.

Porsche’s [Focus, Tension and Purpose](https://newsroom.porsche.com/en/2025/company/porsche-design-identity-strategy-911-turbo-s-40505.html) inform our critique. Where does the hand go? When speed competes with consent, what must stop? If we remove the destination, what decision becomes impossible? Apple’s [Camera Control guidance](https://developer.apple.com/design/human-interface-guidelines/camera-control) exemplifies feedback near a physical input. Our own task is enough reason to keep the destination by the action.

## How it changes the customer experience

A user can navigate the existing media gallery with the keyboard in either writing direction. A hosted exercise names Example Cloud. The paired example names Studio Mac. Both are fictional. Descriptions on decision buttons point to the active task and destination. Declining clears the selection. Interrupting leaves the question visible, invalidates any simulated consent and offers retry or a fresh choice. Local recovery remains local. Completion describes only what the demonstration did.

The diagram describes educational UI states. A real runtime must independently bind authorization to identity, destination, payload, allowed operation and freshness and retain its own receipts.

```mermaid
flowchart TD
  A[Choose] --> B{Destination}
  B -->|Local| D[Review]
  B -->|External| C[Consent]
  C -->|Allow once| D
  C -->|Decline| A
  D -->|Interrupt| E[Paused]
  E -->|Retry same| B
  E -->|Change| A
  D -->|Demo approval| F[Demo complete]
```

If the adaptation causes a keyboard regression, roll the gallery back independently. If someone can approve a stale or unnamed destination, withdraw that interaction and show an explanatory example until the invariant is restored. Never restore unsafe behavior merely to match an older visual.
