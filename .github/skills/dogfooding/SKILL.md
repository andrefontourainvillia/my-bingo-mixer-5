---
name: dogfooding
description: "Test the app as a critical dogfooder and deliver structured fun/UX feedback. Use when: evaluating game feel, fun factor, flow friction, visual feedback, content quality, or first-run experience. Trigger phrases: dogfooding, dogfood, test the app, avaliar diversão, feedback crítico, game feel, UX review."
argument-hint: "Optional area to focus on (e.g. 'fun factor', 'first-run', 'mobile UX')"
---

# Dogfooding — Critical App Evaluation

Evaluate the running app as a first-time user who wants to have fun, delivering honest, actionable feedback across five dimensions.

## When to Use
- User asks to "test the app", "play the game", or evaluate how fun/engaging it is
- Before shipping a feature, to catch friction a developer wouldn't notice
- After design changes, to verify the feel improved

## Procedure

### 1. Gather Code Context (parallel reads)
Read the following in one batch:
- Main entry / routing (`App.tsx`)
- Game state hook (`hooks/useBingoGame.ts` or equivalent)
- Data / content file (`data/questions.ts`)
- Key UI components (board, square, modal, start screen)
- Types (`types/index.ts`)

Look for: win conditions, feedback mechanisms, state transitions, content variety, any sound/animation.

### 2. Open the Live App
Use browser tools to load the running dev server. Take a screenshot to capture the start screen visual first impression.

### 3. Walk the Critical Path
Interact step by step, noting friction and delight:
1. **Start screen** — Is the purpose instantly clear? Is there energy/excitement?
2. **First interaction** — Does the first click feel rewarding? Any animation, sound, or color change?
3. **Mid-game** — Is there a sense of progression? Does the board show "closeness to winning"?
4. **Win moment** — Does the victory feedback feel earned and celebratory?
5. **Post-win** — Is there a reason to play again? Is the loop clear?

### 4. Evaluate Five Dimensions

| Dimension | What to Look For |
|-----------|-----------------|
| **Fun / Tension** | Does the game create stakes or urgency? Is there a "almost there" feeling? |
| **Feedback Richness** | Does every action give clear visual/audio response? Are state changes obvious? |
| **Content Quality** | Are prompts/questions surprising, funny, or provocative — or generic and safe? |
| **Visual Personality** | Does the design feel like a game or a form? Does it have energy, color, identity? |
| **Flow / Friction** | How many taps/clicks to play? Is anything confusing, slow, or hidden? |

### 5. Deliver Structured Feedback

Structure the output as:
```
## Dogfooding Report

**TL;DR** — One sentence verdict on fun level (1-10).

### What works
- (bullet per positive)

### Critical friction
- (bullet per issue, with component/file reference if applicable)

### Top 3 highest-impact improvements
1. ...
2. ...
3. ...
```

Always reference the specific file and component where an issue lives so it's immediately actionable.

## Quality Criteria (Done When)
- [ ] All five dimensions assessed
- [ ] Each critical issue has a file/component reference
- [ ] At least 3 prioritized improvement suggestions
- [ ] Feedback is opinionated, not just descriptive
