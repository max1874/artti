# Design record

Max's verdicts on artti's own interface, newest last.

## A canvas, not a document (Max, 2026-11-24)

- **Rejected:** the first viewer, one scrolling document with sections (没验证到的 / 画面 / 验证过的), verdict buttons on each row and a submit bar at the bottom. Max: "不对吧，感觉不是我想要的画板ui".
- **Wanted:** an artboard, as in Ryugi: a pannable, zoomable canvas where each option or screen is its own frame side by side, grouped under a labelled heading, the agent's reasoning on a sticky note beside them, and a small floating bar for the round and Submit. Verify puts what was approved next to what was built, with the verdict on the group.

## Versions of a screen, not a checklist (Max, 2026-11-24)

- **Rejected:** the verify report as a frame of text rows (没验证到的 / 验证过的), each with 接受 / 要补上 or 通过 / 不信 buttons and a 评论 link. Max: "这样没意义吧".
- **Wanted:** "我们需要的是看到每个版本 ui 的变化". A screen keeps every version it has had; the board shows each screen as a row of its versions, oldest to newest, the one under review marked. Gaps in verification are a note beside it, not buttons.

## The newest version must be found at a glance (Max, 2026-11-27)

- **Shown:** the verify page "Dou UI 重写：划线，已装到两台 Mac" (dou-agent), seven screens as rows of 1 to 8 versions each, the newest at the right end of its row with a small "本轮" badge, zoomed to fit.
- **Rejected:** having to hunt for it. Max: "给用户的第一感觉是要去找，最新的 version 是哪个". Rows of different lengths put the newest at a different place on every row, the badge is unreadable at fit zoom, and versions from an abandoned direction weigh as much as the one under review.
- **Still wanted:** every version stays visible (the 2026-11-24 verdict above). The fix is where the newest sits and how it reads, not hiding the history. No layout chosen yet.

## A page opens readable (Max, 2026-12-03)

- **Shown:** the verify page "做事过程收成一行（Orca 第 1 项，重排）" (dou-agent), six screens stacked, fitted whole into the window at 16%.
- **Rejected:** "每次都需要手动放大". Fitting a tall board whole shrinks every frame below reading size.
- **Now:** a page opens fitted to its width from its top (57% in a 1130-point window for two Mac frames side by side) and scrolls down; 0 or the zoom button still fits the whole board.

## One number is one version of the code (Max, 2026-12-03)

- **Shown:** the same page, where "Mac 对话" ran v1 改前 → v2 做了几秒 and "Mac 点开最后一条", captured only after the change, showed that same code as v1.
- **Rejected:** "我会默认觉得 v1 就是旧的 v2 就是新的 … 但是你这里 v1 又 == 上面的 v2". Numbering each screen's captures on its own makes one number mean different code a row apart.
- **Then:** numbering by code still left that v2 in the v1 place; Max: "我觉得一个 v 就有对应的一列". The eye reads place before the label.
- **Now:** a verify page numbers versions by the code they show (commit and label), oldest first, across all its screens, and gives each its own column on every row; a screen not captured at a version leaves that place with "这一版没截这个画面". The project's screen library keeps each screen's own history, compact.

## What changed is boxed (Max, 2026-12-03)

- **Asked:** after comparing tools like artti (`docs/similar-tools.md`), whether to mark what changed between versions, as Chromatic and crit do. Max: "做".
- **Now:** each capture is compared with the screen's previous one, and what changed was boxed in green on it (see below for what replaced the boxes). Rows are matched the way a diff matches lines, so content that only moved down under an inserted line is not boxed. Captures of different sizes say "尺寸和上一版不同，没比较"; an identical one says "和上一版一样".
- **Then (same day):** on the round comparing A and B, two dark captures taken hours apart differed in their whole window tint (32,31,31 against 28,29,31) and half their rows, and the one box covered the frame. Colours now lose their lowest bits before comparing, and boxes that would cover more than half a capture are dropped for "和上一版差别太大，没框".
- **Then (same day):** Max, of the green boxes on the A/B round: "这个框反而影响了看视觉说实话". A change is now a green bar in the margin left of the capture, at the rows that changed, and nothing is drawn on the capture; with nothing covering it, the D key and the 改动 button went.
- **Known limits:** what was removed is not marked (only the newer capture is drawn on), and a line that scrolled under a fixed fade, such as the top edge of a conversation, is boxed although only its position changed.

## A comment follows its screen until it is resolved (Max, 2026-12-03)

- **Asked:** whether a comment on one version should show on the next, as crit keeps comments on their lines from round to round. Max: "做吧".
- **Now:** a verify page also shows its screens' comments from earlier rounds, with every reply and resolve to them. An open comment from an earlier version shows on each later one where it was made, a hollow pin and a dashed area, saying "在 v1 上说的" when opened. `artti reply --done` resolves it: a tick on its own version and on the version that was newest when it was resolved, and no longer on the ones between.
