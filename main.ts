/**
 * Publish The Saturday Herald front page for 5 December 2026.
 * Stories: Fort Hood execution; Cuba condemns an airspace violation;
 * Russia strikes Kyiv, killing 25; RBI hikes its rate to 6%;
 * Kim ends his China state visit; Bitcoin slides below $50,000;
 * Gaza rains worsen the crisis in displacement camps.
 * Preserve the supplied image bytes exactly on every run.
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = join(dirname(fileURLToPath(import.meta.url)), 'entry.png');
const configuredOutput = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputDirectory = isAbsolute(configuredOutput)
  ? configuredOutput
  : resolve(configuredOutput);
const image = readFileSync(source);
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.png'), image);
