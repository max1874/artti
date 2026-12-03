# Tools like artti (looked at 2026-12-03)

How others show versions of a screen and take a person's answer back to the agent. Read from each product's own docs
and README, not from using them. Claude Code's artifacts are covered in more depth in [claude-artifacts.md](claude-artifacts.md).

| Tool | What it is | Versions | The person's answer |
|---|---|---|---|
| [Ryugi](https://github.com/Innei/ryugi), renamed **Artideck** (same repository, now `Innei/artideck`) | The tool artti grew from: artboards, docs, whiteboards, benches, slides, verify reports for coding agents | No numbers or history in its README. Verify shows the built screen next to what was approved | A pinned comment reaches the agent on its own; the agent replies under it and updates the page. Verify items: pass, reject or waive |
| [crit](https://crit.md) (`tomasz-tomczyk/crit`) | Review of an agent's plans, diffs and running apps in the browser; the near-identical tool whose name `crit` artti avoided | A diff from round to round, split or unified; earlier comments stay attached to the right lines. No numbers; `crit resume` lists past reviews | Comment on a line or range, then finish to hand the agent one prompt. Approve; can push approve or request-changes to GitHub or GitLab |
| [Claude Code artifacts](https://code.claude.com/docs/en/artifacts) | A page published to a claude.ai link | Every publish is a new version at the same link; one shown at a time, restorable; no comparison | Threads, read by Claude when sent to it or `@claude`. No pass or reject |
| [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) | A canvas Claude designs on | Several options laid out on one canvas; no documented version history | Inline comments clicked onto a spot of the canvas |
| [v0](https://action.v0.build/docs/versions) | Generates apps from chat | One number for the whole project (v2, v3…), a dropdown to switch; restoring makes a new newest version | — |
| [Lovable](https://docs.lovable.dev/features/projects/history) | Generates apps from chat | Every change is a version; History panel and bookmarks; revert is whole-project | — |
| [Chromatic](https://www.chromatic.com/docs/branching-and-baselines) | Visual tests for Storybook | Per story, a baseline (the last accepted snapshot) beside the new one ("2 Up"), or overlaid; [changed pixels in neon green](https://bbc.chromatic.com/docs/diff-inspector), a strobe between the two | Accept or deny each change; accepted becomes the next baseline |
| [Figma](https://help.figma.com/hc/en-us/articles/360063144053) branch review | Design files | Branch beside main, side by side or overlaid; added and removed layers marked | Approve, approve and merge, or suggest changes |

## What it means for artti

- **One number, one state of the work.** v0 and artifacts number the whole thing; artti now numbers a verify page's versions by the code they show and gives each its own column (DESIGN.md, 2026-12-03).
- **No one else keeps a screen's every version in view.** The review tools compare two: what was accepted and what is new. artti keeps them all by Max's verdict (DESIGN.md, 2026-11-24 and 11-27); that is its own choice, not a gap.
- **What artti lacks:**
  - Marking what changed from one version to the next (Chromatic's highlighted pixels, crit's diff).  Tried 2026-12-03 and removed: Max found the marks got in the way (DESIGN.md).
  - Carrying a comment onto the next version, so it shows whether the comment was answered (crit). This is short-coming 2 in [claude-artifacts.md](claude-artifacts.md).
- **What only artti has:** a verdict per screen that `artti wait` hands back to the session, beside a list of what was not verified.
