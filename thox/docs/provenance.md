# Upstream credit and maintenance

We credit **Dr. Ing. h.c. F. Porsche AG and the Porsche Design System contributors** for the [Porsche Design System](https://github.com/porsche-design-system/porsche-design-system), [v4 documentation](https://designsystem.porsche.com/v4/), [definition of done](https://designsystem.porsche.com/v4/must-know/definition-of-done/) and the source utilities below. This independent adaptation implies no partnership or endorsement. Apple is a comparative design reference. No Apple code or art is supplied.

Reference release [v4.12.0](https://github.com/porsche-design-system/porsche-design-system/tree/58e5a81815561f7803cab654a21eb8b748f1fdce). The fork began its THOX integration at efe34be7fe25a05129015305bff789056e41d7c7. Those are different revisions. The following three Git blobs matched both.

| Upstream path | Git blob | Disposition |
| --- | --- | --- |
| packages/components/src/components/tabs-bar/tabs-bar-utils.ts | 7f3002aa47fbae3a4060bbda8db9d5411aaa8b5f | Adapted integer bounds and cyclic navigation. Added direction, edge keys and rejection of unsupported keys. No DOM or token import. |
| packages/components/src/utils/a11y/a11y.ts | 53f365800199c13e73499eeaee27a04926728944 | Adapted setAriaIDREF for conditional references. Split whitespace, deduplicate, omit absent references with undefined. |
| LICENSE.md | 5337f1ad62b2964d52ae75dbe2545e83e0fee2ab | Retained unchanged. [Read upstream terms](../../LICENSE.md). |

The source grant is Apache License 2.0. The assets agreement is separate. Only THOX’s files under this directory form this integration package. The inherited checkout contains other material subject to its own conditions. Do not bundle the checkout or use the Porsche visual assets, marques, icons, fonts, delivery scripts or CDN for THOX. [Initialization reference](https://designsystem.porsche.com/v4/must-know/initialization/introduction/) · [License](https://designsystem.porsche.com/v4/license/).

On an upstream update, diff only the pinned extracts, their dependencies and notices first. Recheck rights, re-run both verification commands, compare the consumer copies, and retain fixtures for old behavior. Update the provenance table and notices in the same review. Any shared token or behavior change goes through TXF. Consumer teams record source and deployment separately. Do not sync upstream over this fork or publish an inherited package.
