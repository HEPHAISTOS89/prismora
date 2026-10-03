# Prismora CLI — private laboratory version

This repository is private and its npm package is **not publicly published**. `npx prismora install` is the intended public UX, not a currently verified public-registry installation. Authorized collaborators can run the repository CLI or a locally packed tarball:

```sh
npm ci --ignore-scripts
node bin/prismora.mjs install --project /absolute/project --dry-run
node bin/prismora.mjs install --project /absolute/project
node bin/prismora.mjs init --project /absolute/project --product 'Your product' --url http://127.0.0.1:3000
node bin/prismora.mjs doctor --project /absolute/project
```

Installation writes only owned `.agents/skills/prismora*` instructions and `.prismora/resources/`; it installs no browser, model entitlement or dependency. Existing unowned files and modified owned files cause a conflict, not an overwrite. Global scope is explicit (`--scope global`); use `--home` only for an intentionally selected home, such as a disposable test target. Uninstall preserves PRODUCT.md, DESIGN.md, project configuration, decisions, assets and unowned files. Transactions roll back process errors. Cooperating install/update/uninstall processes use an exclusive write lock; an actual two-process contention test verifies refusal and owner preservation. Existing or interrupted locks require owner inspection before manual recovery and are never automatically removed. Dry-run is read-only and refuses an observed active lock, but does not guarantee a race-free concurrent snapshot. Power-loss durability, hostile/noncooperating writers and concurrent project-model mutations are not established.

## From vague intent to actual proof

1. Invoke the Prismora router in Codex using its supported skill picker. The CLI `route redesign` explains dispatch; it does not launch an AI model or register a custom slash command.
2. Review product truth, constraints and unknowns in PRODUCT.md. Explore genuinely different directions; commit the reasoned direction to DESIGN.md. Existing style declarations are not permission to ignore the user.
3. Discover available browser/image tools in the actual session. Desired image model and reported image backend must be recorded separately; an asset file alone proves neither backend identity nor usage rights.
4. Render locally. `audit --project ... --url ... --out .../.prismora/inspection.json` inspects initial states at configured widths. `--capture` opts into screenshots. Technical failures differ from contextual hypotheses; repetitive catalog rows are not automatically slop.
5. Write an explicit local journey plan, then `verify --project ... --plan ... --out .../.prismora/new-run`. Declare a safe `local-fixture`/`local-mock` boundary for actions. Configuration defaults to read-only. Every non-screenshot step must carry an observable assertion and `coverage_ids` drawn from `coverage.declared`.
6. Preserve failures. Repair the responsible source, rerun into a new output directory, and compare the actual expected result. `coverage --project ... --report .../.prismora/new-run/journey.json` rejects changed sources/artifacts and incomplete declarations. It does not authenticate reports or prove undeclared states.

No operation deploys, publishes, accesses production authentication or spends image-generation budget implicitly. Use synthetic local data: visible DOM snapshots/screenshots may contain user-visible text and remain private. Browser allowlists reduce risk but are not a sandbox for arbitrary hostile applications.

## Contextual anti-slop, not a larger blacklist

The original 53-rule floor remains maintained. Source coverage adds explicit upstream rule dispositions and reconciliation policies; it is not a claim that every lexical candidate was semantically validated. Typography, grid, imagery and motion recipes are subordinate to product meaning, readability, actual behavior, authorization and visitor-mode constraints. An unsupported aesthetic override needs visible product-specific reasoning, not merely the word “intentional”.
