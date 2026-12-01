#!/usr/bin/env node

// Writes .claude-plugin/marketplace.json from skills/*/SKILL.md.
// Each plugin source is ./skills/<name>, the directory skills.sh installs.
// Entries omit version so Claude Code tracks that directory's commit
// instead of pinning a cached copy until the version string changes.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parse } from 'yaml';

const marketplacePath = '.claude-plugin/marketplace.json';
const repository = 'https://github.com/hskksk/agent-skills';
const marketplaceName = 'hskksk-skills';
const ownerName = 'hskksk';

const reservedPluginNames = new Set([
  'claude',
  'anthropic',
  'anthropics',
  'claude-code',
  'claude-mods',
]);

const assertMarketplaceName = () => {
  if (
    marketplaceName === 'agent-skills' ||
    marketplaceName.startsWith('claude') ||
    marketplaceName.startsWith('anthropic')
  ) {
    throw new Error(
      `Marketplace name "${marketplaceName}" is reserved by Claude Code`,
    );
  }
};

const assertPluginName = (name) => {
  if (
    reservedPluginNames.has(name) ||
    /^(?:claude|anthropic|anthropics|cc-plugin)-/.test(name)
  ) {
    throw new Error(
      `Plugin name "${name}" is reserved by Claude Code`,
    );
  }
};

const listSkillDirectories = () =>
  readdirSync('skills', { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'en'));

const readFrontmatter = (directory) => {
  const path = join('skills', directory, 'SKILL.md');
  const source = readFileSync(path, 'utf8');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (!frontmatter) throw new Error(`Missing frontmatter in ${path}`);

  let metadata;
  try {
    metadata = parse(frontmatter);
  } catch (error) {
    throw new Error(`Invalid frontmatter in ${path}`, { cause: error });
  }

  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
    throw new Error(`Invalid frontmatter in ${path}`);
  }

  const { name, description } = metadata;
  if (typeof name !== 'string' || typeof description !== 'string') {
    throw new Error(`Missing name or description in ${path}`);
  }
  if (name !== directory) {
    throw new Error(
      `Skill name "${name}" must match directory skills/${directory}`,
    );
  }
  if (description.length === 0) {
    throw new Error(`Missing description in ${path}`);
  }

  assertPluginName(name);

  let author = ownerName;
  if (metadata.metadata !== undefined) {
    const extra = metadata.metadata;
    if (!extra || typeof extra !== 'object' || Array.isArray(extra)) {
      throw new Error(`metadata must be a string map in ${path}`);
    }
    if (extra.author !== undefined) {
      if (typeof extra.author !== 'string' || extra.author.length === 0) {
        throw new Error(`metadata.author must be a non-empty string in ${path}`);
      }
      author = extra.author;
    }
  }

  let license = 'MIT';
  if (metadata.license !== undefined) {
    if (typeof metadata.license !== 'string' || metadata.license.length === 0) {
      throw new Error(`license must be a non-empty string in ${path}`);
    }
    license = metadata.license;
  }

  return { name, description, author, license };
};

const readCategories = (skillNames) => {
  const pageConfig = JSON.parse(readFileSync('skills.sh.json', 'utf8'));
  if (!Array.isArray(pageConfig.groupings) || pageConfig.groupings.length === 0) {
    throw new Error('skills.sh.json groupings must be a non-empty array');
  }

  const categoryBySkill = new Map();
  for (const group of pageConfig.groupings) {
    if (typeof group?.title !== 'string' || group.title.length === 0) {
      throw new Error('skills.sh.json group is missing a title');
    }
    if (!Array.isArray(group.skills) || group.skills.length === 0) {
      throw new Error(`skills.sh.json group "${group.title}" has no skills`);
    }
    for (const skill of group.skills) {
      if (typeof skill !== 'string' || !skillNames.has(skill)) {
        throw new Error(`skills.sh.json lists unknown skill "${skill}"`);
      }
      if (categoryBySkill.has(skill)) {
        throw new Error(
          `Skill "${skill}" is listed in more than one skills.sh.json group`,
        );
      }
      categoryBySkill.set(skill, group.title);
    }
  }

  for (const name of skillNames) {
    if (!categoryBySkill.has(name)) {
      throw new Error(`Skill "${name}" is missing from skills.sh.json`);
    }
  }

  return categoryBySkill;
};

const buildCatalog = () => {
  assertMarketplaceName();
  const directories = listSkillDirectories();
  if (directories.length === 0) {
    throw new Error('No skills found under skills/');
  }

  const categoryBySkill = readCategories(new Set(directories));
  const plugins = directories.map((directory) => {
    const skill = readFrontmatter(directory);
    return {
      name: skill.name,
      description: skill.description,
      source: `./skills/${skill.name}`,
      category: categoryBySkill.get(skill.name),
      author: { name: skill.author },
      license: skill.license,
      homepage: `${repository}/tree/main/skills/${skill.name}`,
      repository,
    };
  });

  return {
    $schema: 'https://json.schemastore.org/claude-code-marketplace.json',
    name: marketplaceName,
    description:
      'Agent skills for writing, research, diagrams, SQL, and pull requests. Each plugin is the skills/<name>/ directory in this repository, the same files skills.sh installs.',
    owner: {
      name: ownerName,
      url: repository,
    },
    forceRemoveDeletedPlugins: true,
    plugins,
  };
};

const catalogText = () => `${JSON.stringify(buildCatalog(), null, 2)}\n`;

const check = process.argv.includes('--check');
if (process.argv.length > (check ? 3 : 2)) {
  throw new Error(
    'Usage: node scripts/sync-claude-marketplace.mjs [--check]',
  );
}

const expected = catalogText();
if (check) {
  let actual;
  try {
    actual = readFileSync(marketplacePath, 'utf8');
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    throw new Error(
      `Missing ${marketplacePath}. Run: node scripts/sync-claude-marketplace.mjs`,
    );
  }
  if (actual !== expected) {
    throw new Error(
      `${marketplacePath} is out of date. Run: node scripts/sync-claude-marketplace.mjs`,
    );
  }
  const count = JSON.parse(expected).plugins.length;
  console.log(`${marketplacePath} matches ${count} skills`);
} else {
  mkdirSync(dirname(marketplacePath), { recursive: true });
  writeFileSync(marketplacePath, expected);
  console.log(
    `Wrote ${marketplacePath} (${JSON.parse(expected).plugins.length} plugins)`,
  );
}
