# USWDS Design System Skill

An agent skill that provides expert-level access to the U.S. Web Design System (USWDS) documentation corpus. It covers components, design tokens, utility classes, patterns, and service-design guidance with grounded, source-cited answers.

## Installation

Using the full GitHub URL also works:

```bash
npx skills add https://github.com/mikewolfd/uswds-skill --skill uswds-design-system
```

To target a specific agent:

```bash
npx skills add mikewolfd/uswds-skill --skill uswds-design-system --agent codex
```

To install from a local checkout instead of GitHub:

```bash
npx skills add /path/to/uswds_md --skill uswds-design-system
```

The `skills` CLI also supports interactive installation, listing repo contents, global installs, and additional agents. See the CLI help or the upstream `skills` documentation for the current options.

## What it does

Ask your coding agent about USWDS and it will route the question to the right corpus, read the actual source pages, and answer with file citations:

- **Components** — which component to use, accessibility checks, package usage, lifecycle status
- **Design tokens** — token meaning, Sass functions/mixins, theme vs system tokens, color grades
- **Utilities** — class syntax, responsive/state variants, module settings, layout grid
- **Patterns** — form workflows, profile collection, multilingual flows, trust-building
- **Service design** — task-first page structure, workflow composition, plain-language copy, trust-oriented interaction guidance

Cross-corpus questions (e.g. "what token should I use for this component's spacing?") are automatically routed to multiple specialist prompts.

## Corpus layout

Each scraper writes into its own section folder:

- `uswds-components-md/`
- `uswds-design-principles-md/`
- `uswds-design-tokens-md/`
- `uswds-documentation-developers-md/`
- `uswds-documentation-settings-md/`
- `uswds-patterns-md/`
- `uswds-templates-md/`
- `uswds-utilities-md/`

Within each folder, the scraper preserves the USWDS URL structure. For example, `uswds-components-md/components/accordion/index.md`.

## Scrape commands

- `npm run scrape:uswds-components`
- `npm run scrape:uswds-design-principles`
- `npm run scrape:uswds-design-tokens`
- `npm run scrape:uswds-documentation-developers`
- `npm run scrape:uswds-documentation-settings`
- `npm run scrape:uswds-patterns`
- `npm run scrape:uswds-templates`
- `npm run scrape:uswds-utilities`
- `npm run scrape:uswds-all`

## Scraper behavior

- Default output goes into the repository root next to this README.
- Pass `--output <dir>` to write the scrape somewhere else.
- The scraper strips `Latest updates` sections before converting pages to Markdown.
- Internal links are rewritten to relative Markdown paths when possible.
