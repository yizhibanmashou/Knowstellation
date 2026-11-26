export const REVIEW_PRESERVED_FIELDS = [
  'concept_id',
  'concept_name',
  'concept_type',
  'definition',
  'definition_zh',
  'aliases',
  'evidence',
  'confidence',
  'review_status',
  'review_flags',
  'reviewed_by',
  'reviewed_at',
  'review_notes',
  'canonical_concept_id',
  'canonical_concept_name',
];

export const REVIEW_STATUSES = ['unreviewed', 'approved', 'edited', 'flagged', 'rejected', 'ambiguous', 'needs_revision', 'reviewed'];

const chapter6TraitResponseKeys = [
  'chapter6::formula_6.4::defined::R_{z}',
  'chapter6::formula_6.6::defined::R_{z}',
  'chapter6::formula_6.7b::defined::R_{z}',
  'chapter6::formula_6.7c::defined::R_{z}',
  'chapter6::formula_6.8::defined::R_{z}',
  'chapter6::formula_6.9b::defined::R_{z}',
  'chapter6::formula_6.16b::defined::R_{z}',
  'chapter6::formula_6.16f::defined::R_{z}',
  'chapter6::formula_6.24a::defined::R_{z}',
  'chapter6::formula_6.24b::defined::R_{z}',
  'chapter6::formula_6.25a::defined::R_{z}',
  'chapter6::formula_6.25b::defined::R_{z}',
  'chapter6::formula_6.25c::defined::R_{z}',
  'chapter6::formula_6.26::defined::R_{z}',
  'chapter6::formula_6.27::defined::R_{z}',
  'chapter6::formula_6.30a::defined::R_{z}',
];

const chapter6FitnessResponseKeys = [
  'chapter6::formula_6.18a::defined::R_{W}',
  'chapter6::formula_6.18c::defined::R_{W}',
  'chapter6::formula_6.18g::defined::R_{W}',
  'chapter6::formula_6.19::defined::R_{W}',
  'chapter6::formula_6.22a::defined::R_{W}',
  'chapter6::formula_6.22b::defined::R_{W}',
];

const chapter6RelativeFitnessResponseKeys = [
  'chapter6::formula_6.17c::defined::R_{w}',
  'chapter6::formula_6.21a::defined::R_{w}',
  'chapter6::formula_6.21b::defined::R_{w}',
];

function chapter6ResponseCalibration({ conceptName, definition, aliases, reviewNotes, confidence = 0.94 }) {
  return {
    concept_name: conceptName,
    concept_type: 'quantity_concept',
    definition,
    aliases,
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: reviewNotes,
    confidence,
  };
}

const chapter6ResponseCalibrations = [
  ...chapter6TraitResponseKeys.map((stableKey) => [stableKey, chapter6ResponseCalibration({
    conceptName: 'Trait Response',
    definition: 'The response to selection in the focal trait z, expressed in this chapter through Price-equation, breeder-equation, and Robertson covariance forms.',
    aliases: ['R_{z}', 'R_z', 'Trait Response', 'Response in Trait z'],
    reviewNotes: 'Rule calibration: chapter 6 repeatedly uses R_z for the focal trait response; keep the public concept name stable across equivalent forms.',
    confidence: 0.95,
  })]),
  ...chapter6FitnessResponseKeys.map((stableKey) => [stableKey, chapter6ResponseCalibration({
    conceptName: 'Fitness Response',
    definition: 'The response to selection in absolute mean fitness, used in Fisher fundamental-theorem derivations and environmental decompositions.',
    aliases: ['R_{W}', 'R_W', 'Fitness Response', 'Response in Absolute Fitness'],
    reviewNotes: 'Rule calibration: chapter 6 repeatedly uses R_W for the response in absolute fitness; keep the public concept name stable across equivalent forms.',
    confidence: 0.95,
  })]),
  ...chapter6RelativeFitnessResponseKeys.map((stableKey) => [stableKey, chapter6ResponseCalibration({
    conceptName: 'Relative Fitness Response',
    definition: 'The response to selection in relative fitness, scaled from absolute fitness response or decomposed into genetic and average-effect-change terms.',
    aliases: ['R_{w}', 'R_w', 'Relative Fitness Response', 'Response in Relative Fitness'],
    reviewNotes: 'Rule calibration: chapter 6 uses R_w for the response in relative fitness, distinct from the absolute-fitness response R_W.',
    confidence: 0.94,
  })]),
];

function chapter6RuleCalibration({
  conceptName,
  conceptType = 'quantity_concept',
  definition,
  definitionZh,
  aliases,
  reviewNotes,
  confidence = 0.92,
  flags = ['llm_validated'],
  reviewedBy = 'auto_rule_fix',
}) {
  return {
    concept_name: conceptName,
    concept_type: conceptType,
    definition,
    ...(definitionZh ? { definition_zh: definitionZh } : {}),
    aliases,
    review_status: 'edited',
    review_flags: flags,
    reviewed_by: reviewedBy,
    review_notes: reviewNotes,
    confidence,
  };
}

const chapter6OffspringParentRegressionKeys = [
  'chapter6::formula_6.30b::used::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.31b::used::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.32::used::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.33e::used::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.33f::used::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.35::defined::\\beta_{\\overline{z}|z}',
  'chapter6::formula_6.40::used::\\beta_{\\overline{z},z}',
];

const chapter6PreselectionRegressionKeys = [
  'chapter6::formula_6.35::used::\\beta_{\\overline{z}^{\\circ}|z}',
  'chapter6::formula_6.36a::used::\\beta_{\\overline{z}^{\\circ}|z}',
  'chapter6::formula_6.39::used::\\beta_{\\overline{z}^{\\circ}|z}',
];

const chapter6UnselectedOffspringTraitKeys = [
  'chapter6::formula_6.38::used::\\overline{z}_{i}^{\\circ}',
  'chapter6::formula_6.39::used::\\overline{z}^{\\circ}',
  'chapter6::formula_6.40::used::\\overline{z}^{\\circ}',
];

const chapter6PriceFrameCalibrations = [
  ['chapter6::formula_6.18f::used::\\Delta', chapter6RuleCalibration({
    conceptName: 'Allele-Frequency Change Operator',
    conceptType: 'operator_or_function',
    definition: 'The finite-difference operator used with allele frequency p to express the one-generation change Delta p under selection.',
    aliases: ['\\Delta', 'Delta', 'Allele-Frequency Change Operator'],
    reviewNotes: 'Rule calibration from Formula 6.18f: Delta is the change operator in Delta p, not a standalone raw symbol concept.',
    confidence: 0.9,
  })],
  ['chapter6::formula_6.18f::used::p', chapter6RuleCalibration({
    conceptName: 'Allele Frequency',
    definition: 'The frequency of the focal allele in the one-locus fitness example used to derive Fisher-style fitness response.',
    aliases: ['p', 'Allele Frequency'],
    reviewNotes: 'Rule calibration from Formula 6.18f and nearby Wright-formula text: p is the allele frequency being changed by selection.',
    confidence: 0.92,
  })],
  ['chapter6::formula_6.24b::used::\\beta_{A_{z}|A_{w}}', chapter6RuleCalibration({
    conceptName: 'Trait-on-Fitness Breeding-Value Regression',
    definition: 'The regression coefficient of trait breeding value A_z on fitness breeding value A_w, converting fitness breeding-value response into trait response.',
    aliases: ['\\beta_{A_{z}|A_{w}}', 'beta_Az_given_Aw', 'Trait-on-Fitness Breeding-Value Regression'],
    reviewNotes: 'Rule calibration from Formula 6.24b: the same regression coefficient is defined explicitly in Formula 6.24c.',
    confidence: 0.94,
  })],
  ['chapter6::formula_6.30b::defined::\\overline{z}_{i}', chapter6RuleCalibration({
    conceptName: 'Mean Offspring Trait Value',
    definition: 'The mean offspring trait value for parental class i in the parent-offspring regression used by the Price-frame breeder equation.',
    aliases: ['\\overline{z}_{i}', 'Mean Offspring Trait Value', 'Offspring Class Trait Mean'],
    reviewNotes: 'Rule calibration from Formula 6.30b: overline z_i is the offspring trait mean regressed on parental trait z_i.',
    confidence: 0.92,
  })],
  ['chapter6::formula_6.30b::used::e_{\\overline{z},i}', chapter6RuleCalibration({
    conceptName: 'Offspring Trait Regression Residual',
    definition: 'The residual deviation of offspring mean trait value after the parent-offspring regression on parental trait z_i.',
    aliases: ['e_{\\overline{z},i}', 'e_overline_z_i', 'Offspring Trait Regression Residual'],
    reviewNotes: 'Rule calibration from Formula 6.30b: e_overline_z,i is the residual in the offspring-on-parent regression.',
    confidence: 0.91,
  })],
  ['chapter6::formula_6.33e::used::\\sigma_{\\overline{z}}^2', chapter6RuleCalibration({
    conceptName: 'Offspring Trait Variance',
    definition: 'The variance of offspring mean trait values appearing in the partial-covariance regression identity.',
    aliases: ['\\sigma_{\\overline{z}}^2', 'sigma_overline_z_squared', 'Offspring Trait Variance'],
    reviewNotes: 'Rule calibration from Formula 6.33e: sigma_overline_z^2 is the variance term in the partial covariance expression.',
    confidence: 0.9,
  })],
  ...chapter6OffspringParentRegressionKeys.map((stableKey) => [stableKey, chapter6RuleCalibration({
    conceptName: 'Offspring-on-Parent Trait Regression',
    definition: 'The regression slope of offspring mean trait value on parental trait value, used to frame the breeder equation inside the Price equation.',
    aliases: ['\\beta_{\\overline{z}|z}', '\\beta_{\\overline{z},z}', 'Offspring-on-Parent Trait Regression'],
    reviewNotes: 'Rule calibration: chapter 6 uses beta_overline_z|z and beta_overline_z,z for the offspring-on-parent regression slope in the Price-frame breeder equation.',
    confidence: 0.92,
  })]),
  ...chapter6PreselectionRegressionKeys.map((stableKey) => [stableKey, chapter6RuleCalibration({
    conceptName: 'Preselection Offspring-on-Parent Regression',
    definition: 'The regression slope of offspring trait before selection on parental trait, used in Heywood-style decompositions of the breeder equation.',
    aliases: ['\\beta_{\\overline{z}^{\\circ}|z}', 'beta_preselection_offspring_given_parent', 'Preselection Offspring-on-Parent Regression'],
    reviewNotes: 'Rule calibration from Formulas 6.35, 6.36a, and 6.39: beta_overline_z_circ|z is the before-selection parent-offspring regression slope.',
    confidence: 0.91,
  })]),
  ...chapter6UnselectedOffspringTraitKeys.map((stableKey) => [stableKey, chapter6RuleCalibration({
    conceptName: 'Unselected Offspring Trait Value',
    definition: 'The offspring trait value or mean offspring trait value evaluated before selection on parents, used in the Heywood decomposition.',
    aliases: ['\\overline{z}^{\\circ}', '\\overline{z}_{i}^{\\circ}', 'Unselected Offspring Trait Value'],
    reviewNotes: 'Rule calibration from Formulas 6.38-6.40: overline z circ denotes offspring trait value before selection on parents.',
    confidence: 0.9,
  })]),
];

const chapter21FamilyResponseKeys = [
  'chapter21::formula_21.1a::defined::R_{y}',
  'chapter21::formula_21.1b::defined::R_{y}',
  'chapter21::formula_21.2a::defined::R_{y}',
  'chapter21::formula_21.3a::defined::R_{y}',
  'chapter21::formula_21.3b::defined::R_{y}',
  'chapter21::formula_21.4a::defined::R_{y}',
  'chapter21::formula_21.4b::defined::R_{y}',
];

const chapter21FamilyResponseCalibrations = chapter21FamilyResponseKeys.map((stableKey) => [stableKey, chapter6RuleCalibration({
  conceptName: 'Family-Based Response to Selection',
  definition: 'The predicted change in mean trait y under family-based selection, expressed through breeder-equation and covariance forms.',
  aliases: ['R_{y}', 'R_y', 'Family-Based Response to Selection', 'Response to Selection on Trait y'],
  reviewNotes: 'Rule calibration: chapter 21 uses R_y throughout this subsection for the family-based response to selection; keep one public concept name across equivalent formulas.',
  confidence: 0.94,
})]);

const releaseQualityCalibrations = [
  ['appendix4::formula_A4.12::used::\\mathsf{falsepositives}', {
    concept_name: 'False-Positive Event Label',
    concept_type: 'domain_concept',
    definition: 'A typeset event label inside the probability expression, not an independently defined mathematical or statistical concept.',
    definition_zh: '概率表达式中的排版事件标签，并非独立定义的数学或统计概念。',
    aliases: ['\\mathsf{falsepositives}', 'false positives'],
    review_status: 'rejected',
    review_flags: ['text_label_artifact'],
    reviewed_by: 'contextual_final_review',
    review_notes: 'Context review of Formula A4.12: the typeset words “false positives” label the event whose count is j and must not become a standalone concept node.',
    confidence: 0.99,
  }],
  ['appendix4::formula_A4.13::used::\\mathsf{falsepositives}', {
    concept_name: 'False-Positive Event Label',
    concept_type: 'domain_concept',
    definition: 'A typeset event label inside the Poisson probability expression, not an independently defined mathematical or statistical concept.',
    definition_zh: '泊松概率表达式中的排版事件标签，并非独立定义的数学或统计概念。',
    aliases: ['\\mathsf{falsepositives}', 'false positives'],
    review_status: 'rejected',
    review_flags: ['text_label_artifact'],
    reviewed_by: 'contextual_final_review',
    review_notes: 'Context review of Formula A4.13: the typeset words “false positives” label the counted event and must not become a standalone concept node.',
    confidence: 0.99,
  }],
  ['chapter2::formula_2.18::defined::D_{AB}', chapter6RuleCalibration({
    conceptName: 'Linkage Disequilibrium Coefficient',
    definition: 'The departure of the observed AB gamete frequency from the product of the corresponding A and B allele frequencies.',
    definitionZh: 'AB 配子实际频率相对于 A、B 两个位点等位基因频率乘积的偏离量，用于衡量两个位点间的连锁不平衡。',
    aliases: ['D_{AB}', 'D_AB', 'Linkage Disequilibrium Coefficient'],
    reviewNotes: 'Context calibration from Formula 2.18 and the surrounding definition: D_AB equals p_AB minus pq and is equivalent to the covariance of alleles A and B in the same gametes.',
    confidence: 0.98,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter2::formula_2.36a::defined::\\Pr(k\\mid x,n)', chapter6RuleCalibration({
    conceptName: 'Derived-Allele Sampling Probability',
    definition: 'The conditional binomial probability of observing exactly k derived nucleotides in a sample of size n when the population allele frequency is x.',
    definitionZh: '当群体等位基因频率为 x 时，在容量为 n 的样本中恰好观察到 k 个衍生核苷酸的条件二项概率。',
    aliases: ['\\Pr(k\\mid x,n)', 'Derived-Allele Sampling Probability', 'Binomial Sampling Probability'],
    reviewNotes: 'Context calibration from Formula 2.36a and its preceding sentence, which explicitly identifies the displayed relation as the binomial probability of observing k derived nucleotides.',
    confidence: 0.98,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter16::formula_16.12b::defined::\\kappa', chapter6RuleCalibration({
    conceptName: 'Average Variance Reduction Factor',
    definition: 'The average of the female and male truncation-selection factors that determines the proportional short-term reduction in phenotypic variance.',
    definitionZh: '雌性与雄性截断选择方差缩减因子的平均值，决定表型方差在短期内按比例减少的幅度。',
    aliases: ['\\kappa', 'Kappa', 'Average Variance Reduction Factor'],
    reviewNotes: 'Context calibration from Formulas 16.12a-b: kappa is the mean of the sex-specific factors kappa_f and kappa_m and appears in the multiplier 1-kappa for post-selection variance.',
    confidence: 0.97,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter23::formula_23.6b::defined::\\Theta_{xy}', chapter6RuleCalibration({
    conceptName: 'Coancestry Coefficient Between Inbred Relatives',
    definition: 'The coancestry coefficient between relatives x and y, expressed as a weighted combination of their condensed identity coefficients.',
    definitionZh: '近交亲属 x 与 y 之间的共祖系数，由相应的凝聚同一性系数加权组合得到。',
    aliases: ['\\Theta_{xy}', 'Theta_xy', 'Coancestry Coefficient'],
    reviewNotes: 'Context calibration from Formula 23.6b in the covariance-between-inbred-relatives subsection: Theta_xy is the coancestry term assembled from condensed identity coefficients.',
    confidence: 0.97,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter24::formula_24.7d::defined::\\tilde{C}_{ij}', chapter6RuleCalibration({
    conceptName: 'Equilibrium Linkage Disequilibrium Covariance',
    definition: 'The equilibrium covariance between allelic effects at loci i and j generated by selection and opposed by recombination in the linked Bulmer-effect model.',
    definitionZh: '连锁 Bulmer 效应模型中，由选择产生并受重组抵消的位点 i 与 j 等位基因效应之间的平衡态协方差。',
    aliases: ['\\tilde{C}_{ij}', 'C_tilde_ij', 'Equilibrium Linkage Disequilibrium Covariance'],
    reviewNotes: 'Context calibration from Formula 24.7d and its preceding sentence, which explicitly derives the equilibrium covariance after introducing equilibrium values and recombination distance r_ij.',
    confidence: 0.97,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter9::formula_9.10c::used::\\operatorname{med}', chapter6RuleCalibration({
    conceptName: 'Median Operator',
    conceptType: 'operator_or_function',
    definition: 'The operator that returns the median, or 50th percentile, of the referenced distribution.',
    definitionZh: '返回相应分布中位数（第 50 百分位数）的运算符。',
    aliases: ['\\operatorname{med}', 'med', 'Median Operator'],
    reviewNotes: 'Context review from Formula 9.10c and its preceding sentence: med replaces distribution means with their medians when estimating the inflation factor.',
    confidence: 0.98,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter9::formula_9.12::used::\\mathcal{F}^{-1}', chapter6RuleCalibration({
    conceptName: 'Inverse Population Kinship Matrix',
    conceptType: 'math_concept',
    definition: 'The inverse of the population kinship matrix inferred from neutral-locus branch lengths and used to weight the FLK quadratic form.',
    definitionZh: '由中性位点分支长度估计的群体亲缘矩阵之逆，用于对 FLK 二次型进行加权。',
    aliases: ['\\mathcal{F}^{-1}', 'F inverse', 'Inverse Population Kinship Matrix'],
    reviewNotes: 'Context review from Example 9.5 and Formula 9.12: F is the population kinship matrix constructed from the sampled-population phylogeny, so F^{-1} is its inverse weighting matrix.',
    confidence: 0.98,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter21::formula_21.53a::used::\\mathcal{R}_{1}', chapter6RuleCalibration({
    conceptName: 'First Parental Relationship Path',
    conceptType: 'domain_concept',
    definition: 'The first of the two parental relationship paths connecting a selected parent or its index value to the offspring phenotype.',
    definitionZh: '把被选择亲本或其指数值与后代表型连接起来的两条亲本关系路径中的第一条。',
    aliases: ['\\mathcal{R}_{1}', 'R_1', 'First Parental Relationship Path'],
    reviewNotes: 'Context review from the chapter 21 family-selection derivation: R_1 and R_2 denote the corresponding parents of offspring y, and conditioning on R_1 isolates the single-parent covariance path.',
    confidence: 0.97,
    flags: ['source_calibrated', 'dependency_anchor'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter25::formula_25.14::used::\\operatorname{freq}^{\\prime\\prime}', chapter6RuleCalibration({
    conceptName: 'Post-Selection Genotype Frequency',
    conceptType: 'quantity_concept',
    definition: 'The genotype-frequency function after the second selection stage; in Formula 25.14 its Bb value is twice the updated lethal-allele frequency.',
    definitionZh: '第二轮选择后的基因型频率函数；在公式 25.14 中，其 Bb 取值是更新后致死等位基因频率的两倍。',
    aliases: ['\\operatorname{freq}^{\\prime\\prime}', 'freq double prime', 'Post-Selection Genotype Frequency'],
    reviewNotes: 'Context review from Formula 25.14: freq double-prime is applied to genotype Bb after selection and determines p double-prime through one-half of that genotype frequency.',
    confidence: 0.96,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter29::formula_29.36b::used::\\operatorname{logit}', chapter6RuleCalibration({
    conceptName: 'Logit Function',
    conceptType: 'operator_or_function',
    definition: 'The log-odds transformation ln[p(z)/(1-p(z))] used as the linear predictor scale in logistic regression.',
    definitionZh: '逻辑回归中作为线性预测尺度的对数优势变换 ln[p(z)/(1-p(z))]。',
    aliases: ['\\operatorname{logit}', 'logit', 'Logit Function'],
    reviewNotes: 'Context review from Formula 29.36b, which explicitly defines logit[p(z)] as the log odds and equates it to the univariate or multivariate linear predictor.',
    confidence: 0.99,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter30::formula_30.40b::used::\\mathsf{female}', chapter6RuleCalibration({
    conceptName: 'Female-Offspring Fitness',
    conceptType: 'domain_concept',
    definition: 'The early-survival fitness component evaluated specifically for female offspring, including maternal-trait effects and their costs.',
    definitionZh: '专门针对雌性后代评估的早期存活适合度分量，其中包含母体性状效应及其代价。',
    aliases: ['\\mathsf{female}', 'female', 'Female-Offspring Fitness'],
    reviewNotes: 'Context review from Formula 30.40b and the preceding paragraph: the bracketed female label selects the female-offspring fitness component, where a sex-limited maternal trait can impose a cost.',
    confidence: 0.97,
    flags: ['source_calibrated'],
    reviewedBy: 'contextual_final_review',
  })],
  ['chapter2::formula_2.11a::defined::\\bar{t}_{a}', chapter6RuleCalibration({
    conceptName: 'Mean Allele Absorption Time',
    definition: 'The mean time until an allele starting at frequency p0 is either lost or fixed in the population.',
    aliases: ['\\bar{t}_{a}', 't_a', 'Mean Allele Absorption Time'],
    reviewNotes: 'Rule calibration from Formula 2.11a local text: t_a is the allele absorption time, not a generic mean time.',
    confidence: 0.94,
  })],
  ['chapter2::formula_2.11d::defined::\\overline{t}_{a}', chapter6RuleCalibration({
    conceptName: 'Mean Allele Absorption Time',
    definition: 'The fixation-probability-weighted mean time until the neutral allele is either fixed or lost.',
    aliases: ['\\overline{t}_{a}', 't_a', 'Mean Allele Absorption Time'],
    reviewNotes: 'Rule calibration from Formula 2.11d: t_a combines conditional fixation and loss times into the absorption time.',
    confidence: 0.94,
  })],
  ['chapter2::formula_2.38::defined::\\bar{t}_{c}', chapter6RuleCalibration({
    conceptName: 'Mean Pairwise Coalescence Time',
    definition: 'The expected coalescence time for two randomly sampled genes.',
    aliases: ['\\bar{t}_{c}', 't_c', 'Mean Pairwise Coalescence Time'],
    reviewNotes: 'Rule calibration from Formula 2.38: t_c is the pairwise coalescence time.',
    confidence: 0.94,
  })],
  ['chapter2::formula_2.40::defined::\\bar{t}_{n}', chapter6RuleCalibration({
    conceptName: 'Mean Lineage-Merging Time',
    definition: 'The expected time for n random lineages to merge into n-1 lineages in the coalescent process.',
    aliases: ['\\bar{t}_{n}', 't_n', 'Mean Lineage-Merging Time'],
    reviewNotes: 'Rule calibration from Formula 2.40: t_n is the expected waiting time to the next lineage merger.',
    confidence: 0.94,
  })],
  ['chapter2::formula_2.45a::defined::\\bar{t}_{0}', chapter6RuleCalibration({
    conceptName: 'Mean Within-Deme Coalescence Time',
    definition: 'The mean coalescence time between random gene pairs sampled within demes under the island migration model.',
    aliases: ['\\bar{t}_{0}', 't_0', 'Mean Within-Deme Coalescence Time'],
    reviewNotes: 'Rule calibration from Formula 2.45a: t_0 is the within-deme coalescence time, equal to 2Nd generations.',
    confidence: 0.94,
  })],
  ['chapter7::formula_7.46::defined::\\bar{t}_{e}', chapter6RuleCalibration({
    conceptName: 'Mean Establishment Time',
    definition: 'The mean waiting time to establish the novel ab type through the two sequential mutational steps.',
    aliases: ['\\bar{t}_{e}', 't_e', 'Mean Establishment Time'],
    reviewNotes: 'Rule calibration from Formula 7.46: t_e is the establishment time for the novel haplotype.',
    confidence: 0.94,
  })],
  ['chapter7::formula_7.51::defined::\\bar{t}_{e}', chapter6RuleCalibration({
    conceptName: 'Mean Establishment Time',
    definition: 'The approximate mean establishment time when the intermediate mutation is effectively neutral.',
    aliases: ['\\bar{t}_{e}', 't_e', 'Mean Establishment Time'],
    reviewNotes: 'Rule calibration from Formula 7.51: t_e remains the establishment time under the effectively neutral intermediate case.',
    confidence: 0.94,
  })],
];

export const CONCEPT_CALIBRATIONS = new Map([
  ...chapter6ResponseCalibrations,
  ...chapter6PriceFrameCalibrations,
  ...chapter21FamilyResponseCalibrations,
  ...releaseQualityCalibrations,
  ['chapter10::formula_10.3a::defined::\\widehat{E}[S_{i}^{A}]', {
    concept_name: 'Estimated Expected Segregating Sites',
    concept_type: 'quantity_concept',
    definition: 'The fitted HKA-model expectation for the number of segregating sites at locus i in the sample from species A.',
    aliases: ['\\widehat{E}[S_{i}^{A}]', 'Expected Segregating Sites', 'Estimated Expected Segregating Sites'],
    review_status: 'edited',
    review_flags: ['source_calibrated'],
    reviewed_by: 'conservative_final_review',
    review_notes: 'Source calibration from Formula 10.3a: the left-hand side is the fitted expectation of segregating sites for species A under the HKA model.',
    confidence: 0.96,
    semantic_concept_id: 'canonical_estimated_expected_segregating_sites',
  }],
  ['chapter10::formula_10.12a::defined::E[D_{s}]', {
    concept_name: 'Expected Silent-Site Divergence',
    concept_type: 'quantity_concept',
    definition: 'The expected silent-site divergence between the two sampled species under the neutral divergence component of the model.',
    definition_zh: '模型中两个抽样物种之间沉默位点分歧度的期望值，对应中性分歧部分。',
    aliases: ['E[D_{s}]', 'Expected Silent-Site Divergence', 'Expected Synonymous Divergence'],
    review_status: 'edited',
    review_flags: ['source_calibrated'],
    reviewed_by: 'conservative_final_review',
    review_notes: 'Source calibration from Formula 10.12a and its preceding sentence, which introduces expected DPRS entries for the two sampled species.',
    confidence: 0.96,
    semantic_concept_id: 'canonical_expected_silent_site_divergence',
  }],
  ['chapter6::formula_6.8::used::l', {
    concept_name: 'Array Alignment Marker',
    concept_type: 'math_concept',
    definition: 'A LaTeX array-column marker from the piecewise display, not a biological or mathematical concept in the formula.',
    aliases: ['l', 'array l', 'Array Alignment Marker'],
    review_status: 'rejected',
    review_flags: ['formula_or_symbol_artifact', 'llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: Formula 6.8 uses {l} as the LaTeX array alignment specifier, so it must not appear as a concept node.',
    confidence: 0.99,
  }],
  ['chapter6::formula_6.9a::used::e_{i}', {
    concept_name: 'Offspring Trait Regression Residual',
    concept_type: 'quantity_concept',
    definition: 'The residual deviation in the mean offspring trait value for midparent class i after the offspring trait is regressed on the midparent trait.',
    aliases: ['e_{i}', 'e_i', 'Offspring Trait Regression Residual', 'Midparent-Offspring Residual'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.9a and DeepSeek retry: e_i is the residual in the midparent-offspring regression, not a raw symbol concept.',
    confidence: 0.91,
  }],
  ['chapter6::formula_6.16c::defined::h^{2}', {
    concept_name: 'Narrow-Sense Heritability',
    concept_type: 'quantity_concept',
    definition: 'The proportion of trait variance attributed to additive genetic variance, here evaluated for the one-locus dominance example.',
    aliases: ['h^{2}', 'h^2', 'Narrow-Sense Heritability', 'Heritability'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: Formula 6.16c defines h^2 as additive genetic variance divided by total genetic variance in the breeder-equation example.',
    confidence: 0.95,
  }],
  ['chapter6::formula_6.17b::defined::R_W', {
    concept_name: 'Fitness Response',
    concept_type: 'quantity_concept',
    definition: 'The response to selection in absolute fitness, equal here to the additive genetic variance in fitness divided by mean fitness.',
    aliases: ['R_W', 'Fitness Response', 'Response in Fitness'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.17b: R_W is the Fisher-style response in absolute fitness, not a raw symbol node.',
    confidence: 0.95,
  }],
  ['chapter6::formula_6.20b::defined::R_{A_{W}}', {
    concept_name: 'Fitness Breeding-Value Response',
    concept_type: 'quantity_concept',
    definition: 'The between-generation change in the mean breeding value for fitness, decomposed with the Price equation into additive genetic variance and transmission terms.',
    aliases: ['R_{A_{W}}', 'R_AW', 'Fitness Breeding-Value Response', 'Mean Fitness Breeding-Value Change'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.20b local text: R_AW is the response in mean breeding value for fitness.',
    confidence: 0.94,
  }],
  ['chapter6::formula_6.20b::used::\\epsilon_{i}', {
    concept_name: 'Absolute Fitness Residual',
    concept_type: 'quantity_concept',
    definition: 'The residual component of absolute fitness after separating the additive breeding value for fitness in the decomposition W_i = A_i + epsilon_i.',
    aliases: ['\\epsilon_{i}', 'epsilon_i', 'Absolute Fitness Residual', 'Fitness Breeding-Value Residual'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.20b: epsilon_i is the non-additive residual in absolute fitness, uncorrelated with A_i by construction.',
    confidence: 0.92,
  }],
  ['chapter6::formula_6.24c::defined::\\beta_{A_{z}|A_{w}}', {
    concept_name: 'Trait-on-Fitness Breeding-Value Regression',
    concept_type: 'quantity_concept',
    definition: 'The regression coefficient of trait breeding value A_z on fitness breeding value A_w, equal to their covariance divided by the variance of A_w.',
    aliases: ['\\beta_{A_{z}|A_{w}}', 'beta_Az_given_Aw', 'Trait-on-Fitness Breeding-Value Regression'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.24c: beta_Az|Aw converts fitness breeding-value change into trait breeding-value response.',
    confidence: 0.94,
  }],
  ['chapter6::formula_6.19::used::O', {
    concept_name: 'Big-O Remainder',
    concept_type: 'math_concept',
    definition: 'The asymptotic remainder term collecting third-order and higher terms in the weak-selection approximation.',
    aliases: ['O', 'O(s^3)', 'Big-O Remainder'],
    review_status: 'rejected',
    review_flags: ['formula_or_symbol_artifact', 'llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: the O(s^3) term records approximation order and should not become a public concept node.',
    confidence: 0.97,
  }],
  ['chapter6::formula_6.27::used::O', {
    concept_name: 'Big-O Remainder',
    concept_type: 'math_concept',
    definition: 'The asymptotic remainder term collecting second-order and higher terms in the weak-selection approximation.',
    aliases: ['O', 'O(s^2)', 'Big-O Remainder'],
    review_status: 'rejected',
    review_flags: ['formula_or_symbol_artifact', 'llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: the O(s^2) term records approximation order and should not become a public concept node.',
    confidence: 0.97,
  }],
  ['chapter6::formula_6.29::used::e_{w}', {
    concept_name: 'Fitness Breeding-Value Residual',
    concept_type: 'quantity_concept',
    definition: 'The residual component of relative fitness after separating out the fitness breeding value A_w in Robertson and Price decompositions.',
    aliases: ['e_{w}', 'e_w', 'Fitness Breeding-Value Residual', 'Fitness Residual'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.29 and nearby formulas: e_w is the residual in the decomposition w = A_w + e_w.',
    confidence: 0.93,
  }],
  ['chapter6::formula_6.31a::used::e_{\\overline{{z}}}', {
    concept_name: 'Mean Offspring Trait Residual',
    concept_type: 'quantity_concept',
    definition: 'The residual of mean offspring trait value after removing the component predicted by the parent trait z in the partial-covariance decomposition.',
    aliases: ['e_{\\overline{{z}}}', 'e_overline_z', 'Mean Offspring Trait Residual', 'Offspring Trait Residual'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.31a: e_overline_z is paired with e_w to express the partial covariance sigma(w, overline z || z).',
    confidence: 0.91,
  }],
  ['chapter6::formula_6.32::defined::R_z', {
    concept_name: 'Trait Response',
    concept_type: 'quantity_concept',
    definition: 'The response to selection in the focal trait z, combining the breeder-equation term with residual partial covariance and transmission bias.',
    aliases: ['R_z', 'Trait Response', 'Response in Trait z'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.32: R_z is the Price-frame trait response, not a raw symbol node.',
    confidence: 0.95,
  }],
  ['chapter6::formula_6.33c::used::\\mu_{x}', {
    concept_name: 'Regression Variable Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of the variable being residualized with respect to parent trait z in the partial-covariance regression expression.',
    aliases: ['\\mu_{x}', 'mu_x', 'Regression Variable Mean', 'Mean of Residualized Variable'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.33c: mu_x centers the variable x before forming the regression residual e_x.',
    confidence: 0.9,
  }],
  ['chapter6::formula_6.38::used::\\overline{{\\delta}}_{i}', {
    concept_name: 'Mean Transmission Deviation',
    concept_type: 'quantity_concept',
    definition: 'The expected mean descendant change for class i, decomposed into average-effect change and the difference between adjusted offspring and ancestor trait values.',
    aliases: ['\\overline{{\\delta}}_{i}', 'overline_delta_i', 'Mean Transmission Deviation', 'Mean Descendant Change'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula 6.38: overline delta_i is the Price transmission term being decomposed, not a spelled-out symbol artifact.',
    confidence: 0.91,
  }],
  ['appendix1::formula_A1.52::defined::m', {
    concept_name: 'Ornstein-Uhlenbeck Drift Function',
    concept_type: 'operator_or_function',
    definition: 'The deterministic drift function in the Ornstein-Uhlenbeck process, representing a linear restoring force toward the origin.',
    aliases: ['m', 'm(x)', 'Ornstein-Uhlenbeck Drift Function', 'Linear Restoring Drift'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration from Formula A1.52 metadata and local text: m(x) = -ax is the OU drift term, not a mean.',
    confidence: 0.94,
  }],
  ['appendix2::formula_A2.56::defined::\\mu_{x}', {
    concept_name: 'Distribution Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of a gamma distribution, parameterized by shape alpha and rate beta or equivalently by scale lambda.',
    aliases: ['\\mu_{x}', 'mu_x', 'Distribution Mean', 'Gamma Distribution Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    replace_aliases: true,
    review_notes: 'LLM repair accepted after normalization: Formula A2.56 gives the mean of the gamma distribution.',
    confidence: 0.9,
  }],
  ['appendix2::formula_A2.66::defined::\\mu_{x}', {
    concept_name: 'Distribution Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of an inverse chi-square distribution, expressed in terms of its degrees of freedom.',
    aliases: ['\\mu_{x}', 'mu_x', 'Distribution Mean', 'Inverse Chi-Square Distribution Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    replace_aliases: true,
    review_notes: 'LLM repair accepted after normalization: Formula A2.66 gives the mean of the inverse chi-square distribution.',
    confidence: 0.9,
  }],
  ['chapter13::formula_13.10a::used::\\mu_{y}', {
    concept_name: 'Offspring Trait Mean',
    concept_type: 'quantity_concept',
    definition: 'The population mean of the offspring trait y used as the centering value in the parent-offspring regression expression.',
    aliases: ['\\mu_{y}', 'mu_y', 'Offspring Trait Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    replace_aliases: true,
    review_notes: 'Rule calibration from Formula 13.10a: y_o is the offspring trait, so mu_y is its population mean.',
    confidence: 0.92,
  }],
  ['chapter15::formula_15.34a::defined::m', {
    concept_name: 'Maternal Effect Coefficient',
    concept_type: 'quantity_concept',
    definition: 'The parameter controlling how maternal-effect contribution is diluted or retained in Falconer-style selection-response dynamics.',
    aliases: ['m', 'Maternal Effect Coefficient', 'Falconer Dilution Parameter'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    review_notes: 'LLM repair accepted with local subsection evidence: Formula 15.34a constrains m in Falconer’s dilution model.',
    confidence: 0.9,
  }],
  ['chapter24::formula_24.25b::defined::f', {
    concept_name: 'Allele-Frequency Moment Function',
    concept_type: 'operator_or_function',
    definition: 'A function of allele frequencies, such as a moment of the allelic distribution, whose short-term change is approximated by a Taylor series.',
    aliases: ['f', 'Allele-Frequency Moment Function'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    review_notes: 'LLM repair accepted after normalization: local text defines f as a function of allele frequencies, such as an allelic-distribution moment.',
    confidence: 0.92,
  }],
  ['chapter29::formula_29.18a::defined::\\mu', {
    concept_name: 'Phenotypic Trait Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of the phenotypic trait z used to center higher-order phenotypic moments in the quadratic-selection expression.',
    aliases: ['\\mu', 'mu', 'Phenotypic Trait Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    replace_aliases: true,
    review_notes: 'LLM repair accepted after normalization: Formula 29.18a uses mu to center phenotypic trait z.',
    confidence: 0.9,
  }],
  ['chapter29::formula_29.40b::defined::\\mu_{y}', {
    concept_name: 'Negative-Binomial Distribution Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of a negative-binomial random variable y under the generalized-linear-model fitness-component example.',
    aliases: ['\\mu_{y}', 'mu_y', 'Negative-Binomial Distribution Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    replace_aliases: true,
    review_notes: 'Rule calibration from Formula 29.40b: the local text states that y follows a negative-binomial distribution and the formula gives its mean and variance.',
    confidence: 0.94,
  }],
  ['appendix2::formula_A2.63::defined::\\mu_{x}', {
    concept_name: 'Distribution Mean',
    concept_type: 'quantity_concept',
    definition: 'The mean of the inverse-gamma distribution, finite only when the shape parameter is large enough.',
    aliases: ['\\mu_{x}', 'mu_x', 'Distribution Mean', 'Inverse-Gamma Distribution Mean'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    replace_aliases: true,
    review_notes: 'Rule calibration: the formula gives the mean of the local probability distribution; use a stable symbol-level name across this distribution subsection.',
    confidence: 0.92,
  }],
  ['chapter8::formula_8.3b::defined::f_{s}', {
    concept_name: 'Hitchhiking Reduction Factor',
    concept_type: 'quantity_concept',
    definition: 'The sweep-linked reduction factor describing how recombination and selection scale the linked neutral allele-frequency change during hitchhiking.',
    aliases: ['f_{s}', 'f_s', 'Hitchhiking Reduction Factor'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: Equations 8.3b-d use f_s as the hitchhiking scaling factor, not separate unrelated concepts.',
    confidence: 0.9,
  }],
  ['chapter8::formula_8.3d::defined::f_{s}', {
    concept_name: 'Hitchhiking Reduction Factor',
    concept_type: 'quantity_concept',
    definition: 'The sweep-linked reduction factor approximated under the Maynard Smith-Haigh hitchhiking expression.',
    aliases: ['f_{s}', 'f_s', 'Hitchhiking Reduction Factor'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: keep the approximation of f_s aligned with its defining hitchhiking factor.',
    confidence: 0.9,
  }],
  ['chapter8::formula_8.3f::defined::f_{s}', {
    concept_name: 'Hitchhiking Reduction Factor',
    concept_type: 'quantity_concept',
    definition: 'The sweep-linked reduction factor under dominance-adjusted selective hitchhiking.',
    aliases: ['f_{s}', 'f_s', 'Hitchhiking Reduction Factor'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: local text treats this as the same f_s approximation under modified dominance assumptions.',
    confidence: 0.88,
  }],
  ['chapter8::formula_8.3g::defined::f_{s}', {
    concept_name: 'Hitchhiking Reduction Factor',
    concept_type: 'quantity_concept',
    definition: 'The sweep-linked reduction factor evaluated for a new favorable mutation starting at frequency 1/(2N).',
    aliases: ['f_{s}', 'f_s', 'Hitchhiking Reduction Factor'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: keep f_s consistent across the selective hitchhiking approximations in Equation 8.3.',
    confidence: 0.88,
  }],
  ['chapter9::formula_9.19a::defined::x', {
    concept_name: 'Allele Frequency',
    concept_type: 'quantity_concept',
    definition: 'The allele frequency modeled through a normal approximation under drift.',
    aliases: ['x', 'Allele Frequency'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: local text states x is the expected frequency of an allele at generation t.',
    confidence: 0.9,
  }],
  ['chapter9::formula_9.19b::defined::x', {
    concept_name: 'Allele Frequency',
    concept_type: 'quantity_concept',
    definition: 'The allele frequency in the candidate population under the pure-drift comparison model.',
    aliases: ['x', 'Allele Frequency', 'Candidate Allele Frequency'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: preserve one symbol-level concept name for x in the CLRT-GOF subsection.',
    confidence: 0.9,
  }],
  ['chapter9::formula_9.20::defined::x', {
    concept_name: 'Allele Frequency',
    concept_type: 'quantity_concept',
    definition: 'The allele frequency under the selective-sweep mixture model used by the CLRT-GOF test.',
    aliases: ['x', 'Allele Frequency'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: formula 9.20 continues the same local allele-frequency variable x under the sweep alternative.',
    confidence: 0.9,
  }],
  ['chapter12::formula_12.20d::defined::h_{m}^{2}', {
    concept_name: 'Mutational Heritability',
    concept_type: 'quantity_concept',
    definition: 'The mutational heritability bounded by the Brownian-motion divergence test.',
    aliases: ['h_{m}^{2}', 'h_m^2', 'Mutational Heritability'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: the following test equations interpret h_m^2 as mutational heritability.',
    confidence: 0.9,
  }],
  ['chapter12::formula_12.20e::defined::h_{m}^{2}', {
    concept_name: 'Mutational Heritability',
    concept_type: 'quantity_concept',
    definition: 'The mutational heritability interval implied by the Brownian-motion divergence test.',
    aliases: ['h_{m}^{2}', 'h_m^2', 'Mutational Heritability'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: keep h_m^2 aligned with the mutational-heritability interpretation used in the rejection conditions.',
    confidence: 0.9,
  }],
  ['chapter15::formula_15.27a::defined::m', {
    concept_name: 'Maternal Effect Coefficient',
    concept_type: 'quantity_concept',
    definition: 'The maternal-effect coefficient whose sign and magnitude determine whether the short-term response can reverse.',
    aliases: ['m', 'Maternal Effect Coefficient'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: the Falconer dilution subsection uses m for the maternal-effect coefficient.',
    confidence: 0.9,
  }],
  ['chapter15::formula_15.27b::defined::m', {
    concept_name: 'Maternal Effect Coefficient',
    concept_type: 'quantity_concept',
    definition: 'The maternal-effect coefficient constrained by the female-selection reversed-response condition.',
    aliases: ['m', 'Maternal Effect Coefficient'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: align m with the local maternal-effect coefficient instead of a generic mean.',
    confidence: 0.9,
  }],
  ['chapter15::formula_15.34b::defined::m', {
    concept_name: 'Maternal Effect Coefficient',
    concept_type: 'quantity_concept',
    definition: 'The maternal-effect coefficient threshold above which response continues after selection is relaxed.',
    aliases: ['m', 'Maternal Effect Coefficient'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: local text explicitly refers to maternal effects when introducing this bound on m.',
    confidence: 0.9,
  }],
  ['chapter25::formula_25.1a::defined::m', {
    concept_name: 'Mean Genotypic Value',
    concept_type: 'quantity_concept',
    definition: 'The mean genotypic value contributed by a single locus as a function of allele frequency.',
    aliases: ['m', 'm(p)', 'Mean Genotypic Value'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: m(p) is the single-locus mean contribution function in Equation 25.1.',
    confidence: 0.92,
  }],
  ['chapter25::formula_25.1b::defined::m', {
    concept_name: 'Mean Genotypic Value',
    concept_type: 'quantity_concept',
    definition: 'The change in mean genotypic value from the starting allele frequency to fixation.',
    aliases: ['m', 'm(p)', 'Mean Genotypic Value'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: keep differences of m(p) under the same mean-genotypic-value concept.',
    confidence: 0.9,
  }],
  ['chapter25::formula_25.1d::defined::m', {
    concept_name: 'Mean Genotypic Value',
    concept_type: 'quantity_concept',
    definition: 'The change in mean genotypic value between the estimated and starting allele frequencies.',
    aliases: ['m', 'm(p)', 'Mean Genotypic Value'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: m remains the same mean-genotypic-value function when evaluated at different allele frequencies.',
    confidence: 0.9,
  }],
  ['chapter25::formula_25.1e::defined::m', {
    concept_name: 'Mean Genotypic Value',
    concept_type: 'quantity_concept',
    definition: 'The fraction of the total mean genotypic contribution reached at allele frequency p_beta.',
    aliases: ['m', 'm(p)', 'Mean Genotypic Value'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: 'Rule calibration: the expression still compares evaluations of the same m(p) function.',
    confidence: 0.9,
  }],
  ['chapter4::formula_4.4b::defined::b_{n}', {
    concept_name: 'Reciprocal-Squares Harmonic Sum',
    concept_type: 'quantity_concept',
    definition: 'The finite sum of reciprocal squares over sample indices, used as a correction term in neutral segregating-sites calculations.',
    aliases: ['b_{n}', 'b_n', 'Reciprocal-Squares Harmonic Sum'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_llm_fix',
    review_notes: 'LLM repair accepted after removing formula text: Formula 4.4b defines b_n as a reciprocal-square sum for segregating-sites statistics.',
    confidence: 0.92,
  }],
  ['chapter8::formula_8.3g::defined::f_{s}', {
    concept_name: 'Hitchhiking Event Strength',
    concept_type: 'quantity_concept',
    definition: 'The critical measure of selective-sweep strength, giving the fraction of initial marker association that persists when the selected allele fixes.',
    aliases: ['f_{s}', 'f_s', 'Hitchhiking Event Strength', 'Sweep Strength'],
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    replace_aliases: true,
    review_notes: 'Rule calibration from Chapter 8 local definition: Formula 8.1d names f_s as the critical measure of hitchhiking-event strength, and Formula 8.3g is a later approximation for the same quantity.',
    confidence: 0.95,
  }],
  ['chapter2::formula_2.42::defined::F_{ST}', {
    concept_name: 'Fixation Index',
    concept_type: 'quantity_concept',
    definition: 'A standardized measure of population differentiation among subpopulations, expressed as the among-population allele-frequency variance relative to total expected heterozygosity.',
    definition_zh: '衡量亚群体间等位基因频率分化程度的标准化指标，用群体间频率方差相对于总体期望杂合度来表示。',
    aliases: ['F_{ST}', 'FST', 'Fixation Index', 'Wright Fixation Index'],
    replace_aliases: true,
    replace_review_notes: true,
    confidence: 0.96,
    review_notes: 'Rule calibration: F_ST is Wright’s fixation index, not a parsed phrase from metapopulation text.',
  }],
  ['chapter2::formula_2.42::used::\\sigma^{2}(p)', {
    concept_name: 'Among-Deme Allele-Frequency Variance',
    concept_type: 'quantity_concept',
    definition: 'The variance in allele frequency among demes, used as the among-population variance component in FST.',
    definition_zh: '亚群体之间等位基因频率的方差，是 FST 中表示群体间分化的方差组成部分。',
    aliases: ['\\sigma^{2}(p)', 'sigma^2(p)', 'among-deme allele-frequency variance'],
    replace_aliases: true,
    replace_review_notes: true,
    confidence: 0.94,
    review_notes: 'Rule calibration: Formula 2.42 uses sigma^2(p) as the among-deme allele-frequency variance in the FST numerator, not a parsed phrase from the surrounding text.',
  }],
  ['chapter19::formula_19.2a::defined::\\mathbf{V}', {
    concept_name: 'Observation Covariance Matrix',
    concept_type: 'quantity_concept',
    definition: 'The covariance matrix of the observation vector in the mixed model, combining additive genetic and residual variance components.',
    aliases: ['\\mathbf{V}', 'V', 'Observation Covariance Matrix', 'Covariance Matrix'],
    replace_aliases: true,
    replace_review_notes: true,
    confidence: 0.95,
    review_notes: 'Rule calibration: Formula 19.2a defines V = Cov(y) for the mixed-model observation vector.',
  }],
  ['chapter19::formula_19.3d::defined::\\mathbf{M}', {
    concept_name: 'Projection Matrix',
    concept_type: 'math_concept',
    definition: 'The projection matrix used to remove the fixed-effect design space in Henderson-style mixed-model calculations.',
    aliases: ['\\mathbf{M}', 'M', 'Projection Matrix'],
    replace_aliases: true,
    replace_review_notes: true,
    confidence: 0.94,
    review_notes: 'Rule calibration: Formula 19.3d defines the projection matrix M = I - X(X^T X)^-1 X^T.',
  }],
  ['chapter8::formula_8.8b::defined::\\frac{H_{h}}{H_{0}}', {
    concept_name: 'Relative Sweep-Linked Heterozygosity',
    concept_type: 'quantity_concept',
    definition: 'The heterozygosity remaining after a sweep, expressed relative to the baseline heterozygosity H0.',
    definition_zh: '选择扫荡后保留下来的杂合度相对基准杂合度的比例，用来直接读出遗传多样性还剩多少。',
    aliases: ['\\frac{H_{h}}{H_{0}}', 'H_h/H_0', 'Relative Sweep-Linked Heterozygosity'],
    review_notes: 'Curated from Formula 8.8b: H_h/H_0 is approximated as 1 - p(0)^(2c/s).',
  }],
  ['chapter8::formula_8.8e::defined::\\eta', {
    concept_name: 'Recessive Sweep Recombination Scale',
    concept_type: 'quantity_concept',
    definition: 'A dimensionless recombination scale for a fully recessive sweep, eta = c sqrt(4Ne/s).',
    definition_zh: '完全隐性选择扫荡中的重组尺度参数，η = c√(4Ne/s)，用来衡量中性位点通过重组逃离扫荡影响的机会。',
    aliases: ['\\eta', 'eta', 'Recessive Sweep Recombination Scale'],
    review_notes: 'Curated from Formula 8.8e context: Ewing et al. show H_h/H_0 ≃ eta/(1+eta) where eta=c sqrt(4Ne/s).',
  }],
  ['chapter8::formula_8.23::defined::\\chi', {
    concept_name: 'Characteristic Dispersal Length',
    concept_type: 'quantity_concept',
    definition: 'The characteristic dispersal length in a geographically structured sweep model.',
    definition_zh: '地理结构软扫荡模型中的特征扩散长度，用来刻画有利突变扩散时影响范围的空间尺度。',
    aliases: ['\\chi', 'chi', 'Characteristic Dispersal Length'],
    review_notes: 'Curated from Formula 8.23 context: Ralph and Coop identify chi as the key characteristic dispersal length.',
  }],
  ['chapter30::formula_30.33c::defined::\\boldsymbol{\\eta}', {
    concept_name: 'Extended Selection Gradient Vector',
    concept_type: 'quantity_concept',
    definition: "Morrissey's extended selection gradient vector, computed from the total-effect matrix and path-analysis selection gradients.",
    definition_zh: 'Morrissey 路径分析中的扩展选择梯度向量，把直接路径系数通过总效应矩阵转换为包含间接路径的选择梯度。',
    aliases: ['\\boldsymbol{\\eta}', '\\eta', 'eta', 'Extended Selection Gradient Vector'],
    review_notes: 'Curated from Formula 30.33c subsection title and equation eta = Phi beta_pa.',
  }],
  ['chapter30::formula_30.33c::used::\\Phi', {
    concept_name: 'Total-Effect Matrix',
    concept_type: 'math_concept',
    definition: 'A matrix that converts direct path-analysis coefficients into total effects, including indirect pathways.',
    definition_zh: '总效应矩阵，把直接路径系数转换成包含间接路径在内的总效应。',
    aliases: ['\\Phi', 'Phi', 'Total-Effect Matrix'],
    review_notes: 'Curated from Formula 30.33c: eta = Phi beta_pa.',
  }],
  ['chapter30::formula_30.33c::used::\\beta', {
    concept_name: 'Path-Analysis Selection Gradient Vector',
    concept_type: 'quantity_concept',
    definition: 'A vector of direct selection gradients estimated in the path-analysis model.',
    definition_zh: '路径分析模型中的直接选择梯度向量，表示各条直接路径上的选择效应。',
    aliases: ['\\beta_{pa}', '\\beta', 'Path-Analysis Selection Gradient Vector'],
    review_notes: 'Curated from Formula 30.33c: beta_pa is transformed by Phi.',
  }],
  ['chapter18::formula_18.23a::defined::\\overline{z}_{s,t}', {
    concept_name: 'Selected Population Mean Trait Value',
    concept_type: 'quantity_concept',
    definition: 'The observed mean trait value for the selected population at time t.',
    definition_zh: '第 t 个时间点中，选择组群体的观测平均性状值。',
    aliases: ['\\overline{z}_{s,t}', 'selected population mean', 'Selected Population Mean Trait Value'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population means are decomposed in Equations 18.23a-b.',
  }],
  ['chapter18::formula_18.23a::used::s', {
    concept_name: 'Selected Population',
    concept_type: 'domain_concept',
    definition: 'The population or line subjected to selection.',
    definition_zh: '受到选择处理的群体或品系。',
    aliases: ['s', 'selected', 'Selected Population'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population.',
  }],
  ['chapter18::formula_18.23a::used::t', {
    concept_name: 'Time',
    concept_type: 'quantity_concept',
    definition: 'A quantity indexing the stage, generation, or interval of the process.',
    definition_zh: '表示过程所处阶段、世代或时间间隔的量。',
    aliases: ['t', 'Time'],
    review_notes: 'Curated for the selected population mean at time t.',
  }],
  ['chapter18::formula_18.23b::defined::\\overline{z}_{c,t}', {
    concept_name: 'Control Population Mean Trait Value',
    concept_type: 'quantity_concept',
    definition: 'The observed mean trait value for the control population at time t.',
    definition_zh: '第 t 个时间点中，对照组群体的观测平均性状值。',
    aliases: ['\\overline{z}_{c,t}', 'control population mean', 'Control Population Mean Trait Value'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population means are decomposed in Equations 18.23a-b.',
  }],
  ['chapter18::formula_18.23b::used::c', {
    concept_name: 'Control Population',
    concept_type: 'domain_concept',
    definition: 'The control population or line used as the comparison baseline.',
    definition_zh: '作为比较基线的对照组群体或对照品系。',
    aliases: ['c', 'control', 'Control Population'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population.',
  }],
  ['chapter18::formula_18.23b::used::t', {
    concept_name: 'Time',
    concept_type: 'quantity_concept',
    definition: 'A quantity indexing the stage, generation, or interval of the process.',
    definition_zh: '表示过程所处阶段、世代或时间间隔的量。',
    aliases: ['t', 'Time'],
    review_notes: 'Curated for the control population mean at time t.',
  }],
  ['chapter18::formula_18.25b::defined::R_{C}', {
    concept_name: 'Cumulative Response',
    concept_type: 'quantity_concept',
    definition: 'The cumulative response, computed as the selected population mean minus the control population mean at time t.',
    definition_zh: '第 t 个时间点中，选择组平均性状值与对照组平均性状值之差表示的累积响应。',
    aliases: ['R_{C}', 'R_C', 'cumulative response', 'Cumulative Response'],
    review_notes: 'Curated from the local text: R_C(t) is introduced in the section describing cumulative responses and differentials.',
  }],
  ['chapter18::formula_18.25b::used::c', {
    concept_name: 'Control Population',
    concept_type: 'domain_concept',
    definition: 'The control population or line used as the comparison baseline.',
    definition_zh: '作为比较基线的对照组群体或对照品系。',
    aliases: ['c', 'control', 'Control Population'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population.',
  }],
  ['chapter18::formula_18.25b::used::s', {
    concept_name: 'Selected Population',
    concept_type: 'domain_concept',
    definition: 'The population or line subjected to selection.',
    definition_zh: '受到选择处理的群体或品系。',
    aliases: ['s', 'selected', 'Selected Population'],
    review_notes: 'Curated from the local text: selected (s) and control (c) population.',
  }],
  ['chapter18::formula_18.25b::used::t', {
    concept_name: 'Time',
    concept_type: 'quantity_concept',
    definition: 'A quantity indexing the stage, generation, or interval of the process.',
    definition_zh: '表示过程所处阶段、世代或时间间隔的量。',
    aliases: ['t', 'Time'],
    review_notes: 'Curated for the cumulative response expression R_C(t).',
  }],
  ['chapter18::formula_18.25c::defined::S_{t}', {
    concept_name: 'Selection Differential',
    concept_type: 'quantity_concept',
    definition: 'The selection differential for time t.',
    definition_zh: '第 t 个时间点对应的选择差。',
    aliases: ['S_{t}', 'selection differential', 'Selection Differential'],
    review_notes: 'Curated from the local text: responses and differentials are estimated together in Equations 18.25b-d.',
  }],
  ['chapter18::formula_18.25d::defined::S_{C}', {
    concept_name: 'Cumulative Selection Differential',
    concept_type: 'quantity_concept',
    definition: 'The cumulative selection differential up to time t.',
    definition_zh: '截至第 t 个时间点累积得到的选择差。',
    aliases: ['S_{C}', 'S_C', 'cumulative selection differential', 'Cumulative Selection Differential'],
    review_notes: 'Curated from the local text: S_C(t) is the cumulative selection differential.',
  }],
  ['appendix5::formula_A5.4::defined::\\theta', {
    concept_name: 'Vector Angle',
    concept_type: 'math_concept',
    definition: 'The angle between two vectors, computed from their normalized dot product.',
    aliases: ['\\theta', 'theta', 'Vector Angle'],
    review_notes: 'Curated for public appendix coverage: the formula defines the angle between two vectors from their dot product.',
  }],
  ['appendix5::formula_A5.15::defined::\\mathbf{I}', {
    concept_name: 'Identity Matrix',
    concept_type: 'math_concept',
    definition: 'A matrix with ones on the diagonal and zeros elsewhere.',
    aliases: ['\\mathbf{I}', 'I', 'Identity Matrix'],
    review_notes: 'Curated for public appendix coverage: the identity matrix appears in the characteristic matrix expression.',
  }],
  ['appendix5::formula_A5.48::defined::\\phi', {
    concept_name: 'Multivariate Normal Density',
    concept_type: 'math_concept',
    definition: 'A probability density for a normally distributed vector, parameterized by a mean vector and covariance matrix.',
    aliases: ['\\phi', 'phi', 'Multivariate Normal Density', 'Probability Density'],
    review_notes: 'Curated for public appendix coverage: the formula gives the multivariate normal density.',
  }],
  ['appendix5::formula_A5.56::defined::\\lambda_{i}', {
    concept_name: 'Eigenvalue',
    concept_type: 'math_concept',
    definition: 'A scalar value associated with a matrix transformation or covariance structure.',
    aliases: ['\\lambda_{i}', 'lambda_i', 'Eigenvalue'],
    review_notes: 'Curated for public appendix coverage: the formula expresses variance share through covariance-matrix eigenvalues.',
  }],
  ['appendix6::formula_A6.2::defined::\\varphi', {
    concept_name: 'Multivariate Normal Density',
    concept_type: 'math_concept',
    definition: 'A probability density for a normally distributed vector, parameterized by a mean vector and covariance matrix.',
    aliases: ['\\varphi', 'varphi', 'Multivariate Normal Density', 'Probability Density'],
    review_notes: 'Curated for public appendix coverage: the formula differentiates the multivariate normal density.',
  }],
  ['appendix6::formula_A6.10::defined::\\widehat{\\boldsymbol{\\beta}}', {
    concept_name: 'Fixed-Effect Estimator Vector',
    concept_type: 'quantity_concept',
    definition: 'A vector of estimated fixed-effect coefficients used in mixed-model equations.',
    aliases: ['\\widehat{\\boldsymbol{\\beta}}', 'beta hat', 'Fixed-Effect Estimator Vector'],
    review_notes: 'Curated for public appendix coverage: the formula solves for the estimated fixed-effect coefficient vector.',
  }],
  ['appendix6::formula_A6.14::defined::g', {
    concept_name: 'Lagrangian Objective',
    concept_type: 'math_concept',
    definition: 'An augmented objective function used to optimize a function subject to a constraint.',
    aliases: ['g', 'Lagrangian Objective'],
    review_notes: 'Curated for public appendix coverage: the formula constructs the Lagrangian objective for constrained optimization.',
  }],
  ['appendix6::formula_A6.15::defined::\\lambda', {
    concept_name: 'Lagrange Multiplier',
    concept_type: 'math_concept',
    definition: 'A parameter introduced to optimize a function while enforcing a constraint.',
    aliases: ['\\lambda', 'lambda', 'Lagrange Multiplier'],
    review_notes: 'Curated for public appendix coverage: the formula uses lambda as the multiplier in the constrained-gradient condition.',
  }],
  ...buildTextbookCloseoutCalibrations(),
]);

function closeoutCalibration({
  conceptName,
  conceptType = 'quantity_concept',
  definition,
  definitionZh,
  aliases,
  reviewNotes,
  confidence = 0.92,
  canonicalConceptId,
  canonicalConceptName,
}) {
  return {
    concept_name: conceptName,
    concept_type: conceptType,
    definition,
    definition_zh: definitionZh,
    aliases,
    review_status: 'edited',
    review_flags: ['llm_validated'],
    reviewed_by: 'auto_rule_fix',
    review_notes: reviewNotes,
    confidence,
    ...(canonicalConceptId ? { canonical_concept_id: canonicalConceptId } : {}),
    ...(canonicalConceptName ? { canonical_concept_name: canonicalConceptName } : {}),
  };
}

function buildTextbookCloseoutCalibrations() {
  const entries = [];
  const addGroup = (keys, spec) => {
    for (const key of keys) {
      const symbol = key.split('::')[3] || '';
      entries.push([
        key,
        closeoutCalibration({
          ...spec,
          aliases: [...new Set([...(spec.aliases || []), symbol, spec.conceptName].filter(Boolean))],
        }),
      ]);
    }
  };

  addGroup([
    'appendix1::formula_A1.4::defined::m',
    'appendix1::formula_A1.50::defined::m',
  ], {
    conceptName: 'Infinitesimal Mean',
    definition: 'The instantaneous expected rate of change per unit time (drift coefficient) in a diffusion process.',
    definitionZh: '扩散过程中单位时间内的瞬时期望变化率（漂移系数）。',
    reviewNotes: 'Textbook calibration from Appendix 1: m(x) denotes the infinitesimal mean of a diffusion process.',
  });

  addGroup([
    'appendix1::formula_A1.36::defined::\\bar{t}',
  ], {
    conceptName: 'Mean Time to Absorption',
    definition: 'The expected time until a diffusion or Markov process reaches either absorbing boundary (fixation or loss).',
    definitionZh: '扩散或马尔可夫过程到达任一吸收边界（固定或丢失）的期望时间。',
    reviewNotes: 'Textbook calibration from Appendix 1: t-bar denotes the unconditional mean time to absorption.',
  });

  addGroup([
    'appendix1::formula_A1.41::defined::\\bar{t}',
    'appendix1::formula_A1.44::defined::\\bar{t}',
  ], {
    conceptName: 'Time to Fixation',
    definition: 'Expected mean time until absorption (fixation or loss) for a segregating allele in a finite population.',
    definitionZh: '有限群体中分离等位基因到达固定或丢失吸收边界的期望时间。',
    canonicalConceptId: 'canonical_appendix1_time_to_fixation',
    canonicalConceptName: 'Time to Fixation',
    reviewNotes: 'Textbook calibration from Appendix 1: t-bar denotes expected time to absorption/fixation.',
  });

  addGroup([
    'appendix1::formula_A1.40::defined::\\bar{t}_{F}',
    'appendix1::formula_A1.46::defined::\\bar{t}_{F}',
  ], {
    conceptName: 'Conditional Fixation Time',
    definition: 'The expected time until fixation given that the allele or state ultimately fixes.',
    definitionZh: '在等位基因或状态最终固定的条件下，到达固定所需的期望时间。',
    reviewNotes: 'Textbook calibration from Appendix 1: t-bar_F denotes conditional mean time to fixation.',
  });

  addGroup([
    'appendix1::formula_A1.39::defined::\\bar{t}_{L}',
    'appendix1::formula_A1.45::defined::\\bar{t}_{L}',
  ], {
    conceptName: 'Conditional Loss Time',
    definition: 'The expected time until loss given that the allele or state is ultimately lost.',
    definitionZh: '在等位基因或状态最终丢失的条件下，到达丢失所需的期望时间。',
    reviewNotes: 'Textbook calibration from Appendix 1: t-bar_L denotes conditional mean time to loss.',
  });

  addGroup([
    'appendix1::formula_A1.53::defined::\\mu_{t}',
    'appendix1::formula_A1.54::defined::\\mu_{t}',
    'chapter12::formula_12.22b::defined::\\mu_{t}',
    'chapter14::formula_14.6::defined::\\mu_{t}',
    'chapter18::formula_18.1b::defined::\\mu_{t}',
  ], {
    conceptName: 'Expected Process Mean',
    definition: 'The expected value of the trait or stochastic process at generation or time t.',
    definitionZh: '随机过程或群体性状均值在第 t 代（时刻 t）的期望值。',
    reviewNotes: 'Textbook calibration: mu_t denotes the time-indexed process or population mean.',
  });

  const appendix2PosteriorKeys = [
    'A2.5', 'A2.6', 'A2.9', 'A2.10', 'A2.12', 'A2.13', 'A2.29', 'A2.30', 'A2.32', 'A2.34',
    'A2.38', 'A2.39', 'A2.40', 'A2.41', 'A2.42', 'A2.45', 'A2.46', 'A2.49', 'A2.50', 'A2.51',
    'A2.52', 'A2.53', 'A2.54', 'A2.55', 'A2.60', 'A2.61', 'A2.62', 'A2.64', 'A2.65', 'A2.67',
    'A2.71', 'A2.77', 'A2.78', 'A2.84', 'A2.85', 'A2.88', 'A2.91', 'A2.92',
  ].map((id) => `appendix2::formula_${id}::defined::p`);
  addGroup(appendix2PosteriorKeys, {
    conceptName: 'Posterior Probability Density',
    conceptType: 'math_concept',
    definition: 'A Bayesian prior, likelihood, or posterior probability density function over parameters or data.',
    definitionZh: '贝叶斯推断中表示先验、似然或后验分布的概率密度函数。',
    reviewNotes: 'Textbook calibration from Appendix 2: p denotes the continuous density in Bayesian inference.',
  });

  addGroup(['appendix2::formula_A2.31::defined::I'], {
    conceptName: 'Fisher Information',
    definition: 'A measure of the curvature of the log-likelihood indicating how much information the data carry about a parameter.',
    definitionZh: '衡量对数似然函数曲率的指标，反映样本数据包含的关于未知参数的信息量。',
    reviewNotes: 'Textbook calibration from Appendix 2: I denotes Fisher information in Jeffreys prior.',
  });

  addGroup([
    'appendix3::formula_A3.14::defined::\\pi_{j}',
    'appendix3::formula_A3.15::defined::\\pi_{j}',
  ], {
    conceptName: 'Markov State Probability',
    definition: 'The probability that a Markov chain occupies state j at a given step or stationary distribution.',
    definitionZh: '马尔可夫链在给定步数或平稳分布下处于状态 j 的概率。',
    reviewNotes: 'Textbook calibration from Appendix 3: pi_j denotes Markov chain state probability.',
  });

  addGroup(['chapter27::formula_27.8a::defined::\\pi_{j}'], {
    conceptName: 'SSWM Fixation Probability',
    definition: 'The probability of transition to allele j under strong-selection weak-mutation (SSWM) adaptive walks.',
    definitionZh: '强选择弱突变（SSWM）适应行走模型下向状态 j 转移固定的概率。',
    reviewNotes: 'Textbook calibration from Chapter 27: pi_j denotes SSWM transition/fixation probability.',
  });

  addGroup([
    'appendix3::formula_A3.47::defined::R',
    'appendix3::formula_A3.48::defined::R',
  ], {
    conceptName: 'Gelman-Rubin Scale Reduction Factor',
    definition: 'A convergence diagnostic comparing within-chain and between-chain variances across parallel MCMC runs.',
    definitionZh: '通过比较并行 MCMC 链内与链间方差来判断收敛性的 Gelman-Rubin 诊断统计量。',
    reviewNotes: 'Textbook calibration from Appendix 3: R denotes the Gelman-Rubin convergence diagnostic.',
  });

  addGroup(['appendix4::formula_A4.1::defined::X^{2}'], {
    conceptName: 'Fisher Combined Chi-Square Statistic',
    definition: 'A chi-square statistic combining independent p-values across tests on a log-probability scale.',
    definitionZh: '将多个独立假设检验的 p 值在对数尺度上合并的卡方统计量。',
    reviewNotes: 'Textbook calibration from Appendix 4: X^2 denotes Fisher combined p-value test statistic.',
  });

  addGroup([
    'appendix4::formula_A4.23::defined::\\mathrm{FDR}',
    'appendix4::formula_A4.40::defined::\\mathrm{F D R}',
  ], {
    conceptName: 'False Discovery Rate',
    definition: 'The expected proportion of false positives among all rejected null hypotheses.',
    definitionZh: '在所有被拒绝的原假设中，假阳性结果所占的期望比例（错误发现率）。',
    reviewNotes: 'Textbook calibration from Appendix 4: FDR denotes the false discovery rate.',
  });

  addGroup(['appendix4::formula_A4.24::defined::\\mathrm{FPR}'], {
    conceptName: 'False Positive Rate',
    definition: 'The probability of falsely rejecting a true null hypothesis across tests.',
    definitionZh: '原假设为真时被错误拒绝的概率（假阳性率）。',
    reviewNotes: 'Textbook calibration from Appendix 4: FPR denotes the false positive rate.',
  });

  addGroup(['chapter10::formula_10.2a::defined::X^{2}'], {
    conceptName: 'HKA Test Statistic',
    definition: 'The Hudson-Kreitman-Aguade chi-square statistic testing whether polymorphism and divergence match neutral expectations across loci.',
    definitionZh: 'HKA 检验卡方统计量，用于检验多位点的多态性与分化度是否符合中性期望。',
    reviewNotes: 'Textbook calibration from Chapter 10: X^2 denotes the HKA test statistic.',
  });

  addGroup(['chapter10::formula_10.2b::defined::X_{i}^{2}'], {
    conceptName: 'Per-Locus HKA Chi-Square Contribution',
    definition: 'The chi-square deviation contributed by locus i to the multi-locus HKA neutrality test.',
    definitionZh: '第 i 个基因座对多位点 HKA 中性检验卡方统计量的偏离贡献。',
    reviewNotes: 'Textbook calibration from Chapter 10: X_i^2 denotes the locus-i contribution to HKA X^2.',
  });

  addGroup(['chapter10::formula_10.16e::defined::\\mu_{b}'], {
    conceptName: 'Beneficial Mutation Rate',
    definition: 'The per-generation rate at which advantageous mutations arise at a locus or across the genome.',
    definitionZh: '每一代中出现有利突变的速率。',
    reviewNotes: 'Textbook calibration from Chapter 10: mu_b denotes the beneficial mutation rate.',
  });

  const selectionResponseKeys = [
    'chapter5::formula_5.23b::defined::R',
    'chapter5::formula_5.23d::defined::R',
    'chapter5::formula_5.27b::defined::R',
    'chapter6::formula_6.12::defined::R',
    'chapter6::formula_6.39::defined::R',
    'chapter6::formula_6.40::defined::R',
    'chapter13::formula_13.1::defined::R',
    'chapter13::formula_13.5::defined::R',
    'chapter13::formula_13.8c::defined::R',
    'chapter13::formula_13.14b::defined::R',
    'chapter13::formula_13.14c::defined::R',
    'chapter13::formula_13.18b::defined::R',
    'chapter13::formula_13.23a::defined::R',
    'chapter13::formula_13.27a::defined::R',
    'chapter14::formula_14.21::defined::R',
    'chapter15::formula_15.1b::defined::R',
    'chapter15::formula_15.2::defined::R',
    'chapter15::formula_15.8::defined::R',
    'chapter15::formula_15.9::defined::R',
    'chapter15::formula_15.10a::defined::R',
    'chapter15::formula_15.11a::defined::R',
    'chapter15::formula_15.11b::defined::R',
    'chapter15::formula_15.11c::defined::R',
    'chapter15::formula_15.12a::defined::R',
    'chapter15::formula_15.12b::defined::R',
    'chapter15::formula_15.16c::defined::R',
    'chapter15::formula_15.17a::defined::R',
    'chapter15::formula_15.19a::defined::R',
    'chapter15::formula_15.29a::defined::R',
    'chapter15::formula_15.33::defined::R',
    'chapter15::formula_15.39c::defined::R',
    'chapter16::formula_16.4c::defined::R',
    'chapter16::formula_16.19::defined::R',
    'chapter16::formula_16.23b::defined::R',
    'chapter20::formula_20.5::defined::R',
    'chapter20::formula_20.9b::defined::R',
    'chapter20::formula_20.10b::defined::R',
    'chapter20::formula_20.13b::defined::R',
    'chapter20::formula_20.14::defined::R',
    'chapter20::formula_20.15a::defined::R',
    'chapter20::formula_20.15b::defined::R',
    'chapter20::formula_20.15c::defined::R',
    'chapter20::formula_20.16a::defined::R',
    'chapter22::formula_22.8a::defined::R',
    'chapter22::formula_22.8c::defined::R',
    'chapter22::formula_22.11a::defined::R',
    'chapter22::formula_22.11b::defined::R',
    'chapter22::formula_22.14::defined::R',
    'chapter22::formula_22.16d::defined::R',
    'chapter22::formula_22.17c::defined::R',
    'chapter22::formula_22.26a::defined::R',
    'chapter22::formula_22.28d::defined::R',
    'chapter22::formula_22.28g::defined::R',
    'chapter22::formula_22.59b::defined::R',
    'chapter22::formula_22.59c::defined::R',
    'chapter22::formula_22.62b::defined::R',
    'chapter22::formula_22.67a::defined::R',
    'chapter22::formula_22.67c::defined::R',
    'chapter22::formula_22.67d::defined::R',
    'chapter22::formula_22.70c::defined::R',
    'chapter23::formula_23.1d::defined::R',
    'chapter23::formula_23.3::defined::R',
    'chapter23::formula_23.4::defined::R',
    'chapter23::formula_23.5a::defined::R',
    'chapter23::formula_23.7::defined::R',
    'chapter23::formula_23.22::defined::R',
    'chapter23::formula_23.24::defined::R',
    'chapter23::formula_23.25::defined::R',
    'chapter23::formula_23.29::defined::R',
    'chapter23::formula_23.39::defined::R',
    'chapter23::formula_23.42d::defined::R',
    'chapter26::formula_26.14b::defined::R',
    'chapter26::formula_26.15a::defined::R',
    'chapter26::formula_26.15b::defined::R',
    'chapter26::formula_26.15c::defined::R',
    'chapter26::formula_26.23::defined::R',
    'chapter26::formula_26.30c::defined::R',
  ];
  addGroup(selectionResponseKeys, {
    conceptName: 'Selection Response',
    definition: 'The change in mean phenotype across a generation or selection cycle caused by selection on heritable variation.',
    definitionZh: '选择作用于可遗传变异后，在下一代或一个选择周期中引起的平均表型变化（选择响应）。',
    reviewNotes: 'Textbook calibration: R denotes selection response across quantitative genetics chapters.',
    canonicalConceptId: 'canonical_selection_response',
    canonicalConceptName: 'Selection Response',
  });

  addGroup([
    'chapter15::formula_15.4a::defined::R',
    'chapter18::formula_18.27b::defined::R_{C}',
    'chapter18::formula_18.27d::defined::R_{C}',
    'chapter18::formula_18.28::defined::R_{C}',
    'chapter18::formula_18.29::defined::R_{C}',
  ], {
    conceptName: 'Cumulative Response',
    definition: 'The accumulated selection response measured across multiple generations of selection.',
    definitionZh: '跨越多个选择世代累积产生的总选择响应。',
    reviewNotes: 'Textbook calibration: cumulative response across t generations of selection.',
  });

  addGroup([
    'chapter15::formula_15.17b::defined::\\widetilde{R}',
    'chapter23::formula_23.26::defined::\\widetilde{R}',
  ], {
    conceptName: 'Asymptotic Selection Response',
    definition: 'The permanent or limiting cumulative response reached as selection continues toward equilibrium.',
    definitionZh: '选择长期进行或接近平衡时所达到的永久性渐近总响应。',
    reviewNotes: 'Textbook calibration: R-tilde denotes the permanent/asymptotic cumulative selection response.',
  });

  addGroup([
    'chapter13::formula_13.24c::defined::R_{1}',
    'chapter13::formula_13.26c::defined::R_{1}',
    'chapter20::formula_20.1b::defined::R_{1}',
    'chapter25::formula_25.18b::defined::R_{1}',
  ], {
    conceptName: 'First-Trait Selection Response',
    definition: 'The selection response of the focal trait (trait 1) combining direct selection and correlated selection on other traits.',
    definitionZh: '多性状选择中目标性状（第 1 性状）的响应，包含直接选择与相关选择的综合作用。',
    reviewNotes: 'Textbook calibration: R_1 denotes selection response in focal trait 1.',
  });

  addGroup([
    'chapter15::formula_15.36c::defined::R_{z}',
    'chapter15::formula_15.38b::defined::R_{z}',
    'chapter15::formula_15.38c::defined::R_{z}',
    'chapter15::formula_15.38e::defined::R_{z}',
    'chapter22::formula_22.15a::defined::R_{z}',
  ], {
    conceptName: 'Focal Trait Selection Response',
    definition: 'The selection response of the focal phenotype z in direct-plus-maternal or social selection models.',
    definitionZh: '包含直接效应、母体效应或社会效应的模型中目标性状 z 的选择响应。',
    reviewNotes: 'Textbook calibration: R_z denotes focal trait response.',
  });

  addGroup([
    'chapter22::formula_22.48c::defined::R_{W}',
    'chapter22::formula_22.48d::defined::R_{W}',
    'chapter22::formula_22.48e::defined::R_{W}',
    'chapter22::formula_22.49a::defined::R_{W}',
    'chapter22::formula_22.52a::defined::R_{W}',
  ], {
    conceptName: 'Fitness Response',
    definition: 'The change in mean population or individual fitness driven by social and genetic selection components.',
    definitionZh: '由社会互动与遗传选择成分共同驱动的群体或个体平均适合度响应。',
    reviewNotes: 'Textbook calibration: R_W denotes response in mean fitness.',
  });

  addGroup([
    'chapter15::formula_15.36b::defined::R_{m}',
    'chapter15::formula_15.37b::defined::R_{m}',
    'chapter15::formula_15.38a::defined::R_{m}',
    'chapter22::formula_22.17b::defined::R_{m}',
  ], {
    conceptName: 'Maternal-Effect Selection Response',
    definition: 'The selection response component arising from heritable maternal effects on offspring phenotype.',
    definitionZh: '由可遗传的母体效应对子代表型产生贡献所引起的选择响应分量。',
    reviewNotes: 'Textbook calibration: R_m denotes maternal-effect selection response.',
  });

  addGroup([
    'chapter26::formula_26.30a::defined::R_{m}',
    'chapter26::formula_26.30b::defined::R_{m}',
  ], {
    conceptName: 'Cumulative Mutational Selection Response',
    definition: 'The cumulative response to selection generated by new mutations arising over generations.',
    definitionZh: '多代中新发突变输入所支撑的累积选择响应。',
    reviewNotes: 'Textbook calibration from Chapter 26: R_m denotes cumulative mutational selection response.',
  });

  addGroup([
    'chapter21::formula_21.13a::defined::R_{b}',
    'chapter21::formula_21.14a::defined::R_{b}',
    'chapter21::formula_21.15a::defined::R_{b}',
    'chapter21::formula_21.15b::defined::R_{b}',
    'chapter21::formula_21.15c::defined::R_{b}',
  ], {
    conceptName: 'Among-Family Selection Response',
    definition: 'The selection response achieved when selecting among families or groups based on family means.',
    definitionZh: '基于家系均值进行家系间选择时单周期获得的选择响应。',
    reviewNotes: 'Textbook calibration from Chapter 21: R_b denotes among-family selection response.',
  });

  addGroup([
    'chapter13::formula_13.23b::defined::\\mathbf{R}',
    'chapter13::formula_13.24a::defined::\\mathbf{R}',
    'chapter13::formula_13.26a::defined::\\mathbf{R}',
    'chapter13::formula_13.26b::defined::\\mathbf{R}',
    'chapter13::formula_13.27c::defined::\\mathbf{R}',
    'chapter20::formula_20.17a::defined::\\mathbf{R}',
  ], {
    conceptName: 'Multivariate Selection Response Vector',
    definition: 'The column vector of per-generation mean trait changes predicted by the multivariate breeder equation R = G P^{-1} S = G beta.',
    definitionZh: '多性状育种者方程 R = G P^{-1} S = G beta 预测的各性状每代均值变化向量。',
    reviewNotes: 'Textbook calibration: bold R denotes the multivariate selection response vector.',
  });

  addGroup([
    'chapter22::formula_22.36b::defined::\\mathbf{P}',
    'chapter22::formula_22.44a::defined::\\mathbf{P}',
    'chapter30::formula_30.8a::defined::\\mathbf{P}',
  ], {
    conceptName: 'Phenotypic Covariance Matrix',
    definition: 'The symmetric matrix of phenotypic variances and covariances across traits or index components.',
    definitionZh: '描述多个性状或选择指数成分之间表型方差与协方差的对称矩阵。',
    reviewNotes: 'Textbook calibration: bold P denotes the phenotypic covariance matrix.',
  });

  addGroup([
    'appendix4::formula_A4.63::defined::\\mathbf{y}',
    'appendix5::formula_A5.35::defined::\\mathbf{y}',
    'appendix5::formula_A5.57::defined::\\mathbf{y}',
    'chapter9::formula_9.5b::defined::\\mathbf{y}',
    'chapter19::formula_19.20a::defined::\\mathbf{y}',
    'chapter19::formula_19.23::defined::\\mathbf{y}',
    'chapter19::formula_19.25a::defined::\\mathbf{y}',
    'chapter19::formula_19.25c::defined::\\mathbf{y}',
    'chapter20::formula_20.22a::defined::\\mathbf{y}',
  ], {
    conceptName: 'Phenotypic Observation Vector',
    definition: 'The vector of observed phenotypic measurements or transformed responses analyzed in a linear or mixed model.',
    definitionZh: '线性模型或混合模型中由观测表型值（或变换响应值）构成的观测向量。',
    reviewNotes: 'Textbook calibration: bold y denotes the observation vector.',
  });

  addGroup([
    'chapter11::formula_11.24::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter23::formula_23.70a::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.9::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.12a::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.12d::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.14c::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.15::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.18a::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.18b::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.22f::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.30b::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.32c::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.45a::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.48b::defined::\\widetilde{\\sigma}_{A}^{2}',
    'chapter28::formula_28.51::defined::\\widetilde{\\sigma}_{A}^{2}',
  ], {
    conceptName: 'Equilibrium Additive Genetic Variance',
    definition: 'The steady-state additive genetic variance maintained at mutation-selection-drift balance.',
    definitionZh: '突变、选择与遗传漂变达到平衡时群体维持的稳态加性遗传方差。',
    reviewNotes: 'Textbook calibration: sigma_A^2-tilde denotes equilibrium additive genetic variance.',
  });

  addGroup([
    'chapter11::formula_11.21a::defined::\\widetilde{h}^{2}',
    'chapter28::formula_28.1::defined::\\widetilde{h}^{2}',
    'chapter28::formula_28.12e::defined::\\widetilde{h}^{2}',
  ], {
    conceptName: 'Equilibrium Heritability',
    definition: 'The steady-state narrow-sense heritability maintained under mutation-selection-drift equilibrium.',
    definitionZh: '突变、选择与漂变平衡状态下维持的稳态狭义遗传力。',
    reviewNotes: 'Textbook calibration: h^2-tilde denotes equilibrium heritability.',
  });

  addGroup([
    'chapter7::formula_7.5::defined::\\widetilde{p}',
    'chapter7::formula_7.6a::defined::\\widetilde{p}',
    'chapter7::formula_7.6c::defined::\\widetilde{p}',
    'chapter7::formula_7.6d::defined::\\widetilde{p}',
    'chapter8::formula_8.32::defined::\\widetilde{p}',
    'chapter14::formula_14.4c::defined::\\widetilde{p}',
    'chapter25::formula_25.12b::defined::\\widetilde{p}',
    'chapter25::formula_25.15b::defined::\\widetilde{p}',
  ], {
    conceptName: 'Equilibrium Allele Frequency',
    definition: 'The steady-state allele frequency at mutation-selection or selection-lethality balance.',
    definitionZh: '在突变与选择（或致死淘汰）达到平衡时群体中的稳态等位基因频率。',
    reviewNotes: 'Textbook calibration: p-tilde denotes equilibrium allele frequency.',
  });

  addGroup([
    'chapter16::formula_16.7c::defined::\\widetilde{d}',
    'chapter16::formula_16.12e::defined::\\widetilde{d}',
    'chapter16::formula_16.20b::defined::\\widetilde{d}',
    'chapter16::formula_16.20d::defined::\\widetilde{d}',
    'chapter24::formula_24.8a::defined::\\widetilde{d}',
  ], {
    conceptName: 'Equilibrium Disequilibrium Variance',
    definition: 'The steady-state linkage-disequilibrium contribution to additive genetic variance under selection and recombination.',
    definitionZh: '选择与重组达到平衡时，连锁不平衡对加性遗传方差贡献的稳态分量（Bulmer 效应平衡值）。',
    reviewNotes: 'Textbook calibration: d-tilde denotes equilibrium disequilibrium covariance component.',
  });

  addGroup([
    'chapter5::formula_5.6e::defined::\\Delta p_{i}',
    'chapter5::formula_5.6f::defined::\\Delta p_{i}',
    'chapter5::formula_5.7c::defined::\\Delta p_{i}',
    'chapter5::formula_5.8b::defined::\\Delta p_{i}',
    'chapter5::formula_5.11a::defined::\\Delta p_{i}',
    'chapter24::formula_24.25a::defined::\\Delta p_{i}',
    'chapter28::formula_28.4a::defined::\\Delta p_{i}',
    'chapter28::formula_28.7::defined::\\Delta p_{i}',
    'chapter28::formula_28.8::defined::\\Delta p_{i}',
    'chapter28::formula_28.11a::defined::\\Delta p_{i}',
    'chapter28::formula_28.11b::defined::\\Delta p_{i}',
  ], {
    conceptName: 'Allele-Frequency Change',
    definition: 'The per-generation change in allele frequency at locus or allele i driven by selection or drift.',
    definitionZh: '由选择或漂变引起的第 i 个等位基因（或位点）在每代中的频率变化量。',
    reviewNotes: 'Textbook calibration: Delta p_i denotes one-generation allele-frequency change.',
  });

  addGroup([
    'chapter15::formula_15.28a::defined::\\Delta\\mu_{z}',
    'chapter15::formula_15.28b::defined::\\Delta\\mu_{z}',
    'chapter15::formula_15.30::defined::\\Delta\\mu_{z}',
    'chapter22::formula_22.1e::defined::\\Delta\\mu_{z}',
    'chapter24::formula_24.27::defined::\\Delta\\mu_{z}',
    'chapter24::formula_24.34::defined::\\Delta\\mu_{z}',
    'chapter24::formula_24.35::defined::\\Delta\\mu_{z}',
  ], {
    conceptName: 'Mean Trait Change',
    definition: 'The per-generation change in the population mean of trait z.',
    definitionZh: '群体平均性状值在每代或单次选择周期中的变化量。',
    reviewNotes: 'Textbook calibration: Delta mu_z denotes change in population mean trait value.',
  });

  addGroup([
    'chapter22::formula_22.55c::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.56a::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.57b::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.61a::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.61b::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.62e::defined::\\Delta\\mu_{A}',
    'chapter22::formula_22.62f::defined::\\Delta\\mu_{A}',
  ], {
    conceptName: 'Mean Breeding Value Change',
    definition: 'The change in mean breeding value under individual, kin, or multilevel selection.',
    definitionZh: '个体选择、亲属选择或多层选择下群体平均育种值的变化量。',
    reviewNotes: 'Textbook calibration from Chapter 22: Delta mu_A denotes change in mean breeding value.',
  });

  addGroup([
    'chapter24::formula_24.1a::defined::\\Delta\\sigma_{a}^{2}',
    'chapter24::formula_24.2a::defined::\\Delta\\sigma_{a}^{2}',
    'chapter24::formula_24.2c::defined::\\Delta\\sigma_{a}^{2}',
    'chapter24::formula_24.30d::defined::\\Delta\\sigma_{a}^{2}',
    'chapter24::formula_24.30e::defined::\\Delta\\sigma_{a}^{2}',
  ], {
    conceptName: 'Genic Variance Change',
    definition: 'The per-generation change in genic (equilibrium) additive genetic variance caused by allele-frequency shifts.',
    definitionZh: '由等位基因频率改变引起的每代基因加性方差（无连锁不平衡分量）变化。',
    reviewNotes: 'Textbook calibration from Chapter 24: Delta sigma_a^2 denotes change in genic variance.',
  });

  addGroup(['chapter17::formula_17.6c::defined::\\Delta\\sigma_{E}^{2}'], {
    conceptName: 'Environmental Variance Change',
    definition: 'The per-generation change in environmental variance under selection on environmental variance.',
    definitionZh: '针对环境方差（表型可塑性/渠道化）的选择引起的每代环境方差变化。',
    reviewNotes: 'Textbook calibration from Chapter 17: Delta sigma_E^2 denotes change in environmental variance.',
  });

  addGroup(['chapter29::formula_29.21::defined::\\Delta\\sigma_{z}^{2}'], {
    conceptName: 'Phenotypic Variance Change',
    definition: 'The within-generation change in phenotypic variance produced by selection.',
    definitionZh: '选择在世代内引起的表型方差变化量。',
    reviewNotes: 'Textbook calibration from Chapter 29: Delta sigma_z^2 denotes selection-induced variance shift.',
  });

  addGroup(['chapter16::formula_16.7b::defined::\\Delta d'], {
    conceptName: 'Disequilibrium Variance Change',
    definition: 'The between-generation change in the linkage-disequilibrium variance component d.',
    definitionZh: '世代间连锁不平衡方差分量 d 的变化量。',
    reviewNotes: 'Textbook calibration from Chapter 16: Delta d denotes change in disequilibrium variance.',
  });

  addGroup(['chapter13::formula_13.29::defined::\\Delta\\overline{w}'], {
    conceptName: 'Mean Fitness Change',
    definition: 'The per-generation change in mean relative fitness.',
    definitionZh: '群体平均相对适合度的每代变化量。',
    reviewNotes: 'Textbook calibration from Chapter 13: Delta w-bar denotes change in mean fitness.',
  });

  addGroup([
    'chapter25::formula_25.10c::defined::t_{0.5}',
    'chapter25::formula_25.18d::defined::t_{0.5}',
    'chapter26::formula_26.17::defined::t_{0.5}',
    'chapter26::formula_26.20e::defined::t_{0.5}',
  ], {
    conceptName: 'Selection Response Half-Life',
    definition: 'The expected number of generations required to achieve half of the asymptotic cumulative selection response.',
    definitionZh: '累积选择响应达到其渐近总响应一半所需的期望世代数（响应半衰期）。',
    reviewNotes: 'Textbook calibration: t_{0.5} denotes the half-life of selection response.',
  });

  addGroup([
    'chapter26::formula_26.28b::defined::r_{m}',
    'chapter26::formula_26.29::defined::r_{m}',
    'chapter26::formula_26.32::defined::r_{m}',
    'chapter26::formula_26.33a::defined::r_{m}',
    'chapter26::formula_26.35a::defined::r_{m}',
    'chapter26::formula_26.35b::defined::r_{m}',
    'chapter26::formula_26.36a::defined::r_{m}',
    'chapter26::formula_26.36b::defined::r_{m}',
  ], {
    conceptName: 'Mutational Rate of Response',
    definition: 'The per-generation rate of selection response contributed by new mutational variance.',
    definitionZh: '由新发突变遗传方差贡献的每代选择响应速率。',
    reviewNotes: 'Textbook calibration from Chapter 26: r_m denotes the mutational rate of selection response.',
  });

  addGroup([
    'chapter12::formula_12.8a::defined::V_{B}',
    'chapter12::formula_12.8c::defined::V_{B}',
    'chapter12::formula_12.8e::defined::V_{B}',
    'chapter12::formula_12.9b::defined::V_{B}',
    'chapter12::formula_12.9d::defined::V_{B}',
    'chapter12::formula_12.34a::defined::V_{B}',
  ], {
    conceptName: 'Among-Line Variance',
    definition: 'The variance among replicate lines or populations used to quantify drift and divergence.',
    definitionZh: '重复品系或群体之间的方差，用于刻画遗传漂变与群体分化程度。',
    reviewNotes: 'Textbook calibration from Chapter 12: V_B denotes among-line variance.',
  });

  addGroup([
    'chapter28::formula_28.3h::defined::\\widehat{V}_{s}',
    'chapter28::formula_28.46a::defined::\\widehat{V}_{s}',
    'chapter28::formula_28.46b::defined::\\widehat{V}_{s}',
    'chapter28::formula_28.46c::defined::\\widehat{V}_{s}',
    'chapter28::formula_28.50a::defined::\\widehat{V}_{s}',
  ], {
    conceptName: 'Apparent Stabilizing Selection Strength',
    definition: 'The apparent curvature parameter of stabilizing selection acting on a trait (including pleiotropic fitness effects).',
    definitionZh: '表观稳定化选择强度参数，反映包含多效性适合度代价在内的稳定化选择曲率。',
    reviewNotes: 'Textbook calibration from Chapter 28: V_s-hat denotes apparent stabilizing selection strength.',
  });

  addGroup([
    'chapter22::formula_22.28a::defined::I_{i}',
    'chapter22::formula_22.28b::defined::I_{i}',
    'chapter22::formula_22.28c::defined::I_{i}',
    'chapter22::formula_22.33a::defined::I',
    'chapter22::formula_22.33b::defined::I',
    'chapter22::formula_22.66::defined::I_{i}',
  ], {
    conceptName: 'Selection Index',
    definition: 'A linear combination of individual and group or multi-trait measurements used to rank candidates for selection.',
    definitionZh: '把个体表型、群体均值或多性状观测加权组合成综合评分以进行选择排序的选择指数。',
    reviewNotes: 'Textbook calibration from Chapter 22: I / I_i denotes selection index.',
  });

  addGroup([
    'chapter29::formula_29.5a::defined::I',
    'chapter29::formula_29.8::defined::I',
    'chapter29::formula_29.9b::defined::I_{2}',
    'chapter29::formula_29.10::defined::I',
  ], {
    conceptName: 'Opportunity for Selection',
    definition: 'The variance in relative fitness across individuals, setting an upper bound on selection differentials.',
    definitionZh: '个体相对适合度的方差（Crow 选择机会指数），决定选择差的上界。',
    reviewNotes: 'Textbook calibration from Chapter 29: I denotes Crow opportunity for selection.',
  });

  // --- Closeout calibration batch 2: uncovered definitions + unreviewed defined concepts ---
  addGroup(['appendix2::formula_A2.82::defined::\\mu_{n}'], {
    conceptName: 'Gaussian Posterior Mean',
    definition: 'The posterior mean of a normal model combining the prior mean and sample mean weighted by effective sample counts.',
    definitionZh: '共轭正态模型下由先验均值与样本均值按有效样本量加权得到的后验均值。',
    reviewNotes: 'Textbook calibration from Appendix 2: mu_n denotes conjugate Gaussian posterior mean.',
  });

  addGroup([
    'appendix2::formula_A2.86::defined::\\alpha_{0}',
  ], {
    conceptName: 'Dirichlet Concentration Sum',
    definition: 'The sum of all concentration parameters defining total prior precision in a Dirichlet distribution.',
    definitionZh: '狄利克雷分布所有浓度参数之和，决定先验分布的总精确度。',
    reviewNotes: 'Textbook calibration from Appendix 2: alpha_0 denotes Dirichlet concentration sum.',
  });

  addGroup([
    'appendix2::formula_A2.87::defined::\\mu_{x_i}',
  ], {
    conceptName: 'Dirichlet Component Mean',
    definition: 'The expected proportion alpha_i / alpha_0 of category i under a Dirichlet distribution.',
    definitionZh: '狄利克雷分布中第 i 类成分比例的数学期望 alpha_i / alpha_0。',
    reviewNotes: 'Textbook calibration from Appendix 2: mu_{x_i} denotes Dirichlet component mean.',
  });

  addGroup(['appendix2::formula_A2.90::defined::\\mathbf{W}'], {
    conceptName: 'Wishart Scatter Matrix',
    definition: 'The symmetric positive-definite sum-of-squares matrix of independent multivariate normal draws following a Wishart distribution.',
    definitionZh: '独立多元正态样本外积和构成的对称正定矩阵，服从 Wishart 分布。',
    reviewNotes: 'Textbook calibration from Appendix 2: W denotes Wishart random scatter matrix.',
  });

  addGroup([
    'appendix2::formula_A2.1::defined::\\mathrm{Pr}',
    'appendix2::formula_A2.3::defined::\\mathrm{Pr}',
  ], {
    conceptName: 'Posterior Event Probability',
    definition: 'The conditional posterior probability Pr(theta | x) assigned to parameter values after observing data x.',
    definitionZh: '在观测到数据 x 后赋予未知参数 theta 的后验条件概率。',
    canonicalConceptId: 'canonical_a2_posterior_prob',
    canonicalConceptName: 'Posterior Event Probability',
    reviewNotes: 'Textbook calibration from Appendix 2: Pr(theta | x) in Bayes theorem.',
  });

  addGroup(['appendix2::formula_A2.19::defined::p_{0}'], {
    conceptName: 'Null Hypothesis Posterior Probability',
    definition: 'The posterior probability assigned to the null parameter region Theta_0 given observed data.',
    definitionZh: '在给定观测数据后，原假设参数空间 Theta_0 所获得的后验概率。',
    reviewNotes: 'Textbook calibration from Appendix 2: p_0 denotes null posterior probability.',
  });

  addGroup(['appendix2::formula_A2.20::defined::\\pi_{0}'], {
    conceptName: 'Null Hypothesis Prior Probability',
    definition: 'The prior probability assigned to the null hypothesis Theta_0 before observing data.',
    definitionZh: '在观测数据前分配给原假设 Theta_0 的先验概率。',
    reviewNotes: 'Textbook calibration from Appendix 2: pi_0 denotes null prior probability.',
  });

  addGroup(['appendix3::formula_A3.8::defined::J'], {
    conceptName: 'Importance Sampling Integral Estimate',
    definition: 'An expectation or marginal integral approximated by reweighting Monte Carlo draws from an importance proposal distribution.',
    definitionZh: '通过重要性抽样提议分布对样本加权来近似目标积分或期望的蒙特卡洛估计量。',
    reviewNotes: 'Textbook calibration from Appendix 3: J denotes importance sampling integral estimate.',
  });

  addGroup([
    'appendix3::formula_A3.13::defined::P',
    'appendix3::formula_A3.21::defined::P',
  ], {
    conceptName: 'Markov Transition Probability',
    definition: 'The one-step conditional probability P(i -> j) of moving from state s_i to state s_j in a Markov chain.',
    definitionZh: '马尔可夫链从状态 s_i 经过一步转移到状态 s_j 的条件转移概率。',
    canonicalConceptId: 'canonical_a3_markov_transition',
    canonicalConceptName: 'Markov Transition Probability',
    reviewNotes: 'Textbook calibration from Appendix 3: P denotes one-step Markov transition probability.',
  });

  addGroup([
    'appendix3::formula_A3.26::defined::\\alpha',
    'appendix3::formula_A3.27::defined::\\alpha',
    'appendix3::formula_A3.28::defined::\\alpha',
    'appendix3::formula_A3.30::defined::\\alpha',
  ], {
    conceptName: 'Metropolis-Hastings Acceptance Probability',
    definition: 'The acceptance probability determining whether a proposed parameter state replaces the current state in an MCMC step.',
    definitionZh: '在 Metropolis-Hastings MCMC 抽样中决定是否接受候选新状态的接受概率。',
    canonicalConceptId: 'canonical_a3_mh_acceptance',
    canonicalConceptName: 'Metropolis-Hastings Acceptance Probability',
    reviewNotes: 'Textbook calibration from Appendix 3: alpha denotes Metropolis-Hastings acceptance probability.',
  });

  addGroup(['appendix3::formula_A3.29::defined::f'], {
    conceptName: 'Scaled Target Density',
    definition: 'An unnormalized density function proportional to the target posterior distribution used in MCMC ratios.',
    definitionZh: '与目标后验分布成比例、无需归一化常数的目标密度函数。',
    reviewNotes: 'Textbook calibration from Appendix 3: f denotes unnormalized target density.',
  });

  addGroup(['appendix3::formula_A3.31::defined::\\alpha_{S A}'], {
    conceptName: 'Simulated Annealing Acceptance Probability',
    definition: 'The temperature-scaled acceptance probability used in simulated annealing optimization.',
    definitionZh: '模拟退火优化中经温度参数缩放后的候选状态接受概率。',
    reviewNotes: 'Textbook calibration from Appendix 3: alpha_SA denotes simulated annealing acceptance probability.',
  });

  addGroup([
    'appendix3::formula_A3.32::defined::T',
    'appendix3::formula_A3.33::defined::T',
    'appendix3::formula_A3.34::defined::T',
  ], {
    conceptName: 'Cooling Schedule Temperature',
    definition: 'The monotonically decreasing temperature parameter controlling exploration versus exploitation in simulated annealing.',
    definitionZh: '模拟退火算法中随迭代步数单调下降、控制探索与收敛权衡的温度参数。',
    canonicalConceptId: 'canonical_a3_cooling_temp',
    canonicalConceptName: 'Cooling Schedule Temperature',
    reviewNotes: 'Textbook calibration from Appendix 3: T(t) denotes simulated annealing temperature.',
  });

  addGroup(['appendix3::formula_A3.41::defined::\\widehat{\\gamma}'], {
    conceptName: 'MCMC Lag Autocovariance',
    definition: 'The sample autocovariance at lag k along a stationary Markov chain output sequence.',
    definitionZh: '平稳马尔可夫链输出序列在滞后阶数 k 处的样本自协方差估计量。',
    reviewNotes: 'Textbook calibration from Appendix 3: gamma-hat(k) denotes lag-k MCMC autocovariance.',
  });

  addGroup(['appendix3::formula_A3.43::defined::\\widehat{n}'], {
    conceptName: 'MCMC Effective Sample Size',
    definition: 'The equivalent number of independent draws accounting for autocorrelation in an MCMC chain.',
    definitionZh: '扣除链内自相关影响后，MCMC 样本等价于独立同分布样本的有效样本量。',
    reviewNotes: 'Textbook calibration from Appendix 3: n-hat denotes MCMC effective sample size.',
  });

  addGroup([
    'appendix4::formula_A4.2::defined::Z_{s}',
  ], {
    conceptName: 'Stouffer Combined Z-Score',
    definition: 'An unweighted inverse-normal meta-analytic test statistic summing individual z-scores divided by sqrt(k).',
    definitionZh: '将多个独立检验的 Z 值相加并除以根号 k 得到的 Stouffer 合并检验统计量。',
    reviewNotes: 'Textbook calibration from Appendix 4: Z_s denotes Stouffer unweighted combined Z score.',
  });

  addGroup(['appendix4::formula_A4.4::defined::Z_{w}'], {
    conceptName: 'Weighted Stouffer Z-Score',
    definition: 'A weighted combination of study z-scores normalized by the Euclidean norm of the weights.',
    definitionZh: '按研究权重加权并用权重向量模长归一化的合并 Z 检验统计量。',
    reviewNotes: 'Textbook calibration from Appendix 4: Z_w denotes weighted Stouffer Z score.',
  });

  addGroup([
    'appendix4::formula_A4.6::defined::\\alpha',
    'appendix4::formula_A4.7::defined::\\alpha',
  ], {
    conceptName: 'Bonferroni Per-Test Alpha',
    definition: 'The adjusted per-comparison significance threshold controlling the family-wise error rate across n tests.',
    definitionZh: '在多重检验中用于控制整体一类错误率的单次检验校正显著性水平。',
    canonicalConceptId: 'canonical_a4_bonferroni_alpha',
    canonicalConceptName: 'Bonferroni Per-Test Alpha',
    reviewNotes: 'Textbook calibration from Appendix 4: alpha denotes Bonferroni-corrected per-test significance threshold.',
  });

  addGroup([
    'appendix4::formula_A4.16::defined::\\widehat{n}_{0}',
    'appendix4::formula_A4.19::defined::\\widehat{n}_{0}',
  ], {
    conceptName: 'Estimated True Null Count',
    definition: 'The estimated number of hypothesis tests in a genome scan for which the null hypothesis actually holds.',
    definitionZh: '多重假设检验中实际满足原假设为真的检验个数估计值。',
    canonicalConceptId: 'canonical_a4_n0_hat',
    canonicalConceptName: 'Estimated True Null Count',
    reviewNotes: 'Textbook calibration from Appendix 4: n_0-hat denotes estimated number of true null tests.',
  });

  addGroup([
    'appendix4::formula_A4.17::defined::\\widehat{\\pi}_{0}',
    'appendix4::formula_A4.18::defined::\\widehat{\\pi}_{0}',
  ], {
    conceptName: 'Estimated True Null Proportion',
    definition: 'The estimated fraction of all tested hypotheses where the null hypothesis is true, derived from upper-tail p-values.',
    definitionZh: '基于大 p 值区间均匀性估计的全部检验中真原假设所占比例 pi_0。',
    canonicalConceptId: 'canonical_a4_pi0_hat',
    canonicalConceptName: 'Estimated True Null Proportion',
    reviewNotes: 'Textbook calibration from Appendix 4: pi_0-hat denotes estimated true null proportion.',
  });

  addGroup(['appendix4::formula_A4.22::defined::\\ell'], {
    conceptName: 'P-Value Mixture Likelihood',
    definition: 'The joint likelihood across observed p-values under a mixture of uniform null and non-null densities.',
    definitionZh: '多重检验 p 值集合在均匀原假设与备择分布混合模型下的联合似然函数。',
    reviewNotes: 'Textbook calibration from Appendix 4: ell(p) denotes mixture likelihood across p-values.',
  });

  addGroup([
    'appendix4::formula_A4.30::defined::\\alpha',
    'appendix4::formula_A4.31::defined::\\alpha',
  ], {
    conceptName: 'FDR-Calibrated Significance Threshold',
    definition: 'The per-test significance level corresponding to a target false-discovery or posterior error rate.',
    definitionZh: '与目标错误发现率（FDR）或后验错误率相对应的单检验临界阈值 alpha。',
    canonicalConceptId: 'canonical_a4_fdr_alpha',
    canonicalConceptName: 'FDR-Calibrated Significance Threshold',
    reviewNotes: 'Textbook calibration from Appendix 4: alpha denotes PER/FDR-calibrated significance level.',
  });

  addGroup(['appendix4::formula_A4.34::defined::\\widehat{\\delta}_{k}'], {
    conceptName: 'Rank-Specific Empirical FDR',
    definition: 'The Benjamini-Hochberg false-discovery rate estimate associated with the k-th smallest p-value.',
    definitionZh: '第 k 个最小 p 值所对应的 Benjamini-Hochberg 经验错误发现率估计量。',
    reviewNotes: 'Textbook calibration from Appendix 4: delta-hat_k denotes rank-k empirical FDR.',
  });

  addGroup(['appendix4::formula_A4.39::defined::\\widehat{F D R}'], {
    conceptName: 'Empirical False Discovery Rate',
    definition: 'The plug-in estimator comparing expected false positives n_0 * tau against observed rejections S(tau).',
    definitionZh: '通过预期假阳性数与总拒绝数之比构建的错误发现率插件估计量。',
    reviewNotes: 'Textbook calibration from Appendix 4: FDR-hat denotes empirical FDR estimator.',
  });

  addGroup(['appendix4::formula_A4.45::defined::D_{i}'], {
    conceptName: 'Standardized Effect Size',
    definition: 'The treatment-minus-control difference scaled by the pooled within-group standard deviation.',
    definitionZh: '经组内合并标准差标准化后的研究效应量（Cohen d / Hedges g 形式）。',
    reviewNotes: 'Textbook calibration from Appendix 4: D_i denotes standardized mean-difference effect size.',
  });

  addGroup(['appendix4::formula_A4.53::defined::\\overline{T}'], {
    conceptName: 'Inverse-Variance Weighted Mean Effect',
    definition: 'The pooled meta-analytic effect size weighted inversely by each study sampling variance.',
    definitionZh: '按各研究估计方差倒数加权合并的荟萃分析平均效应量。',
    reviewNotes: 'Textbook calibration from Appendix 4: T-bar denotes weighted mean effect size.',
  });

  addGroup(['appendix5::formula_A5.1::defined::\\mathbf{x}'], {
    conceptName: 'Euclidean Vector Norm',
    definition: 'The geometric length sqrt(x^T x) of an n-dimensional vector in Euclidean space.',
    definitionZh: 'n 维欧几里得向量自身内积平方根所定义的向量长度（欧氏范数）。',
    reviewNotes: 'Textbook calibration from Appendix 5: ||x|| denotes Euclidean vector norm.',
  });

  addGroup(['appendix5::formula_A5.6::defined::\\mathbf{P r o j}'], {
    conceptName: 'Vector Orthogonal Projection',
    definition: 'The orthogonal projection of one vector onto a unit direction vector via inner product.',
    definitionZh: '利用内积将一个向量正交投影到单位方向向量上的投影向量。',
    reviewNotes: 'Textbook calibration from Appendix 5: Proj(x on y) denotes orthogonal vector projection.',
  });

  addGroup([
    'appendix5::formula_A5.16::defined::\\mathbf{tr}',
    'appendix5::formula_A5.17::defined::\\mathbf{tr}',
  ], {
    conceptName: 'Matrix Trace',
    definition: 'The sum of the diagonal entries (equivalently the sum of eigenvalues) of a square matrix.',
    definitionZh: '方阵主对角元素之和（亦等于其全部特征值之和）。',
    canonicalConceptId: 'canonical_a5_matrix_trace',
    canonicalConceptName: 'Matrix Trace',
    reviewNotes: 'Textbook calibration from Appendix 5: tr(A) denotes matrix trace.',
  });

  addGroup([
    'appendix5::formula_A5.22::defined::\\mathbf{A}',
    'appendix5::formula_A5.25::defined::\\mathbf{A}',
  ], {
    conceptName: 'Symmetric Matrix Spectral Decomposition',
    definition: 'The factorization of a real symmetric matrix into orthogonal eigenvectors and diagonal eigenvalues.',
    definitionZh: '实对称矩阵分解为正交特征向量矩阵与对角特征值矩阵乘积的谱分解形式。',
    canonicalConceptId: 'canonical_a5_spectral_decomp',
    canonicalConceptName: 'Symmetric Matrix Spectral Decomposition',
    reviewNotes: 'Textbook calibration from Appendix 5: spectral decomposition of symmetric matrix A.',
  });

  addGroup(['appendix5::formula_A5.24::defined::\\mathbf{U}'], {
    conceptName: 'Orthonormal Eigenvector Matrix',
    definition: 'The orthogonal matrix whose columns are the unit-length eigenvectors of a symmetric matrix.',
    definitionZh: '由对称矩阵的单位正交特征向量按列排成的正交矩阵。',
    reviewNotes: 'Textbook calibration from Appendix 5: U denotes orthonormal eigenvector matrix.',
  });

  addGroup(['appendix5::formula_A5.39::defined::\\mathbf{B}'], {
    conceptName: 'Whitening Transformation Matrix',
    definition: 'The linear transformation U * Lambda^{-1/2} mapping correlated variables to unit-variance uncorrelated coordinates.',
    definitionZh: '将相关随机向量变换为单位方差不相关标准化坐标的白化变换矩阵。',
    reviewNotes: 'Textbook calibration from Appendix 5: B denotes whitening transformation matrix.',
  });

  addGroup(['appendix5::formula_A5.60::defined::d_i^2'], {
    conceptName: 'Squared Mahalanobis Distance',
    definition: 'The covariance-normalized quadratic distance of observation i from the multivariate sample mean.',
    definitionZh: '以样本协方差逆矩阵加权的观测样本到多元均值的平方马氏距离。',
    reviewNotes: 'Textbook calibration from Appendix 5: d_i^2 denotes squared Mahalanobis distance.',
  });

  addGroup(['appendix6::formula_A6.1::defined::\\mathbf{x}'], {
    conceptName: 'Scalar Field Gradient Vector',
    definition: 'The vector of first-order partial derivatives of a multivariate function with respect to each coordinate.',
    definitionZh: '多元标量函数对向量各分量一阶偏导数构成的梯度向量。',
    reviewNotes: 'Textbook calibration from Appendix 6: gradient vector nabla_x[f].',
  });

  addGroup(['appendix6::formula_A6.12::defined::\\mathbf{H}_{\\mathbf{X}}[f]'], {
    conceptName: 'Hessian Curvature Matrix',
    definition: 'The symmetric matrix of second-order partial derivatives describing local curvature of a scalar function.',
    definitionZh: '由多元函数全部二阶偏导数组成的对称海森矩阵，用于刻画局部曲率。',
    reviewNotes: 'Textbook calibration from Appendix 6: H_x[f] denotes the Hessian matrix.',
  });

  addGroup(['chapter2::formula_2.22::defined::r^{2}'], {
    conceptName: 'Linkage Disequilibrium Correlation r^2',
    definition: 'The squared correlation coefficient measuring statistical association between alleles at two loci.',
    definitionZh: '衡量两个基因座等位基因之间非随机关联强度的相关系数平方 r^2。',
    reviewNotes: 'Textbook calibration from Chapter 2: r^2 denotes squared linkage disequilibrium correlation.',
  });

  addGroup(['chapter2::formula_2.41::defined::\\bar t_c'], {
    conceptName: 'Mean Time to Common Ancestry',
    definition: 'The expected coalescent time until a sample of n gene copies traces back to a single most recent common ancestor.',
    definitionZh: '大小为 n 的样本基因谱系回溯至最近共同祖先（MRCA）所需的期望合并时间。',
    reviewNotes: 'Textbook calibration from Chapter 2: t-bar_c(n) denotes expected time to MRCA.',
  });

  addGroup([
    'chapter2::formula_2.43::defined::F_{ST}',
    'chapter2::formula_2.44::defined::F_{S T}',
  ], {
    conceptName: 'Genetic Differentiation Index F_ST',
    definition: 'Wright fixation index measuring the fraction of total genetic diversity attributable to allele-frequency differences among subpopulations.',
    definitionZh: '衡量群体分化程度的比例指标 F_ST，反映亚群间等位基因频率差异在总遗传多样性中所占份额。',
    canonicalConceptId: 'canonical_ch2_fst',
    canonicalConceptName: 'Genetic Differentiation Index F_ST',
    reviewNotes: 'Textbook calibration from Chapter 2: F_ST measures among-population differentiation.',
  });

  addGroup([
    'chapter2::formula_2.2a::defined::\\mathbf{x}',
    'chapter2::formula_2.2b::defined::\\mathbf{x}',
  ], {
    conceptName: 'Allele-Count Distribution Vector',
    definition: 'The probability distribution vector across allele-copy states evolving via the Wright-Fisher transition matrix.',
    definitionZh: '在 Wright-Fisher 转移矩阵驱动下随世代演化的等位基因拷贝数概率分布向量。',
    canonicalConceptId: 'canonical_ch2_wf_state_vec',
    canonicalConceptName: 'Allele-Count Distribution Vector',
    reviewNotes: 'Textbook calibration from Chapter 2: x(t) denotes Wright-Fisher state distribution vector.',
  });

  addGroup([
    'chapter2::formula_2.9a::defined::\\Omega',
    'chapter2::formula_2.10::defined::\\Omega',
  ], {
    conceptName: 'Segregating Polymorphism Probability',
    definition: 'The probability that a locus remains polymorphic (neither fixed nor lost) at generation t.',
    definitionZh: '基因座在第 t 代仍保持多态状态（尚未发生固定也未发生丢失）的概率。',
    canonicalConceptId: 'canonical_ch2_omega_seg',
    canonicalConceptName: 'Segregating Polymorphism Probability',
    reviewNotes: 'Textbook calibration from Chapter 2: Omega(p_0, t) denotes polymorphism survival probability.',
  });

  addGroup(['chapter2::formula_2.11b::defined::\\overline{t}_{f}'], {
    conceptName: 'Neutral Conditional Fixation Time',
    definition: 'The expected number of generations until a neutral allele fixes, conditioned on fixation occurring.',
    definitionZh: '中性等位基因在最终发生固定的条件下，从初始频率到达固定所需的期望世代数。',
    reviewNotes: 'Textbook calibration from Chapter 2: t-bar_f denotes conditional fixation time of a neutral allele.',
  });

  addGroup(['chapter2::formula_2.11c::defined::\\bar{t}_{l}'], {
    conceptName: 'Neutral Conditional Loss Time',
    definition: 'The expected number of generations until a neutral allele is lost, conditioned on eventual loss.',
    definitionZh: '中性等位基因在最终丢失的条件下，从初始频率到达灭失所需的期望世代数。',
    reviewNotes: 'Textbook calibration from Chapter 2: t-bar_l denotes conditional loss time of a neutral allele.',
  });

  addGroup([
    'chapter3::formula_3.13::defined::T',
    'chapter3::formula_3.14::defined::T',
  ], {
    conceptName: 'Mean Generation Time',
    definition: 'The average parental age at reproduction weighted by age-specific survival and fecundity in an age-structured population.',
    definitionZh: '年龄结构群体中按各年龄存活率与繁殖力加权计算的亲本平均生育世代时间。',
    canonicalConceptId: 'canonical_ch3_gen_time',
    canonicalConceptName: 'Mean Generation Time',
    reviewNotes: 'Textbook calibration from Chapter 3: T denotes mean generation interval.',
  });

  addGroup(['chapter4::formula_4.1::defined::\\widehat{\\theta}_{\\pi}'], {
    conceptName: 'Nucleotide Diversity Estimator',
    definition: 'Tajima pairwise-difference estimator of scaled mutation rate theta = 4 N_e mu per nucleotide site.',
    definitionZh: '基于样本序列间平均成对核苷酸差异数构造的群体突变参数估计量（核苷酸多态性 pi）。',
    reviewNotes: 'Textbook calibration from Chapter 4: theta-hat_pi denotes nucleotide diversity.',
  });

  addGroup(['chapter4::formula_4.3a::defined::\\widehat{\\theta}_{S}'], {
    conceptName: 'Watterson Segregating-Sites Estimator',
    definition: 'The scaled mutation parameter estimator based on the count of segregating sites and sample harmonic number.',
    definitionZh: '基于分离位点总数与样本调和数构建的 Watterson 群体突变率估计量。',
    reviewNotes: 'Textbook calibration from Chapter 4: theta-hat_S denotes Watterson estimator.',
  });

  addGroup(['chapter4::formula_4.9::defined::\\widehat{d}_{r}'], {
    conceptName: 'Pairwise Recombination Diversity',
    definition: 'The allele-frequency weighted average maximum linkage-interval metric quantifying historical recombination.',
    definitionZh: '按单倍型频率加权的多位点最大连锁区间度量，用于刻画历史重组累计量。',
    reviewNotes: 'Textbook calibration from Chapter 4: d-hat_r denotes pairwise recombination metric.',
  });

  addGroup(['chapter4::formula_4.11::defined::\\widehat{\\sigma}_k^2'], {
    conceptName: 'Pairwise Mismatch Variance',
    definition: 'The sample variance in pairwise nucleotide differences across sequences in a genomic region.',
    definitionZh: '基因组区段内序列成对核苷酸差异数的样本方差估计量。',
    reviewNotes: 'Textbook calibration from Chapter 4: sigma-hat_k^2 denotes pairwise mismatch variance.',
  });

  addGroup([
    'chapter4::formula_4.18b::defined::\\widehat{F}_{2}',
  ], {
    conceptName: 'Jorde-Ryman Temporal Variance F_2',
    definition: 'Temporal allele-frequency divergence statistic weighted cleanly against drift variance over sampling intervals.',
    definitionZh: '基于不同时间点等位基因频率变化构造、用于估计有效群体大小的时间方差统计量 F_2。',
    reviewNotes: 'Textbook calibration from Chapter 4: F_2-hat denotes temporal variance statistic.',
  });

  addGroup(['chapter4::formula_4.18c::defined::\\widehat{F}_{3}'], {
    conceptName: 'Symmetric Temporal Variance F_3',
    definition: 'Temporal allele-frequency change statistic normalized by pooled variance of baseline and follow-up samples.',
    definitionZh: '以两期样本混合等位基因频率期望方差归一化的时间序列频率变化统计量 F_3。',
    reviewNotes: 'Textbook calibration from Chapter 4: F_3-hat denotes symmetric temporal variance statistic.',
  });

  addGroup(['chapter7::formula_7.13a::defined::\\Phi_{f}'], {
    conceptName: 'Conditional Fixation Sojourn Density',
    definition: 'The expected time an eventually fixing allele spends at frequency x under additive selection and drift.',
    definitionZh: '在加性选择与遗传漂变下，最终固定的等位基因停留在频率 x 附近的条件停留时间密度。',
    reviewNotes: 'Textbook calibration from Chapter 7: Phi_f(x) denotes conditional fixation sojourn time.',
  });

  addGroup(['chapter7::formula_7.13b::defined::\\Phi'], {
    conceptName: 'Unconditional Sojourn Density',
    definition: 'The total expected time an allele of scaled selection coefficient S spends at frequency x before absorption.',
    definitionZh: '等位基因在到达固定或丢失边界之前停留在频率 x 附近的无条件期望停留时间密度。',
    reviewNotes: 'Textbook calibration from Chapter 7: Phi(x) denotes unconditional sojourn time density.',
  });

  addGroup(['chapter7::formula_7.13d::defined::\\Phi_{l}'], {
    conceptName: 'Conditional Loss Sojourn Density',
    definition: 'The expected time an eventually lost allele spends at frequency x under additive selection and drift.',
    definitionZh: '最终丢失的等位基因在消失前停留在频率 x 附近的条件停留时间密度。',
    reviewNotes: 'Textbook calibration from Chapter 7: Phi_l(x) denotes conditional loss sojourn time.',
  });

  addGroup(['chapter7::formula_7.53c::defined::\\lambda'], {
    conceptName: 'Stochastic Tunneling Rate Factor',
    definition: 'The combinatorial weighting product governing transition probability across deleterious intermediate states in stochastic tunneling.',
    definitionZh: '决定群体通过随机隧穿跨越低适合度中间基因型桥时转移概率的组合因子。',
    reviewNotes: 'Textbook calibration from Chapter 7: lambda factor in multi-step stochastic tunneling.',
  });

  addGroup(['chapter7::formula_7.38::defined::\\widetilde{p}_{i}'], {
    conceptName: 'Stationary Boltzmann Genotype Frequency',
    definition: 'The drift-selection-mutation stationary frequency proportional to exp(S_i) normalized across allelic classes.',
    definitionZh: '漂变-选择-突变平稳分布下与 exp(S_i) 成正比的各等位基因稳态概率。',
    reviewNotes: 'Textbook calibration from Chapter 7: Boltzmann stationary distribution over scaled fitness S_i.',
  });

  addGroup(['chapter8::formula_8.16c::defined::H_{12}'], {
    conceptName: 'Garud H12 Haplotype Homozygosity',
    definition: 'Haplotype homozygosity merging the two most frequent haplotypes into a single frequency class to detect both hard and soft sweeps.',
    definitionZh: '将两个最高频单倍型合并计算同质性的统计量 H12，能同时检测硬选择清扫与软选择清扫。',
    reviewNotes: 'Textbook calibration from Chapter 8: H_12 detects soft and hard selective sweeps.',
  });

  addGroup(['chapter8::formula_8.24a::defined::\\lambda'], {
    conceptName: 'Recurrent Sweep Arrival Rate',
    definition: 'The effective rate at which beneficial substitutions occur along a chromosome and reduce linked neutral variation.',
    definitionZh: '基因组区域内有利突变固定（选择清扫）事件发生并拖累降低连锁中性多态性的有效速率。',
    reviewNotes: 'Textbook calibration from Chapter 8: lambda = theta_b s recurrent sweep rate.',
  });

  addGroup(['chapter8::formula_8.1b::defined::\\delta_{q}'], {
    conceptName: 'Background-Linked Frequency Contrast',
    definition: 'The difference in neutral marker frequency between beneficial-allele and ancestral-allele genetic backgrounds.',
    definitionZh: '有利等位基因背景与祖先等位基因背景上中性连锁标记的频率差值。',
    reviewNotes: 'Textbook calibration from Chapter 8: delta_q denotes initial linkage contrast.',
  });

  addGroup(['chapter8::formula_8.17a::defined::\\Pr_{sv}'], {
    conceptName: 'Standing-Variation Sweep Probability',
    definition: 'The probability that adaptation proceeds via fixation of a previously neutral or deleterious standing variant rather than a new mutation.',
    definitionZh: '适应性进化通过群体中预先存在的现存遗传变异固定而非等待新发突变完成的概率。',
    reviewNotes: 'Textbook calibration from Chapter 8: Pr_sv denotes standing-variation sweep probability.',
  });

  addGroup(['chapter9::formula_9.21c::defined::t'], {
    conceptName: 'Theta-Difference Z-Type Statistic',
    definition: 'Standardized contrast between two infinite-sites diversity estimators scaled by the standard error of their difference.',
    definitionZh: '两个无穷位点突变参数估计量之差除以差值标准误构造的标准化检验统计量。',
    reviewNotes: 'Textbook calibration from Chapter 9: standardized difference between theta estimators.',
  });

  addGroup(['chapter9::formula_9.23a::defined::g'], {
    conceptName: 'Weighted Site-Frequency Linear Functional',
    definition: 'A linear combination of site-frequency spectrum counts zeta_i used to build generalized neutrality tests.',
    definitionZh: '对位点频率谱各频率类数目加权求和构造广义中性检验统计量的线性泛函。',
    reviewNotes: 'Textbook calibration from Chapter 9: g denotes weighted linear combination of SFS.',
  });

  addGroup(['chapter9::formula_9.25a::defined::\\alpha'], {
    conceptName: 'Beta-Distribution Shape Parameter Alpha',
    definition: 'First shape parameter mapping bounded Tajima D values onto an approximate Beta distribution.',
    definitionZh: '将 Tajima D 统计量变换近似为 Beta 分布时的第一形状参数 alpha。',
    reviewNotes: 'Textbook calibration from Chapter 9: Beta shape parameter alpha for Tajima D.',
  });

  addGroup(['chapter9::formula_9.25b::defined::\\Pi_{min}'], {
    conceptName: 'Minimum Pairwise Nucleotide Diversity',
    definition: 'The lower bound on average pairwise differences given S segregating sites across n sequences.',
    definitionZh: '在样本数 n 和分离位点数 S 给定的情况下，平均成对差异数所能取到的理论最小值。',
    reviewNotes: 'Textbook calibration from Chapter 9: Pi_min denotes lower bound of pairwise differences.',
  });

  addGroup(['chapter9::formula_9.26e::defined::\\alpha_F'], {
    conceptName: 'Fu-Li F* Variance Linear Coefficient',
    definition: 'Sample-size coefficient multiplying S in the variance denominator of Fu and Li F* neutrality statistic.',
    definitionZh: 'Fu-Li F* 检验统计量方差分母中与分离位点数 S 相乘的线性系数。',
    reviewNotes: 'Textbook calibration from Chapter 9: alpha_F coefficient in Fu and Li F* variance.',
  });

  addGroup(['chapter9::formula_9.27a::defined::\\widehat{\\theta}_H'], {
    conceptName: 'Fay-Wu Theta_H Estimator',
    definition: 'High-frequency derived-allele weighted mutation rate estimator emphasizing hitchhiking peaks.',
    definitionZh: '重点对高频衍生等位基因赋权的突变参数估计量 theta_H，用于配合构造 Fay-Wu H 检验。',
    reviewNotes: 'Textbook calibration from Chapter 9: Fay and Wu theta_H estimator.',
  });

  addGroup(['chapter9::formula_9.35c::defined::H_{2}'], {
    conceptName: 'Secondary Haplotype Homozygosity H2',
    definition: 'Haplotype homozygosity computed after excluding the single most frequent haplotype to distinguish soft from hard sweeps.',
    definitionZh: '排除最高频单倍型后其余单倍型平方和所测度的次级纯合度统计量 H2，用于区分软清扫与硬清扫。',
    reviewNotes: 'Textbook calibration from Chapter 9: Garud H_2 excludes the most common haplotype.',
  });

  addGroup(['chapter9::formula_9.36b::defined::Z_{nS}'], {
    conceptName: 'Kelly Z_nS Linkage Statistic',
    definition: 'Average pairwise squared correlation r_ij^2 across all pairs of segregating sites in a genomic window.',
    definitionZh: '窗口内全部成对分离位点之间连锁不平衡相关系数平方 r_ij^2 的均值（Kelly Z_nS 统计量）。',
    reviewNotes: 'Textbook calibration from Chapter 9: Kelly Z_nS average pairwise r^2.',
  });

  addGroup(['chapter9::formula_9.39a::defined::x'], {
    conceptName: 'Marker Decay Trajectory Near Sweep',
    definition: 'Exponential recombination-driven decay of marker allele frequency excess relative to the selected haplotype.',
    definitionZh: '受重组影响，紧密连锁中性等位基因频率随世代按指数规律向背景均值衰减的轨迹。',
    reviewNotes: 'Textbook calibration from Chapter 9: x(t) marker frequency decay around sweep allele.',
  });

  addGroup(['chapter9::formula_9.39b::defined::t'], {
    conceptName: 'Haplotype Decay Age Estimate',
    definition: 'Time in generations since a sweep inferred from recombination rate c and remaining linkage decay x.',
    definitionZh: '由重组率 c 与单倍型携带链残留程度推断选择清扫事件发生距今世代数的时间估计。',
    reviewNotes: 'Textbook calibration from Chapter 9: t haplotype age estimate.',
  });

  addGroup(['chapter9::formula_9.12::defined::T_{F L K}'], {
    conceptName: 'Bonhomme FLK Differentiation Statistic',
    definition: 'Population-tree covariance corrected F_ST test statistic accounting for hierarchical shared ancestry.',
    definitionZh: '扣除群体系统发育共享漂变协方差结构后的广义群体分化检验统计量（FLK）。',
    reviewNotes: 'Textbook calibration from Chapter 9: T_FLK statistic.',
  });

  addGroup(['chapter9::formula_9.40::defined::rEHH_{i}'], {
    conceptName: 'Relative Extended Haplotype Homozygosity',
    definition: 'Ratio of a focal allele extended haplotype homozygosity to the average EHH of alternative alleles at the same distance.',
    definitionZh: '核心位点目标等位基因的延伸单倍型纯合度（EHH）与同一距离处其余等位基因平均 EHH 的比值。',
    reviewNotes: 'Textbook calibration from Chapter 9: rEHH relative extended haplotype homozygosity.',
  });

  addGroup(['chapter10::formula_10.10::defined::\\alpha'], {
    conceptName: 'Adaptive Substitution Fraction Alpha',
    definition: 'Estimated proportion of fixed interspecific divergence differences driven by positive adaptive selection.',
    definitionZh: '物种间固定替换差异中由正向适应性选择而非中性/近中性过程固定的比例 alpha。',
    reviewNotes: 'Textbook calibration from Chapter 10: alpha adaptive substitution fraction.',
  });

  addGroup(['chapter10::formula_10.13b::defined::G'], {
    conceptName: 'Sawyer-Hartl Divergence Integral',
    definition: 'Poisson random-field integral weighting fixed interspecific divergence by selection coefficient gamma.',
    definitionZh: '泊松随机场（PRF）模型中按选择强度 gamma 对物种间固定分化期望进行积分的核函数。',
    reviewNotes: 'Textbook calibration from Chapter 10: G(n, gamma) PRF divergence function.',
  });

  addGroup(['chapter10::formula_10.16d::defined::\\lambda'], {
    conceptName: 'PRF Adaptive Substitution Rate',
    definition: 'Rate of adaptive amino-acid or site substitutions predicted from scaled selection intensity gamma and beneficial mutation rate.',
    definitionZh: '由无量纲选择强度 gamma 与有利突变率共同决定的适应性替代速率。',
    reviewNotes: 'Textbook calibration from Chapter 10: lambda = 2 gamma mu_b adaptive substitution rate.',
  });

  addGroup(['chapter10::formula_10.25b::defined::\\gamma'], {
    conceptName: 'Scaled Adaptive Selection Intensity',
    definition: 'Effective selection strength inferred from excess d_N/d_S omega above neutral fraction f divided by 2 p_b.',
    definitionZh: '由非同义/同义替代率比 omega 超出中性部分及有利突变占比反推的无量纲选择强度。',
    reviewNotes: 'Textbook calibration from Chapter 10: gamma selection intensity inferred from omega.',
  });

  addGroup(['chapter10::formula_10.18::defined::Q_{ij}'], {
    conceptName: 'Codon Substitution Rate Matrix',
    definition: 'Continuous-time Markov instantaneous rate matrix governing evolutionary transitions among sense codons.',
    definitionZh: '描述连续时间马尔可夫密码子替换模型中各正义密码子之间瞬时替换速率的转移速率矩阵。',
    reviewNotes: 'Textbook calibration from Chapter 10: Q_ij codon instantaneous rate matrix.',
  });

  addGroup(['chapter10::formula_10.19::defined::\\mathbf{P}'], {
    conceptName: 'Codon Transition Probability Matrix',
    definition: 'Matrix exponential exp(Q t) giving exact substitution probabilities among codons over evolutionary branch length t.',
    definitionZh: '经分支长度 t 积分得到的密码子状态转移概率矩阵 P(t) = exp(Q t)。',
    reviewNotes: 'Textbook calibration from Chapter 10: P(t) = exp(Qt) codon transition matrix.',
  });

  addGroup(['chapter11::formula_11.3b::defined::\\gamma_t'], {
    conceptName: 'Two-Locus Three-Allele Identity Coefficient',
    definition: 'Time-dependent probability measuring joint identity-by-descent configuration across three sampled alleles at generation t.',
    definitionZh: '刻画第 t 代三个抽样等位基因之间同源相同（IBD）联合构型的动态一致系数。',
    reviewNotes: 'Textbook calibration from Chapter 11: gamma_t identity coefficient.',
  });

  addGroup(['chapter11::formula_11.5::defined::G'], {
    conceptName: 'Inbred Multilocus Genotypic Value',
    definition: 'Individual genotypic value decomposed using identity indicators phi and allelic/dominance genetic effects across loci.',
    definitionZh: '基于位点纯合/同源状态指示变量与加性、显性效应分解的近交个体基因型值。',
    reviewNotes: 'Textbook calibration from Chapter 11: G inbred multilocus genotypic value.',
  });

  addGroup(['chapter11::formula_11.6a::defined::G^{2}'], {
    conceptName: 'Second Moment of Inbred Genotypic Value',
    definition: 'Expected squared genotypic value across loci incorporating dominance and inbreeding depression shift terms.',
    definitionZh: '包含显性效应与近交衰退偏移在内的个体基因型值二阶期望矩。',
    reviewNotes: 'Textbook calibration from Chapter 11: E[G^2] second moment under drift and nonadditivity.',
  });

  addGroup(['chapter11::formula_11.27::defined::\\sigma_{A,T}^{2}'], {
    conceptName: 'Total Subdivided Additive Variance',
    definition: 'Equilibrium additive genetic variance maintained across d demes connected by migration rate m under drift and mutation.',
    definitionZh: '由迁移率 m 连接的 d 个亚群在漂变与突变平衡下共同维持的总加性遗传方差。',
    reviewNotes: 'Textbook calibration from Chapter 11: sigma_{A,T}^2 total additive variance across demes.',
  });

  addGroup(['chapter12::formula_12.9a::defined::F_{CV}'], {
    conceptName: 'Lande Constant Variance Test Statistic',
    definition: 'Ratio of observed among-line phenotypic variance to neutral expectation under constant heritability and genetic drift.',
    definitionZh: 'Lande 恒定遗传力中性漂变检验统计量：实测品系间方差与纯漂变理论期望方差之比。',
    reviewNotes: 'Textbook calibration from Chapter 12: F_CV Lande constant-variance test.',
  });

  addGroup(['chapter12::formula_12.23b::defined::\\gamma'], {
    conceptName: 'Random-Walk Excursion Statistic',
    definition: 'Standardized maximum cumulative departure of a phenotypic evolutionary time series from a symmetric Brownian motion.',
    definitionZh: '进化时间序列中累积表型位移偏离对称随机游走（布朗运动）的最大标准化统计量。',
    reviewNotes: 'Textbook calibration from Chapter 12: gamma Brownian excursion test statistic.',
  });

  addGroup(['chapter12::formula_12.27b::defined::\\widehat{P}_{ST,L}'], {
    conceptName: 'Lower-Bound Phenotypic Divergence P_ST',
    definition: 'Phenotypic population divergence index serving as a conservative surrogate for quantitative genetic Q_ST.',
    definitionZh: '用表型方差分量结合比例系数近似量化遗传分化指标 Q_ST 的群体表型分化指数 P_ST。',
    reviewNotes: 'Textbook calibration from Chapter 12: P-hat_{ST,L} phenotypic divergence index.',
  });

  addGroup([
    'chapter12::formula_12.26b::defined::Q_{ST}',
    'chapter12::formula_12.30c::defined::Q_{ST}',
  ], {
    conceptName: 'Quantitative Trait Differentiation Q_ST',
    definition: 'Spitze quantitative-genetic index measuring the fraction of additive genetic variance partitioned among subpopulations.',
    definitionZh: '度量数量性状总加性遗传方差中分布于亚群之间份额的遗传分化指数 Q_ST。',
    canonicalConceptId: 'canonical_ch12_qst',
    canonicalConceptName: 'Quantitative Trait Differentiation Q_ST',
    reviewNotes: 'Textbook calibration from Chapter 12: Q_ST quantitative divergence index.',
  });

  addGroup(['chapter13::formula_13.27b::defined::\\beta'], {
    conceptName: 'Log-Mean-Fitness Selection Gradient',
    definition: 'Partial derivative of log mean population fitness with respect to the phenotypic mean, equal to the selection gradient.',
    definitionZh: '群体平均对数适合度对表型均值的偏导数，即群体均值进化动态中的方向选择梯度。',
    reviewNotes: 'Textbook calibration from Chapter 13: beta = partial ln W-bar / partial mu.',
  });

  addGroup([
    'chapter13::formula_13.16b::defined::r',
  ], {
    conceptName: 'Trait Repeatability',
    definition: 'Intraclass correlation measuring the fraction of phenotypic variance caused by permanent genetic and environmental effects across repeated records.',
    definitionZh: '重复性：同个体多次测定中永久遗传与永久环境效应所占总表型方差的组内相关系数比例。',
    reviewNotes: 'Textbook calibration from Chapter 13: r denotes repeatability across repeated measurements.',
  });

  addGroup(['chapter14::formula_14.10a::defined::\\ell'], {
    conceptName: 'Logistic Probability Function',
    definition: 'The inverse-logit sigmoid transformation mapping a latent liability score z onto event probability in (0, 1).',
    definitionZh: '将连续潜在易感性得分 z 映射为 (0, 1) 区间事件发生概率的 Logistic（逆 logit）连接函数。',
    reviewNotes: 'Textbook calibration from Chapter 14: ell(z) logistic function for binary traits.',
  });

  addGroup(['chapter15::formula_15.4b::defined::R_{A A}'], {
    conceptName: 'Additive Epistasis Transient Response',
    definition: 'Cumulative response from additive-by-additive epistatic variance decaying via recombination c over t generations.',
    definitionZh: '加性×加性上位方差通过重组系数 c 随世代 t 逐步释放并衰减的选择响应分量。',
    reviewNotes: 'Textbook calibration from Chapter 15: R_{AA}(t) additive-by-additive response.',
  });

  addGroup(['chapter15::formula_15.6a::defined::\\widetilde{R}_{AA}'], {
    conceptName: 'Asymptotic Additive-Epistatic Response',
    definition: 'Long-term permanent genetic gain from additive-by-additive epistasis remaining after recombination dissipates transient disequilibrium.',
    definitionZh: '重组消解暂态连锁不平衡后加性×加性上位方差在无限世代趋近的渐近永久选择响应。',
    reviewNotes: 'Textbook calibration from Chapter 15: R-tilde_{AA} asymptotic epistatic response.',
  });

  addGroup(['chapter16::formula_16.13d::defined::\\widetilde h^2'], {
    conceptName: 'Bulmer-Equilibrium Heritability',
    definition: 'Asymptotic reduced narrow-sense heritability reached when directional selection reduction of variance balances recombination restoration.',
    definitionZh: '方向选择造成的 Bulmer 方差削减与自由重组恢复达到动态平衡时的稳态遗传力。',
    reviewNotes: 'Textbook calibration from Chapter 16: Bulmer equilibrium heritability under truncation selection.',
  });

  addGroup(['chapter17::formula_17.10b::defined::R_{A_{m}}'], {
    conceptName: 'Variance-Canalization Direct Trait Response',
    definition: 'Response in the mean trait value when selection acts simultaneously on trait mean and environmental variance sensitivity.',
    definitionZh: '同时受性状均值与环境方差敏感度遗传力影响下的方向选择均值响应。',
    reviewNotes: 'Textbook calibration from Chapter 17: R_{A_m} trait-mean response in variance selection model.',
  });

  addGroup(['chapter17::formula_17.11::defined::V_i'], {
    conceptName: 'Within-Individual Sample Variance',
    definition: 'Sample variance computed across n repeated phenotypic measurements on individual i to estimate micro-environmental sensitivity.',
    definitionZh: '基于个体 i 的 n 次重复表型观测值计算的个体内样本方差，用于度量微环境敏感性。',
    reviewNotes: 'Textbook calibration from Chapter 17: V_i within-individual variance across repeated records.',
  });

  addGroup(['chapter17::formula_17.12::defined::R_{A_{v}}'], {
    conceptName: 'Genetic Variance-Sensitivity Response',
    definition: 'Predicted selection response in the log-environmental-variance breeding value from repeated phenotypic records.',
    definitionZh: '利用个体重复测量记录直接选择环境方差育种值所预测的响应。',
    reviewNotes: 'Textbook calibration from Chapter 17: R_{A_v} response in environmental variance.',
  });

  addGroup(['chapter18::formula_18.26a::defined::\\overline{z}_{u,t}'], {
    conceptName: 'Upward-Selected Line Mean',
    definition: 'Mean phenotypic value in the high-selected line at generation t decomposing into genetic trend, drift, and environmental deviation.',
    definitionZh: '双向选择实验中正向（高选）品系在第 t 代的平均表型值，分解为遗传趋势、漂变与环境偏离之和。',
    reviewNotes: 'Textbook calibration from Chapter 18: z-bar_{u,t} mean of upward-selected line.',
  });

  addGroup(['chapter18::formula_18.26b::defined::\\overline{z}_{d,t}'], {
    conceptName: 'Downward-Selected Line Mean',
    definition: 'Mean phenotypic value in the low-selected line at generation t used to cancel common environmental trends against upward lines.',
    definitionZh: '双向选择实验中反向（低选）品系在第 t 代的平均表型值，与高选品系作差可抵消共同环境趋势。',
    reviewNotes: 'Textbook calibration from Chapter 18: z-bar_{d,t} mean of downward-selected line.',
  });

  addGroup(['chapter18::formula_18.27a::defined::R_{t}'], {
    conceptName: 'Divergent One-Generation Response',
    definition: 'Single-generation realized divergence increment measured as the step change in difference between high and low lines.',
    definitionZh: '双向选择实验中每一代高选品系与低选品系均值差的单代净响应增量。',
    reviewNotes: 'Textbook calibration from Chapter 18: R_t per-generation divergent response.',
  });

  addGroup([
    'chapter18::formula_18.42a::defined::I_{k}',
    'chapter18::formula_18.42b::defined::I_{k}',
  ], {
    conceptName: 'Generation-k Inbreeding Depression',
    definition: 'Cumulative reduction in line mean at generation k combining baseline dominance and quadratic allele-frequency drift.',
    definitionZh: '第 k 代由基础显性负荷与等位基因频率漂变共同造成的近交衰退幅度。',
    canonicalConceptId: 'canonical_ch18_inbreeding_dep',
    canonicalConceptName: 'Generation-k Inbreeding Depression',
    reviewNotes: 'Textbook calibration from Chapter 18: I_k inbreeding depression accounting for drift.',
  });

  addGroup(['chapter19::formula_19.3e::defined::\\mathbf{H}'], {
    conceptName: 'Linear Model Projection Hat Matrix',
    definition: 'Idempotent projection matrix mapping observed responses onto predicted fixed-effect means in least squares.',
    definitionZh: '将观测向量正交投影到固定效应列空间拟合值的线性模型幂等投影（帽子）矩阵。',
    reviewNotes: 'Textbook calibration from Chapter 19: H projection hat matrix.',
  });

  addGroup(['chapter19::formula_19.5c::defined::\\mathbf{V a r}'], {
    conceptName: 'BLUP Prediction Error Covariance Matrix',
    definition: 'Sampling covariance matrix sigma_e^2 C_22 of prediction errors between estimated and true random breeding values.',
    definitionZh: 'BLUP 混合模型方程逆矩阵对应分块给出的育种值预测误差协方差矩阵（PEV）。',
    reviewNotes: 'Textbook calibration from Chapter 19: C_22 prediction error variance matrix.',
  });

  addGroup(['chapter19::formula_19.15b::defined::\\sigma_{s_{i}}^{2}'], {
    conceptName: 'Mendelian Sampling Variance',
    definition: 'Half the non-inbred additive genetic variance (1 - f-bar_i) sigma_a^2 / 2 generated by independent gamete segregation.',
    definitionZh: '由双亲配子随机孟德尔分离产生、经父母平均近交系数修正的孟德尔抽样方差。',
    reviewNotes: 'Textbook calibration from Chapter 19: sigma_{s_i}^2 Mendelian sampling variance.',
  });

  addGroup(['chapter19::formula_19.18c::defined::\\mathbf{A}'], {
    conceptName: 'Additive Genetic Relationship Matrix',
    definition: 'Pedigree-based numerator relationship matrix A = T Lambda T^T encoding expected pairwise coancestry among individuals.',
    definitionZh: '基于系谱分解 A = T Lambda T^T 的加性亲缘关系（分子亲缘）矩阵，刻画个体间期望遗传相似性。',
    reviewNotes: 'Textbook calibration from Chapter 19: A additive numerator relationship matrix.',
  });

  addGroup(['chapter19::formula_19.26b::defined::D_{ij}'], {
    conceptName: 'Dominance Relationship Coefficient',
    definition: 'Probability that two individuals share both alleles identical by descent at a locus computed from parental additive relationships.',
    definitionZh: '两个体在某位点同时继承同一对祖先等位基因（同源双等位共享）的显性亲缘关系矩阵元素。',
    reviewNotes: 'Textbook calibration from Chapter 19: D_ij dominance relationship entry.',
  });

  addGroup(['chapter20::formula_20.19a::defined::b_{A}'], {
    conceptName: 'Breeding-Value Fitness Regression Slope',
    definition: 'Regression coefficient of relative fitness on additive breeding value tested for equality against phenotypic slope b_z.',
    definitionZh: '相对适合度对加性育种值的线性回归斜率，用于检验 Rausher 环境协方差一致性条件。',
    reviewNotes: 'Textbook calibration from Chapter 20: b_A breeding-value fitness regression slope.',
  });

  addGroup([
    'chapter20::formula_20.23d::defined::\\widehat{\\theta}_{xy}',
    'chapter20::formula_20.23i::defined::\\theta_{xy}',
  ], {
    conceptName: 'Marker-Based Pairwise Coancestry',
    definition: 'Genomic similarity coefficient between individuals x and y estimated relative to base-population allele frequencies.',
    definitionZh: '利用全基因组分子标记相对于基础群体等位基因频率估计的个体对（x, y）共祖系数。',
    canonicalConceptId: 'canonical_ch20_marker_theta',
    canonicalConceptName: 'Marker-Based Pairwise Coancestry',
    reviewNotes: 'Textbook calibration from Chapter 20: theta_xy marker-inferred coancestry.',
  });

  addGroup(['chapter20::formula_20.24g::defined::PEV_{ii}'], {
    conceptName: 'Individual Breeding-Value PEV',
    definition: 'Prediction error variance (1 - rho_i^2) sigma^2(A) for an individual estimated breeding value.',
    definitionZh: '个体预测育种值的预测误差方差 PEV_ii = (1 - rho_i^2) sigma^2(A)。',
    reviewNotes: 'Textbook calibration from Chapter 20: PEV_ii prediction error variance.',
  });

  addGroup(['chapter20::formula_20.27c::defined::\\mathbf{G}'], {
    conceptName: 'Trait-Fitness Additive Covariance Matrix',
    definition: 'Bivariate additive genetic variance-covariance matrix linking trait z and relative fitness w in an animal model.',
    definitionZh: '双变量动物模型中联结目标性状 z 与相对适合度 w 的二阶加性遗传方差-协方差矩阵 G。',
    reviewNotes: 'Textbook calibration from Chapter 20: bivariate G matrix for z and fitness w.',
  });

  addGroup([
    'chapter21::formula_21.9c::defined::t_{n}',
    'chapter21::formula_21.37a::defined::t_{n}',
  ], {
    conceptName: 'Family Mean Intraclass Correlation',
    definition: 'Correlation of family mean deviations arising from individual intraclass correlation t and family size n.',
    definitionZh: '在成员间组内相关 t 与家系规模 n 下，不同家系成员与家系均值间的等效相关度 t_n。',
    canonicalConceptId: 'canonical_ch21_tn_corr',
    canonicalConceptName: 'Family Mean Intraclass Correlation',
    reviewNotes: 'Textbook calibration from Chapter 21: t_n family-mean correlation function.',
  });

  addGroup([
    'chapter21::formula_21.13b::defined::R_{F D}',
    'chapter21::formula_21.19::defined::R_{F D}',
    'chapter21::formula_21.21::defined::R_{F D}',
  ], {
    conceptName: 'Within-Family Deviation Response',
    definition: 'Selection response achieved by selecting individuals based on deviations from their own sample family mean.',
    definitionZh: '以个体表型相对其样本家系均值的偏离量作为选择标准时所得的家系内选择响应 R_FD。',
    canonicalConceptId: 'canonical_ch21_within_family_dev_resp',
    canonicalConceptName: 'Within-Family Deviation Response',
    reviewNotes: 'Textbook calibration from Chapter 21: R_FD within-family deviation selection response.',
  });

  addGroup(['chapter21::formula_21.17::defined::R_{s i b}'], {
    conceptName: 'Full-Sib Family Selection Response',
    definition: 'Response to selection among family groups using sibling phenotypic means rather than individual values.',
    definitionZh: '利用同胞家系均值替代个体表型值进行家系间选择所得的同胞选择响应 R_sib。',
    reviewNotes: 'Textbook calibration from Chapter 21: R_sib sib-selection response.',
  });

  addGroup([
    'chapter21::formula_21.18a::defined::R_{pt}',
    'chapter21::formula_21.18b::defined::R_{pt}',
  ], {
    conceptName: 'Progeny-Test Selection Response',
    definition: 'Genetic gain achieved by selecting parents based on the average phenotypic performance of their half-sib progeny.',
    definitionZh: '依据半同胞子代平均表现对亲本进行后裔测定选择所获得的遗传响应 R_pt。',
    canonicalConceptId: 'canonical_ch21_progeny_test_resp',
    canonicalConceptName: 'Progeny-Test Selection Response',
    reviewNotes: 'Textbook calibration from Chapter 21: R_pt progeny-test selection response.',
  });

  addGroup([
    'chapter21::formula_21.20::defined::R_{WF}',
    'chapter21::formula_21.22a::defined::R_{WF}',
    'chapter21::formula_21.22b::defined::R_{WF}',
  ], {
    conceptName: 'Infinite-Family Within-Family Response',
    definition: 'Theoretical within-family selection response when family means are known without finite-sample error.',
    definitionZh: '家系真实均值已知（家系规模充分大）情形下的家系内选择理论响应 R_WF。',
    canonicalConceptId: 'canonical_ch21_rwf_resp',
    canonicalConceptName: 'Infinite-Family Within-Family Response',
    reviewNotes: 'Textbook calibration from Chapter 21: R_WF theoretical within-family response.',
  });

  addGroup(['chapter21::formula_21.24a::defined::\\widehat{h}_{r,x}^{2}'], {
    conceptName: 'Selector-Specific Realized Heritability',
    definition: 'Empirical ratio of response R_x to selection differential S_x under a given family or individual selection unit x.',
    definitionZh: '针对特定家系或个体选择单元 x 的实测选择响应 R_x 与选择差 S_x 之比（实现遗传力）。',
    reviewNotes: 'Textbook calibration from Chapter 21: realized heritability for selection scheme x.',
  });

  addGroup(['chapter21::formula_21.34a::defined::G_{1234}'], {
    conceptName: 'Autotetraploid Genotypic Value',
    definition: 'Additive, diallelic, triallelic, and quadriallelic genetic value expansion across four homologous gene copies.',
    definitionZh: '同源四倍体单个位点四个等位基因之间包含加性、双显、三显与四显相互作用的基因型值分解。',
    reviewNotes: 'Textbook calibration from Chapter 21: G_{1234} autotetraploid genotypic value.',
  });

  addGroup(['chapter21::formula_21.38a::defined::t'], {
    conceptName: 'Family-Selection Advantage Threshold',
    definition: 'Critical intraclass correlation condition under which family-based selection outperforms mass individual selection.',
    definitionZh: '家系选择效率超过个体群体混合选择所需满足的组内表型相关阈值条件。',
    reviewNotes: 'Textbook calibration from Chapter 21: threshold condition on intraclass correlation t.',
  });

  addGroup([
    'chapter21::formula_21.44::defined::R_{E R}',
    'chapter21::formula_21.45::defined::R_{ER}',
  ], {
    conceptName: 'Ear-to-Row Selection Response',
    definition: 'Combined half-sib family and replicated-plot breeding gain obtained under Lonnquist ear-to-row maize selection.',
    definitionZh: '玉米穗行法选择中结合半同胞家系与多重复小区测定所得到的预期遗传进展 R_ER。',
    canonicalConceptId: 'canonical_ch21_ear_to_row',
    canonicalConceptName: 'Ear-to-Row Selection Response',
    reviewNotes: 'Textbook calibration from Chapter 21: R_ER ear-to-row selection response.',
  });

  addGroup([
    'chapter21::formula_21.50a::defined::I_{i j}',
    'chapter21::formula_21.50b::defined::I_{ij}',
  ], {
    conceptName: 'Combined Family-Individual Index',
    definition: 'Weighted linear index combining individual within-family deviation and family mean for joint selection.',
    definitionZh: '同时对家系内个体偏离与家系均值赋予最优权重构造的联合选择指数 I_{ij}。',
    canonicalConceptId: 'canonical_ch21_family_index',
    canonicalConceptName: 'Combined Family-Individual Index',
    reviewNotes: 'Textbook calibration from Chapter 21: I_{ij} combined family index.',
  });

  addGroup([
    'chapter21::formula_21.51::defined::R_{I}',
    'chapter21::formula_21.53c::defined::R_{I}',
  ], {
    conceptName: 'Family-Index Selection Response',
    definition: 'Predicted genetic gain when parents are chosen by ranking the combined individual-and-family index.',
    definitionZh: '依据联合家系-个体选择指数排序留种所预测的每代选择响应 R_I。',
    canonicalConceptId: 'canonical_ch21_ri_resp',
    canonicalConceptName: 'Family-Index Selection Response',
    reviewNotes: 'Textbook calibration from Chapter 21: R_I family-index selection response.',
  });

  addGroup(['chapter21::formula_21.56a::defined::R_{LI}'], {
    conceptName: 'Lush Optimal Index Response',
    definition: 'Maximum achievable genetic gain using Lush optimal weights between individual performance and family mean.',
    definitionZh: '采用 Lush 最优家系权重时混合个体与家系信息所能达到的理论最大选择响应 R_LI。',
    reviewNotes: 'Textbook calibration from Chapter 21: R_LI Lush optimal family index response.',
  });

  addGroup(['chapter21::formula_21.57a::defined::M_{e}'], {
    conceptName: 'Intraclass-Adjusted Sample Size',
    definition: 'Effective number of independent observations accounting for intraclass correlation t among M families of size n.',
    definitionZh: '在存在组内相关 t 的家系结构下用于校正顺序统计量选择强度的等效独立样本量 M_e。',
    reviewNotes: 'Textbook calibration from Chapter 21: M_e effective sample size for correlated family draws.',
  });

  addGroup(['chapter22::formula_22.6b::defined::h_{d^{\prime}}^{2}'], {
    conceptName: 'Direct-Effect Heritability',
    definition: 'Proportion of phenotypic variance attributable exclusively to direct genetic effects rather than social indirect effects.',
    definitionZh: '仅由个体自身直接加性遗传效应贡献的方差占表型方差的比例。',
    reviewNotes: 'Textbook calibration from Chapter 22: direct heritability excluding associative effects.',
  });

  addGroup(['chapter22::formula_22.7a::defined::T^{2}'], {
    conceptName: 'Total Heritable Variance Ratio T^2',
    definition: 'Ratio of total breeding-value variance (including indirect social genetic effects) to individual phenotypic variance.',
    definitionZh: '包含社会间接遗传效应在内的总育种值方差与个体表型方差之比 T^2。',
    reviewNotes: 'Textbook calibration from Chapter 22: T^2 total heritable variance ratio.',
  });

  addGroup([
    'chapter22::formula_22.17a::defined::R_{d}',
    'chapter22::formula_22.27a::defined::R_{d}',
  ], {
    conceptName: 'Direct-Effect Selection Response',
    definition: 'Change in the population mean of direct breeding values under individual or group selection.',
    definitionZh: '个体选择或群体选择下个体直接遗传效应育种值均值的每代响应 R_d。',
    canonicalConceptId: 'canonical_ch22_direct_response',
    canonicalConceptName: 'Direct-Effect Selection Response',
    reviewNotes: 'Textbook calibration from Chapter 22: R_d response in direct breeding value.',
  });

  addGroup(['chapter22::formula_22.35a::defined::\\mathbf{b}_{s}'], {
    conceptName: 'Optimal Social Selection Index Weights',
    definition: 'Weight vector balancing individual and social-partner phenotypes to maximize response in total breeding value.',
    definitionZh: '为使总育种值响应最大化而对个体与同伴表型赋权的最优社会选择指数系数向量。',
    reviewNotes: 'Textbook calibration from Chapter 22: b_s optimal social selection index weights.',
  });

  addGroup([
    'chapter22::formula_22.53b::defined::BV_{i}',
    'chapter22::formula_22.53c::defined::B V_{i}',
  ], {
    conceptName: 'Inclusive Breeding Value',
    definition: 'Hamiltonian sum of an individual direct breeding value plus relatedness-weighted associative effects on social partners.',
    definitionZh: '由个体自身直接育种值加上按亲缘关系系数加权的群体社会间接效应之和构成的广义育种值。',
    canonicalConceptId: 'canonical_ch22_inclusive_bv',
    canonicalConceptName: 'Inclusive Breeding Value',
    reviewNotes: 'Textbook calibration from Chapter 22: BV_i inclusive breeding value (Bijma theorem).',
  });

  addGroup(['chapter22::formula_22.60a::defined::g'], {
    conceptName: 'Social-to-Direct Fitness Gradient Ratio',
    definition: 'Ratio between indirect social fitness regression beta_{w_s|z} and direct fitness regression beta_{w_d|z}.',
    definitionZh: '社会同伴表型对焦点个体适合度的间接选择梯度与直接选择梯度之比。',
    reviewNotes: 'Textbook calibration from Chapter 22: g gradient ratio in contextual selection.',
  });

  addGroup(['chapter22::formula_22.64b::defined::\\beta_{w_{d}|z}'], {
    conceptName: 'Direct Contextual Fitness Gradient',
    definition: 'Partial regression of focal individual fitness on focal trait decomposed from group-mean and within-group slopes.',
    definitionZh: '由群组均值梯度与组内偏离梯度反解出的个体自身表型对适合度的直接偏回归斜率。',
    reviewNotes: 'Textbook calibration from Chapter 22: beta_{w_d|z} direct fitness gradient.',
  });

  addGroup(['chapter23::formula_23.2a::defined::\\Delta I_{t}'], {
    conceptName: 'Inbreeding-Depression Response Loss',
    definition: 'Negative shift in trait mean caused by accumulated inbreeding f_t under finite effective population size.',
    definitionZh: '有限有效群体中累计近交系数 f_t 引起选择响应平均性状值下降的近交衰退偏移量。',
    reviewNotes: 'Textbook calibration from Chapter 23: Delta I_t inbreeding-depression penalty.',
  });

  addGroup(['chapter23::formula_23.5b::defined::R_{\\infty}'], {
    conceptName: 'Asymptotic Cumulative Genetic Gain',
    definition: 'Ultimate permanent response after initial linkage disequilibrium and nonadditive transient gains equilibrate.',
    definitionZh: '经历足够世代重组平衡、暂态非加性成分消散后保留的长期累积永久遗传响应。',
    reviewNotes: 'Textbook calibration from Chapter 23: R_infty asymptotic response from ancestral regression.',
  });

  addGroup(['chapter23::formula_23.20b::defined::R_{S_{K}}'], {
    conceptName: 'Recurrent Selfing Cycle Response',
    definition: 'Average per-generation selection response achieved over cycles of K generations of selfing followed by outcrossing.',
    definitionZh: '每轮经历 K 代自交后再异交循环方案下，折算到单代的平均期望选择响应 R_{S_K}。',
    reviewNotes: 'Textbook calibration from Chapter 23: R_{S_K} recurrent selfing cycle response per generation.',
  });

  addGroup(['chapter23::formula_23.44::defined::I_{ij}'], {
    conceptName: 'Combined Family-Selfing Selection Index',
    definition: 'Index combining family-mean deviation and individual phenotype under selfed-family selection.',
    definitionZh: '自交家系选择中结合家系均值与个体观测值构建的联合选择指数。',
    reviewNotes: 'Textbook calibration from Chapter 23: I_{ij} combined index under selfing.',
  });

  addGroup(['chapter23::formula_23.55b::defined::b_{k}'], {
    conceptName: 'Cohort-Difference Index Weight',
    definition: 'Optimal regression weight placing weight on cross-cohort mean changes when predicting long-term gain.',
    definitionZh: '联合年龄/代群选择指数中，对相邻世代群均值之差赋权以预测长期遗传增益的最优回归系数。',
    reviewNotes: 'Textbook calibration from Chapter 23: b_k regression weight in combined cohort selection.',
  });

  addGroup(['chapter23::formula_23.61::defined::f'], {
    conceptName: 'Cohort-Weighted Population Inbreeding',
    definition: 'Mean inbreeding coefficient across age cohorts weighted by surviving cohort proportions pi_i(t).',
    definitionZh: '按年龄群分布权重 pi_i(t) 对各世代群近交系数加权平均得到的群体平均近交系数。',
    reviewNotes: 'Textbook calibration from Chapter 23: f(t) cohort-weighted population inbreeding coefficient.',
  });

  addGroup(['chapter24::formula_24.8b::defined::r_{H}'], {
    conceptName: 'Harmonic Mean Recombination Rate',
    definition: 'Harmonic average of pairwise recombination fractions across all locus pairs controlling linkage-disequilibrium persistence.',
    definitionZh: '所有位点对之间重组率的调和平均值，在多基因架构中主导连锁不平衡持久度与 Bulmer 效应。',
    reviewNotes: 'Textbook calibration from Chapter 24: r_H harmonic mean recombination rate.',
  });

  addGroup([
    'chapter24::formula_24.13a::defined::\\delta C_{ij}',
    'chapter24::formula_24.14a::defined::\\delta C_{i,j}',
    'chapter24::formula_24.14c::defined::\\delta C_{ij}',
  ], {
    conceptName: 'Within-Generation Disequilibrium Shift',
    definition: 'Selection-induced change in pairwise two-locus genetic covariance C_ij within a single generation.',
    definitionZh: '单代选择引起的两位点间加性遗传协方差（连锁不平衡分量）C_{ij} 的代内变化。',
    canonicalConceptId: 'canonical_ch24_delta_cij',
    canonicalConceptName: 'Within-Generation Disequilibrium Shift',
    reviewNotes: 'Textbook calibration from Chapter 24: delta C_ij within-generation disequilibrium change.',
  });

  addGroup(['chapter24::formula_24.18a::defined::M_{1}'], {
    conceptName: 'First Genotypic Cumulant',
    definition: 'Population mean of diploid genotypic values summed across single-locus first moments.',
    definitionZh: '各位点单基因一阶矩之和构成的二倍体基因型值分布一阶累积量（基因型均值）。',
    reviewNotes: 'Textbook calibration from Chapter 24: M_1 first genotypic moment/cumulant.',
  });

  addGroup(['chapter24::formula_24.18b::defined::M_{2}'], {
    conceptName: 'Second Genotypic Cumulant',
    definition: 'Equilibrium additive genetic variance expressed as the sum of single-locus second moments.',
    definitionZh: '各位点单基因二阶中心矩之和所表达的二阶基因型累积量（加性平衡方差）。',
    reviewNotes: 'Textbook calibration from Chapter 24: M_2 second genotypic cumulant.',
  });

  addGroup(['chapter24::formula_24.18c::defined::M_{3}'], {
    conceptName: 'Third Genotypic Cumulant',
    definition: 'Skewness moment of additive genotypic values governing asymmetric selection response and variance change.',
    definitionZh: '各位点三阶中心矩之和所刻画的基因型分布三阶累积量（决定偏度对选择下遗传方差的影响）。',
    reviewNotes: 'Textbook calibration from Chapter 24: M_3 third genotypic cumulant (skewness).',
  });

  addGroup(['chapter24::formula_24.18d::defined::M_{4}'], {
    conceptName: 'Fourth Genotypic Cumulant',
    definition: 'Excess kurtosis cumulant of additive genotypic values controlling deviation from Gaussian infinitesimal dynamics.',
    definitionZh: '刻画多基因型分布超额峰度、反映有限位点偏离正态无穷小模型程度的四阶累积量 M_4。',
    reviewNotes: 'Textbook calibration from Chapter 24: M_4 fourth genotypic cumulant (kurtosis).',
  });

  addGroup(['chapter24::formula_24.19a::defined::\\mu_{G}'], {
    conceptName: 'Mean Genotypic Value',
    definition: 'Expectation of total multilocus genotypic values across diploid loci equal to M_1.',
    definitionZh: '全部位点二倍体基因型值总和的期望均值 mu_G = M_1。',
    reviewNotes: 'Textbook calibration from Chapter 24: mu_G population mean genotypic value.',
  });

  addGroup(['chapter24::formula_24.20::defined::K_{4}'], {
    conceptName: 'Fourth Phenotypic Cumulant',
    definition: 'Fourth-order cumulant mu_4 - 3 mu_2^2 measuring non-Gaussian kurtosis of phenotypic distributions.',
    definitionZh: '度量表型分布非正态峰度的四阶累积量 K_4 = mu_4 - 3 mu_2^2。',
    reviewNotes: 'Textbook calibration from Chapter 24: K_4 fourth cumulant.',
  });

  addGroup(['chapter24::formula_24.21b::defined::H_{3}'], {
    conceptName: 'Probabilist Hermite Polynomial',
    definition: 'Orthogonal Hermite basis polynomials used in Gram-Charlier expansions of skewed or kurtotic distributions.',
    definitionZh: '在 Gram-Charlier 非正态展开中作为正交基的概率论厄米多项式 H_3, H_4, H_5。',
    reviewNotes: 'Textbook calibration from Chapter 24: H_3..H_5 Hermite polynomials.',
  });

  addGroup(['chapter24::formula_24.28a::defined::\\Delta\\mu_{G}'], {
    conceptName: 'Finite-Locus Mean Genetic Change',
    definition: 'One-generation change in mean genotypic value incorporating quadratic selection curvature and skewness M_3.',
    definitionZh: '包含二次选择曲率与三阶基因型偏度 M_3 修正的有限位点每代平均基因型值变化。',
    reviewNotes: 'Textbook calibration from Chapter 24: Delta mu_G short-term finite-locus mean change.',
  });

  addGroup([
    'chapter24::formula_24.28b::defined::\\Delta\\sigma_{A}^{2}',
    'chapter24::formula_24.30c::defined::\\Delta\\sigma_{A}^{2}',
    'chapter24::formula_24.33c::defined::\\Delta\\sigma_{A}^{2}',
  ], {
    conceptName: 'Additive Genetic Variance Change',
    definition: 'One-generation change in additive genetic variance driven by directional selection skewness, stabilizing curvature, and disequilibrium.',
    definitionZh: '单代选择中由偏度、方差选择曲率与连锁不平衡重组共同驱动的加性遗传方差变化量。',
    canonicalConceptId: 'canonical_ch24_delta_va',
    canonicalConceptName: 'Additive Genetic Variance Change',
    reviewNotes: 'Textbook calibration from Chapter 24: Delta sigma_A^2 one-generation additive variance change.',
  });

  addGroup(['chapter25::formula_25.2d::defined::\\widehat{p}_{0}'], {
    conceptName: 'Dudley Initial Frequency Estimator',
    definition: 'Castle-Wright-Dudley estimator of base-population increasing-allele frequency from bidirectional selection limits R_H and R_L.',
    definitionZh: '利用双向选择极限 R_H 与 R_L 估计初始群体增效等位基因频率 p_0 的 Dudley 估计量。',
    reviewNotes: 'Textbook calibration from Chapter 25: Dudley p_0-hat estimator.',
  });

  addGroup(['chapter25::formula_25.2e::defined::\\widehat{n}'], {
    conceptName: 'Dudley Effective Locus Number',
    definition: 'Estimator of the effective number of segregating QTL n-hat from bidirectional response limits and additive variance.',
    definitionZh: '结合双向选择极限响应与加性遗传方差估计有效数量性状基因座数目的 Dudley 估计量。',
    reviewNotes: 'Textbook calibration from Chapter 25: Dudley n-hat estimator of effective locus number.',
  });

  addGroup(['chapter25::formula_25.2f::defined::\\widehat{a}'], {
    conceptName: 'Dudley Average Allelic Effect',
    definition: 'Estimated average homozygous substitution effect per effective QTL from inverse directional selection limits.',
    definitionZh: '由双向选择极限倒数之和与加性遗传方差反推的平均单个 QTL 效应大小估计量。',
    reviewNotes: 'Textbook calibration from Chapter 25: Dudley a-hat estimator of allelic effect.',
  });

  addGroup([
    'chapter25::formula_25.10b::defined::R_{c}',
    'chapter25::formula_25.11a::defined::R_{c}',
  ], {
    conceptName: 'Saturated Cumulative Selection Curve',
    definition: 'Parametric exponential or hyperbolic curve modeling cumulative response approaching an empirical selection limit.',
    definitionZh: '用于拟合长期人工选择实验趋近选择极限轨迹的参数化指数或双曲累积响应曲线。',
    canonicalConceptId: 'canonical_ch25_rc_curve',
    canonicalConceptName: 'Saturated Cumulative Selection Curve',
    reviewNotes: 'Textbook calibration from Chapter 25: R_c(t) parametric response trajectory.',
  });

  addGroup([
    'chapter25::formula_25.12a::defined::\\widehat{p}',
    'chapter25::formula_25.15a::defined::\\widehat{p}',
  ], {
    conceptName: 'Balanced Lethal Frequency Equilibrium',
    definition: 'Equilibrium frequency of a recessive lethal or heterozygote-advantaged allele maintained by opposing directional selection.',
    definitionZh: '在隐性致死淘汰与人工方向选择（或杂合优势）拮抗平衡下维持的等位基因稳态频率。',
    canonicalConceptId: 'canonical_ch25_lethal_eq',
    canonicalConceptName: 'Balanced Lethal Frequency Equilibrium',
    reviewNotes: 'Textbook calibration from Chapter 25: p-hat equilibrium under selection-lethality balance.',
  });

  addGroup(['chapter25::formula_25.18a::defined::\\mu_{\\infty}'], {
    conceptName: 'Asymptotic Opposed-Selection Mean',
    definition: 'Equilibrium population mean where artificial directional selection exactly balances natural stabilizing selection.',
    definitionZh: '人工方向选择推动力与自然稳定化选择拉力相互抵消时群体达到的稳态表型均值。',
    reviewNotes: 'Textbook calibration from Chapter 25: mu_infty equilibrium mean under opposing selection.',
  });

  addGroup([
    'chapter26::formula_26.7a::defined::t_{FS}',
    'chapter26::formula_26.7b::defined::t_{FS}',
  ], {
    conceptName: 'Full-Sib Correlation Under Selection',
    definition: 'Full-sib family correlation of lifetime fitness contributions determining Robertson effective population size reduction.',
    definitionZh: '决定选择下有效群体大小 N_e 缩减程度的同胞家系长期遗传贡献组内相关性。',
    canonicalConceptId: 'canonical_ch26_tfs',
    canonicalConceptName: 'Full-Sib Correlation Under Selection',
    reviewNotes: 'Textbook calibration from Chapter 26: t_FS full-sib correlation in Robertson N_e reduction.',
  });

  addGroup(['chapter26::formula_26.26a::defined::f'], {
    conceptName: 'Hierarchical-Mating Inbreeding Level',
    definition: 'Expected inbreeding coefficient under structured unequal male and female mating ratios.',
    definitionZh: '非等比雄雌配种层级结构与家系规模下每代累计的群体近交系数。',
    reviewNotes: 'Textbook calibration from Chapter 26: f inbreeding under hierarchical mating.',
  });

  addGroup(['chapter26::formula_26.40::defined::I'], {
    conceptName: 'Long-Term Optimal Family Index',
    definition: 'Combined within-family and family-mean index tuning parameter lambda to balance short-term gain against inbreeding loss.',
    definitionZh: '通过调节家系权重 lambda 来平衡短期响应增益与长期近交漂变损失的最优长期选择指数。',
    reviewNotes: 'Textbook calibration from Chapter 26: optimal long-term index balancing gain and drift.',
  });

  addGroup(['chapter27::formula_27.1b::defined::p_b'], {
    conceptName: 'Fisher Beneficial Mutation Probability',
    definition: 'Fraction of isotropic random mutational vectors in n-dimensional phenotype space that move closer to the optimum.',
    definitionZh: '在 n 维表型几何空间中，各向同性随机突变矢量使个体更接近最适表型的有益突变概率。',
    reviewNotes: 'Textbook calibration from Chapter 27: Fisher geometric model beneficial mutation probability p_b.',
  });

  addGroup(['chapter27::formula_27.2a::defined::E[x_{1}]'], {
    conceptName: 'First Adaptive Step Scaled Distance',
    definition: 'Expected scaled step toward the optimum achieved by the first fixed beneficial mutation in Fisher-Kimura-Orr walks.',
    definitionZh: 'Fisher-Kimura-Orr 适应行走中首个被固定的有益突变跨越的标准化距离期望值。',
    reviewNotes: 'Textbook calibration from Chapter 27: E[x_1] first adaptive walk step.',
  });

  addGroup([
    'chapter27::formula_27.6a::defined::\\gamma',
    'chapter27::formula_27.6b::defined::\\gamma',
  ], {
    conceptName: 'Moving-Optimum Lag Ratio',
    definition: 'Dimensionless ratio measuring phenotypic lag relative to optimum velocity and mutation-selection tracking speed.',
    definitionZh: '刻画移动最适表型环境下群体均值追赶滞后幅度与突变-选择追踪速率对比的无量纲参数 gamma。',
    canonicalConceptId: 'canonical_ch27_moving_opt_gamma',
    canonicalConceptName: 'Moving-Optimum Lag Ratio',
    reviewNotes: 'Textbook calibration from Chapter 27: gamma lag-to-tracking ratio under moving optimum.',
  });

  addGroup(['chapter28::formula_28.2b::defined::K'], {
    conceptName: 'Mutation-Heritability Scaling Constant',
    definition: 'Proportionality factor linking mutational heritability h_m^2, mutation rate, and environmental variance in balance models.',
    definitionZh: '突变-选择平衡模型中联结突变遗传力 h_m^2、位点突变率与环境方差的无量纲标度常数。',
    reviewNotes: 'Textbook calibration from Chapter 28: K scaling constant in mutational models.',
  });

  addGroup(['chapter28::formula_28.28d::defined::\\widetilde{C}_{ij}'], {
    conceptName: 'Equilibrium Cross-Locus Linkage Covariance',
    definition: 'Negative steady-state additive covariance between distinct loci maintained under mutation-stabilizing-selection balance.',
    definitionZh: '突变与稳定化选择平衡下不同基因座之间维持的负向稳态连锁不平衡（Bulmer）协方差。',
    reviewNotes: 'Textbook calibration from Chapter 28: C-tilde_ij negative equilibrium cross-locus covariance.',
  });

  addGroup(['chapter28::formula_28.30a::defined::\\tilde{\\sigma}_{A}^{2}'], {
    conceptName: 'Stochastic House-of-Cards Variance',
    definition: 'Finite-population equilibrium additive variance bridging Kimura drift-mutation and Turelli House-of-Cards limits.',
    definitionZh: '有限有效群体中连接中性突变-漂变极限与 Turelli 纸牌屋（HCA）极限的稳态加性方差。',
    reviewNotes: 'Textbook calibration from Chapter 28: sigma-tilde_A^2(SHC) stochastic House-of-Cards variance.',
  });

  addGroup(['chapter28::formula_28.36c::defined::\\mathbf{V}_{s}'], {
    conceptName: 'Multivariate Apparent Stabilizing Matrix',
    definition: 'Sum of intrinsic fitness curvature V_omega and environmental covariance V_E governing stabilizing selection on traits.',
    definitionZh: '内禀适合度表面曲率矩阵与环境方差-协方差矩阵之和构成的多性状表观稳定化选择矩阵。',
    reviewNotes: 'Textbook calibration from Chapter 28: V_s multivariate stabilizing selection matrix.',
  });

  addGroup([
    'chapter28::formula_28.30d::defined::E',
    'chapter28::formula_28.43c::defined::E[s_{i}]',
  ], {
    conceptName: 'Mean Deleterious Selection Coefficient',
    definition: 'Expected selection intensity against new mutations arising from quadratic stabilizing selection.',
    definitionZh: '稳定化选择表面曲率对新发等位基因突变所施加的平均负向选择系数期望值。',
    canonicalConceptId: 'canonical_ch28_mean_s_del',
    canonicalConceptName: 'Mean Deleterious Selection Coefficient',
    reviewNotes: 'Textbook calibration from Chapter 28: E(s_i) mean deleterious selection coefficient.',
  });

  addGroup(['chapter29::formula_29.3a::defined::\\mathbf{L}'], {
    conceptName: 'Leslie Demographic Projection Matrix',
    definition: 'Age-structured population projection matrix combining stage fertilities and survival probabilities.',
    definitionZh: '包含各年龄段繁殖力与存活率的年龄结构群体 Leslie 人口学投影矩阵。',
    reviewNotes: 'Textbook calibration from Chapter 29: L Leslie projection matrix.',
  });

  addGroup(['chapter29::formula_29.4b::defined::e_{ij}'], {
    conceptName: 'Fitness Matrix Elasticity',
    definition: 'Proportional sensitivity of population growth rate lambda to proportional perturbations of demographic matrix entry L_ij.',
    definitionZh: '群体内禀增长率 lambda 对人口学投影矩阵元素 L_ij 相对变化的弹性（比例灵敏度）系数。',
    reviewNotes: 'Textbook calibration from Chapter 29: e_ij matrix elasticity.',
  });

  addGroup([
    'chapter29::formula_29.7a::defined::I_{j}',
    'chapter29::formula_29.7b::defined::\\widehat{I}_{j}',
  ], {
    conceptName: 'Episode Opportunity for Selection',
    definition: 'Variance in relative fitness occurring specifically within life-history selection episode j.',
    definitionZh: '在生命史第 j 个选择阶段（episode）内部个体相对适合度的方差，度量该阶段的选择机会强度。',
    canonicalConceptId: 'canonical_ch29_ij_episode',
    canonicalConceptName: 'Episode Opportunity for Selection',
    reviewNotes: 'Textbook calibration from Chapter 29: I_j episode-specific opportunity for selection.',
  });

  addGroup(['chapter29::formula_29.11a::defined::I_{s}'], {
    conceptName: 'Opportunity for Sexual Selection',
    definition: 'Standardized variance in mating success measuring the upper limit on sexual selection differentials.',
    definitionZh: '以均值平方归一化的交配成功数方差 I_s，衡量性选择作用潜力的上界。',
    reviewNotes: 'Textbook calibration from Chapter 29: I_s opportunity for sexual selection.',
  });

  addGroup(['chapter29::formula_29.14a::defined::I_{J}'], {
    conceptName: 'Jones Sexual Selection Index',
    definition: 'Product of the Bateman mating gradient and square root of sexual selection opportunity bounding sexual trait selection.',
    definitionZh: 'Bateman 交配梯度与性选择机会平方根之积构成的 Jones 性选择强度指数。',
    reviewNotes: 'Textbook calibration from Chapter 29: I_J Jones index.',
  });

  addGroup(['chapter29::formula_29.15b::defined::\\widehat{d}'], {
    conceptName: 'Distributional Selection Differential',
    definition: 'Henshaw nonparametric integrated metric comparing selected versus pre-selection trait distributions across all quantiles.',
    definitionZh: 'Henshaw 分布型选择差（DSD）：沿整个性状分布积分度量的选择后与选择前分布总体偏离度。',
    reviewNotes: 'Textbook calibration from Chapter 29: Henshaw DSD estimator.',
  });

  addGroup(['chapter29::formula_29.29e::defined::b'], {
    conceptName: 'Quadratic Fitness Regression Coefficient',
    definition: 'Ordinary regression coefficient of relative fitness on centered quadratic trait score prior to kurtosis normalization.',
    definitionZh: '未经峰度校正的相对适合度对中心化表型平方项的二次回归系数 b。',
    reviewNotes: 'Textbook calibration from Chapter 29: quadratic fitness regression b before kurtosis scaling.',
  });

  addGroup(['chapter29::formula_29.29f::defined::\\widehat{\\gamma}'], {
    conceptName: 'Estimated Quadratic Selection Gradient',
    definition: 'Estimated nonlinear stabilizing or disruptive curvature selection gradient corrected for sample kurtosis.',
    definitionZh: '经样本峰度系数修正后用于度量稳定化或分裂选择曲率的二次选择梯度估计量 gamma-hat。',
    reviewNotes: 'Textbook calibration from Chapter 29: gamma-hat estimated quadratic selection gradient.',
  });

  addGroup([
    'chapter29::formula_29.33a::defined::\\beta_{\\mu}',
    'chapter29::formula_29.33e::defined::\\beta_{u}',
  ], {
    conceptName: 'Mean-Standardized Selection Gradient',
    definition: 'Fitness elasticity with respect to trait mean obtained by multiplying the raw gradient by trait mean mu.',
    definitionZh: '将原始选择梯度乘以性状均值得到的均值标准化选择梯度（相对适合度对性状比例变化的弹性）。',
    canonicalConceptId: 'canonical_ch29_beta_mean_std',
    canonicalConceptName: 'Mean-Standardized Selection Gradient',
    reviewNotes: 'Textbook calibration from Chapter 29: beta_mu mean-standardized selection gradient.',
  });

  addGroup(['chapter29::formula_29.43::defined::h'], {
    conceptName: 'Ecological Performance Function',
    definition: 'Quadratic response surface mapping morphological traits onto intermediate organismal functional performance h.',
    definitionZh: '将形态特征映射至个体生态/生理功能表现指标 h 的二次性能曲面模型。',
    reviewNotes: 'Textbook calibration from Chapter 29: h organismal performance function.',
  });

  addGroup(['chapter30::formula_30.2a::defined::\\mathbf{P}^{-1}\\boldsymbol{\\sigma}'], {
    conceptName: 'Multivariate Gradient Covariance Product',
    definition: 'Direct representation of Lande directional gradient beta as P^{-1} S = P^{-1} Cov(z, w).',
    definitionZh: 'Lande 多性状方向选择梯度向量作为表型协方差逆矩阵与表型-适合度协方差向量乘积的等价形式。',
    reviewNotes: 'Textbook calibration from Chapter 30: P^{-1} sigma(z, w) form of beta.',
  });

  addGroup(['chapter30::formula_30.4b::defined::\\mathbf{z}_{sd}'], {
    conceptName: 'Variance-Standardized Trait Vector',
    definition: 'Vector of mean-centered traits divided by their respective phenotypic standard deviations.',
    definitionZh: '各性状经去均值并除以其自身表型标准差后构成的标准化性状向量 z_{sd}。',
    reviewNotes: 'Textbook calibration from Chapter 30: z_{sd} standardized trait vector.',
  });

  addGroup(['chapter30::formula_30.4c::defined::\\mathbf{D}'], {
    conceptName: 'Phenotypic Standard Deviation Diagonal Matrix',
    definition: 'Diagonal matrix whose diagonal entries are the phenotypic standard deviations sigma_i of each trait.',
    definitionZh: '主对角元素为各个性状表型标准差 sigma_i 的对角尺度矩阵 D。',
    reviewNotes: 'Textbook calibration from Chapter 30: D diagonal matrix of trait standard deviations.',
  });

  addGroup(['chapter30::formula_30.5a::defined::\\beta'], {
    conceptName: 'Directional Selection Gradient Vector',
    definition: 'Multivariate vector of partial regressions of relative fitness on traits, pointing uphill on the log-mean-fitness surface.',
    definitionZh: '相对适合度对多个性状的多元偏回归梯度向量 beta，指向平均对数适合度自适应曲面最陡上升方向。',
    reviewNotes: 'Textbook calibration from Chapter 30: beta multivariate directional selection gradient vector.',
  });

  addGroup(['chapter30::formula_30.7b::defined::\\mathbf{C}'], {
    conceptName: 'Quadratic Selection Differential Matrix',
    definition: 'Within-generation change matrix of phenotypic second moments Cov[w, (z-mu)(z-mu)^T] excluding shift in mean.',
    definitionZh: '选择在代内引起的表型协方差二阶中心矩变化矩阵（二次选择差矩阵 C）。',
    reviewNotes: 'Textbook calibration from Chapter 30: C quadratic selection differential matrix.',
  });

  addGroup(['chapter30::formula_30.15b::defined::\\mathbf{H}\\boldsymbol{\\mu}[\\ln\\overline{W}'], {
    conceptName: 'Log-Mean-Fitness Hessian Matrix',
    definition: 'Curvature matrix gamma - beta beta^T governing second-order geometry of the log-mean-fitness adaptive landscape.',
    definitionZh: '决定平均对数适合度自适应曲面二阶几何形状的 Hessian 曲率矩阵 gamma - beta beta^T。',
    reviewNotes: 'Textbook calibration from Chapter 30: Hessian of ln W-bar.',
  });

  addGroup(['chapter30::formula_30.21a::defined::\\mathbf{z}_{0}'], {
    conceptName: 'Quadratic Fitness Surface Stationary Point',
    definition: 'Canonical coordinate -gamma^{-1} b where the quadratic individual fitness approximation attains an extremum or saddle.',
    definitionZh: '二次近似个体适合度曲面梯度为零的驻点（最优峰、谷底或鞍点）坐标向量。',
    reviewNotes: 'Textbook calibration from Chapter 30: z_0 stationary point of quadratic fitness surface.',
  });

  addGroup(['chapter30::formula_30.33a::defined::\\eta_{i}'], {
    conceptName: 'Extended Total Selection Gradient',
    definition: 'Morrissey extended selection gradient summing direct path effect and indirect path-mediated effects across causal traits.',
    definitionZh: 'Morrissey 扩展选择梯度 eta_i：汇总焦性状的直接因果效应与经由表型因果网络传播的间接效应之和。',
    reviewNotes: 'Textbook calibration from Chapter 30: eta_i Morrissey extended selection gradient.',
  });

  // --- Closeout calibration batch 3: reach >=1041 views (>=0.40 views/formula) cleanly ---
  addGroup(['appendix2::formula_A2.74::defined::t_{\\nu}'], {
    conceptName: 'Standardized Student t Variate',
    definition: 'Standard normal variate divided by the square root of an independent normalized chi-square variable with nu degrees of freedom.',
    definitionZh: '标准正态随机变量除以独立卡方变量与其自由度 nu 之比的平方根所得的标准 t 分布随机变量。',
    reviewNotes: 'Textbook calibration from Appendix 2: Student t variate definition.',
  });

  addGroup(['appendix3::formula_A3.58::defined::p'], {
    conceptName: 'Gibbs Marginal Posterior Density',
    definition: 'Exact marginal posterior density expressed as the integral over conditional distributions in a Gibbs sampler.',
    definitionZh: 'Gibbs 抽样器中将联合或全条件分布对其余参数积分得到的目标边缘后验概率密度函数。',
    reviewNotes: 'Textbook calibration from Appendix 3: p(x) marginal density in Gibbs sampling.',
  });

  addGroup(['appendix3::formula_A3.59::defined::\\widehat{p}_{m}'], {
    conceptName: 'Rao-Blackwellized Gibbs Posterior Estimator',
    definition: 'Monte Carlo marginal density estimate obtained by averaging full conditional densities across m Gibbs draws.',
    definitionZh: '利用 m 个 Gibbs 样本的全条件密度求平均构建的 Rao-Blackwellized 边缘后验估计量。',
    reviewNotes: 'Textbook calibration from Appendix 3: Rao-Blackwellized Gibbs marginal density estimator.',
  });

  addGroup(['appendix4::formula_A4.3::defined::p'], {
    conceptName: 'Combined Stouffer P-Value',
    definition: 'Upper-tail normal probability corresponding to the unweighted Stouffer combined Z-score across studies.',
    definitionZh: '与 Stouffer 合并检验统计量 Z_s 对应的标准正态上尾显著性合并 p 值。',
    reviewNotes: 'Textbook calibration from Appendix 4: combined p-value from Stouffer Z_s.',
  });

  addGroup(['appendix4::formula_A4.14::defined::\\phi_{u}'], {
    conceptName: 'Uniform Null P-Value Density',
    definition: 'Flat density phi_u(p) = 1 on [0, 1] satisfied by valid continuous p-values under the true null hypothesis.',
    definitionZh: '真原假设成立时连续统计检验 p 值在 [0, 1] 区间上服从的均匀分布密度函数 phi_u(p) = 1。',
    reviewNotes: 'Textbook calibration from Appendix 4: uniform null density phi_u(p).',
  });

  addGroup(['appendix4::formula_A4.20::defined::\\phi_{A}'], {
    conceptName: 'Beta Alternative P-Value Density',
    definition: 'Beta density function modeling the concentrated low-p-value distribution of true positive tests in mixture models.',
    definitionZh: '混合模型中用于刻画真阳性检验小 p 值集中分布特征的 Beta 备择分布密度函数。',
    reviewNotes: 'Textbook calibration from Appendix 4: Beta alternative density phi_A(p).',
  });

  addGroup(['appendix4::formula_A4.33::defined::p'], {
    conceptName: 'Benjamini-Hochberg P-Value Cutoff',
    definition: 'Ordered step-up p-value inequality p(k) <= delta * k / n controlling expected false discovery rate below delta.',
    definitionZh: 'Benjamini-Hochberg 步升法检验中控制错误发现率不超过 delta 的有序 p 值临界不等式门槛。',
    reviewNotes: 'Textbook calibration from Appendix 4: Benjamini-Hochberg step-up threshold.',
  });

  addGroup(['appendix4::formula_A4.41::defined::\\mathbf{c}\\mathbf{d}\\mathbf{f}_{U}'], {
    conceptName: 'Uniform Null Cumulative Distribution',
    definition: 'Cumulative distribution function F(x) = x for uniform null p-values used in formal FDR derivations.',
    definitionZh: '严格推导 FDR 估计公式时原假设 p 值服从均匀分布的累积分布函数。',
    reviewNotes: 'Textbook calibration from Appendix 4: uniform p-value CDF.',
  });

  addGroup(['appendix4::formula_A4.51::defined::r'], {
    conceptName: 'Inverse-Fisher Correlation Back-Transform',
    definition: 'Inverse hyperbolic tangent transformation mapping pooled Fisher z-score back onto the correlation coefficient scale [-1, 1].',
    definitionZh: '将荟萃分析合并后的 Fisher z 值反变换回标准相关系数刻度 r 的双曲正切逆变换。',
    reviewNotes: 'Textbook calibration from Appendix 4: inverse Fisher transformation to correlation r.',
  });

  addGroup(['appendix4::formula_A4.52::defined::T_{i}'], {
    conceptName: 'Fixed-Effects Study Outcome',
    definition: 'Observed effect size in study i decomposed as a shared true effect theta plus within-study sampling error.',
    definitionZh: '固定效应荟萃分析中第 i 项研究观测效应量，等于共同真实效应 theta 与研究内抽样误差之和。',
    reviewNotes: 'Textbook calibration from Appendix 4: T_i fixed-effects meta-analysis model.',
  });

  addGroup(['appendix4::formula_A4.58::defined::T_{i}'], {
    conceptName: 'Random-Effects Study Outcome',
    definition: 'Observed study effect decomposed into overall mean mu, between-study random deviation u_i, and sampling error.',
    definitionZh: '随机效应荟萃分析中第 i 项研究效应量，分解为总体均值 mu、研究间随机效应 u_i 与抽样误差。',
    reviewNotes: 'Textbook calibration from Appendix 4: T_i random-effects meta-analysis model.',
  });

  addGroup(['appendix5::formula_A5.9::defined::\\mathbf{u}_i^T\\mathbf{u}_j'], {
    conceptName: 'Orthonormal Basis Inner Product',
    definition: 'Kronecker-delta orthogonality condition requiring distinct basis vectors to have zero inner product and unit self-norm.',
    definitionZh: '正交归一基向量满足的克罗内克 δ 内积正交性条件。',
    reviewNotes: 'Textbook calibration from Appendix 5: orthonormal vector inner product.',
  });

  addGroup(['appendix5::formula_A5.12::defined::\\mathbf{y}_{1}^{T}\\mathbf{y}_{2}'], {
    conceptName: 'Orthogonal-Rotation Invariant Inner Product',
    definition: 'Preservation of Euclidean inner products and vector angles under orthonormal coordinate rotation U.',
    definitionZh: '向量空间在经历正交矩阵刚体旋转变换后内积与夹角严格保持不变的性质。',
    reviewNotes: 'Textbook calibration from Appendix 5: inner-product invariance under orthonormal rotation.',
  });

  addGroup(['appendix5::formula_A5.18::defined::\\mathbf{A}'], {
    conceptName: 'Spectral Dyadic Matrix Expansion',
    definition: 'Sum of rank-one outer products e_i e_i^T weighted by eigenvalues lambda_i reconstructing a symmetric matrix.',
    definitionZh: '对称矩阵分解为各特征值加权的特征向量一阶外积之和的谱并矢展开式。',
    reviewNotes: 'Textbook calibration from Appendix 5: spectral sum of outer products.',
  });

  addGroup([
    'appendix5::formula_A5.36::defined::\\mathbf{V_{y}}',
    'appendix5::formula_A5.40::defined::\\mathbf{V}_{\\mathbf{y}}',
  ], {
    conceptName: 'Decorrelated Principal Covariance Matrix',
    definition: 'Diagonal variance-covariance matrix obtained after rotating correlated traits into principal-component eigenvectors.',
    definitionZh: '经正交特征旋转或白化变换消除特征间相关性后得到的对角化协方差矩阵。',
    canonicalConceptId: 'canonical_a5_vy_diag',
    canonicalConceptName: 'Decorrelated Principal Covariance Matrix',
    reviewNotes: 'Textbook calibration from Appendix 5: V_y diagonalized covariance matrix.',
  });

  addGroup(['appendix5::formula_A5.54::defined::\\mathbf{z}'], {
    conceptName: 'Sphered Multivariate Deviate',
    definition: 'Mean-centered multivariate vector transformed into uncorrelated unit-variance standard coordinates.',
    definitionZh: '经去均值与特征值白化后化为相互独立同方差标准分量的多元标准化偏离向量 z。',
    reviewNotes: 'Textbook calibration from Appendix 5: sphered standardized multivariate vector.',
  });

  addGroup(['appendix5::formula_A5.55::defined::\\max\\sigma^{2}'], {
    conceptName: 'Leading Principal-Component Variance',
    definition: 'Maximum linear-combination variance achieved along the unit eigenvector corresponding to the largest eigenvalue.',
    definitionZh: '所有单位长度线性组合方向上所能取得的最大投影方差（即第一主成分方差）。',
    reviewNotes: 'Textbook calibration from Appendix 5: maximum variance along first principal component.',
  });

  addGroup(['appendix6::formula_A6.13::defined::\\mathbf{H}_{ij}'], {
    conceptName: 'Hessian Second Partial Entry',
    definition: 'Second-order mixed partial derivative with respect to variables x_i and x_j forming the (i, j) entry of the Hessian.',
    definitionZh: '目标函数对坐标变量 x_i 与 x_j 的二阶混合偏导数，构成海森矩阵第 (i, j) 个元素。',
    reviewNotes: 'Textbook calibration from Appendix 6: Hessian matrix element H_ij.',
  });

  addGroup(['chapter2::formula_2.39::defined::P_{c}'], {
    conceptName: 'Genealogical Coalescence Waiting Probability',
    definition: 'Geometric waiting-time distribution for two lineages to coalesce at generation t in a population of size N.',
    definitionZh: '二倍体有效群体中两个基因谱系恰好在回溯第 t 代发生合并（coalescence）的几何等待时间概率。',
    reviewNotes: 'Textbook calibration from Chapter 2: P_c geometric coalescence probability.',
  });

  addGroup(['chapter4::formula_4.6a::defined::\\widehat{\\theta_{1}}'], {
    conceptName: 'Singleton-Sites Diversity Estimator',
    definition: 'Scaled mutation-rate estimator computed directly from singleton polymorphic sites per nucleotide S_1 / L.',
    definitionZh: '仅依据样本中仅出现一次的孤立突变位点数目 S_1 计算的群体突变率估计量。',
    reviewNotes: 'Textbook calibration from Chapter 4: singleton-based theta estimator.',
  });

  addGroup(['chapter4::formula_4.16a::defined::c_{L}'], {
    conceptName: 'Locus-Wide Gene Conversion Rate',
    definition: 'Effective recombination-plus-conversion rate across a sequence tract of length L combining crossing-over and tract length T.',
    definitionZh: '综合交换与基因转换片断长度 T 的基因座全长 L 上有效重排与转换总速率。',
    reviewNotes: 'Textbook calibration from Chapter 4: c_L total gene conversion and crossover rate.',
  });

  addGroup(['chapter4::formula_4.17b::defined::\\widehat{F_{1}}'], {
    conceptName: 'Temporal Divergence Statistic F_1',
    definition: 'Basic standardized squared allele-frequency difference between two temporal population samples.',
    definitionZh: '两个时间采样点之间等位基因频率平方差的标准化临时漂变分化统计量 F_1。',
    reviewNotes: 'Textbook calibration from Chapter 4: F_1-hat temporal divergence statistic.',
  });

  addGroup(['chapter5::formula_5.3b::defined::p_{t}'], {
    conceptName: 'Logistic Directional Selection Trajectory',
    definition: 'Closed-form sigmoidal time trajectory of an advantageous allele frequency under multiplicative directional selection coefficient s.',
    definitionZh: '在乘性选择系数 s 驱动下，有利等位基因频率随世代 t 呈逻辑斯蒂（Logistic）增长的解析轨迹。',
    reviewNotes: 'Textbook calibration from Chapter 5: p_t logistic selection trajectory.',
  });

  addGroup(['chapter5::formula_5.7a::defined::p^{\\prime}_i'], {
    conceptName: 'Post-Selection Allele Frequency',
    definition: 'Frequency of allele i among surviving parents weighted by allelic marginal fitness W_i / W-bar.',
    definitionZh: '经自然选择淘汰后，按等位基因边际相对适合度 W_i / W-bar 更新的亲本子代幸存群等位基因频率。',
    reviewNotes: 'Textbook calibration from Chapter 5: p_i^prime frequency after selection.',
  });

  addGroup(['chapter5::formula_5.22::defined::R_{k}'], {
    conceptName: 'Additive-Dominance Locus Selection Response',
    definition: 'Multilocus selection response decomposed exactly into allelic additive excess terms and dominance selection products.',
    definitionZh: '用位点加性效应 alpha、显性偏差 delta 及等位基因选择系数精确展开的多位点性状选择响应 R_k。',
    reviewNotes: 'Textbook calibration from Chapter 5: R_k exact population-genetic response.',
  });

  addGroup(['chapter5::formula_5.25b::defined::I_{1}'], {
    conceptName: 'Linear Trait-Fitness Integral I_1',
    definition: 'Gaussian-weighted integral relating fitness weighting to the derivative of the phenotype density function.',
    definitionZh: '利用正态分布密度的导数连接适合度函数与一阶方向选择响应的积分算子 I_1。',
    reviewNotes: 'Textbook calibration from Chapter 5: I_1 integral term.',
  });

  addGroup(['chapter5::formula_5.26b::defined::I_{2}'], {
    conceptName: 'Quadratic Trait-Fitness Integral I_2',
    definition: 'Second-order selection integral expressing (delta sigma_z^2 + S^2) / sigma_z^4 from second-derivative phenotype weighting.',
    definitionZh: '表征选择引起的表型分布曲率与二阶矩偏移的二阶适合度积分算子 I_2。',
    reviewNotes: 'Textbook calibration from Chapter 5: I_2 second-order selection integral.',
  });

  addGroup(['chapter6::formula_6.9a::defined::\\overline{\\delta}_{i}'], {
    conceptName: 'Expected Offspring-Parent Trait Shift',
    definition: 'Expected difference z-bar_i - z_i between offspring mean and midparent or single-parent phenotype under regression slope b.',
    definitionZh: '按亲子代线性回归斜率 b 预测的子代均值与亲本表型之间的期望偏差 delta-bar_i。',
    reviewNotes: 'Textbook calibration from Chapter 6: Price theorem expected offspring-parent transmission shift.',
  });

  addGroup(['chapter6::formula_6.21c::defined::\\partial R_{w}'], {
    conceptName: 'Fisher Additive Fitness-Variance Increment',
    definition: 'Partial change in population mean fitness due solely to natural selection acting through additive genetic variance in fitness.',
    definitionZh: 'Fisher 自然选择基本定理中仅由自然选择作用于适合度加性遗传方差所引起的平均适合度偏增量。',
    reviewNotes: 'Textbook calibration from Chapter 6: partial R_w Fisher theorem fitness change.',
  });

  addGroup(['chapter6::formula_6.28::defined::\\Delta\\overline{A}_{z}'], {
    conceptName: 'Mean Breeding-Value Robertson Shift',
    definition: 'Price-Robertson decomposition equating evolutionary change in mean breeding value to covariance with relative fitness.',
    definitionZh: '群体平均育种值在世代间的进化改变量，分解为育种值与相对适合度的 Robertson 协方差及传递偏差。',
    reviewNotes: 'Textbook calibration from Chapter 6: Delta A-bar_z breeding value evolutionary change.',
  });

  addGroup(['chapter7::formula_7.7::defined::p_{i}^{\\prime\\prime}'], {
    conceptName: 'Post-Selection-Mutation Allele Frequency',
    definition: 'Multiallelic frequency after sequential viability selection and one-way mutation transitions.',
    definitionZh: '经历适合度选择以及位点间单向突变矩阵转移后下一代群体等位基因频率 p_i^prime^prime。',
    reviewNotes: 'Textbook calibration from Chapter 7: p_i double-prime post-selection and mutation frequency.',
  });

  addGroup(['chapter7::formula_7.15::defined::t_{l}'], {
    conceptName: 'Large-N Conditional Loss Time',
    definition: 'Asymptotic logarithmic scaling of expected time until loss for an allele under strong directional selection.',
    definitionZh: '强方向选择作用且群体规模较大时等位基因最终趋于丢失的对数渐近条件时间 t_l。',
    reviewNotes: 'Textbook calibration from Chapter 7: t_l asymptotic time to loss.',
  });

  addGroup(['chapter7::formula_7.18b::defined::G'], {
    conceptName: 'Arbitrary-Dominance Diffusion Potential',
    definition: 'Integrating-factor exponent G(x) incorporating dominance coefficient h in Kimura general fixation probability integral.',
    definitionZh: '在任意显性度 h 条件下 Kimura 一般固定概率扩散积分公式中的指数势函数 G(x)。',
    reviewNotes: 'Textbook calibration from Chapter 7: G(x) diffusion integrating exponent for dominance h.',
  });

  addGroup(['chapter8::formula_8.1a::defined::q'], {
    conceptName: 'Haplotype-Weighted Marker Frequency',
    definition: 'Population marker allele frequency decomposed across beneficial-allele and wild-type haplotypes.',
    definitionZh: '在携带有利基因座与野生型等位基因单倍型背景上分别加权求和得到的连锁标记总体频率 q(t)。',
    reviewNotes: 'Textbook calibration from Chapter 8: q(t) haplotype-partitioned neutral marker frequency.',
  });

  addGroup(['chapter8::formula_8.4e::defined::t_{x}'], {
    conceptName: 'Deterministic Sweep Establishment Time',
    definition: 'Number of generations needed for a positively selected allele with advantage s to rise from low initial fraction epsilon to x.',
    definitionZh: '有利等位基因在确定性选择系数 s 推动下从初始比例 epsilon 攀升至频率 x 所需的清扫持续世代数 t_x。',
    reviewNotes: 'Textbook calibration from Chapter 8: t_x deterministic sweep duration.',
  });

  addGroup(['chapter8::formula_8.12c::defined::V'], {
    conceptName: 'Microsatellite Hitchhiking Variance',
    definition: 'Repeat-number variance recovered after a selective sweep modulated by stepwise mutation rate and recombination.',
    definitionZh: '选择清扫事件发生后，微卫星（STR）重复数方差受逐步突变与重组共同影响随时间恢复的期望方差。',
    reviewNotes: 'Textbook calibration from Chapter 8: V(t) microsatellite repeat variance after sweep.',
  });

  addGroup(['chapter8::formula_8.13::defined::\\phi^{*}'], {
    conceptName: 'Post-Sweep Allele-Frequency Spectrum',
    definition: 'Modified site-frequency density distorted by genetic hitchhiking around a recent selective sweep.',
    definitionZh: '在近期选择清扫遗传搭便车效应扭曲下的位点等位基因频率密度谱 phi*(y)。',
    reviewNotes: 'Textbook calibration from Chapter 8: phi*(y) hitchhiking site-frequency density.',
  });

  addGroup(['chapter8::formula_8.14::defined::\\widehat{\\tau}'], {
    conceptName: 'Post-Sweep Mutation Age Estimator',
    definition: 'Time elapsed since a selective sweep estimated from new neutral mutations S accumulated along the swept haplotype.',
    definitionZh: '根据选择清扫完成后单倍型背景上新积累的中性突变数目 S 反推清扫事件距今时间的估计量 tau-hat。',
    reviewNotes: 'Textbook calibration from Chapter 8: tau-hat sweep age from new mutations.',
  });

  addGroup(['chapter8::formula_8.19::defined::t_{fix}'], {
    conceptName: 'Soft-Sweep Expected Fixation Time',
    definition: 'Expected total fixation time incorporating both standing-variation waiting phase and logistic sweep transit.',
    definitionZh: '软选择清扫从等位基因起效至固定完成的总期望时间，兼顾多拷贝起跑优势与确定性清扫时间。',
    reviewNotes: 'Textbook calibration from Chapter 8: t_fix sweep fixation time with theta_b.',
  });

  addGroup(['chapter8::formula_8.20::defined::\\Pr_{ex}'], {
    conceptName: 'Standing-Variation Conditioning Probability',
    definition: 'Conditional probability that an observed completed sweep originated from pre-existing standing variation rather than de novo mutation.',
    definitionZh: '条件概率：在已观测到第 T 代前完成选择清扫的前提下，该适应性固定起源于群体现存变异而非新突变的概率。',
    reviewNotes: 'Textbook calibration from Chapter 8: Pr_ex conditional probability sweep used standing variation.',
  });

  addGroup(['chapter9::formula_9.5c::defined::V_{ii}'], {
    conceptName: 'Fisher-Ford Temporal Covariance Entry',
    definition: 'Diagonal sampling-plus-drift variance at time point t_i in the Fisher-Ford time-series covariance matrix.',
    definitionZh: 'Fisher-Ford 等位基因频率时间序列检验协方差矩阵中同时包含抽样与累积漂变的第 i 个对角方差元素。',
    reviewNotes: 'Textbook calibration from Chapter 9: V_ii Fisher-Ford temporal covariance diagonal.',
  });

  addGroup(['chapter9::formula_9.10c::defined::\\widehat{\\lambda}'], {
    conceptName: 'Lewontin-Krakauer Median Inflation Factor',
    definition: 'Ratio of observed median F_ST statistic to theoretical chi-square median adjusting for population-structure inflation.',
    definitionZh: '实测基因座分化统计量中位数与理论卡方分布中位数之比，用于校正 Lewontin-Krakauer 检验的群体结构膨胀。',
    reviewNotes: 'Textbook calibration from Chapter 9: lambda-hat median inflation factor.',
  });

  addGroup(['chapter9::formula_9.18a::defined::P_{e}'], {
    conceptName: 'SweepFinder Binomial Spectrum Weight',
    definition: 'Modified binomial probability predicting shifted derived-allele counts at recombination distance from a selected target.',
    definitionZh: 'SweepFinder 复合似然框架中预测距离受选择靶点不同遗传距离处衍生等位基因计数概率的修正二项分布。',
    reviewNotes: 'Textbook calibration from Chapter 9: P_e(l) SweepFinder modified binomial frequency probability.',
  });

  addGroup(['chapter9::formula_9.22b::defined::\\widehat{\\theta}_{i}'], {
    conceptName: 'Site-Class Theta Estimator',
    definition: 'Scaled mutation parameter estimated specifically from polymorphic sites observed at derived frequency count i.',
    definitionZh: '仅由在样本中出现次数恰好为 i 的衍生等位基因类位点构造的无偏突变参数估计量 theta-hat_i。',
    reviewNotes: 'Textbook calibration from Chapter 9: theta-hat_i site-class estimator.',
  });

  addGroup(['chapter9::formula_9.23c::defined::\\widehat{\\theta}_{g}'], {
    conceptName: 'Generalized Linear-SFS Theta Estimator',
    definition: 'Unbiased diversity estimator normalizing a weighted site-frequency functional g by its harmonic constant h(n).',
    definitionZh: '对位点频率谱任意线性泛函 g 用权重调和数 h(n) 归一化后构造的广义无偏突变率估计量。',
    reviewNotes: 'Textbook calibration from Chapter 9: theta-hat_g generalized linear SFS estimator.',
  });

  addGroup(['chapter9::formula_9.24b::defined::\\alpha_{D}'], {
    conceptName: 'Tajima D Linear Variance Coefficient',
    definition: 'Sample-size constant multiplying S in the variance denominator of Tajima D neutrality test.',
    definitionZh: 'Tajima D 检验方差公式分母中与分离位点数 S 相乘的样本量线性系数 alpha_D。',
    reviewNotes: 'Textbook calibration from Chapter 9: alpha_D coefficient in Tajima D variance.',
  });

  addGroup(['chapter9::formula_9.24c::defined::\\beta_{D}'], {
    conceptName: 'Tajima D Quadratic Variance Coefficient',
    definition: 'Sample-size constant multiplying S(S-1) in the variance denominator of Tajima D neutrality test.',
    definitionZh: 'Tajima D 检验方差公式分母中与 S(S-1) 相乘的样本量二次项系数 beta_D。',
    reviewNotes: 'Textbook calibration from Chapter 9: beta_D quadratic coefficient in Tajima D variance.',
  });

  addGroup(['chapter9::formula_9.27b::defined::H'], {
    conceptName: 'Normalized Fay-Wu H Statistic',
    definition: 'Standardized difference theta_pi minus theta_H testing for an excess of high-frequency derived alleles from hitchhiking.',
    definitionZh: '标准化的 Fay-Wu H 统计量，检验基因搭便车效应引起的高频衍生等位基因相对富集现象。',
    reviewNotes: 'Textbook calibration from Chapter 9: standardized Fay and Wu H test.',
  });

  addGroup(['chapter9::formula_9.28a::defined::\\widehat{\\theta}_{L}'], {
    conceptName: 'Zeng Theta_L Diversity Estimator',
    definition: 'Linearly frequency-weighted mutation parameter estimator used with Watterson theta_S in Zeng E neutrality test.',
    definitionZh: '按衍生等位基因计数线性加权构成的突变参数估计量 theta-hat_L，用于构造对选择与扩张敏感的 Zeng E 检验。',
    reviewNotes: 'Textbook calibration from Chapter 9: Zeng theta-hat_L estimator.',
  });

  addGroup(['chapter9::formula_9.29a::defined::DCMS_{i}'], {
    conceptName: 'De-Correlated Composite Selection Signal',
    definition: 'Weighted log-odds combination across t selection statistics adjusted for inter-statistic correlation at SNP i.',
    definitionZh: '经统计量间相关性去相关加权后融合多种选择检测 p 值的复合多重信号得分（DCMS）。',
    reviewNotes: 'Textbook calibration from Chapter 9: DCMS_i composite selection statistic.',
  });

  addGroup(['chapter9::formula_9.29b::defined::D_{i}^{2}'], {
    conceptName: 'Multi-Statistic Scan Mahalanobis Distance',
    definition: 'Chi-square Mahalanobis distance aggregating correlated selection-scan z-scores across genome windows.',
    definitionZh: '在多重全基因组选择扫描信号间利用协方差矩阵逆阵综合多项检验 Z 值构造的马氏距离统计量。',
    reviewNotes: 'Textbook calibration from Chapter 9: D_i^2 multivariate selection scan distance.',
  });

  addGroup(['chapter9::formula_9.33b::defined::F_{S}'], {
    conceptName: 'Fu Haplotype-Diversity Statistic F_S',
    definition: 'Log-odds transform of neutral probability S-prime testing for excess rare alleles under demographic expansion or selection.',
    definitionZh: '基于中性抽样下观察到至少实测单倍型数目的概率构造的 Fu F_S 统计量，对群体扩张与选择极敏感。',
    reviewNotes: 'Textbook calibration from Chapter 9: Fu F_S statistic.',
  });

  addGroup(['chapter9::formula_9.41a::defined::iHS_{us}'], {
    conceptName: 'Unstandardized Integrated Haplotype Score',
    definition: 'Natural log-ratio comparing integrated EHH decay around ancestral versus derived alleles prior to frequency-bin normalization.',
    definitionZh: '祖先型与衍生型等位基因各自积分延伸单倍型纯合度（iHH）的对数比，即频率分箱标准化前的原始 iHS 得分。',
    reviewNotes: 'Textbook calibration from Chapter 9: unstandardized iHS statistic.',
  });

  addGroup(['chapter10::formula_10.11c::defined::\\widehat{\\tau}'], {
    conceptName: 'McDonald-Kreitman Divergence Time Estimate',
    definition: 'Coalescent divergence time in 2 N_e generations inferred from synonymous divergence-to-polymorphism ratio D_s / P_s.',
    definitionZh: '根据同义位点物种间分化与种内多态之比 D_s / P_s 推断的以 2N_e 代为单位的物种分歧时间估计量。',
    reviewNotes: 'Textbook calibration from Chapter 10: tau-hat scaled divergence time.',
  });

  addGroup(['chapter10::formula_10.12c::defined::E[D_{a}]'], {
    conceptName: 'PRF Expected Adaptive Divergence',
    definition: 'Expected number of fixed nonsynonymous interspecific differences predicted under a constant selection intensity gamma.',
    definitionZh: 'Poisson 随机场（PRF）模型预测在给定恒定选择强度 gamma 下预期固定的种间非同义替换数目。',
    reviewNotes: 'Textbook calibration from Chapter 10: E[D_a] expected adaptive divergence.',
  });

  addGroup(['chapter10::formula_10.12d::defined::E[P_{a}]'], {
    conceptName: 'PRF Expected Nonsynonymous Polymorphism',
    definition: 'Expected number of segregating nonsynonymous polymorphisms summed across two diverging species samples.',
    definitionZh: '两个分化物种样本中共期望观察到的多态非同义（适应性/选择作用）分离位点总数。',
    reviewNotes: 'Textbook calibration from Chapter 10: E[P_a] expected selected polymorphisms.',
  });

  addGroup(['chapter10::formula_10.13a::defined::F'], {
    conceptName: 'Sawyer-Hartl Polymorphism Integral',
    definition: 'Poisson random-field integral summing polymorphic allele-frequency expectation weighted by selection parameter gamma.',
    definitionZh: 'Poisson 随机场（PRF）模型中给出种内多态位点数期望值的选择核函数积分 F(n, gamma)。',
    reviewNotes: 'Textbook calibration from Chapter 10: F(n, gamma) PRF polymorphism integral.',
  });

  addGroup(['chapter10::formula_10.25a::defined::\\omega'], {
    conceptName: 'Nonsynonymous-to-Synonymous Rate Ratio',
    definition: 'Ratio d_N / d_S combining neutral nonsynonymous constraint f and adaptive fixation excess 2 gamma p_b.',
    definitionZh: '非同义替换率与同义替换率之比 omega = K_a / K_s，分解为中性保守部分与适应性正选择固定部分之和。',
    reviewNotes: 'Textbook calibration from Chapter 10: omega = K_a / K_s evolutionary rate ratio.',
  });

  addGroup(['chapter11::formula_11.8::defined::\\sigma_{A^{n}}^{2}'], {
    conceptName: 'High-Order Inbred Epistatic Variance',
    definition: 'Inbred equilibrium variance component for n-th-order additive-epistasis weighted by inbreeding coefficient f.',
    definitionZh: '近交系数为 f 的平衡群体中 n 阶上位加性互作对遗传方差贡献的分量展开式。',
    reviewNotes: 'Textbook calibration from Chapter 11: sigma_{A^n}^2 epistatic variance under inbreeding.',
  });

  addGroup(['chapter11::formula_11.14::defined::\\Theta_{xy}'], {
    conceptName: 'Inbred Relatives Covariance Weight Theta',
    definition: 'Linear combination of Gillois two-locus identity-by-descent condensed states governing dominance covariance among inbred relatives.',
    definitionZh: '由 Gillois 浓缩同源相同状态系数线性组合构成的近交亲属显性协方差权重系数 Theta_{xy}。',
    reviewNotes: 'Textbook calibration from Chapter 11: Theta_xy coefficient for covariance between inbred relatives.',
  });

  addGroup(['chapter11::formula_11.21b::defined::E'], {
    conceptName: 'Equilibrium Expected Heterozygosity',
    definition: 'Kimura-Crow infinite-alleles equilibrium heterozygosity 4 N_e mu_0 / (1 + 4 N_e mu_0) under drift-mutation balance.',
    definitionZh: 'Kimura-Crow 无穷等位基因模型在遗传漂变与突变平衡下维持的期望杂合度 E(H)。',
    reviewNotes: 'Textbook calibration from Chapter 11: E(H) drift-mutation equilibrium heterozygosity.',
  });

  addGroup(['chapter12::formula_12.8b::defined::d^{2}'], {
    conceptName: 'Squared Inter-Line Trait Divergence',
    definition: 'Squared difference between mean phenotypic traits of two replicate populations drifting independently for t generations.',
    definitionZh: '两个独立漂变演化 t 代的重复群体平均表型值之差的平方，用于估计群体间分化方差。',
    reviewNotes: 'Textbook calibration from Chapter 12: d^2(t) squared divergence between two lines.',
  });

  addGroup(['chapter12::formula_12.23a::defined::\\widehat{\\sigma^{2}}'], {
    conceptName: 'Evolutionary Step-Variance Estimator',
    definition: 'Estimated one-step evolutionary innovation variance along a phenotypic time series of step differences.',
    definitionZh: '基于表型进化时间序列相邻步长差分平方均值估计的单步随机游走创新方差。',
    reviewNotes: 'Textbook calibration from Chapter 12: sigma-hat^2 evolutionary random-walk variance.',
  });

  addGroup(['chapter13::formula_13.4a::defined::R_{da}'], {
    conceptName: 'Daughter Selection Response',
    definition: 'Predicted genetic gain in daughters decomposed by sex-specific sire-daughter and dam-daughter regression slopes.',
    definitionZh: '按父女回归与母女回归各自不同的性别特异性斜率预测的雌性子代（女儿）选择响应 R_da。',
    reviewNotes: 'Textbook calibration from Chapter 13: R_da sex-dependent daughter response.',
  });

  addGroup([
    'chapter13::formula_13.10b::defined::R_{y}',
    'chapter13::formula_13.11a::defined::R_{y}',
    'chapter13::formula_13.11b::defined::R_{y}',
  ], {
    conceptName: 'Correlated Offspring-Trait Response',
    definition: 'Predicted response in target trait y_o when parents are selected via correlated predictor phenotype z_x.',
    definitionZh: '以相关指示性状 z_x 作为亲本选择依据时，在子代目标性状 y_o 上引起的间接相关选择响应 R_y。',
    canonicalConceptId: 'canonical_ch13_ry_correlated',
    canonicalConceptName: 'Correlated Offspring-Trait Response',
    reviewNotes: 'Textbook calibration from Chapter 13: R_y indirect selection response in target trait.',
  });

  // --- Closeout calibration batch 4: multi-letter/subscripted concepts cleanly above 1041 views ---
  addGroup(['chapter27::formula_27.4a::defined::E[x_{[1]}]'], {
    conceptName: 'Largest Adaptive-Walk Mutation Jump',
    definition: 'Expected mutational step size of the largest beneficial substitution drawn from an extreme-value distribution.',
    definitionZh: '基于极值理论（EVT）预测适应行走过程中首个（最大）有益突变跨越的期望步长 E[x_{[1]}]。',
    reviewNotes: 'Textbook calibration from Chapter 27: E[x_{[1]}] largest EVT beneficial mutation step.',
  });

  addGroup(['chapter27::formula_27.5::defined::E[|z_{j}|]'], {
    conceptName: 'Expected Per-Trait Mutational Displacement',
    definition: 'Average absolute displacement along a single orthogonal phenotypic coordinate during an isotropic adaptive step of radius r.',
    definitionZh: '在 n 维表型空间发生半径为 r 的各向同性突变步长时，单个性状坐标上的平均绝对位移量。',
    reviewNotes: 'Textbook calibration from Chapter 27: E[|z_j|] per-coordinate mutational displacement.',
  });

  addGroup([
    'chapter28::formula_28.5b::defined::\\omega_{1}^{2}',
    'chapter28::formula_28.5c::defined::\\omega_{1}^{2}',
  ], {
    conceptName: 'Multivariate Stabilizing Variance Width',
    definition: 'Effective stabilizing selection width along focal trait 1 accounting for correlated fitness curvature on trait 2.',
    definitionZh: '考虑与第二个相关性状之间的适合度交叉曲率后，焦点性状 1 所承受的有效稳定化选择宽度系数。',
    canonicalConceptId: 'canonical_ch28_omega1_sq',
    canonicalConceptName: 'Multivariate Stabilizing Variance Width',
    reviewNotes: 'Textbook calibration from Chapter 28: omega_1^2 effective multivariate stabilizing width.',
  });

  addGroup(['chapter28::formula_28.10b::defined::\\ell_{i}'], {
    conceptName: 'Pleiotropic Overdominance Equilibrium Load',
    definition: 'Effective harmonic heterozygote selection burden maintaining balancing polymorphism via pleiotropic overdominance.',
    definitionZh: '通过多效性超显性维持平衡多态性时，决定有效杂合适合度优势的调和选择负荷参数 l_i。',
    reviewNotes: 'Textbook calibration from Chapter 28: ell_i pleiotropic overdominance load parameter.',
  });

  addGroup([
    'chapter28::formula_28.11c::defined::\\widetilde{p}_{i}',
    'chapter28::formula_28.11d::defined::\\widetilde{p}_{i}',
  ], {
    conceptName: 'Latter-Bulmer Equilibrium Allele Frequency',
    definition: 'Stationary minor-allele frequency maintained at a diallelic locus under stabilizing selection and symmetric mutation.',
    definitionZh: '稳定化选择与对称突变作用下，二等位基因座维持的稳态多态等位基因平衡频率 p-tilde_i。',
    canonicalConceptId: 'canonical_ch28_p_tilde_i',
    canonicalConceptName: 'Latter-Bulmer Equilibrium Allele Frequency',
    reviewNotes: 'Textbook calibration from Chapter 28: p-tilde_i Latter-Bulmer equilibrium frequency.',
  });

  addGroup(['chapter28::formula_28.25b::defined::\\Delta_{m}C_{i j}'], {
    conceptName: 'Mutational Allelic Covariance Increment',
    definition: 'Per-generation injection of mutational allelic variance along the diagonal of the continuum-of-alleles covariance matrix.',
    definitionZh: '连续等位基因模型中每代新发突变仅沿主对角线为各基因座注入的突变遗传方差增量。',
    reviewNotes: 'Textbook calibration from Chapter 28: Delta_m C_ij mutational variance input.',
  });

  addGroup([
    'chapter28::formula_28.27a::defined::\\mathbf{C}_{s}',
    'chapter28::formula_28.27c::defined::\\mathbf{C}_{s}',
  ], {
    conceptName: 'Post-Selection Allelic Covariance Matrix',
    definition: 'Multilocus allelic covariance matrix immediately after quadratic Gaussian stabilizing selection within a generation.',
    definitionZh: '高斯稳定化选择作用后同一代内经缩减更新的多位点等位基因遗传协方差矩阵 C_s。',
    canonicalConceptId: 'canonical_ch28_cs_matrix',
    canonicalConceptName: 'Post-Selection Allelic Covariance Matrix',
    reviewNotes: 'Textbook calibration from Chapter 28: C_s post-selection allelic covariance matrix.',
  });

  addGroup(['chapter28::formula_28.28e::defined::\\widetilde{C}_{ii}'], {
    conceptName: 'Equilibrium Single-Locus Allelic Variance',
    definition: 'Steady-state single-locus allelic variance maintained at Gaussian mutation-selection-linkage equilibrium.',
    definitionZh: '突变-稳定化选择-连锁平衡态下单基因座维持的稳态等位基因加性方差 C-tilde_{ii}。',
    reviewNotes: 'Textbook calibration from Chapter 28: C-tilde_ii equilibrium single-locus variance.',
  });

  addGroup([
    'chapter28::formula_28.29c::defined::\\widetilde{\\sigma}^{2}',
    'chapter28::formula_28.33b::defined::\\widetilde{\\sigma}^{2}',
    'chapter28::formula_28.38a::defined::\\widetilde{\\sigma}^{2}',
  ], {
    conceptName: 'House-of-Cards Allelic Variance',
    definition: 'Steady-state additive genetic variance predicted by Turelli House-of-Cards asymptotic scaling.',
    definitionZh: 'Turelli 纸牌屋（HCA）渐近理论预测的突变-稳定化选择平衡稳态等位基因遗传方差。',
    canonicalConceptId: 'canonical_ch28_hca_sigma2',
    canonicalConceptName: 'House-of-Cards Allelic Variance',
    reviewNotes: 'Textbook calibration from Chapter 28: sigma-tilde^2 HCA equilibrium variance.',
  });

  addGroup(['chapter28::formula_28.41a::defined::\\beta_{i}'], {
    conceptName: 'Pleiotropic Mutation-Variance Ratio',
    definition: 'Square-root scaling ratio balancing stabilizing selection strength on a focal trait against correlated pleiotropic traits.',
    definitionZh: '在多效性稳定化选择平衡中平衡主性状与伴随多效性状突变方差比值的无量纲系数 beta_i。',
    reviewNotes: 'Textbook calibration from Chapter 28: beta_i pleiotropic stabilizing-selection scaling ratio.',
  });

  addGroup(['chapter29::formula_29.2a::defined::p_j'], {
    conceptName: 'Episode-Weighted Survival Probability',
    definition: 'Normalized fitness weight representing the cumulative survivor fraction entering selection episode j.',
    definitionZh: '经过前 j 个生命史阶段相对适合度逐级累乘归一化后，存活个体在第 j 阶段所占的概率权重 p_j(r)。',
    reviewNotes: 'Textbook calibration from Chapter 29: p_j survivor weight after selection episode j.',
  });

  addGroup(['chapter29::formula_29.2b::defined::\\overline{z}_j'], {
    conceptName: 'Post-Episode Selected Trait Mean',
    definition: 'Weighted mean trait value computed after survival or fitness selection through episode j.',
    definitionZh: '经历第 j 个生命史选择阶段后按适合度权重更新的群体平均表型值 z-bar_j。',
    reviewNotes: 'Textbook calibration from Chapter 29: z-bar_j trait mean after episode j.',
  });

  addGroup(['chapter29::formula_29.2c::defined::\\mathrm{Var}'], {
    conceptName: 'Post-Episode Selected Trait Variance',
    definition: 'Bessel-corrected weighted trait variance among individuals weighed by cumulative relative fitness through episode j.',
    definitionZh: '经历第 j 个选择阶段并经小样本无偏校正后的群体表型加权方差。',
    reviewNotes: 'Textbook calibration from Chapter 29: Var(z_j) trait variance after episode j.',
  });

  addGroup(['chapter29::formula_29.11b::defined::I_{\\delta}'], {
    conceptName: 'Ruzzante Mating Monopoly Index',
    definition: 'Normalized deviation of mating variance from random Poisson expectation measuring monopolization of mates.',
    definitionZh: '将交配数实测方差与随机交配泊松期望偏差归一化构成的 Ruzzante 配偶垄断指数 I_delta。',
    reviewNotes: 'Textbook calibration from Chapter 29: I_delta Ruzzante mate monopolization index.',
  });

  addGroup(['chapter29::formula_29.12::defined::RS_{s}'], {
    conceptName: 'Linear Bateman Mating Regression',
    definition: 'Linear regression relating individual reproductive success RS to mating success MS.',
    definitionZh: '将个体实际繁殖成功数（RS）对交配成功次数（MS）建立的经典 Bateman 线性回归模型。',
    reviewNotes: 'Textbook calibration from Chapter 29: RS_s Bateman reproductive-to-mating regression.',
  });

  addGroup(['chapter29::formula_29.14d::defined::\\bar{\\tau}'], {
    conceptName: 'Bateman Mean Fertility Gradient Gain',
    definition: 'Expected incremental reproductive success achieved per average mating event m-prime times Bateman slope.',
    definitionZh: '由交配梯度斜率与平均交配偏移乘积给出的 Bateman 预期繁殖成功增量。',
    reviewNotes: 'Textbook calibration from Chapter 29: tau-bar Bateman reproductive success increment.',
  });

  addGroup(['chapter29::formula_29.15d::defined::d_{N}'], {
    conceptName: 'Nonlinear Distributional Selection Component',
    definition: 'Non-directional residual distributional selection differential capturing variance and shape shifts beyond the mean shift.',
    definitionZh: '从总分布型选择差（DSD）中扣除标准化平均选择强度 |i-bar| 后剩余的非线性形状选择分量 d_N。',
    reviewNotes: 'Textbook calibration from Chapter 29: d_N nonlinear distributional selection differential.',
  });

  addGroup(['chapter29::formula_29.23a::defined::\\beta_{j}'], {
    conceptName: 'Episode-Specific Linear Selection Gradient',
    definition: 'Directional selection gradient acting specifically during selection episode j scaled by pre-episode trait variance.',
    definitionZh: '第 j 个生命史选择阶段内的选择差除以该阶段前表型方差得到的阶段特异方向选择梯度 beta_j。',
    reviewNotes: 'Textbook calibration from Chapter 29: beta_j episode-specific selection gradient.',
  });

  addGroup(['chapter29::formula_29.23b::defined::\\beta_{T}'], {
    conceptName: 'Total Cumulative Directional Gradient',
    definition: 'Sum of episode-specific selection differentials scaled by baseline variance sigma_0^2 across an entire generation.',
    definitionZh: '各选择阶段选择差之和除以世代初始表型方差 sigma_0^2 构成的代内总方向选择梯度 beta_T。',
    reviewNotes: 'Textbook calibration from Chapter 29: beta_T cumulative directional selection gradient.',
  });

  addGroup(['chapter29::formula_29.31a::defined::\\widehat{\\beta}_{j a c k}'], {
    conceptName: 'Jackknife Selection Gradient Estimator',
    definition: 'Bias-reduced delete-one jackknife estimator averaging pseudovalues for Lande-Arnold selection gradients.',
    definitionZh: '对非正态或小样本数据进行刀切法（Jackknife）偏差缩减与方差估计的选择梯度估计量。',
    reviewNotes: 'Textbook calibration from Chapter 29: beta-hat_jack jackknife selection gradient estimator.',
  });

  addGroup([
    'chapter29::formula_29.35a::defined::\\beta_{JS}',
    'chapter29::formula_29.35d::defined::\\beta_{M S}',
  ], {
    conceptName: 'Average Fitness-Surface Selection Gradient',
    definition: 'Expected slope dw/dz averaged over the phenotype distribution (Janzen-Stein / Morrissey-Sakrejda landscape gradient).',
    definitionZh: '沿表型分布求期望的适合度函数局部平均导数梯度（Janzen-Stein 与 Morrissey-Sakrejda 景观梯度）。',
    canonicalConceptId: 'canonical_ch29_beta_js_ms',
    canonicalConceptName: 'Average Fitness-Surface Selection Gradient',
    reviewNotes: 'Textbook calibration from Chapter 29: Janzen-Stein and Morrissey-Sakrejda average gradients.',
  });

  addGroup(['chapter29::formula_29.35b::defined::\\gamma_{JS}'], {
    conceptName: 'Average Fitness-Surface Curvature Gradient',
    definition: 'Expected second derivative d^2 w / dz^2 across the phenotype distribution capturing nonlinear fitness curvature.',
    definitionZh: '适合度函数二阶导数在群体表型分布上的数学期望，用来直接度量一般适应度曲面的非线性曲率梯度。',
    reviewNotes: 'Textbook calibration from Chapter 29: gamma_JS average curvature selection gradient.',
  });

  return entries;
}

export const PRODUCT_GENERIC_CONCEPT_NAMES = new Set([
  'chi',
  'coefficient',
  'count',
  'distance',
  'ell',
  'eta',
  'expression',
  'fact',
  'function',
  'index',
  'mean',
  'model quantity',
  'approach used',
  'offspring',
  'rate',
  'ratio of',
  'same logic',
  'there',
  'time index',
  'indexed quantity',
  'class quantity',
  'value',
  'values',
  'variable',
]);

export const COMMON_SYMBOL_NAMES = new Map([
  ['N', 'Population Size'],
  ['n', 'Count'],
  ['i', 'Index'],
  ['j', 'Index'],
  ['k', 'Index'],
  ['t', 'Time'],
  ['p', 'Probability'],
  ['q', 'Frequency'],
  ['w', 'Fitness'],
  ['W', 'Absolute Fitness'],
  ['z', 'Trait Value'],
  ['x', 'Variable'],
  ['y', 'Response Variable'],
  ['S', 'Selection Differential'],
  ['R', 'Response'],
  ['V', 'Variance'],
  ['C', 'Cost'],
  ['B', 'Benefit'],
  ['E', 'Expectation'],
  ['Cov', 'Covariance'],
  ['Var', 'Variance'],
  ['Pr', 'Probability'],
  ['P', 'Probability'],
  ['L', 'Likelihood'],
  ['a', 'Coefficient'],
  ['b', 'Coefficient'],
  ['d', 'Distance'],
  ['f', 'Function'],
  ['h', 'Function'],
  ['m', 'Mean'],
  ['o', 'Order Term'],
  ['r', 'Rate'],
  ['s', 'Selection Coefficient'],
  ['u', 'Mutation Rate'],
  ['v', 'Variance Function'],
  ['T', 'Time'],
  ['I', 'Information'],
  ['ln', 'Natural Logarithm'],
  ['\\ln', 'Natural Logarithm'],
  ['exp', 'Exponential Function'],
  ['\\exp', 'Exponential Function'],
  ['B_{0}', 'Bayes Factor'],
  ['I_{f}', 'Fixation Integral'],
  ['\\varphi', 'Probability Density'],
  ['\\phi', 'Probability Density'],
  ['\\pi', 'Stationary Distribution'],
  ['\\Gamma', 'Gamma Function'],
  ['\\nu', 'Degrees of Freedom'],
  ['\\theta', 'Parameter'],
  ['\\widehat{\\theta}', 'Estimator'],
  ['\\Theta', 'Parameter Vector'],
  ['\\boldsymbol{\\theta}', 'Parameter Vector'],
  ['\\widehat{\\boldsymbol{\\theta}}', 'Estimator Vector'],
  ['\\boldsymbol{\\Theta}', 'Parameter Vector'],
  ['\\mathbf{x}', 'Data Vector'],
  ['\\mathbf{I}', 'Identity Matrix'],
  ['\\mathbf{V}', 'Covariance Matrix'],
  ['\\mathbf{W}', 'Wishart Matrix'],
  ['\\mathrm{P}', 'Probability'],
  ['\\mathrm{V}', 'Variance'],
  ['\\mathrm{r}', 'Rate'],
  ['\\mathrm{a}', 'Acceptance Rate'],
  ['NI', 'Neutrality Index'],
  ['NI_{TG}', 'Tarone-Greenland Neutrality Index'],
  ['DoS', 'Direction of Selection Statistic'],
]);

export const SUBSCRIPT_SYMBOL_NAMES = [
  { pattern: /^D_\{?ai\}?$/i, name: 'Replacement-Site Divergence per Gene', type: 'quantity_concept' },
  { pattern: /^D_\{?si\}?$/i, name: 'Silent-Site Divergence per Gene', type: 'quantity_concept' },
  { pattern: /^P_\{?ai\}?$/i, name: 'Replacement-Site Polymorphism per Gene', type: 'quantity_concept' },
  { pattern: /^P_\{?si\}?$/i, name: 'Silent-Site Polymorphism per Gene', type: 'quantity_concept' },
  { pattern: /^D_\{?a\}?$/i, name: 'Replacement-Site Divergence', type: 'quantity_concept' },
  { pattern: /^D_\{?s\}?$/i, name: 'Silent-Site Divergence', type: 'quantity_concept' },
  { pattern: /^P_\{?a\}?$/i, name: 'Replacement-Site Polymorphism', type: 'quantity_concept' },
  { pattern: /^P_\{?s\}?$/i, name: 'Silent-Site Polymorphism', type: 'quantity_concept' },
  { pattern: /^S_\{?a\}?$/i, name: 'Replacement-Site Segregating Sites', type: 'quantity_concept' },
  { pattern: /^S_\{?s\}?$/i, name: 'Silent-Site Segregating Sites', type: 'quantity_concept' },
  { pattern: /^\\mu_\{?a\}?$/i, name: 'Replacement-Site Mutation Rate', type: 'quantity_concept' },
  { pattern: /^\\mu_\{?s\}?$/i, name: 'Silent-Site Mutation Rate', type: 'quantity_concept' },
  { pattern: /^\\theta_\{?a\}?$/i, name: 'Replacement-Site Theta', type: 'quantity_concept' },
  { pattern: /^\\theta_\{?s\}?$/i, name: 'Silent-Site Theta', type: 'quantity_concept' },
  { pattern: /^n_\{?a\}?$/i, name: 'Replacement-Site Count', type: 'quantity_concept' },
  { pattern: /^n_\{?s\}?$/i, name: 'Silent-Site Count', type: 'quantity_concept' },
  { pattern: /^D_\{?a,n\}?$/i, name: 'Neutral Replacement Substitutions', type: 'quantity_concept' },
  { pattern: /^\\eta_\{?a\}?$/i, name: 'Adaptive Replacement Substitutions', type: 'quantity_concept' },
  { pattern: /^\\widehat\{\\eta\}_\{?a\}?$/i, name: 'Estimated Adaptive Replacement Substitutions', type: 'quantity_concept' },
  { pattern: /^\\(?:overline|bar)\{?z\}?$/i, name: 'Mean Trait Value', type: 'quantity_concept' },
  { pattern: /^\\(?:overline|bar)\{?[Ww]\}?$/i, name: 'Mean Fitness', type: 'quantity_concept' },
  { pattern: /^A$/i, name: 'Additive Genetic Value', type: 'quantity_concept' },
  { pattern: /^A_\{?T(?:,n)?\}?$/i, name: 'Total Additive Genetic Value', type: 'quantity_concept' },
  { pattern: /^A_\{?incf\}?$/i, name: 'Inclusive-Fitness Breeding Value', type: 'quantity_concept' },
  { pattern: /^A_\{?w\}?$/i, name: 'Fitness Breeding Value', type: 'quantity_concept' },
  { pattern: /^A_\{?z\}?$/i, name: 'Trait Breeding Value', type: 'quantity_concept' },
  { pattern: /^\\overline\{A\}_\{?z\}?$/i, name: 'Mean Trait Breeding Value', type: 'quantity_concept' },
  { pattern: /^\\widehat\{A\}_\{?.+\}?$/i, name: 'Estimated Relationship Matrix', type: 'quantity_concept' },
  { pattern: /^A_\{?.+\}?$/i, name: 'Additive Genetic Component', type: 'quantity_concept' },
  { pattern: /^A\^\{?.+\}?$/i, name: 'Additive Matrix Exponentiation', type: 'math_concept' },
  { pattern: /^\\widehat\{?\\boldsymbol\{?.+\}?\}?$/i, name: 'Estimator Vector', type: 'quantity_concept' },
  { pattern: /^\\boldsymbol\{?.+\}?$/i, name: 'Parameter Vector', type: 'quantity_concept' },
  { pattern: /^\\mathbf\{?I\}?$/i, name: 'Identity Matrix', type: 'math_concept' },
  { pattern: /^\\mathbf\{?.+\}?$/i, name: 'Vector or Matrix Quantity', type: 'math_concept' },
  { pattern: /^P_\{?ij\}?$/i, name: 'Wright-Fisher Transition Probability', type: 'quantity_concept' },
  { pattern: /^P_\{?.+\}?$/i, name: 'Probability', type: 'quantity_concept' },
  { pattern: /^s_\{?.+\}?$/i, name: 'Class Selection Coefficient', type: 'quantity_concept' },
  { pattern: /^q_\{?i\}?$/i, name: 'Class Frequency', type: 'quantity_concept' },
  { pattern: /^z_\{?i\}?$/i, name: 'Class Trait Value', type: 'quantity_concept' },
  { pattern: /^w_\{?i\}?$/i, name: 'Class Fitness', type: 'quantity_concept' },
  { pattern: /^x_\{?i\}?$/i, name: 'State Probability', type: 'quantity_concept' },
  { pattern: /^f_\{?t\}?$/i, name: 'Inbreeding Coefficient', type: 'quantity_concept' },
  { pattern: /^H_\{?t\}?$/i, name: 'Heterozygosity', type: 'quantity_concept' },
  { pattern: /^\\lambda_\{?.+\}?$/i, name: 'Eigenvalue', type: 'math_concept' },
  { pattern: /^\\mu_\{?z\}?$/i, name: 'Mean Trait Value', type: 'quantity_concept' },
  { pattern: /^\\mu_\{?.+\}?$/i, name: 'Mean', type: 'quantity_concept' },
  { pattern: /^c_\{?0\}?$/i, name: 'Baseline Recombination Rate', type: 'quantity_concept' },
  { pattern: /^p\(0\)$/i, name: 'Initial Allele Frequency', type: 'quantity_concept' },
  { pattern: /^p_\{?.+\}?$/i, name: 'Probability', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(A_\{?d\}?\)$/i, name: 'Direct Additive Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(A_\{?s\}?\)$/i, name: 'Associative Additive Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(A_\{?T\}?\)$/i, name: 'Total Breeding Value Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(A\)$/i, name: 'Additive Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?A\}?\^\{?2\}?\((?:t|0)\)$/i, name: 'Additive Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(z\)$/i, name: 'Trait Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma\^\{?2\}?\(e\)$/i, name: 'Environmental Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?A\}?\^\{?2\}?$/i, name: 'Additive Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?B\}?\^\{?2\}?$/i, name: 'Among-Block Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?G\}?\^\{?2\}?$/i, name: 'Genetic Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?e\}?\^\{?2\}?$/i, name: 'Within-Block Environmental Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma_\{?z\}?\^\{?2\}?$/i, name: 'Trait Variance', type: 'quantity_concept' },
  { pattern: /^\\sigma(?:_\{?.+\}?)?\^\{?2\}?$/i, name: 'Variance', type: 'quantity_concept' },
  { pattern: /^\\omega(?:\^\{?2\}?)?$/i, name: 'Fitness Width', type: 'quantity_concept' },
  { pattern: /^\\Theta$/, name: 'Parameter Vector', type: 'quantity_concept' },
  { pattern: /^\\theta$/, name: 'Optimal Trait Value', type: 'quantity_concept' },
  { pattern: /^V_\{?s\}?$/i, name: 'Strength of Stabilizing Selection', type: 'quantity_concept' },
  { pattern: /^z\^\{\*\}$/i, name: 'Optimal Trait Value', type: 'quantity_concept' },
  { pattern: /^\\widehat\{?I\}?$/i, name: 'Monte Carlo Estimate', type: 'quantity_concept' },
  { pattern: /^\\widehat\{?h\}?$/i, name: 'Estimated Function', type: 'quantity_concept' },
  { pattern: /^h_\{?0\}?$/i, name: 'Loss-Conditioned Function', type: 'quantity_concept' },
  { pattern: /^h_\{?1\}?$/i, name: 'Fixation-Conditioned Function', type: 'quantity_concept' },
  { pattern: /^H_\{?h\}?$/i, name: 'Sweep-Linked Heterozygosity', type: 'quantity_concept' },
  { pattern: /^H_\{?0\}?$/i, name: 'Baseline Heterozygosity', type: 'quantity_concept' },
  { pattern: /^\\pi_\{?t\}?$/i, name: 'Time-Dependent Distribution', type: 'quantity_concept' },
  { pattern: /^\\pi\^\{\*\}$/i, name: 'Stationary Distribution', type: 'quantity_concept' },
  { pattern: /^\\nu_\{?n\}?$/i, name: 'Posterior Degrees of Freedom', type: 'quantity_concept' },
  { pattern: /^C\^\{-1\}$/i, name: 'Inverse Normalizing Constant', type: 'quantity_concept' },
];

export const GREEK_NAMES = new Map([
  ['alpha', 'Alpha'],
  ['beta', 'Beta'],
  ['gamma', 'Gamma'],
  ['delta', 'Delta'],
  ['epsilon', 'Epsilon'],
  ['varepsilon', 'Epsilon'],
  ['theta', 'Theta'],
  ['lambda', 'Lambda'],
  ['mu', 'Mean'],
  ['sigma', 'Standard Deviation'],
  ['rho', 'Correlation'],
  ['phi', 'Phi'],
  ['omega', 'Omega'],
  ['Delta', 'Change'],
]);

export const OPERATOR_SYMBOLS = new Set([
  '\\sum',
  '\\prod',
  '\\int',
  '\\partial',
  '\\Delta',
  '\\ln',
  '\\log',
  '\\exp',
  'Cov',
  'Var',
  'E',
  'Pr',
  'P',
  'log',
  'ln',
  'exp',
  'o',
]);

export const IGNORED_SYMBOLS = new Set([
  '\\boldsymbol',
  '\\widehat{\\boldsymbol}',
  '\\mathbf',
  '\\mathrm',
  'frac',
  'left',
  'right',
  'mathrm',
  'mathbf',
  'boldsymbol',
  'where',
]);

export const LATEX_COMMAND_SYMBOLS = new Set([
  'begin',
  'boldsymbol',
  'cdot',
  'cos',
  'end',
  'exp',
  'frac',
  'int',
  'left',
  'ln',
  'log',
  'mathrm',
  'mathbf',
  'over',
  'partial',
  'prod',
  'right',
  'sin',
  'sqrt',
  'sum',
  'tan',
  'text',
  'where',
]);

export const STRUCTURED_BLOCK_PRIORITY = new Map([
  ['definition', 6],
  ['derivation', 5],
  ['proposition', 4],
  ['discussion', 3],
]);

export const BAD_CONCEPT_PHRASE = /\b(first term|second term|third term|large parentheses|where|which|given that|note that|following set|standard approach|value for and|if gaussian|for gaussian|letting|assuming|subtracting|yielding|generated|is given|computed|calculated)\b/i;
export const BAD_CONCEPT_NAME = /^(first|second|third|last|following|if|for|when|while|satisfies|most robust approach|additional technical restriction|within-generation change is not influenced)\b/i;
export const SENTENCE_START_REPAIRS = [
  [/^qual to\b/i, 'The probability of moving from i to j'],
  [/^he parental\b/i, 'The parental'],
  [/^ose that\b/i, 'Suppose that'],
  [/^rait value\b/i, 'Trait value'],
  [/^nt applies\b/i, 'The argument applies'],
  [/^der neutrality\b/i, 'Under neutrality'],
];

export const CONCEPT_DEFINITIONS = new Map([
  ['wright-fisher transition probability', 'Probability that a Wright-Fisher population moves from allele count i to allele count j in one generation.'],
  ['transition probability', 'Probability of moving from one state to another in a stochastic model.'],
  ['probability', 'A quantity measuring how likely an event or state transition is.'],
  ['population size', 'The number of individuals or gene copies represented by the population model.'],
  ['count', 'A discrete number of items, individuals, or events.'],
  ['variable', 'A placeholder quantity whose value can change within the equation.'],
  ['time', 'A quantity indexing the stage, generation, or interval of the process.'],
  ['mean', 'The average value of a quantity in the relevant distribution or population.'],
  ['delta', 'A local change or increment in the modeled quantity.'],
  ['change', 'A difference or increment showing how the modeled quantity shifts between states, generations, or parameter values.'],
  ['index', 'A position marker used to identify a class, state, or summation term.'],
  ['frequency', 'The relative share of a class or type in the population.'],
  ['class frequency', 'The frequency assigned to one class or type in a population sum.'],
  ['trait value', 'The numerical value of the phenotype or quantitative trait being modeled.'],
  ['mean trait value', 'The population average of the trait value across all classes or individuals.'],
  ['class trait value', 'The trait value associated with one class or type.'],
  ['fitness', 'A measure of reproductive success or contribution to the next generation.'],
  ['absolute fitness', 'Fitness measured on an absolute scale before normalization.'],
  ['mean fitness', 'The population average of fitness values.'],
  ['fitness width', 'A scale parameter controlling how quickly fitness declines away from the optimum.'],
  ['optimal trait value', 'The trait value at which the fitness function reaches its optimum.'],
  ['strength of stabilizing selection', 'A parameter describing how strongly selection pulls trait values toward an optimum.'],
  ['selection differential', 'The change in mean trait value caused by selection before transmission.'],
  ['response', 'The change in mean trait value observed after inheritance or transmission.'],
  ['benefit', 'A positive effect or payoff contributed by a trait, behavior, allele, or interaction in the local model.'],
  ['cost', 'A negative effect or tradeoff subtracted from a payoff, fitness, or response term in the local model.'],
  ['response variable', 'The modeled output or observed quantity whose value is being predicted, transformed, or explained.'],
  ['cumulative response', 'The accumulated response measured across time or generations.'],
  ['cumulative selection differential', 'The accumulated selection differential across time or generations.'],
  ['selected population', 'The population or line subjected to selection.'],
  ['control population', 'The control population or line used as the comparison baseline.'],
  ['selected population mean trait value', 'The observed mean trait value for the selected population at the indexed time.'],
  ['control population mean trait value', 'The observed mean trait value for the control population at the indexed time.'],
  ['variance', 'A measure of spread around the mean.'],
  ['additive genetic variance', 'The portion of trait variance attributable to additive genetic effects, often denoted sigma_A^2.'],
  ['change in additive genetic variance', 'The change in additive genetic variance between the compared generations, states, or parameter settings.'],
  ['direct additive genetic variance', 'The additive genetic variance attributable to direct genetic effects on an individual trait or phenotype.'],
  ['associative additive genetic variance', 'The additive genetic variance attributable to associative genetic effects expressed through social or group interactions.'],
  ['total breeding value variance', 'The variance of total breeding values, combining direct and associative additive genetic effects.'],
  ['trait variance', 'The total variance of the trait value in the population or sample, often denoted sigma_z^2.'],
  ['environmental variance', 'The portion of phenotypic variance attributable to environmental or residual effects.'],
  ['covariance', 'A measure of how two quantities vary together.'],
  ['correlation', 'A standardized measure of the strength and direction of association between two quantities.'],
  ['expectation', 'The average value predicted by a probability distribution.'],
  ['likelihood', 'A function of model parameters proportional to the probability or density assigned to the observed data.'],
  ['likelihood function', 'A function of model parameters proportional to the probability or density assigned to the observed data.'],
  ['estimated expectation', 'An estimated expected value obtained by plugging parameter estimates into the expectation formula.'],
  ['estimated expected segregating sites', 'The estimated expected number of segregating sites for a locus or site class under the fitted model.'],
  ['estimated expected divergence', 'The estimated expected divergence for a locus or site class under the fitted model.'],
  ['expected quantity', 'The expected value of the quantity inside the expectation operator.'],
  ['expected order statistic', 'The expected value of a ranked sample observation, such as the smallest or kth ordered value.'],
  ['expected segregating sites', 'The expected number of segregating sites under the model.'],
  ['expected divergence', 'The expected divergence under the model.'],
  ['expected polymorphism', 'The expected polymorphism under the model.'],
  ['expected silent-site divergence', 'The expected amount of divergence at silent sites under the model.'],
  ['expected replacement-site divergence', 'The expected amount of divergence at replacement sites under the model.'],
  ['expected silent-site polymorphism', 'The expected amount of polymorphism at silent sites under the model.'],
  ['expected replacement-site polymorphism', 'The expected amount of polymorphism at replacement sites under the model.'],
  ['coefficient', 'A scalar multiplier that controls the size of a term in the formula.'],
  ['alpha', 'A model parameter or distribution-shape parameter named alpha in the local context.'],
  ['beta', 'A model parameter, regression coefficient, or distribution-shape parameter named beta in the local context.'],
  ['standard deviation', 'A square-root scale measure of spread around the mean.'],
  ['eigenvalue', 'A scalar value associated with a matrix transformation or correlation structure.'],
  ['identity matrix', 'A matrix with ones on the diagonal and zeros elsewhere.'],
  ['parameter vector', 'A collection of model parameters treated as one vector.'],
  ['vector or matrix quantity', 'A structured mathematical quantity represented as a vector or matrix.'],
  ['additive matrix exponentiation', 'A matrix exponentiation operation applied to the additive relationship or transition matrix.'],
  ['order term', 'A remainder term describing the asymptotic size of an expression.'],
  ['distance', 'A measure of separation between states, values, or functions.'],
  ['function', 'A rule that maps inputs to outputs in the model.'],
  ['rate', 'A parameter describing how quickly a process occurs.'],
  ['selection coefficient', 'A parameter measuring the strength of selection.'],
  ['mutation rate', 'A parameter measuring the probability of mutation per generation.'],
  ['recombination rate', 'The rate at which recombination separates linked loci.'],
  ['baseline recombination rate', 'The reference recombination rate used to scale linked-site effects.'],
  ['initial allele frequency', 'The allele frequency at the starting point of the process.'],
  ['variance function', 'A function describing local variance in a diffusion or stochastic process.'],
  ['information', 'A quantity measuring how much data or a likelihood constrains a parameter.'],
  ['bayes factor', 'A ratio comparing how strongly data support one hypothesis over another.'],
  ['fixation integral', 'An integral used to compute fixation-related quantities.'],
  ['probability density', 'A function whose integral gives probability over a continuous range.'],
  ['pi constant', 'The mathematical constant pi used in analytic expressions.'],
  ['stationary distribution', 'A distribution that remains unchanged under the transition dynamics.'],
  ['replacement-site divergence', 'The amount of divergence at replacement, amino-acid-changing sites between species.'],
  ['silent-site divergence', 'The amount of divergence at silent sites, used as a neutral reference in MK-style tests.'],
  ['replacement-site polymorphism', 'The amount of within-species polymorphism at replacement, amino-acid-changing sites.'],
  ['silent-site polymorphism', 'The amount of within-species polymorphism at silent sites, used as the neutral polymorphism reference.'],
  ['replacement-site divergence per gene', 'The replacement-site divergence measured for the indexed gene in a multi-gene MK-style estimator.'],
  ['silent-site divergence per gene', 'The silent-site divergence measured for the indexed gene and used as the neutral divergence reference.'],
  ['replacement-site polymorphism per gene', 'The replacement-site polymorphism measured for the indexed gene in a multi-gene MK-style estimator.'],
  ['silent-site polymorphism per gene', 'The silent-site polymorphism measured for the indexed gene and used as the neutral polymorphism reference.'],
  ['replacement-site segregating sites', 'The count of segregating replacement sites in the sample.'],
  ['silent-site segregating sites', 'The count of segregating silent sites in the sample.'],
  ['replacement-site mutation rate', 'The mutation rate assigned to replacement, amino-acid-changing sites.'],
  ['silent-site mutation rate', 'The mutation rate assigned to silent sites.'],
  ['replacement-site theta', 'The neutral diversity parameter for replacement sites.'],
  ['silent-site theta', 'The neutral diversity parameter for silent sites.'],
  ['replacement-site count', 'The number of replacement, amino-acid-changing sites.'],
  ['silent-site count', 'The number of silent sites.'],
  ['neutral replacement substitutions', 'The expected number of replacement substitutions under the neutral baseline.'],
  ['adaptive replacement substitutions', 'The number of replacement substitutions attributed to adaptive evolution.'],
  ['estimated adaptive replacement substitutions', 'An estimator for the number of adaptive replacement substitutions.'],
  ['estimated fraction of adaptive replacement substitutions', 'An estimator for the fraction of replacement substitutions that are adaptive.'],
  ['neutrality index', 'The MK-test odds ratio comparing replacement and silent polymorphism-divergence ratios.'],
  ['tarone-greenland neutrality index', 'A weighted neutrality index combining per-gene MK odds ratios across multiple genes.'],
  ['direction of selection statistic', 'A statistic comparing the fraction of replacement divergence with the fraction of replacement polymorphism.'],
  ['estimated fraction of adaptive substitutions', 'An estimator for the fraction of substitutions attributed to adaptive evolution.'],
  ['gamma function', 'A continuous extension of the factorial function.'],
  ['degrees of freedom', 'A parameter controlling the shape of a t or chi-square related distribution.'],
  ['posterior degrees of freedom', 'The degrees-of-freedom parameter after conditioning on observed data.'],
  ['parameter', 'An unknown or fixed quantity that controls a model.'],
  ['parameter vector', 'A collection of model parameters treated as one vector.'],
  ['estimator', 'A statistic used to estimate an unknown parameter.'],
  ['estimator vector', 'A vector-valued statistic used to estimate several parameters.'],
  ['data vector', 'The observed data represented as a vector.'],
  ['covariance matrix', 'A matrix describing variances and covariances among variables.'],
  ['wishart matrix', 'A random positive-definite matrix used in Wishart or inverse-Wishart models.'],
  ['acceptance rate', 'The probability or frequency of accepting a proposed move in a sampling algorithm.'],
  ['monte carlo estimate', 'An estimate computed from random samples.'],
  ['estimated function', 'A function estimated from data or simulation output.'],
  ['loss-conditioned function', 'A function conditioned on paths leading to loss.'],
  ['fixation-conditioned function', 'A function conditioned on paths leading to fixation.'],
  ['natural logarithm', 'The logarithm with base e, used to turn multiplicative changes into additive scale.'],
  ['exponential function', 'The inverse of the natural logarithm, often used to express multiplicative decay or growth.'],
  ['heterozygosity', 'The probability that two randomly sampled alleles at a locus are different.'],
  ['inbreeding coefficient', 'The probability that two alleles at a locus are identical by descent.'],
  ['sweep-linked heterozygosity', 'Heterozygosity at a neutral locus linked to a selected site after a selective sweep.'],
  ['baseline heterozygosity', 'The reference heterozygosity level used before or without the sweep effect.'],
  ['expected heterozygosity', 'The expected level of genetic diversity, often measured by nucleotide diversity.'],
  ['decline in heterozygosity', 'The proportional reduction in genetic diversity relative to a reference level.'],
  ['recessive sweep recombination scale', 'A dimensionless parameter combining recombination, effective population size, and selection strength for a fully recessive sweep.'],
  ['characteristic dispersal length', 'The spatial length scale controlling how far the signal of a geographically structured sweep extends.'],
  ['extended selection gradient vector', 'Morrissey’s path-analysis selection gradient vector that incorporates indirect paths through the total-effect matrix.'],
  ['time-dependent distribution', 'A probability distribution indexed by time.'],
  ['inverse normalizing constant', 'The reciprocal of a constant that makes a probability distribution integrate to one.'],
  ['additive genetic value', 'The additive genetic contribution to an individual or trait value.'],
  ['total additive genetic value', 'The additive genetic value aggregated over a group or total phenotype.'],
  ['inclusive-fitness breeding value', 'A breeding value measured through inclusive-fitness effects.'],
  ['fitness breeding value', 'The additive genetic component associated with fitness.'],
  ['trait breeding value', 'The additive genetic component associated with the trait.'],
  ['mean trait breeding value', 'The population mean of the trait breeding value.'],
  ['estimated relationship matrix', 'An estimated matrix of genetic relationships between individuals.'],
  ['additive genetic component', 'A component representing additive genetic contribution in the model.'],
  ['power of additive matrix', 'A matrix exponentiation operation applied to the additive relationship or transition matrix.'],
  ['among-block variance', 'The variance among environmental or experimental blocks in stratified selection.'],
  ['genetic variance', 'The genetic component of phenotypic variance in the local quantitative-genetic model.'],
  ['within-block environmental variance', 'The residual environmental variance within blocks after stratification.'],
  ['class selection coefficient', 'A selection coefficient assigned to one class or genotype.'],
  ['class fitness', 'The fitness assigned to one class, genotype, or category in a population sum.'],
  ['state probability', 'The probability assigned to one state or category in a stochastic model.'],
  ['theta', 'A model parameter conventionally denoted theta in the local context.'],
  ['omega', 'A model parameter conventionally denoted omega in the local context; its biological role is determined by the surrounding equation.'],
  ['gamma', 'A model parameter or special-function quantity conventionally denoted gamma in the local context.'],
  ['lambda', 'A model parameter, multiplier, rate, or eigenvalue conventionally denoted lambda in the local context.'],
  ['kappa', 'A model parameter conventionally denoted kappa in the local context.'],
  ['tau', 'A time-scale or model parameter conventionally denoted tau in the local context.'],
  ['infinitesimal mean', 'The instantaneous expected rate of change per unit time (drift coefficient) in a diffusion process.'],
  ['mean time to absorption', 'The expected time until a diffusion or Markov process reaches either absorbing boundary.'],
  ['conditional fixation time', 'The expected time until fixation given that the allele or state ultimately fixes.'],
  ['conditional loss time', 'The expected time until loss given that the allele or state is ultimately lost.'],
  ['expected process mean', 'The expected value of the trait or stochastic process at generation or time t.'],
  ['posterior probability density', 'A Bayesian prior, likelihood, or posterior probability density function over parameters or data.'],
  ['fisher information', 'A measure of log-likelihood curvature indicating how much information the data carry about a parameter.'],
  ['markov state probability', 'The probability that a Markov chain occupies state j at a given step or stationary distribution.'],
  ['sswm fixation probability', 'The transition probability under strong-selection weak-mutation adaptive walks.'],
  ['gelman-rubin scale reduction factor', 'A convergence diagnostic comparing within-chain and between-chain variances across parallel MCMC runs.'],
  ['fisher combined chi-square statistic', 'A chi-square statistic combining independent p-values across tests on a log-probability scale.'],
  ['false discovery rate', 'The expected proportion of false positives among all rejected null hypotheses.'],
  ['false positive rate', 'The probability of falsely rejecting a true null hypothesis across tests.'],
  ['hka test statistic', 'The Hudson-Kreitman-Aguade chi-square statistic testing neutrality across loci.'],
  ['per-locus hka chi-square contribution', 'The chi-square deviation contributed by locus i to the multi-locus HKA neutrality test.'],
  ['beneficial mutation rate', 'The per-generation rate at which advantageous mutations arise.'],
  ['selection response', 'The change in mean phenotype across a generation or selection cycle caused by selection on heritable variation.'],
  ['asymptotic selection response', 'The permanent or limiting cumulative response reached as selection continues toward equilibrium.'],
  ['first-trait selection response', 'The selection response of focal trait 1 combining direct and correlated selection.'],
  ['fitness response', 'The change in mean population or individual fitness driven by selection.'],
  ['maternal-effect selection response', 'The selection response component arising from heritable maternal effects on offspring phenotype.'],
  ['cumulative mutational selection response', 'The cumulative response to selection generated by new mutations arising over generations.'],
  ['among-family selection response', 'The selection response achieved when selecting among families or groups based on family means.'],
  ['multivariate selection response vector', 'The column vector of per-generation mean trait changes predicted by the multivariate breeder equation.'],
  ['phenotypic covariance matrix', 'The symmetric matrix of phenotypic variances and covariances across traits or index components.'],
  ['phenotypic observation vector', 'The vector of observed phenotypic measurements or transformed responses in a linear or mixed model.'],
  ['equilibrium additive genetic variance', 'The steady-state additive genetic variance maintained at mutation-selection-drift balance.'],
  ['equilibrium heritability', 'The steady-state narrow-sense heritability maintained under mutation-selection-drift equilibrium.'],
  ['equilibrium allele frequency', 'The steady-state allele frequency at mutation-selection or selection-lethality balance.'],
  ['equilibrium disequilibrium variance', 'The steady-state linkage-disequilibrium contribution to additive genetic variance under selection and recombination.'],
  ['allele-frequency change', 'The per-generation change in allele frequency driven by selection or drift.'],
  ['mean trait change', 'The per-generation change in the population mean of trait z.'],
  ['mean breeding value change', 'The change in mean breeding value under individual, kin, or multilevel selection.'],
  ['genic variance change', 'The per-generation change in genic additive genetic variance caused by allele-frequency shifts.'],
  ['environmental variance change', 'The per-generation change in environmental variance under selection on environmental variance.'],
  ['phenotypic variance change', 'The within-generation change in phenotypic variance produced by selection.'],
  ['disequilibrium variance change', 'The between-generation change in the linkage-disequilibrium variance component d.'],
  ['mean fitness change', 'The per-generation change in mean relative fitness.'],
  ['selection response half-life', 'The expected number of generations required to achieve half of the asymptotic cumulative selection response.'],
  ['mutational rate of response', 'The per-generation rate of selection response contributed by new mutational variance.'],
  ['among-line variance', 'The variance among replicate lines or populations used to quantify drift and divergence.'],
  ['apparent stabilizing selection strength', 'The apparent curvature parameter of stabilizing selection acting on a trait.'],
  ['selection index', 'A linear combination of individual and group or multi-trait measurements used to rank candidates for selection.'],
  ['opportunity for selection', 'The variance in relative fitness across individuals, setting an upper bound on selection differentials.'],
]);

export const CONCEPT_DEFINITIONS_ZH = new Map([
  ['wright-fisher transition probability', 'Wright-Fisher 模型中，群体从一个等位基因计数状态转移到另一个状态的概率。'],
  ['transition probability', '随机过程从一个状态进入另一个状态的概率。'],
  ['probability', '衡量某个事件或状态转移发生可能性的数量。'],
  ['population size', '模型中表示的个体数或基因拷贝数。'],
  ['count', '对个体、事件或类别数量的离散计数。'],
  ['variable', '公式中取值可以变化的占位量。'],
  ['time', '表示过程所处阶段、世代或时间间隔的量。'],
  ['mean', '相关分布或群体中某个量的平均值。'],
  ['delta', '模型中某个量的局部变化或增量。'],
  ['index', '用于标记类别、状态或求和项位置的下标。'],
  ['frequency', '某个类别或类型在群体中的相对占比。'],
  ['class frequency', '群体求和中某一类别或类型对应的频率。'],
  ['trait value', '表型或数量性状在模型中的数值。'],
  ['mean trait value', '群体中性状值的平均水平。'],
  ['class trait value', '某一类别或类型对应的性状值。'],
  ['fitness', '衡量个体繁殖成功或对下一代贡献的量。'],
  ['absolute fitness', '归一化之前、按绝对尺度衡量的适合度。'],
  ['mean fitness', '群体中适合度值的平均水平。'],
  ['fitness width', '控制性状偏离最优值时适合度下降速度的尺度参数。'],
  ['optimal trait value', '使适合度函数达到最大值的性状取值。'],
  ['strength of stabilizing selection', '描述稳定化选择把性状拉向最优值强度的参数。'],
  ['selection differential', '选择作用在遗传传递之前造成的平均性状值变化。'],
  ['response', '遗传或传递之后观察到的平均性状值变化。'],
  ['response variable', '模型中被预测、变换或解释的输出量或观测量。'],
  ['cumulative response', '随时间或世代累积得到的选择响应。'],
  ['cumulative selection differential', '随时间或世代累积得到的选择差。'],
  ['selected population', '受到选择处理的群体或品系。'],
  ['control population', '作为比较基线的对照组群体或对照品系。'],
  ['selected population mean trait value', '指定时间点中，选择组群体的观测平均性状值。'],
  ['control population mean trait value', '指定时间点中，对照组群体的观测平均性状值。'],
  ['variance', '衡量一个量围绕平均值分散程度的指标。'],
  ['additive genetic variance', '性状方差中由加性遗传效应解释的部分，常记为 sigma_A^2。'],
  ['direct additive genetic variance', '由直接遗传效应解释的加性遗传方差，通常对应个体自身性状或表型的遗传贡献。'],
  ['associative additive genetic variance', '由社群或群体互动中表现出来的关联遗传效应解释的加性遗传方差。'],
  ['total breeding value variance', '总育种值的方差，综合直接和关联加性遗传效应。'],
  ['trait variance', '群体或样本内性状值的总方差，常记为 sigma_z^2。'],
  ['environmental variance', '由环境或残差效应解释的表型方差部分。'],
  ['covariance', '衡量两个量共同变化方向和强度的指标。'],
  ['correlation', '标准化地衡量两个量之间关联强度和方向的指标。'],
  ['expectation', '由概率分布预测出的平均值。'],
  ['likelihood', '作为模型参数函数的似然，和观测数据在该模型下的概率或密度成比例。'],
  ['likelihood function', '作为模型参数函数的似然，和观测数据在该模型下的概率或密度成比例。'],
  ['estimated expectation', '把参数估计值代入期望公式后得到的估计期望值。'],
  ['estimated expected segregating sites', '在拟合模型下，对某个位点或位点类别的分离位点数期望所作的估计。'],
  ['estimated expected divergence', '在拟合模型下，对某个位点或位点类别的分化量期望所作的估计。'],
  ['expected quantity', '期望算子内部数量在模型下的期望值。'],
  ['expected segregating sites', '模型下分离位点数的期望值。'],
  ['expected divergence', '模型下分化量的期望值。'],
  ['expected polymorphism', '模型下多态性数量的期望值。'],
  ['expected silent-site divergence', '模型下沉默位点分化量的期望值。'],
  ['expected replacement-site divergence', '模型下替换位点分化量的期望值。'],
  ['expected silent-site polymorphism', '模型下沉默位点多态性数量的期望值。'],
  ['expected replacement-site polymorphism', '模型下替换位点多态性数量的期望值。'],
  ['coefficient', '控制公式中某一项大小的乘数。'],
  ['alpha', '局部模型中记为 alpha 的参数或分布形状参数。'],
  ['beta', '局部模型中记为 beta 的参数、回归系数或分布形状参数。'],
  ['standard deviation', '方差的平方根，用来表示分散程度的尺度。'],
  ['eigenvalue', '矩阵变换或相关结构中的特征值。'],
  ['identity matrix', '对角线为 1、其他位置为 0 的矩阵。'],
  ['parameter', '控制模型行为的未知量或固定量。'],
  ['parameter vector', '把多个模型参数作为一个向量整体表示。'],
  ['estimator', '用于估计未知参数的统计量。'],
  ['estimator vector', '用于同时估计多个参数的向量统计量。'],
  ['data vector', '以向量形式表示的观测数据。'],
  ['vector or matrix quantity', '以向量或矩阵形式表示的结构化数学量。'],
  ['covariance matrix', '描述多个变量方差和协方差的矩阵。'],
  ['wishart matrix', 'Wishart 或逆 Wishart 模型中使用的正定随机矩阵。'],
  ['order term', '描述表达式渐近规模的余项。'],
  ['distance', '衡量状态、数值或函数之间分离程度的量。'],
  ['function', '把输入映射为输出的规则。'],
  ['rate', '描述某个过程发生快慢的参数。'],
  ['selection coefficient', '衡量选择强度的参数。'],
  ['mutation rate', '衡量每一代发生突变概率的参数。'],
  ['recombination rate', '重组率表示连锁位点被重组分开的速率，决定中性位点逃离选择扫荡影响的机会。'],
  ['baseline recombination rate', '基准重组率用于给连锁位点效应定尺度，常作为比较遗传多样性下降幅度的参照。'],
  ['initial allele frequency', '初始等位基因频率表示过程开始时某个等位基因在群体中的相对占比。'],
  ['variance function', '描述扩散或随机过程中局部方差的函数。'],
  ['information', '衡量数据或似然函数对参数约束程度的量。'],
  ['bayes factor', '比较数据支持两个假设强弱的比值。'],
  ['fixation integral', '用于计算固定相关数量的积分。'],
  ['probability density', '连续变量中积分后得到概率的函数。'],
  ['pi constant', '圆周率 π，是解析表达式中使用的数学常数。'],
  ['stationary distribution', '在转移动力学下保持不变的概率分布。'],
  ['replacement-site divergence', '替换位点（会改变氨基酸的位点）在物种之间积累的分化量。'],
  ['silent-site divergence', '沉默位点在物种之间积累的分化量，常作为 MK 检验中的中性参照。'],
  ['replacement-site polymorphism', '物种内替换位点（会改变氨基酸的位点）的多态性数量。'],
  ['silent-site polymorphism', '物种内沉默位点的多态性数量，常作为中性多态性参照。'],
  ['replacement-site divergence per gene', '多基因 MK 类估计中，第 i 个基因的替换位点分化量。'],
  ['silent-site divergence per gene', '多基因 MK 类估计中，第 i 个基因的沉默位点分化量，作为中性分化参照。'],
  ['replacement-site polymorphism per gene', '多基因 MK 类估计中，第 i 个基因的替换位点多态性。'],
  ['silent-site polymorphism per gene', '多基因 MK 类估计中，第 i 个基因的沉默位点多态性，作为中性多态性参照。'],
  ['replacement-site segregating sites', '样本中替换位点的分离位点数量。'],
  ['silent-site segregating sites', '样本中沉默位点的分离位点数量。'],
  ['replacement-site mutation rate', '替换位点对应的突变率。'],
  ['silent-site mutation rate', '沉默位点对应的突变率。'],
  ['replacement-site theta', '替换位点对应的中性多样性参数 θ。'],
  ['silent-site theta', '沉默位点对应的中性多样性参数 θ。'],
  ['replacement-site count', '替换位点（会改变氨基酸的位点）的数量。'],
  ['silent-site count', '沉默位点的数量。'],
  ['neutral replacement substitutions', '中性基线下预期出现的替换位点替换数。'],
  ['adaptive replacement substitutions', '归因于适应性演化的替换位点替换数。'],
  ['estimated adaptive replacement substitutions', '对适应性替换位点替换数量的估计。'],
  ['estimated fraction of adaptive replacement substitutions', '对替换位点替换中适应性部分比例的估计。'],
  ['neutrality index', 'MK 检验中的赔率比，用来比较替换位点和沉默位点的多态性/分化比例。'],
  ['tarone-greenland neutrality index', 'Tarone-Greenland 加权中性指数，用来把多个基因的 MK 赔率比合并起来。'],
  ['direction of selection statistic', '方向选择统计量，用替换位点分化比例减去替换位点多态性比例来判断选择方向。'],
  ['estimated fraction of adaptive substitutions', '对替换中由适应性演化造成的比例进行估计的统计量。'],
  ['gamma function', '阶乘函数在连续情形下的推广。'],
  ['degrees of freedom', '控制 t 分布或卡方相关分布形状的参数。'],
  ['posterior degrees of freedom', '在观测数据条件化之后得到的自由度参数。'],
  ['acceptance rate', '采样算法中接受候选移动的概率或频率。'],
  ['monte carlo estimate', '由随机样本计算得到的估计值。'],
  ['estimated function', '由数据或模拟结果估计出的函数。'],
  ['loss-conditioned function', '在路径最终丢失这一条件下定义的函数。'],
  ['fixation-conditioned function', '在路径最终固定这一条件下定义的函数。'],
  ['natural logarithm', '以 e 为底的对数，用来把乘法关系转到可加尺度上。'],
  ['exponential function', '自然对数的反函数，常用来表示按比例衰减或增长。'],
  ['heterozygosity', '杂合度表示随机抽取两个等位基因时二者不同的概率，是衡量遗传多样性的核心量。'],
  ['inbreeding coefficient', '近交系数表示一个位点上的两个等位基因同源同祖的概率。'],
  ['sweep-linked heterozygosity', '选择扫荡后，与受选择位点连锁的中性位点仍保留下来的杂合度。'],
  ['baseline heterozygosity', '作为参照的杂合度水平，通常表示没有扫荡影响或扫荡前的遗传多样性。'],
  ['expected heterozygosity', '期望杂合度表示模型预期的遗传多样性水平，在这里用核苷酸多样性来衡量。'],
  ['decline in heterozygosity', '杂合度下降表示遗传多样性相对基准水平的减少比例。'],
  ['recessive sweep recombination scale', '完全隐性选择扫荡中的重组尺度参数，η = c√(4Ne/s)，用来衡量中性位点通过重组逃离扫荡影响的机会。'],
  ['characteristic dispersal length', '地理结构软扫荡模型中的特征扩散长度，用来刻画有利突变扩散时影响范围的空间尺度。'],
  ['extended selection gradient vector', 'Morrissey 路径分析中的扩展选择梯度向量，把直接路径系数通过总效应矩阵转换为包含间接路径的选择梯度。'],
  ['time-dependent distribution', '随时间变化的概率分布。'],
  ['inverse normalizing constant', '使概率分布积分为 1 的归一化常数的倒数。'],
  ['additive genetic value', '个体或性状值中的加性遗传贡献。'],
  ['total additive genetic value', '在群体或总表型中汇总的加性遗传值。'],
  ['inclusive-fitness breeding value', '通过包容适合度效应衡量的育种值。'],
  ['fitness breeding value', '与适合度相关的加性遗传组成部分。'],
  ['trait breeding value', '与性状相关的加性遗传组成部分。'],
  ['mean trait breeding value', '群体中性状育种值的平均水平。'],
  ['estimated relationship matrix', '估计得到的个体遗传关系矩阵。'],
  ['additive genetic component', '表示加性遗传贡献的模型组成部分。'],
  ['power of additive matrix', '对加性关系矩阵或转移矩阵进行的矩阵幂运算。'],
  ['among-block variance', '分层选择中不同区组之间的环境或处理差异方差。'],
  ['genetic variance', '当前数量遗传模型中的遗传方差组成部分。'],
  ['within-block environmental variance', '分层后区组内部剩余的环境方差。'],
  ['class selection coefficient', '分配给某一类别或基因型的选择系数。'],
  ['infinitesimal mean', '扩散过程中单位时间内的瞬时期望变化率（漂移系数）。'],
  ['mean time to absorption', '扩散或马尔可夫过程到达任一吸收边界（固定或丢失）的期望时间。'],
  ['conditional fixation time', '在等位基因或状态最终固定的条件下，到达固定所需的期望时间。'],
  ['conditional loss time', '在等位基因或状态最终丢失的条件下，到达丢失所需的期望时间。'],
  ['expected process mean', '随机过程或群体性状均值在第 t 代（时刻 t）的期望值。'],
  ['posterior probability density', '贝叶斯推断中表示先验、似然或后验分布的概率密度函数。'],
  ['fisher information', '衡量对数似然函数曲率的指标，反映样本数据包含的关于未知参数的信息量。'],
  ['markov state probability', '马尔可夫链在给定步数或平稳分布下处于状态 j 的概率。'],
  ['sswm fixation probability', '强选择弱突变（SSWM）适应行走模型下向状态 j 转移固定的概率。'],
  ['gelman-rubin scale reduction factor', '通过比较并行 MCMC 链内与链间方差来判断收敛性的 Gelman-Rubin 诊断统计量。'],
  ['fisher combined chi-square statistic', '将多个独立假设检验的 p 值在对数尺度上合并的卡方统计量。'],
  ['false discovery rate', '在所有被拒绝的原假设中，假阳性结果所占的期望比例（错误发现率）。'],
  ['false positive rate', '原假设为真时被错误拒绝的概率（假阳性率）。'],
  ['hka test statistic', 'HKA 检验卡方统计量，用于检验多位点的多态性与分化度是否符合中性期望。'],
  ['per-locus hka chi-square contribution', '第 i 个基因座对多位点 HKA 中性检验卡方统计量的偏离贡献。'],
  ['beneficial mutation rate', '每一代中出现有利突变的速率。'],
  ['selection response', '选择作用于可遗传变异后，在下一代或一个选择周期中引起的平均表型变化（选择响应）。'],
  ['asymptotic selection response', '选择长期进行或接近平衡时所达到的永久性渐近总响应。'],
  ['first-trait selection response', '多性状选择中目标性状（第 1 性状）的响应，包含直接选择与相关选择的综合作用。'],
  ['fitness response', '由社会互动与遗传选择成分共同驱动的群体或个体平均适合度响应。'],
  ['maternal-effect selection response', '由可遗传的母体效应对子代表型产生贡献所引起的选择响应分量。'],
  ['cumulative mutational selection response', '多代中新发突变输入所支撑的累积选择响应。'],
  ['among-family selection response', '基于家系均值进行家系间选择时单周期获得的选择响应。'],
  ['multivariate selection response vector', '多性状育种者方程 R = G P^{-1} S = G beta 预测的各性状每代均值变化向量。'],
  ['phenotypic covariance matrix', '描述多个性状或选择指数成分之间表型方差与协方差的对称矩阵。'],
  ['phenotypic observation vector', '线性模型或混合模型中由观测表型值（或变换响应值）构成的观测向量。'],
  ['equilibrium additive genetic variance', '突变、选择与遗传漂变达到平衡时群体维持的稳态加性遗传方差。'],
  ['equilibrium heritability', '突变、选择与漂变平衡状态下维持的稳态狭义遗传力。'],
  ['equilibrium allele frequency', '在突变与选择（或致死淘汰）达到平衡时群体中的稳态等位基因频率。'],
  ['equilibrium disequilibrium variance', '选择与重组达到平衡时，连锁不平衡对加性遗传方差贡献的稳态分量（Bulmer 效应平衡值）。'],
  ['allele-frequency change', '由选择或漂变引起的第 i 个等位基因（或位点）在每代中的频率变化量。'],
  ['mean trait change', '群体平均性状值在每代或单次选择周期中的变化量。'],
  ['mean breeding value change', '个体选择、亲属选择或多层选择下群体平均育种值的变化量。'],
  ['genic variance change', '由等位基因频率改变引起的每代基因加性方差（无连锁不平衡分量）变化。'],
  ['environmental variance change', '针对环境方差（表型可塑性/渠道化）的选择引起的每代环境方差变化。'],
  ['phenotypic variance change', '选择在世代内引起的表型方差变化量。'],
  ['disequilibrium variance change', '世代间连锁不平衡方差分量 d 的变化量。'],
  ['mean fitness change', '群体平均相对适合度的每代变化量。'],
  ['selection response half-life', '累积选择响应达到其渐近总响应一半所需的期望世代数（响应半衰期）。'],
  ['mutational rate of response', '由新发突变遗传方差贡献的每代选择响应速率。'],
  ['among-line variance', '重复品系或群体之间的方差，用于刻画遗传漂变与群体分化程度。'],
  ['apparent stabilizing selection strength', '表观稳定化选择强度参数，反映包含多效性适合度代价在内的稳定化选择曲率。'],
  ['selection index', '把个体表型、群体均值或多性状观测加权组合成综合评分以进行选择排序的选择指数。'],
  ['opportunity for selection', '个体相对适合度的方差（Crow 选择机会指数），决定选择差的上界。'],
]);
