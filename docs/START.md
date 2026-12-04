# Start here

For Claude, at the start of every session. This page and `CLAUDE.md` are the only required reading. Everything else is opened only when the task points to it, so a session spends its tokens on the work, not on orienting.

1. **`CLAUDE.md`**: the rules. Always.
2. **`docs/sessions/README.md`**: find the session being worked on (or the one Jen names), then open **its file**. It lists the plan files to read. Read those, not the whole plan.
3. **For a request outside a session** (a change Jen asks for): `docs/plan/README.md` has one line per plan file; open only the file the request touches.
4. **Jen's answers**: `docs/plan/decisions.md`. Search it for the topic; don't read it top to bottom.
5. **The look**: `docs/design/README.md`, when a screen is built or changed.
6. **What already works**: `README.md` (what families can do today, nothing else).

Not required reading: `docs/log/` (what each session did, for when the history of something matters).

## Where things go

| Kind of thing | Where | Rule |
|---|---|---|
| What families can do today | `README.md` | Only what's merged and live. No plans, no history. |
| The plan, by topic | `docs/plan/NN-topic.md` | The current plan only. Under about 150 lines; split when bigger. |
| Jen's answers | `docs/plan/decisions.md` | Numbered, dated, newest at the bottom. Also change the plan file the answer belongs to. |
| One session's goal and pointers | `docs/sessions/SNN-name.md` | Short. Pointers, not copies of the plan. |
| What a session built and decided | `docs/log/SNN.md` | Written at the end of the session. Never edited later except to add a line. |
| Settings Jen makes | `docs/setup.md` | Dashboard click paths, in the order she needs them. |
| The look | `docs/design/` | Mockups and the notes on them. |
| How the code is laid out | `docs/code-map.md` | Kept current as code is added: one line per folder or file that matters. |

When a new feature is planned, it gets a new plan file (or a section in the one it belongs to) and a session file; never one long document.
