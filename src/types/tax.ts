// ============================================================================
// 中国个税计算器 — 类型定义
// ============================================================================

/** 专项附加扣除项 */
export interface SpecialDeductions {
  /** 子女教育 (每个子女每月 2000 元) */
  childrenEducation: number;
  /** 继续教育 (每月 400 元或每年 3600 元) */
  continuingEducation: number;
  /** 大病医疗 (每年限额 80000 元，按月分摊填入) */
  majorMedical: number;
  /** 住房贷款利息 (每月 1000 元) */
  housingLoanInterest: number;
  /** 住房租金 (每月 800/1100/1500 元) */
  housingRent: number;
  /** 赡养老人 (每月 3000 元，独生子女全额) */
  elderlySupport: number;
  /** 3 岁以下婴幼儿照护 (每个婴幼儿每月 2000 元) */
  infantCare: number;
}

/** 税务输入 */
export interface TaxInputs {
  /** 税前月薪（元） */
  monthlySalary: number;
  /** 年终奖（元），0 表示没有 */
  annualBonus: number;
  /** 五险一金个人月缴额（元） */
  socialInsurance: number;
  /** 专项附加扣除（月额） */
  specialDeductions: SpecialDeductions;
  /** 城市类型，影响社保上限 */
  cityTier: "first" | "second" | "third";
}

/** 月度税务明细 */
export interface MonthlyTaxDetail {
  month: number;
  cumulativeIncome: number;
  cumulativeDeductions: number;
  cumulativeTaxableIncome: number;
  cumulativeTax: number;
  monthlyTax: number;
  monthlyTakeHome: number;
}

/** 年度税务规划结果 (Pro 功能) */
export interface AnnualTaxPlan {
  totalIncome: number;
  totalSocialInsurance: number;
  totalSpecialDeductions: number;
  totalThreshold: number;
  totalTaxableIncome: number;
  totalTax: number;
  totalTakeHome: number;
  effectiveTaxRate: number;
  monthlyDetails: MonthlyTaxDetail[];
  /** 最优年终奖计税方式 */
  optimalBonusMethod: "separate" | "combined";
  /** 通过优化年终奖可节省的税额 */
  bonusTaxSavings: number;
}

/** 税务计算结果 */
export interface TaxResult {
  /** 税前月薪 */
  grossSalary: number;
  /** 五险一金月缴额 */
  socialInsurance: number;
  /** 专项附加扣除月额合计 */
  totalSpecialDeductions: number;
  /** 免征额（5000 元/月） */
  threshold: number;
  /** 应纳税所得额（月） */
  monthlyTaxableIncome: number;
  /** 适用税率 */
  taxRate: number;
  /** 速算扣除数 */
  quickDeduction: number;
  /** 月应缴个税 */
  monthlyTax: number;
  /** 月到手工资 */
  monthlyTakeHome: number;
  /** 年度税后总收入 */
  annualTakeHome: number;
  /** 年度总个税 */
  annualTax: number;
  /** 有效税率 */
  effectiveTaxRate: number;
  /** 年度规划（Pro 功能） */
  annualPlan: AnnualTaxPlan | null;
}

/** Action 联合类型 */
export type TaxAction =
  | { type: "SET_MONTHLY_SALARY"; payload: number }
  | { type: "SET_ANNUAL_BONUS"; payload: number }
  | { type: "SET_SOCIAL_INSURANCE"; payload: number }
  | { type: "SET_SPECIAL_DEDUCTION"; payload: { key: keyof SpecialDeductions; value: number } }
  | { type: "SET_CITY_TIER"; payload: TaxInputs["cityTier"] }
  | { type: "RESET" }
  | { type: "LOAD_STATE"; payload: Partial<TaxInputs> };

/** 默认输入 */
export const DEFAULT_INPUTS: TaxInputs = {
  monthlySalary: 15000,
  annualBonus: 0,
  socialInsurance: 0,
  specialDeductions: {
    childrenEducation: 0,
    continuingEducation: 0,
    majorMedical: 0,
    housingLoanInterest: 0,
    housingRent: 0,
    elderlySupport: 0,
    infantCare: 0,
  },
  cityTier: "first",
};
