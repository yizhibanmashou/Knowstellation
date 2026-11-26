import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isFormulaReferenceDependency,
  publicConceptAuditVerdict,
  wrightFisherValidationProbe,
} from './concept_graph/concept_name_validation.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = resolve(root, 'data/frontend');
const target = resolve(root, 'public/data');

const reviewOnlyPatterns = [
  /[/\\]concept_graph[/\\][^/\\]+_symbol_concept_map\.json$/,
  /[/\\]concept_graph[/\\]concept_merge_candidates\.json$/,
  /[/\\]concept_graph[/\\]concept_review_audit\.json$/,
  /[/\\]concept_graph[/\\]concept_graph_generation_audit\.json$/,
  /[/\\]concept_graph[/\\]frontend_sanitization_audit\.json$/,
  /[/\\]concept_graph[/\\]llm_prompts(?:[/\\]|$)/,
  /[/\\]concept_graph[/\\]llm_results(?:[/\\]|$)/,
  /[/\\]symbol_sense[/\\]prompts(?:[/\\]|$)/,
  /[/\\]product_release_audit\.json$/,
];

const unsafePublicCopyPatterns = [
  /由当前支撑公式引入/,
  /局部数学量/,
  /当前公式涉及/,
  /背景概念/,
  /概念定义/,
  /教材引入/,
  /待审阅/,
  /上下文线索/,
  /由邻近段落支撑/,
  /local mathematical quantity/i,
  /supporting formula/i,
  /local formula context/i,
  /is a supporting quantity in this equation/i,
  /is the main quantity to read from this equation/i,
  /right-hand side shows/i,
  /names the biological object/i,
  /operation or transformation rule used by the equation/i,
  /model parameter conventionally denoted/i,
  /is a coefficient or parameter attached/i,
  /local context/i,
  /\[formula\]/i,
  /\b(?:frac|left|right|leq|quad|bigg|mathrm)\b/i,
  /^[A-Z]apter\b/i,
  /^[A-Za-z]\s*=/,
  /帮你把符号/,
  /标记的是/,
  /places the symbol back/i,
  /marks the object/i,
  /controls the strength, direction, or scaling of the relationship/i,
  /调节关系强弱或方向/,
];

const internalPublicFields = [
  'reviewed_by',
  'reviewed_at',
  'review_notes',
  'symbol_concepts',
  'teaching_move',
  'teaching_move_zh',
  'extraction_model',
];

const frontendSanitizationAudit = {
  generated_at: new Date().toISOString(),
  summary: {
    files: 0,
    input_view_count: 0,
    output_view_count: 0,
    public_safety_filtered_count: 0,
    cleaning_hit_count: 0,
    definition_rewrite_count: 0,
    filtered_by_reason: {},
    cleaning_hits_by_reason: {},
    rewrite_by_reason: {},
    examples_by_reason: {},
    validation_probe: wrightFisherValidationProbe(),
  },
  files: [],
};

function isProductData(filePath) {
  return !reviewOnlyPatterns.some((pattern) => pattern.test(filePath));
}

await mkdir(resolve(root, 'public'), { recursive: true });
await rm(target, { recursive: true, force: true });
await cp(source, target, {
  recursive: true,
  filter: (sourcePath) => isProductData(sourcePath),
});
await shardStaticLlmCache(target);
await sanitizeProductDependencyData(resolve(target, 'dependency'));
await sanitizeProductConceptData(resolve(target, 'concept_graph'));

console.log(`Synced ${source} -> ${target}`);

async function sanitizeProductDependencyData(dependencyDir) {
  let files = [];
  try {
    files = await readdir(dependencyDir);
  } catch {
    return;
  }
  for (const file of files.filter((name) => name.endsWith('_dependencies.json'))) {
    await transformJson(resolve(dependencyDir, file), (payload) => ({ ...payload, ambiguous: [] }));
  }
}

function llmCacheShardName(key) {
  const chapterMatch = String(key).match(/\b(chapter|appendix)[_-]?(\d+)\b/i);
  if (chapterMatch) return `${chapterMatch[1].toLowerCase()}${chapterMatch[2]}`;
  const formulaMatch = String(key).match(/\bformula_([Aa]?)(\d+)(?:\.|\b)/);
  if (formulaMatch) return `${formulaMatch[1] ? 'appendix' : 'chapter'}${formulaMatch[2]}`;
  return String(key).startsWith('storyline:') ? 'storylines' : 'misc';
}

async function shardStaticLlmCache(publicDataDir) {
  const monolithPath = resolve(publicDataDir, 'llm_cache.json');
  let cache;
  try {
    cache = JSON.parse(await readFile(monolithPath, 'utf8'));
  } catch {
    return;
  }
  const shards = new Map();
  for (const [key, value] of Object.entries(cache.entries || {})) {
    const shardName = llmCacheShardName(key);
    const entries = shards.get(shardName) || {};
    entries[key] = value;
    shards.set(shardName, entries);
  }
  const shardDir = resolve(publicDataDir, 'llm_cache');
  await rm(shardDir, { recursive: true, force: true });
  await mkdir(shardDir, { recursive: true });
  const index = {
    version: cache.version,
    generated_at: cache.generated_at,
    source: cache.source,
    model: cache.model,
    shards: {},
  };
  for (const [shardName, entries] of [...shards].sort(([left], [right]) => left.localeCompare(right))) {
    const file = `${shardName}.json`;
    index.shards[shardName] = file;
    await writeFile(resolve(shardDir, file), `${JSON.stringify({
      version: cache.version,
      generated_at: cache.generated_at,
      source: cache.source,
      model: cache.model,
      entries,
    })}\n`, 'utf8');
  }
  await writeFile(resolve(shardDir, 'index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  await rm(monolithPath, { force: true });
}

async function sanitizeProductConceptData(conceptGraphDir) {
  let files = [];
  try {
    files = await readdir(conceptGraphDir);
  } catch {
    return;
  }

  for (const file of files) {
    const filePath = resolve(conceptGraphDir, file);
    if (file === 'concept_graph_index.json') {
      await transformJson(filePath, sanitizeConceptGraphIndex);
    } else if (file.endsWith('_concept_graph.json')) {
      await transformConceptGraphJson(filePath, file);
    }
  }

  if (frontendSanitizationAudit.summary.files > 0) {
    const auditDir = resolve(root, 'tmp', 'audits');
    await mkdir(auditDir, { recursive: true });
    await writeFile(
      resolve(auditDir, 'frontend_sanitization_audit.json'),
      `${JSON.stringify(frontendSanitizationAudit, null, 2)}\n`,
      'utf8',
    );
  }
}

async function writeTextWithRetry(filePath, text) {
  let lastError = null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      await writeFile(filePath, text, 'utf8');
      return;
    } catch (error) {
      lastError = error;
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 120 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function transformJson(filePath, transform) {
  const payload = JSON.parse(await readFile(filePath, 'utf8'));
  await writeTextWithRetry(filePath, `${JSON.stringify(transform(payload), null, 2)}\n`);
}

async function transformConceptGraphJson(filePath, fileName) {
  const payload = JSON.parse(await readFile(filePath, 'utf8'));
  const audit = createConceptGraphFileAudit(fileName);
  const sanitized = sanitizeConceptGraphPayload(payload, audit);
  mergeFrontendSanitizationAudit(audit);
  await writeTextWithRetry(filePath, `${JSON.stringify(sanitized, null, 2)}\n`);
}

function sanitizeConceptGraphIndex(payload) {
  return {
    ...payload,
    chapters: (payload.chapters || []).map((chapter) => omitKeys(chapter, [
      'symbol_concept_map',
      'review_summary',
      'symbol_concept_entries',
      'low_confidence_entries',
    ])),
    summary: omitKeys(payload.summary || {}, [
      'symbol_concept_entries',
      'reviewed_symbol_concepts',
      'unreviewed_symbol_concepts',
    ]),
  };
}

function sanitizeConceptGraphPayload(payload, audit) {
  const views = payload.views || [];
  audit.input_view_count = views.length;
  const publicViews = views.filter((view) => recordPublicSafetyAudit(audit, view, 'view'));
  audit.output_view_count = publicViews.length;
  return stripUndefined({
    ...payload,
    source: sanitizeConceptGraphSource(payload.source || {}),
    summary: omitKeys(payload.summary || {}, ['symbol_concept_entries', 'low_confidence_entries']),
    symbol_concepts: undefined,
    views: publicViews.map((view) => sanitizeConceptView(view, audit)),
  });
}

function sanitizeConceptGraphSource(source) {
  return {
    ...omitKeys(source, ['symbol_concept_map']),
    method: 'learner concept views from formula dependencies and structured evidence',
  };
}

function sanitizeConceptView(view, audit) {
  const sanitized = omitKeys(view, internalPublicFields);
  return {
    ...sanitizePublicCopy(sanitized, view, audit, 'view'),
    evidence: sanitizeEvidence(view.evidence || []),
    prerequisite_concepts: sanitizeConceptReferences(view.prerequisite_concepts || [], audit, 'prerequisite'),
    successor_concepts: sanitizeConceptReferences(view.successor_concepts || [], audit, 'successor'),
    introduced_concepts: sanitizeConceptReferences(view.introduced_concepts || [], audit, 'introduced'),
  };
}

function sanitizeConceptReferences(references, audit, stage) {
  return references
    .filter((reference) => !isFormulaReferenceDependency(reference))
    .filter((reference) => recordPublicSafetyAudit(audit, reference, stage))
    .map((reference) => sanitizeConceptReference(reference, audit, stage));
}

function sanitizeConceptReference(reference, audit, stage) {
  const sanitized = omitKeys(reference, internalPublicFields);
  const copySafe = sanitizePublicCopy(sanitized, reference, audit, stage);
  return {
    ...copySafe,
    prerequisite_concepts: sanitizeConceptReferences(reference.prerequisite_concepts || [], audit, `${stage}.nested_prerequisite`),
    introduced_concepts: sanitizeConceptReferences(reference.introduced_concepts || [], audit, `${stage}.nested_introduced`),
  };
}

function sanitizeEvidence(evidence) {
  return evidence.map((item) => omitKeys(item, ['teaching_move', 'teaching_move_zh', 'source_sentence']));
}

function omitKeys(value, keys) {
  const result = { ...value };
  for (const key of keys) delete result[key];
  return result;
}

function stripUndefined(value) {
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, child]) => child !== undefined)
      .map(([key, child]) => [key, stripUndefined(child)]),
  );
}

function isUnsafePublicCopy(value) {
  return typeof value === 'string' && unsafePublicCopyPatterns.some((pattern) => pattern.test(value));
}

function sanitizePublicCopy(item, source = item, audit, stage = 'copy') {
  const next = { ...item };
  const name = source.name || source.concept_name || 'Concept';
  const symbol = source.symbol || source.defined_symbol || 'the symbol';
  const formulaLabel = source.formula_label || source.supporting_formula_label || source.label || 'the formula';

  if (isUnsafePublicCopy(next.definition)) {
    recordRewriteAudit(audit, source, 'unsafe_definition', stage);
    next.definition = readableFallbackDefinition(name, symbol, formulaLabel, false);
  }
  if (isUnsafePublicCopy(next.definition_zh)) {
    recordRewriteAudit(audit, source, 'unsafe_definition_zh', stage);
    next.definition_zh = readableFallbackDefinition(name, symbol, formulaLabel, true);
  }
  return stripUndefined(next);
}

function createConceptGraphFileAudit(fileName) {
  return {
    file: fileName,
    input_view_count: 0,
    output_view_count: 0,
    public_safety_filtered_count: 0,
    cleaning_hit_count: 0,
    definition_rewrite_count: 0,
    filtered_by_reason: {},
    cleaning_hits_by_reason: {},
    rewrite_by_reason: {},
    examples_by_reason: {},
  };
}

function mergeFrontendSanitizationAudit(fileAudit) {
  frontendSanitizationAudit.files.push(fileAudit);
  frontendSanitizationAudit.summary.files += 1;
  frontendSanitizationAudit.summary.input_view_count += fileAudit.input_view_count;
  frontendSanitizationAudit.summary.output_view_count += fileAudit.output_view_count;
  frontendSanitizationAudit.summary.public_safety_filtered_count += fileAudit.public_safety_filtered_count;
  frontendSanitizationAudit.summary.cleaning_hit_count += fileAudit.cleaning_hit_count;
  frontendSanitizationAudit.summary.definition_rewrite_count += fileAudit.definition_rewrite_count;
  mergeCountMap(frontendSanitizationAudit.summary.filtered_by_reason, fileAudit.filtered_by_reason);
  mergeCountMap(frontendSanitizationAudit.summary.cleaning_hits_by_reason, fileAudit.cleaning_hits_by_reason);
  mergeCountMap(frontendSanitizationAudit.summary.rewrite_by_reason, fileAudit.rewrite_by_reason);
  mergeExamples(frontendSanitizationAudit.summary.examples_by_reason, fileAudit.examples_by_reason);
}

function mergeCountMap(target, source) {
  for (const [key, value] of Object.entries(source || {})) {
    target[key] = (target[key] || 0) + Number(value || 0);
  }
}

function mergeExamples(target, source) {
  for (const [reason, examples] of Object.entries(source || {})) {
    const current = target[reason] || [];
    for (const example of examples || []) {
      if (current.length >= 12) break;
      current.push(example);
    }
    target[reason] = current;
  }
}

function auditExample(source, stage) {
  return {
    stage,
    concept_id: source.concept_id || source.view_id || '',
    name: source.name || source.concept_name || source.title || '',
    concept_type: source.concept_type || '',
    review_flags: Array.isArray(source.review_flags) ? source.review_flags : [],
  };
}

function addAuditExample(audit, reason, source, stage) {
  const current = audit.examples_by_reason[reason] || [];
  if (current.length < 8) current.push(auditExample(source, stage));
  audit.examples_by_reason[reason] = current;
}

function increment(map, key) {
  map[key] = (map[key] || 0) + 1;
}

function recordPublicSafetyAudit(audit, source, stage) {
  if (!audit) return true;
  const verdict = publicConceptAuditVerdict({
    ...source,
    concept_name: source.concept_name || source.name || source.title,
    symbol: source.symbol || source.defined_symbol,
    defined_symbol: source.defined_symbol || source.symbol,
  });
  for (const reason of verdict.cleaning_reasons || []) {
    audit.cleaning_hit_count += 1;
    increment(audit.cleaning_hits_by_reason, reason);
    addAuditExample(audit, reason, source, stage);
  }
  const blockingReasons = [...(verdict.internalization_reasons || []), ...(verdict.validation_reasons || [])];
  if (!blockingReasons.length) return true;
  audit.public_safety_filtered_count += 1;
  for (const reason of blockingReasons) {
    increment(audit.filtered_by_reason, reason);
    addAuditExample(audit, reason, source, stage);
  }
  return false;
}

function recordRewriteAudit(audit, source, reason, stage) {
  if (!audit) return;
  audit.definition_rewrite_count += 1;
  increment(audit.rewrite_by_reason, reason);
  addAuditExample(audit, reason, source, stage);
}

function readableFallbackDefinition(name, symbol, formulaLabel, zh) {
  const label = String(name || symbol || 'Concept').replace(/\s+/g, ' ').trim();
  const formula = String(formulaLabel || 'the formula').replace(/\s+/g, ' ').trim();
  const lower = label.toLowerCase();
  if (zh) {
    if (/probability|density|likelihood/.test(lower)) return `${label} 表示 ${formula} 中的可能性或概率权重。`;
    if (/frequency|allele/.test(lower)) return `${label} 表示 ${formula} 中被追踪的群体比例或等位基因状态。`;
    if (/variance|sigma|covariance|correlation/.test(lower)) return `${label} 描述 ${formula} 中变量的离散程度或共同变化。`;
    if (/mean|average|expectation|expected/.test(lower)) return `${label} 表示 ${formula} 中一组取值的中心水平。`;
    if (/^tau$/.test(lower) || /\\tau/.test(symbol || '')) return `${label} 表示 ${formula} 中控制时间间隔、滞后尺度或组内相关性的参数。`;
    return `${label} 是 ${formula} 中需要先定位的量，用来读清它和核心关系的连接方式。`;
  }
  if (/probability|density|likelihood/.test(lower)) return `${label} describes probability weight in ${formula}.`;
  if (/frequency|allele/.test(lower)) return `${label} is the population proportion or allele state tracked in ${formula}.`;
  if (/variance|sigma|covariance|correlation/.test(lower)) return `${label} describes spread or joint movement in ${formula}.`;
  if (/mean|average|expectation|expected/.test(lower)) return `${label} is the center of a set of values in ${formula}.`;
  if (/^tau$/.test(lower) || /\\tau/.test(symbol || '')) return `${label} denotes the time lag, interval scale, or intraclass-correlation parameter used by ${formula}.`;
  return `${label} is a quantity to locate first when reading its relationship to the main term in ${formula}.`;
}
