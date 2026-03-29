# USWDS Design System Skill

A Claude Code skill that provides expert-level access to the U.S. Web Design System (USWDS) documentation corpus. It covers components, design tokens, utility classes, and patterns with grounded, source-cited answers.

## Installation

```bash
npx @anthropic-ai/claude-code skills install
```

Then select `uswds-design-system` from the list, or install directly:

```bash
npx @anthropic-ai/claude-code skills add /path/to/uswds_md
```

## What it does

Ask Claude about USWDS and it will route your question to the right corpus, read the actual source pages, and answer with file citations:

- **Components** — which component to use, accessibility checks, package usage, lifecycle status
- **Design tokens** — token meaning, Sass functions/mixins, theme vs system tokens, color grades
- **Utilities** — class syntax, responsive/state variants, module settings, layout grid
- **Patterns** — form workflows, profile collection, multilingual flows, trust-building

Cross-corpus questions (e.g. "what token should I use for this component's spacing?") are automatically routed to multiple specialist prompts.

## Corpus layout

Each scraper writes into its own section folder:

- `uswds-components-md/`
- `uswds-design-tokens-md/`
- `uswds-design-principles-md/`
- `uswds-documentation-developers-md/`
- `uswds-documentation-settings-md/`
- `uswds-patterns-md/`
- `uswds-templates-md/`
- `uswds-utilities-md/`

Within each folder, the scraper preserves the USWDS URL structure. For example, `uswds-components-md/components/accordion/index.md`.

## Scrape commands

- `npm run scrape:uswds-components`
- `npm run scrape:uswds-design-tokens`
- `npm run scrape:uswds-design-principles`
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
