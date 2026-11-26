import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  isFormulaReferenceDependency,
  isFormulaReferenceText,
  publicConceptAuditVerdict,
  strictConceptNameValidation,
  wrightFisherValidationProbe,
} from '../scripts/concept_graph/concept_name_validation.mjs';

test('strict concept-name validation rejects parser artifacts without rejecting Wright-Fisher', () => {
  assert.equal(strictConceptNameValidation({ concept_name: 'right' }).valid, false);
  assert.ok(strictConceptNameValidation({ concept_name: 'right' }).reasons.includes('parser_artifact_token'));
  assert.equal(strictConceptNameValidation({ concept_name: 'Wright-Fisher Process' }).valid, true);

  const probe = wrightFisherValidationProbe();
  assert.equal(probe.right_rejected, true);
  assert.equal(probe.wright_fisher_preserved, true);
});

test('strict concept-name validation rejects bare symbols, LaTeX residue, and generic placeholders', () => {
  assert.ok(strictConceptNameValidation({ concept_name: 'x_a', symbol: 'x_a' }).reasons.includes('bare_symbol_concept_name'));
  assert.ok(strictConceptNameValidation({ concept_name: '\\frac{x}{y}' }).reasons.includes('latex_residue'));
  assert.ok(strictConceptNameValidation({ concept_name: 'Formula 2.1 Mathematical Relation' }).reasons.includes('formula_placeholder_concept_name'));
  assert.ok(strictConceptNameValidation({ concept_name: 'Model Quantity' }).reasons.includes('generic_placeholder_concept_name'));
});

test('public concept audit internalizes synthetic placeholders but permits validated dependency anchors', () => {
  const coverage = publicConceptAuditVerdict({
    concept_name: 'Mathematical Relation',
    concept_type: 'formula_relation',
    review_flags: ['coverage_backfill'],
  });
  const anchor = publicConceptAuditVerdict({
    concept_name: 'Formula 2.1 Mathematical Relation',
    review_flags: ['dependency_anchor'],
    internal: true,
    public: false,
  });
  const validatedAnchor = publicConceptAuditVerdict({
    concept_name: 'Additive Genetic Value',
    concept_type: 'quantity_concept',
    review_status: 'reviewed',
    review_flags: ['dependency_anchor', 'llm_validated'],
  });

  assert.equal(coverage.public, false);
  assert.equal(coverage.internal, true);
  assert.ok(coverage.internalization_reasons.includes('provenance_coverage_backfill'));
  assert.equal(anchor.public, false);
  assert.equal(anchor.internal, true);
  assert.ok(anchor.internalization_reasons.includes('already_internal'));
  assert.equal(validatedAnchor.public, true);
  assert.equal(validatedAnchor.internal, false);
});

test('public concept audit keeps formula relations internal even without coverage flags', () => {
  const verdict = publicConceptAuditVerdict({
    concept_name: 'Ratio Relation',
    concept_type: 'formula_relation',
  });

  assert.equal(verdict.public, false);
  assert.equal(verdict.internal, true);
  assert.ok(verdict.internalization_reasons.includes('concept_type_formula_relation'));
});

test('formula reference dependency detection isolates explicit references from concept prerequisites', () => {
  assert.equal(isFormulaReferenceText('Equation 18.8'), true);
  assert.equal(isFormulaReferenceText('Formula 11.3a'), true);
  assert.equal(isFormulaReferenceText('Wright-Fisher Process'), false);
  assert.equal(isFormulaReferenceDependency({ relation: 'explicit_reference' }), true);
  assert.equal(isFormulaReferenceDependency({ via_symbol: 'Formula 2.1' }), true);
  assert.equal(isFormulaReferenceDependency({ relation: 'concept_prerequisite', via_symbol: 'Wright-Fisher' }), false);
});
