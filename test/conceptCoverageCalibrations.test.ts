import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CONCEPT_CALIBRATIONS } from '../scripts/concept_graph/calibrations.mjs';

const expectedCalibrations = [
  ['chapter2::formula_2.18::defined::D_{AB}', 'Linkage Disequilibrium Coefficient'],
  ['chapter2::formula_2.36a::defined::\\Pr(k\\mid x,n)', 'Derived-Allele Sampling Probability'],
  ['chapter16::formula_16.12b::defined::\\kappa', 'Average Variance Reduction Factor'],
  ['chapter23::formula_23.6b::defined::\\Theta_{xy}', 'Coancestry Coefficient Between Inbred Relatives'],
  ['chapter24::formula_24.7d::defined::\\tilde{C}_{ij}', 'Equilibrium Linkage Disequilibrium Covariance'],
  ['chapter9::formula_9.10c::used::\\operatorname{med}', 'Median Operator'],
  ['chapter9::formula_9.12::used::\\mathcal{F}^{-1}', 'Inverse Population Kinship Matrix'],
  ['chapter21::formula_21.53a::used::\\mathcal{R}_{1}', 'First Parental Relationship Path'],
  ['chapter25::formula_25.14::used::\\operatorname{freq}^{\\prime\\prime}', 'Post-Selection Genotype Frequency'],
  ['chapter29::formula_29.36b::used::\\operatorname{logit}', 'Logit Function'],
  ['chapter30::formula_30.40b::used::\\mathsf{female}', 'Female-Offspring Fitness'],
] as const;

test('dependency-anchor formulas keep context-reviewed semantic calibrations', () => {
  for (const [stableKey, expectedName] of expectedCalibrations) {
    const calibration = CONCEPT_CALIBRATIONS.get(stableKey);
    assert.ok(calibration, `missing calibration for ${stableKey}`);
    assert.equal(calibration.concept_name, expectedName);
    assert.equal(calibration.review_status, 'edited');
    assert.ok(calibration.review_flags.includes('source_calibrated'));
    assert.match(calibration.definition_zh, /[\u3400-\u9fff]/u);
  }
});

test('typeset false-positive event labels remain rejected text artifacts', () => {
  for (const formulaId of ['formula_A4.12', 'formula_A4.13']) {
    const stableKey = `appendix4::${formulaId}::used::\\mathsf{falsepositives}`;
    const calibration = CONCEPT_CALIBRATIONS.get(stableKey);
    assert.ok(calibration, `missing calibration for ${stableKey}`);
    assert.equal(calibration.review_status, 'rejected');
    assert.ok(calibration.review_flags.includes('text_label_artifact'));
  }
});
