# Attribution

## unslop

The directory `integrations/unslop` is an unmodified git submodule of <https://github.com/heydamir/unslop>.

| Item | Record |
| --- | --- |
| Work | unslop |
| Author | Damir Sokolovsky ([@heydamir](https://github.com/heydamir)) |
| Licence | [CC BY 4.0](integrations/unslop/LICENSE) |
| Pinned commit | `620163eedb3529d9cd23a3994ed8d287d06f760d` |
| Westbound changes inside the submodule | None |

CC BY 4.0 lets Westbound use and share the skill, including commercially, with attribution. The credit must stay with the skill. Do not remove the author, the licence or the repository link from copies or adaptations.

The pin file is [integrations/unslop.pin.json](integrations/unslop.pin.json). To move the pin, review the upstream change, update that file, and rerun `npm test`.

## Motion AI Kit

These files were copied by `npx motion-ai@14.2.0` and left unmodified:

- `.cursor/skills/motion/`
- `.cursor/rules/motion.mdc`
- `.cursor/agents/motion-reviewer.md`

| Item | Record |
| --- | --- |
| Work | Motion AI Kit |
| Author | Matt Perry ([motion.dev](https://motion.dev)) |
| Licence | MIT |
| Package | `motion-ai@14.2.0` |
| Repository | <https://github.com/motiondivision/ai-kit> |

The MIT licence requires the copyright and permission notice to stay with the work. Do not present the skill as Westbound’s own writing.

## Red Hat Design System

`integrations/red-hat-design-system` is an unmodified git submodule of <https://github.com/RedHat-UX/red-hat-design-system>.

| Item | Record |
| --- | --- |
| Work | Red Hat Design System |
| Copyright | Copyright 2022 Red Hat, Inc. |
| Licence | MIT, in `LICENCE.md` inside the submodule |
| Pinned commit | `5c2e8bdabf5bc0a718b033b83a4d387c9c53f28d` |

The nested `docs/ai-guidelines` directory is itself a submodule of <https://github.com/project-felt/ai-guidelines>, pinned at `3e53486f83eba02fdecdb67390d1c4704bda5817`. Copyright 2026 project-felt. MIT.

Keep both copyright notices with any substantial copy. Westbound is not Red Hat and is not project-felt.

## Micro Slats

`workspace/src/components/MicroSlats.jsx` and `MicroSlats.css` are the JavaScript and CSS variant of Micro Slats from [React Bits](https://reactbits.dev/backgrounds/micro-slats). The component source is unchanged. Westbound sets the props in `workspace/src/Field.jsx`.

| Item | Record |
| --- | --- |
| Work | Micro Slats |
| Author | David Haz |
| Licence | MIT plus Commons Clause, in [workspace/src/components/LICENSE.md](workspace/src/components/LICENSE.md) |
| Registry | `MicroSlats-JS-CSS` at <https://reactbits.dev/r/MicroSlats-JS-CSS.json> |
| Dependency | `ogl@1.0.11`, Unlicense, <https://github.com/oframe/ogl> |
| Reviewed | 23 November 2026 |

The licence allows this copy as part of an application. It does not allow selling or redistributing the component on its own. Keep the copyright notice with the component.

## Westbound workspace

The remaining files were written for this desk. They are not part of unslop, Motion, the Red Hat Design System or React Bits, and they do not change those licences.
