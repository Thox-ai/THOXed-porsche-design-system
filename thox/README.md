# THOXed · 1.0.0

**Can I check a file here without sending anyone a copy?** A person should be able to answer that before choosing a button. This is why we maintain a small adaptation in this fork. [See the standard](https://www.thox.ai/txf#standard) · [Try the example](https://www.thox.ai/txf#trust) · [Read the decision](docs/decision.md) · [Run the checks](#reproduce).

## What to use

The integration unit is this directory. Everything above it belongs to the inherited Porsche workspace unless explicitly labeled. The upstream website, fonts, styles, marks, token packages, distribution scripts and content delivery network have no role in a THOX build. Keep the root license intact. We do not publish a Porsche package or an alternative TXF compiler.

| File | Responsibility | Consumer |
| --- | --- | --- |
| [interaction.ts](src/interaction.ts) | Tab movement and descriptive relationships | The THOX gallery and permission buttons |
| [walkthrough.ts](src/walkthrough.ts) | Pure simulator for three destinations, interruption, retry and reset | The TXF interactive example |
| [Review guide](docs/review.md) | What product, brand and engineering owners check | Design critique and pull request |
| [Provenance](docs/provenance.md) | Attribution, pin, differences and update process | Maintainer renewing the source pin |
| [NOTICE](NOTICE) and [LICENSE](LICENSE) | Required attribution and Apache 2.0 terms for this source layer | Shipped together with each copy |

## Reproduce

From this checkout, Node 22.18+ or 24 runs the tests without network access or installation.

```sh
node --test thox/tests/*.test.mjs
node thox/verify.mjs
# Optional. Provide the root of a THOX website checkout.
node thox/verify.mjs /path/to/website
```

Use the website adapter as the reference. Copy exactly the two files in src into src/lib/txf in the website. Concatenate NOTICE then LICENSE into public/licenses/thoxed.txt. Run the consumer verifier, type checks, browser tests and the release process there. The module is independent of CSS and React. Keep the input language, UI tokens, consent conditions and evidence requirements under TXF ownership. Never use this simulator as a permission service.

The public links refer to the receiving site. A source merge alone cannot establish which build serves them. Inspect the deployment before claiming delivery.

Your AI. Your Data. Your Rules.™
