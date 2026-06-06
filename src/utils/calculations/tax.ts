// ============================================================================
// 中国个税计算引擎 — 纯函数
// ============================================================================
// 基于 2024 年最新个人所得税法:
//   - 综合所得年度税率表（7 级超额累进）
//   - 免征额 5000 元/月（60000 元/年）
//   - 专项附加扣除标准
//   - 年终奖单独计税优惠（延续至 2027 年底）
// ============================================================================

import type {
  TaxInputs,
  TaxResult,
  SpecialDeductions,
  MonthlyTaxDetail,
  AnnualTaxPlan,
} from "@/types/tax";

// ---------------------------------------------------------------------------
// 税率表
// ---------------------------------------------------------------------------

interface TaxBracket {
  min: number;
  max: number;
  rate: number;
  quickDeduction: number;
}

/**
 * 综合所得年度税率表（应纳税所得额 = 年收入 - 60000 - 专项扣除 - 专项附加扣除）
 * 单位：元/年
 */
const ANNUAL_TAX_BRACKETS: TaxBracket[] = [
  { min: 0, max: 36000, rate: 0.03, quickDeduction: 0 },
  { min: 36000, max: 144000, rate: 0.1, quickDeduction: 2520 },
  { min: 144000, max: 300000, rate: 0.2, quickDeduction: 16920 },
  { min: 300000, max: 420000, rate: 0.25, quickDeduction: 31920 },
  { min: 420000, max: 660000, rate: 0.3, quickDeduction: 52920 },
  { min: 660000, max: 960000, rate: 0.35, quickDeduction: 85920 },
  { min: 960000, max: Infinity, rate: 0.45, quickDeduction: 181920 },
];

/**
 * 年终奖单独计税税率表（月均应纳税所得额）
 * 单位：元/月
 */
const BONUS_TAX_BRACKETS: TaxBracket[] = [
  { min: 0, max: 3000, rate: 0.03, quickDeduction: 0 },
  { min: 3000, max: 12000, rate: 0.1, quickDeduction: 210 },
  { min: 12000, max: 25000, rate: 0.2, quickDeduction: 1410 },
  { min: 25000, max: 35000, rate: 0.25, quickDeduction: 2660 },
  { min: 35000, max: 55000, rate: 0.3, quickDeduction: 4410 },
  { min: 55000, max: 80000, rate: 0.35, quickDeduction: 7160 },
  { min: 80000, max: Infinity, rate: 0.45, quickDeduction: 15160 },
];

// ---------------------------------------------------------------------------
// 免征额
// ---------------------------------------------------------------------------

const MONTHLY_THRESHOLD = 5000; // 月免征额
const ANNUAL_THRESHOLD = 60000; // 年免征额

// ---------------------------------------------------------------------------
// 工具函数
// ---------------------------------------------------------------------------

/** 根据应纳税所得额查找对应税率档次 */
function findBracket(
  taxableIncome: number,
  brackets: TaxBracket[]
): TaxBracket {
  for (const bracket of brackets) {
    if (taxableIncome <= bracket.max) return bracket;
  }
  return brackets[brackets.length - 1];
}

/** 计算专项附加扣除合计（月额） */
export function totalSpecialDeductions(deductions: SpecialDeductions): number {
  return (
    deductions.childrenEducation +
    deductions.continuingEducation +
    deductions.majorMedical +
    deductions.housingLoanInterest +
    deductions.housingRent +
    deductions.elderlySupport +
    deductions.infantCare
  );
}

// ---------------------------------------------------------------------------
// 核心计算函数
// ---------------------------------------------------------------------------

/**
 * 计算月度个税（基于年度累计预扣预缴法，简化为月均计算）
 *
 * 注意：实际扣缴采用累计预扣法，这里为了用户直观理解，
 * 先计算年度总额再平摊到月。与实际工资条的差异极小。
 */
export function calculateIncomeTax(inputs: TaxInputs): TaxResult {
  const { monthlySalary, annualBonus, socialInsurance, specialDeductions } =
    inputs;

  const monthlySpecial = totalSpecialDeductions(specialDeductions);

  // --- 年度计算 ---
  const annualSalary = monthlySalary * 12;
  const annualSocial = socialInsurance * 12;
  const annualSpecial = monthlySpecial * 12;

  // 年度应纳税所得额（不含年终奖单独计税部分）
  const annualTaxableIncome = Math.max(
    0,
    annualSalary - ANNUAL_THRESHOLD - annualSocial - annualSpecial
  );

  // 查税率
  const bracket = findBracket(annualTaxableIncome, ANNUAL_TAX_BRACKETS);
  const annualTax = Math.max(
    0,
    annualTaxableIncome * bracket.rate - bracket.quickDeduction
  );

  // 月度平摊
  const monthlyTaxableIncome = annualTaxableIncome / 12;
  const monthlyTax = annualTax / 12;
  const monthlyTakeHome = monthlySalary - socialInsurance - monthlyTax;

  const annualTakeHome = annualSalary - annualSocial - annualTax;

  // 有效税率
  const effectiveTaxRate =
    annualSalary > 0 ? (annualTax / annualSalary) * 100 : 0;

  return {
    grossSalary: monthlySalary,
    socialInsurance,
    totalSpecialDeductions: monthlySpecial,
    threshold: MONTHLY_THRESHOLD,
    monthlyTaxableIncome,
    taxRate: bracket.rate * 100,
    quickDeduction: bracket.quickDeduction / 12,
    monthlyTax,
    monthlyTakeHome,
    annualTakeHome,
    annualTax,
    effectiveTaxRate,
    annualPlan: null, // 由 Pro 计算填充
  };
}

/**
 * 计算年度个税（年终奖单独计税）
 */
function calculateAnnualTaxWithSeparateBonus(inputs: TaxInputs): {
  salaryTax: number;
  bonusTax: number;
  totalTax: number;
} {
  const { monthlySalary, annualBonus, socialInsurance, specialDeductions } =
    inputs;

  const monthlySpecial = totalSpecialDeductions(specialDeductions);
  const annualSalary = monthlySalary * 12;
  const annualSocial = socialInsurance * 12;
  const annualSpecial = monthlySpecial * 12;

  // 工资部分
  const salaryTaxable = Math.max(
    0,
    annualSalary - ANNUAL_THRESHOLD - annualSocial - annualSpecial
  );
  const salaryBracket = findBracket(salaryTaxable, ANNUAL_TAX_BRACKETS);
  const salaryTax = Math.max(
    0,
    salaryTaxable * salaryBracket.rate - salaryBracket.quickDeduction
  );

  // 年终奖单独计税
  const bonusTaxable = Math.max(0, annualBonus);
  const bonusMonthly = bonusTaxable / 12;
  const bonusBracket = findBracket(bonusMonthly, BONUS_TAX_BRACKETS);
  const bonusTax = bonusTaxable * bonusBracket.rate - bonusBracket.quickDeduction;

  return {
    salaryTax,
    bonusTax: Math.max(0, bonusTax),
    totalTax: salaryTax + Math.max(0, bonusTax),
  };
}

/**
 * 计算年度个税（年终奖合并计税）
 */
function calculateAnnualTaxWithCombinedBonus(inputs: TaxInputs): {
  totalTax: number;
} {
  const { monthlySalary, annualBonus, socialInsurance, specialDeductions } =
    inputs;

  const monthlySpecial = totalSpecialDeductions(specialDeductions);
  const annualSalary = monthlySalary * 12 + annualBonus;
  const annualSocial = socialInsurance * 12;
  const annualSpecial = monthlySpecial * 12;

  const totalTaxable = Math.max(
    0,
    annualSalary - ANNUAL_THRESHOLD - annualSocial - annualSpecial
  );
  const bracket = findBracket(totalTaxable, ANNUAL_TAX_BRACKETS);
  const totalTax = Math.max(
    0,
    totalTaxable * bracket.rate - bracket.quickDeduction
  );

  return { totalTax };
}

/**
 * 生成 Pro 级年度税务规划（含逐月明细和年终奖优化）
 */
export function calculateAnnualTaxPlan(inputs: TaxInputs): AnnualTaxPlan {
  const { monthlySalary, annualBonus, socialInsurance, specialDeductions } =
    inputs;

  const monthlySpecialDeductionTotal = totalSpecialDeductions(specialDeductions);
  const annualSalary = monthlySalary * 12;
  const totalIncome = annualSalary + annualBonus;
  const totalSocialInsAmt = socialInsurance * 12;
  const totalSpecialDedAmt = monthlySpecialDeductionTotal * 12;
  const totalThreshold = ANNUAL_THRESHOLD;

  // 对比两种年终奖计税方式
  const separate = calculateAnnualTaxWithSeparateBonus(inputs);
  const combined = calculateAnnualTaxWithCombinedBonus(inputs);

  const optimalBonusMethod: "separate" | "combined" =
    separate.totalTax <= combined.totalTax ? "separate" : "combined";
  const bonusTaxSavings = Math.abs(separate.totalTax - combined.totalTax);

  const totalTax =
    optimalBonusMethod === "separate"
      ? separate.totalTax
      : combined.totalTax;
  const totalTakeHome = totalIncome - totalSocialInsAmt - totalTax;
  const totalTaxableIncome = Math.max(
    0,
    totalIncome - totalThreshold - totalSocialInsAmt - totalSpecialDedAmt
  );
  const effectiveTaxRate =
    totalIncome > 0 ? (totalTax / totalIncome) * 100 : 0;

  // 逐月明细（基于年度累计预扣预缴法）
  const monthlyDetails: MonthlyTaxDetail[] = [];
  let cumIncome = 0;
  let cumDeductions = 0;
  let cumTax = 0;

  for (let month = 1; month <= 12; month++) {
    cumIncome += monthlySalary;
    cumDeductions += MONTHLY_THRESHOLD + socialInsurance + monthlySpecialDeductionTotal;

    const cumTaxable = Math.max(0, cumIncome - cumDeductions);
    const bracket = findBracket(cumTaxable, ANNUAL_TAX_BRACKETS);
    const newCumTax = Math.max(
      0,
      cumTaxable * bracket.rate - bracket.quickDeduction
    );
    const monthlyTaxAmount = Math.max(0, newCumTax - cumTax);
    cumTax = newCumTax;

    monthlyDetails.push({
      month,
      cumulativeIncome: cumIncome,
      cumulativeDeductions: cumDeductions,
      cumulativeTaxableIncome: cumTaxable,
      cumulativeTax: cumTax,
      monthlyTax: monthlyTaxAmount,
      monthlyTakeHome: monthlySalary - socialInsurance - monthlyTaxAmount,
    });
  }

  return {
    totalIncome,
    totalSocialInsurance: totalSocialInsAmt,
    totalSpecialDeductions: totalSpecialDedAmt,
    totalThreshold,
    totalTaxableIncome,
    totalTax,
    totalTakeHome,
    effectiveTaxRate,
    monthlyDetails,
    optimalBonusMethod,
    bonusTaxSavings,
  };
}

/**
 * 推算五险一金（根据城市等级和工资基数）
 * 仅作为参考估算，实际比例因城市和企业而异
 */
export function estimateSocialInsurance(
  salary: number,
  cityTier: "first" | "second" | "third"
): number {
  // 个人缴纳比例大致范围
  const rates: Record<string, { pension: number; medical: number; unemployment: number; housing: number }> = {
    first: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housing: 0.07, // 北京 12%，上海 7%，取平均
    },
    second: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housing: 0.08,
    },
    third: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housing: 0.06,
    },
  };

  const rate = rates[cityTier];
  const totalRate =
    rate.pension + rate.medical + rate.unemployment + rate.housing;

  // 社保基数上限（近似值）
  const caps: Record<string, number> = {
    first: 31884, // 2024 北京近似
    second: 24000,
    third: 18000,
  };

  const base = Math.min(salary, caps[cityTier]);
  return Math.round(base * totalRate);
}

/**
 * 完整计算：基础结果 + Pro 年度规划
 */
export function calculateTakeHomePay(
  inputs: TaxInputs,
  isPro: boolean
): TaxResult {
  const base = calculateIncomeTax(inputs);

  if (isPro) {
    base.annualPlan = calculateAnnualTaxPlan(inputs);
  }

  return base;
}
