const PARSER_ARTIFACT_TOKENS = new Set([
  'left',
  'right',
  'where',
  'if',
  'then',
  'and',
  'or',
  'for',
  'from',
  'to',
  'with',
  'whose',
  'which',
  'this',
  'that',
  'there',
]);

const PLACEHOLDER_CONCEPT_NAMES = new Set([
  'concept',
  'formula concept',
  'formula relation',
  'mathematical relation',
  'model quantity',
  'quantity',
  'variable',
  'function',
  'measure',
  'value',
  'values',
  'parameter',
  'coefficient',
  'index',
  'relation',
  'relationship',
  'expression',
]);

const INTERNAL_PROVENANCE_FLAGS = new Set([
  'coverage_backfill',
  'formula_relation',
]);

function clean(value = '') {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function compact(value = '') {
  return clean(value).replace(/\s+/g, '');
}

function normalized(value = '') {
  return clean(value).toLowerCase();
}

function bareSymbolPattern(symbol = '') {
  const compactSymbol = compact(symbol);
  if (!compactSymbol) return null;
  const escaped = compactSymbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^(?:${escaped}|${escaped.replace(/\\\\/g, '')})$`, 'i');
}

export function conceptInternalizationReasons(value = {}) {
  const reasons = [];
  const flags = new Set(Array.isArray(value.review_flags) ? value.review_flags : []);
  for (const flag of flags) {
    if (INTERNAL_PROVENANCE_FLAGS.has(flag)) reasons.push(`provenance_${flag}`);
  }
  const conceptType = normalized(value.concept_type);
  if (conceptType === 'formula_relation') reasons.push('concept_type_formula_relation');
  if (conceptType === 'formula_relation' && flags.has('coverage_backfill')) reasons.push('coverage_formula_relation');
  if (value.internal === true || value.public === false) reasons.push('already_internal');
  return [...new Set(reasons)];
}

export function isFormulaReferenceText(value = '') {
  return /^(?:equation|formula)\s+[A-Za-z]?\d+(?:\.\d+)?[a-z]?$/i.test(clean(value));
}

export function isFormulaReferenceDependency(value = {}) {
  return normalized(value.relation || '') === 'explicit_reference'
    || isFormulaReferenceText(value.via_symbol)
    || isFormulaReferenceText(value.derived_from_formula_edge?.via_symbol);
}

export function strictConceptNameValidation(value = {}) {
  const name = clean(value.name || value.concept_name || value.title || value.canonical_concept_name || '');
  const symbol = clean(value.defined_symbol || value.symbol || '');
  const reasons = [];
  if (!name) reasons.push('missing_concept_name');
  const lower = normalized(name);

  if (PARSER_ARTIFACT_TOKENS.has(lower)) reasons.push('parser_artifact_token');
  if (/^(?:sub|sup|frac|mathrm|mathbf|boldsymbol|mathbb|operatorname|begin|end)$/i.test(name)) reasons.push('latex_parser_artifact');
  if (/\\(?:left|right|frac|begin|end|mathrm|mathbf|boldsymbol|operatorname)(?=[^A-Za-z]|$)/i.test(name)) reasons.push('latex_residue');
  if (/[{}_^]/.test(name) && !/\bF_ST\b/i.test(name)) reasons.push('latex_residue');
  if (PLACEHOLDER_CONCEPT_NAMES.has(lower)) reasons.push('generic_placeholder_concept_name');
  if (/^formula\s+\S+\s+(?:(?:mathematical|formula)\s+)?(?:relation|relationship|result|concept|variable|parameter|expression|value|values)$/i.test(name)) {
    reasons.push('formula_placeholder_concept_name');
  }
  if (/^[A-Za-z]$/.test(name) || /^[A-Za-z](?:_\{?[A-Za-z0-9]+\}?|_[A-Za-z0-9]+)$/.test(compact(name))) {
    reasons.push('bare_symbol_concept_name');
  }
  if (/^[A-Za-z]\s+(?:Sub|Power)\s+[A-Za-z0-9]+$/i.test(name)) reasons.push('bare_symbol_concept_name');
  const symbolPattern = bareSymbolPattern(symbol);
  if (symbolPattern?.test(compact(name))) reasons.push('name_equals_symbol');
  if (/^(?:left|right)\b/i.test(name) && !/^Wright(?:-| Fisher|\b)/i.test(name)) reasons.push('parser_artifact_token');

  return {
    valid: reasons.length === 0,
    reasons: [...new Set(reasons)],
    cleaned_name: name,
  };
}

export function publicConceptAuditVerdict(value = {}) {
  const internalizationReasons = conceptInternalizationReasons(value);
  const nameValidation = strictConceptNameValidation(value);
  const cleaningReasons = [];
  const flags = new Set(Array.isArray(value.review_flags) ? value.review_flags : []);
  if (flags.has('generic_defined_concept_name')) cleaningReasons.push('generic_defined_concept_name');
  if (flags.has('formula_or_symbol_artifact')) cleaningReasons.push('formula_or_symbol_artifact');
  if (flags.has('template_definition')) cleaningReasons.push('template_definition');

  return {
    public: internalizationReasons.length === 0 && nameValidation.valid,
    internal: internalizationReasons.length > 0,
    internalization_reasons: internalizationReasons,
    validation_reasons: nameValidation.reasons,
    cleaning_reasons: cleaningReasons,
    cleaned_name: nameValidation.cleaned_name,
  };
}

export function wrightFisherValidationProbe() {
  return {
    right_rejected: !strictConceptNameValidation({ concept_name: 'right' }).valid,
    wright_fisher_preserved: strictConceptNameValidation({ concept_name: 'Wright-Fisher Process' }).valid,
  };
}
