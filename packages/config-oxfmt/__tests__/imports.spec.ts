import { format } from 'oxfmt';
import { expect, test } from 'vitest';

import { defaultOxfmtConfig } from '../src';

test('groups side effects separately and keeps the nine import groups stable', async () => {
  const expected = `import 'polyfill';

import '@cloud-ru/setup';

import '#init';

import './styles.css';

import fs from 'fs';
import path from 'node:path';

import type { Component } from 'react';
import vue from 'vue';

import api from '@cloud-ru/api';
import ui from '@snack-ui/button';

import utils from '#app/utils';

import parent from '../parent';
import local from './local';
`;
  const input = expected.trim().split(/\\n+/).reverse().join('\\n');
  const result = await format('example.ts', input, defaultOxfmtConfig);
  expect(result.errors).toEqual([]);
  expect(result.code).toBe(expected);
  expect((await format('example.ts', result.code, defaultOxfmtConfig)).code).toBe(expected);
});
