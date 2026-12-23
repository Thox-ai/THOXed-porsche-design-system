# THOXed 1.0.0 history and credits

The [retired experiment](https://github.com/Thox-ai/THOXed-porsche-design-system/tree/2c37114e530b53356bab55c7a2364fd2f7d053c1/thox) adapted two Porsche Design System utilities. THOX wrote the walkthrough independently. The package, walkthrough and website copy check were removed together. The [original decision](https://github.com/Thox-ai/THOXed-porsche-design-system/blob/2c37114e530b53356bab55c7a2364fd2f7d053c1/thox/docs/decision.md) and [review notes and research credits](https://github.com/Thox-ai/THOXed-porsche-design-system/blob/2c37114e530b53356bab55c7a2364fd2f7d053c1/thox/docs/review.md) describe that earlier work.

We credit **Dr. Ing. h.c. F. Porsche AG and the Porsche Design System contributors** for the [Porsche Design System](https://github.com/porsche-design-system/porsche-design-system), [v4 documentation](https://designsystem.porsche.com/v4/), [definition of done](https://designsystem.porsche.com/v4/must-know/definition-of-done/) and the source utilities below. The adaptation implied no partnership or endorsement.

Reference release [v4.12.0](https://github.com/porsche-design-system/porsche-design-system/tree/58e5a81815561f7803cab654a21eb8b748f1fdce). The fork began its THOX integration at efe34be7fe25a05129015305bff789056e41d7c7. Those are different revisions. The following three Git blobs matched both.

| Upstream path | Git blob | Disposition |
| --- | --- | --- |
| packages/components/src/components/tabs-bar/tabs-bar-utils.ts | 7f3002aa47fbae3a4060bbda8db9d5411aaa8b5f | Adapted integer bounds and cyclic navigation. Added direction, edge keys and rejection of unsupported keys. No DOM or token import. |
| packages/components/src/utils/a11y/a11y.ts | 53f365800199c13e73499eeaee27a04926728944 | Adapted setAriaIDREF for conditional references. Split whitespace, deduplicate, omit absent references with undefined. |
| LICENSE.md | 5337f1ad62b2964d52ae75dbe2545e83e0fee2ab | Retained unchanged. [Read upstream terms](../../LICENSE.md). |

Short-message prompts were informed by the supplied @byjonahdaian and @voiceosofficial carousel. Layer distinctions were informed by [What If Design](https://whatifdesign.co/feeds/blog/brand-guidelines-vs-design-system). THOX wrote the review process and tests.

The original [NOTICE](../NOTICE) and [Apache 2.0 license](../LICENSE) accompany this record. The [upstream terms](../../LICENSE.md) cover source and assets separately. Keep Porsche code, design assets and delivery infrastructure out of THOX products.
