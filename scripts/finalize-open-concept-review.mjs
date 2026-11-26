#!/usr/bin/env node

import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const DEFAULT_INPUT_DIR = path.join(ROOT, 'tmp', 'concept-review');
const OPEN_STATUSES = new Set(['unreviewed', 'needs_revision', 'ambiguous']);

const options = parseArgs(process.argv.slice(2));
const inputDir = path.resolve(ROOT, options.inputDir || DEFAULT_INPUT_DIR);
const files = (await readdir(inputDir))
  .filter((file) => file.endsWith('_symbol_concept_map.json'))
  .filter((file) => !options.chapter || file === `${options.chapter}_symbol_concept_map.json`)
  .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));

let finalized = 0;
const chapters = [];
const reviewedAt = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

for (const file of files) {
  const filePath = path.join(inputDir, file);
  const payload = JSON.parse(await readFile(filePath, 'utf8'));
  let chapterFinalized = 0;
  const symbolConcepts = (payload.symbol_concepts || []).map((concept) => {
    const status = concept.review_status || 'unreviewed';
    if (!OPEN_STATUSES.has(status)) return concept;
    chapterFinalized += 1;
    finalized += 1;
    return {
      ...concept,
      review_status: 'rejected',
      review_flags: [...new Set([...(concept.review_flags || []), 'conservative_unresolved_rejection'])],
      reviewed_by: 'conservative_final_review',
      reviewed_at: reviewedAt,
      review_notes: appendNote(
        concept.review_notes,
        'Conservative final review rejected this unresolved candidate after deterministic and validated LLM repair attempts did not establish a safe source-grounded public concept.',
      ),
      public: false,
    };
  });
  chapters.push({ chapter_id: payload.chapter_id, finalized: chapterFinalized });
  if (options.apply && chapterFinalized) {
    await writeFile(filePath, `${JSON.stringify({ ...payload, symbol_concepts: symbolConcepts }, null, 2)}\n`, 'utf8');
  }
}

console.log(JSON.stringify({ apply: Boolean(options.apply), chapters: chapters.length, finalized, by_chapter: chapters.filter((item) => item.finalized) }, null, 2));

function appendNote(current, note) {
  const clean = String(current || '').trim();
  return clean ? `${clean}\n${note}` : note;
}

function parseArgs(args) {
  const parsed = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--apply') parsed.apply = true;
    else if (arg === '--chapter') parsed.chapter = args[++index];
    else if (arg === '--input-dir') parsed.inputDir = args[++index];
    else throw new Error(`Unknown option: ${arg}`);
  }
  return parsed;
}
