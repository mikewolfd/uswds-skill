#!/usr/bin/env node
/**
 * @filedesc Scrapes USWDS site sections into Markdown files.
 */

import TurndownService from 'turndown';
import turndownPluginGfm from 'turndown-plugin-gfm';
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const { gfm } = turndownPluginGfm;

const SITE_ORIGIN = 'https://designsystem.digital.gov';
const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;
const DEFAULT_PREFIX = '/components/';
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PREFIX_DEFAULT_OUTPUT_DIRS = new Map([
  ['/components/', 'uswds-components-md'],
  ['/design-tokens/', 'uswds-design-tokens-md'],
  ['/design-principles/', 'uswds-design-principles-md'],
  ['/documentation/developers/', 'uswds-documentation-developers-md'],
  ['/documentation/settings/', 'uswds-documentation-settings-md'],
  ['/patterns/', 'uswds-patterns-md'],
  ['/templates/', 'uswds-templates-md'],
  ['/utilities/', 'uswds-utilities-md'],
]);

function printUsage() {
  console.log(`Usage:
  npm run scrape:uswds-components -- [output-dir]
  npm run scrape:uswds-design-tokens -- [output-dir]
  npm run scrape:uswds-design-principles -- [output-dir]
  npm run scrape:uswds-documentation-developers -- [output-dir]
  npm run scrape:uswds-documentation-settings -- [output-dir]
  npm run scrape:uswds-patterns -- [output-dir]
  npm run scrape:uswds-templates -- [output-dir]
  npm run scrape:uswds-components -- --prefix <site-prefix> [output-dir]
  npm run scrape:uswds-components -- --prefix <site-prefix> --output <output-dir>

Examples:
  npm run scrape:uswds-components -- ./docs/uswds-components
  npm run scrape:uswds-design-tokens -- ./docs/uswds-design-tokens
  npm run scrape:uswds-design-principles -- ./docs/uswds-design-principles
  npm run scrape:uswds-documentation-developers -- ./docs/uswds-documentation-developers
  npm run scrape:uswds-documentation-settings -- ./docs/uswds-documentation-settings
  npm run scrape:uswds-patterns -- ./docs/uswds-patterns
  npm run scrape:uswds-templates -- ./docs/uswds-templates
  npm run scrape:uswds-utilities -- ./docs/uswds-utilities
  npm run scrape:uswds-components -- --prefix /design-tokens/
  npm run scrape:uswds-components -- --prefix /design-tokens/ --output ./tmp/uswds-design-tokens
  npm run scrape:uswds-components -- --prefix /design-principles/
  npm run scrape:uswds-components -- --prefix /documentation/developers/
  npm run scrape:uswds-components -- --prefix /documentation/settings/
  npm run scrape:uswds-components -- --prefix /patterns/
  npm run scrape:uswds-components -- --prefix /templates/
  npm run scrape:uswds-components -- --prefix /utilities/

Default output folders are written in the repository root.
`);
}

function normalizePrefix(prefix) {
  let value = String(prefix ?? '').trim();
  if (!value) return DEFAULT_PREFIX;
  if (!value.startsWith('/')) value = `/${value}`;
  if (!value.endsWith('/')) value = `${value}/`;
  return value;
}

function defaultOutputDirForPrefix(prefix) {
  const normalizedPrefix = normalizePrefix(prefix);
  const folderName = PREFIX_DEFAULT_OUTPUT_DIRS.get(normalizedPrefix)
    ?? `uswds-${normalizedPrefix.replace(/^\/|\/$/g, '').replace(/\//g, '-')}-md`;
  return resolve(SCRIPT_DIR, folderName);
}

function normalizePageTitle(pageTitle, fallback) {
  return (pageTitle ?? '')
    .replace(/\s*\|\s*U\.S\. Web Design System \(USWDS\)\s*$/, '')
    .trim() || fallback;
}

function parseArgs(argv) {
  const args = {
    help: false,
    outputDir: null,
    prefix: DEFAULT_PREFIX,
  };

  let positionalOutput = false;

  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '-h' || arg === '--help') {
      args.help = true;
      continue;
    }

    if (arg === '--prefix') {
      const next = argv[++i];
      if (!next) throw new Error('Missing value for --prefix');
      args.prefix = normalizePrefix(next);
      continue;
    }

    if (arg.startsWith('--prefix=')) {
      args.prefix = normalizePrefix(arg.slice('--prefix='.length));
      continue;
    }

    if (arg === '-o' || arg === '--output') {
      const next = argv[++i];
      if (!next) throw new Error('Missing value for --output');
      args.outputDir = resolve(process.cwd(), next);
      continue;
    }

    if (arg.startsWith('--output=')) {
      args.outputDir = resolve(process.cwd(), arg.slice('--output='.length));
      continue;
    }

    if (!arg.startsWith('-') && !positionalOutput) {
      args.outputDir = resolve(process.cwd(), arg);
      positionalOutput = true;
      continue;
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  args.prefix = normalizePrefix(args.prefix);
  args.outputDir = args.outputDir ?? defaultOutputDirForPrefix(args.prefix);

  return args;
}

async function fetchSitemapEntries(prefix) {
  const response = await fetch(SITEMAP_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch sitemap: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  const entries = [];

  for (const urlBlock of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = urlBlock[1];
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? null;
    if (!loc) continue;

    const parsed = new URL(loc);
    if (parsed.origin !== SITE_ORIGIN) continue;
    if (!parsed.pathname.startsWith(prefix)) continue;

    entries.push({
      lastmod,
      url: parsed.toString(),
    });
  }

  const seen = new Set();
  return entries.filter(entry => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}

function canonicalizeUrl(url) {
  const parsed = new URL(url);
  parsed.hash = '';
  parsed.search = '';
  if (!parsed.pathname.endsWith('/')) {
    parsed.pathname += '/';
  }
  return parsed.toString();
}

function filePathForUrl(outputDir, url) {
  const parsed = new URL(url);
  const pathname = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
  return join(outputDir, pathname.slice(1), 'index.md');
}

async function resolvePageTarget(page, entry) {
  await page.goto(entry.url, { waitUntil: 'domcontentloaded' });
  await page.locator('main').waitFor({ state: 'attached' });

  const sourceUrl = canonicalizeUrl(entry.url);
  const finalUrl = canonicalizeUrl(page.url());
  const pageTitle = await page.title().catch(() => '');
  const heading = await page.locator('main h1').first().textContent().catch(() => null);

  return {
    heading: (heading ?? '').trim(),
    lastmod: entry.lastmod,
    pageTitle,
    sourceUrl,
    finalUrl,
  };
}

function buildTurndownService() {
  const service = new TurndownService({
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '_',
    headingStyle: 'atx',
    strongDelimiter: '**',
  });

  service.use(gfm);

  service.addRule('fencedCodeBlocks', {
    filter(node) {
      return node.nodeName === 'PRE';
    },
    replacement(content, node) {
      const code = node.textContent?.replace(/\n+$/, '') ?? '';
      const codeElement = node.firstElementChild;
      const className = codeElement?.getAttribute('class') ?? node.getAttribute?.('class') ?? '';
      const langMatch = className.match(/(?:language|lang)-([a-z0-9_+-]+)/i);
      const lang = langMatch?.[1] ?? '';
      return `\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`;
    },
  });

  return service;
}

async function extractMainMarkdown(page, sourceUrl, turndownService) {
  const html = await page.locator('main').evaluate((main, currentUrl) => {
    const clone = main.cloneNode(true);

    clone.querySelectorAll('script, style, noscript, template').forEach(node => {
      node.remove();
    });
    clone.querySelectorAll('.site-subheading').forEach(node => {
      node.remove();
    });

    const normalizeHeadingText = text => text.replace(/\s+/g, ' ').trim().toLowerCase();
    const shouldRemoveHeading = heading => normalizeHeadingText(heading.textContent ?? '') === 'latest updates';
    const removeSectionForHeading = heading => {
      const headingLevel = Number(heading.tagName.slice(1));
      let node = heading.nextElementSibling;

      heading.remove();

      while (node) {
        const nextNode = node.nextElementSibling;
        const nodeLevel = /^H[1-6]$/.test(node.tagName) ? Number(node.tagName.slice(1)) : null;

        if (nodeLevel !== null && nodeLevel <= headingLevel) {
          break;
        }

        node.remove();
        node = nextNode;
      }
    };

    clone.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(heading => {
      if (shouldRemoveHeading(heading)) {
        removeSectionForHeading(heading);
      }
    });

    const absolutize = value => {
      if (!value) return value;
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(value)) return value;
      try {
        return new URL(value, currentUrl).href;
      } catch {
        return value;
      }
    };

    clone.querySelectorAll('*').forEach(node => {
      for (const attr of ['href', 'src', 'poster', 'action', 'data']) {
        const value = node.getAttribute(attr);
        if (value) {
          node.setAttribute(attr, absolutize(value));
        }
      }

      const srcset = node.getAttribute('srcset');
      if (srcset) {
        const rewritten = srcset
          .split(',')
          .map(part => {
            const trimmed = part.trim();
            if (!trimmed) return trimmed;

            const [rawUrl, descriptor] = trimmed.split(/\s+/, 2);
            const absoluteUrl = absolutize(rawUrl);
            return descriptor ? `${absoluteUrl} ${descriptor}` : absoluteUrl;
          })
          .join(', ');
        node.setAttribute('srcset', rewritten);
      }
    });

    return clone.outerHTML;
  }, sourceUrl);

  return turndownService.turndown(html);
}

function rewriteInternalLinks(markdown, currentFile, outputMap) {
  return markdown.replace(/(!?\[[^\]]*\]\()((?:https:\/\/designsystem\.digital\.gov\/[^)\s]+))(\))/g, (match, prefix, rawUrl, suffix) => {
    const parsed = new URL(rawUrl);
    const canonicalUrl = canonicalizeUrl(parsed.toString());
    const targetFile = outputMap.get(canonicalUrl);
    if (!targetFile) {
      return match;
    }

    if (targetFile === currentFile) {
      if (parsed.hash) {
        return `${prefix}${parsed.hash}${suffix}`;
      }
      return match;
    }

    const relativePath = relative(dirname(currentFile), targetFile).replace(/\\/g, '/');
    const linkTarget = `${relativePath}${parsed.hash ?? ''}`;
    return `${prefix}${linkTarget}${suffix}`;
  });
}

function buildResolvedGroups(resolvedPages) {
  const groups = new Map();

  resolvedPages.forEach((entry, index) => {
    const group = groups.get(entry.finalUrl);
    if (group) {
      group.entries.push(entry);
      return;
    }

    groups.set(entry.finalUrl, {
      entries: [entry],
      firstIndex: index,
    });
  });

  return groups;
}

function buildOutputMap(resolvedPages, outputDir) {
  const map = new Map();

  for (const page of resolvedPages) {
    const outputFile = filePathForUrl(outputDir, page.finalUrl);
    map.set(page.sourceUrl, outputFile);
    map.set(page.finalUrl, outputFile);
  }

  return map;
}

function buildScrapeTargets(resolvedPages, outputDir) {
  const groups = buildResolvedGroups(resolvedPages);

  return Array.from(groups.entries())
    .map(([finalUrl, group]) => {
      const representative = group.entries.find(entry => entry.sourceUrl === entry.finalUrl) ?? group.entries[0];
      return {
        finalUrl,
        heading: representative.heading,
        lastmod: representative.lastmod,
        outputDir,
        outputFile: filePathForUrl(outputDir, finalUrl),
        pageTitle: representative.pageTitle,
        sourceUrl: representative.sourceUrl,
      };
    })
    .sort((a, b) => groups.get(a.finalUrl).firstIndex - groups.get(b.finalUrl).firstIndex);
}

async function scrapePage(page, target, outputMap, turndownService) {
  await page.goto(target.sourceUrl, { waitUntil: 'domcontentloaded' });
  await page.locator('main').waitFor({ state: 'attached' });

  const finalUrl = canonicalizeUrl(page.url());
  const outputFile = filePathForUrl(target.outputDir, finalUrl);

  const markdownBody = await extractMainMarkdown(page, finalUrl, turndownService);
  const rewrittenBody = rewriteInternalLinks(markdownBody, outputFile, outputMap)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(normalizePageTitle(target.heading || target.pageTitle, new URL(finalUrl).pathname))}`,
    `source: ${JSON.stringify(target.sourceUrl)}`,
    `final_url: ${JSON.stringify(finalUrl)}`,
    `lastmod: ${JSON.stringify(target.lastmod)}`,
    `scraped_at: ${JSON.stringify(new Date().toISOString())}`,
    '---',
    '',
  ].join('\n');

  await mkdir(dirname(outputFile), { recursive: true });
  await writeFile(outputFile, `${frontmatter}${rewrittenBody}\n`, 'utf8');

  return {
    outputFile,
    title: normalizePageTitle(target.heading || target.pageTitle, new URL(finalUrl).pathname),
  };
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    printUsage();
    return;
  }

  const entries = await fetchSitemapEntries(args.prefix);
  const turndownService = buildTurndownService();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await mkdir(args.outputDir, { recursive: true });

  try {
    console.log(`Found ${entries.length} sitemap entries under ${args.prefix}.`);

    const resolvedPages = [];
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      const progress = `${String(index + 1).padStart(3, ' ')}/${entries.length}`;
      console.log(`[resolve ${progress}] ${entry.url}`);
      const resolved = await resolvePageTarget(page, entry);
      resolvedPages.push(resolved);
    }

    const outputMap = buildOutputMap(resolvedPages, args.outputDir);
    const targets = buildScrapeTargets(resolvedPages, args.outputDir);
    const writtenFiles = new Set();

    for (let index = 0; index < targets.length; index += 1) {
      const target = targets[index];
      const progress = `${String(index + 1).padStart(3, ' ')}/${targets.length}`;
      console.log(`[scrape  ${progress}] ${target.sourceUrl}`);
      const result = await scrapePage(page, target, outputMap, turndownService);
      if (writtenFiles.has(result.outputFile)) {
        console.log(`          -> skipped duplicate final page ${result.outputFile}`);
        continue;
      }

      writtenFiles.add(result.outputFile);
      console.log(`          -> ${result.outputFile}`);
    }
  } finally {
    await page.close();
    await context.close();
    await browser.close();
  }

  console.log(`Done. Markdown written to ${args.outputDir}`);
}

main().catch(error => {
  console.error(error instanceof Error ? error.stack ?? error.message : String(error));
  process.exitCode = 1;
});
