# AGENTS

Guia rápido para agentes de código neste repositório.

## Checklist Obrigatória

- [ ] lint (`npm run lint`)
- [ ] build (`npm run build`)
- [ ] test (`npm run test`)

## Project Snapshot

- Stack: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Vitest
- App: jogo Bingo Mixer em SPA
- Regra central: grade 5x5 com free center em index 12

## Runbook

- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Tests: `npm run test`

Antes de concluir mudanças não triviais, complete a checklist acima.

## Key Paths

- App entry: [src/App.tsx](src/App.tsx)
- Game state hook: [src/hooks/useBingoGame.ts](src/hooks/useBingoGame.ts)
- Game logic (pure functions): [src/utils/bingoLogic.ts](src/utils/bingoLogic.ts)
- Logic tests: [src/utils/bingoLogic.test.ts](src/utils/bingoLogic.test.ts)
- Shared types: [src/types/index.ts](src/types/index.ts)
- Questions data: [src/data/questions.ts](src/data/questions.ts)
- Vite + test config: [vite.config.ts](vite.config.ts)

## Repo-Specific Rules

- Mantenha regras do jogo alinhadas com os testes de lógica.
- Priorize mudanças de regra em [src/utils/bingoLogic.ts](src/utils/bingoLogic.ts) e valide em [src/utils/bingoLogic.test.ts](src/utils/bingoLogic.test.ts).
- Use componentes funcionais e props tipadas.
- Tailwind é v4 CSS-first; não introduza padrões legados.
- Não fixe paths absolutos; respeite o base path em [vite.config.ts](vite.config.ts).

## Existing Customizations

- Frontend design guidance: [.github/instructions/frontend-design.instructions.md](.github/instructions/frontend-design.instructions.md)
- Tailwind v4 guidance: [.github/instructions/tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md)
- Specialized agents: [.github/agents/](.github/agents/)
- Reusable prompts: [.github/prompts/](.github/prompts/)

Use those files as the source of truth for styling and agent workflows instead of duplicating instructions.

Use estes arquivos como fonte de verdade; evite duplicação.

## Docs

- Project overview and setup: [README.md](README.md)
- Contribution process: [CONTRIBUTING.md](CONTRIBUTING.md)
- Security policy: [SECURITY.md](SECURITY.md)
- Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
