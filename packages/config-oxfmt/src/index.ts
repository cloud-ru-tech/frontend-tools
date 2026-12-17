import { defineConfig } from 'oxfmt';

/** Имя ESM TS-конфига в корне (autodiscover; без warning без `"type": "module"`). */
export const defaultOxfmtConfigRelativePath = 'oxfmt.config.mts';

export const defaultOxfmtLintStagedWriteCommand = 'oxfmt --write';

export const defaultOxfmtCheckScript = 'oxfmt --check .';

export const defaultOxfmtFixScript = 'oxfmt --write .';

export const defaultOxfmtIgnorePatterns = ['.cursor', '.claude', 'pnpm-lock.yaml', 'CHANGELOG.md'] as const;

const ourOwnModules = ['@cloud*/**', '@snack-ui*/**'];
const aliases = ['#*', '#*/**'];
const relativePaths = ['.', '..', './**', '../**'];

/**
 * Defaults aligned with @cloud-ru/ft-config-prettier and @cloud-ru/ft-all-linters-pack defaultPrettierConfig.
 */
export const defaultOxfmtConfig = defineConfig({
  ignorePatterns: [...defaultOxfmtIgnorePatterns],
  tabWidth: 2,
  printWidth: 120,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  jsxSingleQuote: true,
  trailingComma: 'all',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'avoid',
  sortPackageJson: false,
  sortImports: {
    sortSideEffects: true,
    groups: [
      'package-init',
      'own-init',
      'alias-init',
      'relative-init',
      'builtin',
      'external',
      'own',
      'alias',
      'relative',
    ],
    // First match wins, so classify side effects before regular imports.
    customGroups: [
      { groupName: 'own-init', modifiers: ['side_effect'], elementNamePattern: ourOwnModules },
      { groupName: 'alias-init', modifiers: ['side_effect'], elementNamePattern: aliases },
      { groupName: 'relative-init', modifiers: ['side_effect'], elementNamePattern: relativePaths },
      { groupName: 'package-init', modifiers: ['side_effect'] },
      { groupName: 'own', elementNamePattern: ourOwnModules },
      { groupName: 'alias', elementNamePattern: aliases },
      { groupName: 'relative', elementNamePattern: relativePaths },
    ],
  },
  overrides: [
    {
      files: ['*.yml', '*.yaml'],
      options: {
        singleQuote: false,
      },
    },
  ],
});
