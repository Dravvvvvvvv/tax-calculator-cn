// ============================================================================
// 常量定义 — 税率表、扣除标准、UI 标签、配色方案
// ============================================================================

import type { SpecialDeductions } from "@/types/tax";

// ---------------------------------------------------------------------------
// 设计系统颜色（Apple 风格）
// ---------------------------------------------------------------------------

export const COLORS = {
  primary: "#007AFF",
  primaryLight: "#007AFF20",
  background: "#F5F5F7",
  text: "#1D1D1F",
  textSecondary: "#86868B",
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
  border: "#E5E5EA",
  card: "#FFFFFF",
  chartPrimary: "#007AFF",
  chartSuccess: "#34C759",
  chartWarning: "#FF9500",
  chartMuted: "#86868B",
  chartPink: "#FF2D55",
  chartTeal: "#5AC8FA",
} as const;

// ---------------------------------------------------------------------------
// 图表配色
// ---------------------------------------------------------------------------

export const CHART_COLORS = [
  COLORS.chartPrimary,
  COLORS.chartSuccess,
  COLORS.chartWarning,
  COLORS.chartMuted,
  COLORS.chartPink,
  COLORS.chartTeal,
] as const;

// ---------------------------------------------------------------------------
// 税率表展示用
// ---------------------------------------------------------------------------

export const TAX_BRACKETS_DISPLAY = [
  { range: "不超过 36,000 元", rate: "3%", quickDeduction: 0 },
  { range: "36,000 ~ 144,000 元", rate: "10%", quickDeduction: 2520 },
  { range: "144,000 ~ 300,000 元", rate: "20%", quickDeduction: 16920 },
  { range: "300,000 ~ 420,000 元", rate: "25%", quickDeduction: 31920 },
  { range: "420,000 ~ 660,000 元", rate: "30%", quickDeduction: 52920 },
  { range: "660,000 ~ 960,000 元", rate: "35%", quickDeduction: 85920 },
  { range: "超过 960,000 元", rate: "45%", quickDeduction: 181920 },
] as const;

// ---------------------------------------------------------------------------
// 专项附加扣除标准和说明
// ---------------------------------------------------------------------------

export const SPECIAL_DEDUCTION_ITEMS: {
  key: keyof SpecialDeductions;
  label: string;
  hint: string;
  max: number;
}[] = [
  {
    key: "childrenEducation",
    label: "子女教育",
    hint: "每个子女每月 2,000 元",
    max: 6000,
  },
  {
    key: "continuingEducation",
    label: "继续教育",
    hint: "学历教育每月 400 元，职业资格每年 3,600 元",
    max: 4800,
  },
  {
    key: "majorMedical",
    label: "大病医疗",
    hint: "个人负担超 15,000 元部分，每年限额 80,000 元（月均）",
    max: 6667,
  },
  {
    key: "housingLoanInterest",
    label: "住房贷款利息",
    hint: "首套住房贷款，每月 1,000 元",
    max: 1000,
  },
  {
    key: "housingRent",
    label: "住房租金",
    hint: "直辖市/省会每月 1,500 元，市辖区户籍人口 >100 万 1,100 元，其余 800 元",
    max: 1500,
  },
  {
    key: "elderlySupport",
    label: "赡养老人",
    hint: "独生子女每月 3,000 元，非独生子女分摊每月最高 1,500 元",
    max: 3000,
  },
  {
    key: "infantCare",
    label: "3 岁以下婴幼儿照护",
    hint: "每个婴幼儿每月 2,000 元",
    max: 4000,
  },
];

// ---------------------------------------------------------------------------
// 城市等级
// ---------------------------------------------------------------------------

export const CITY_TIER_OPTIONS = [
  {
    value: "first" as const,
    label: "一线城市",
    description: "北京、上海、广州、深圳",
  },
  {
    value: "second" as const,
    label: "新一线/二线城市",
    description: "杭州、成都、武汉、南京等",
  },
  {
    value: "third" as const,
    label: "三线及以下",
    description: "其他城市",
  },
] as const;

// ---------------------------------------------------------------------------
// UI 文案
// ---------------------------------------------------------------------------

export const SITE_NAME = "个税计算器";
export const SITE_DESCRIPTION =
  "2024 最新中国个人所得税计算器，实时计算到手工资、五险一金和专项附加扣除。支持年终奖优化和全年税务规划。";
export const SITE_KEYWORDS = [
  "个税计算器",
  "工资计算器",
  "到手工资",
  "五险一金",
  "专项附加扣除",
  "年终奖计税",
  "2024 个税",
];

export const PRO_PRICE = "¥9.9";
export const PRO_PRICE_FEN = 990; // 面包多单位为分
export const PRO_FEATURES = [
  "全年逐月税务明细",
  "年终奖最佳计税方案推荐",
  "PDF 税务报告导出",
  "多方案对比分析",
];

export const FREE_FEATURES = [
  "实时月度个税计算",
  "五险一金估算",
  "专项附加扣除",
  "税率档次速查",
];

// ---------------------------------------------------------------------------
// 收入构成饼图标签
// ---------------------------------------------------------------------------

export const INCOME_BREAKDOWN_LABELS = {
  takeHome: "到手工资",
  socialInsurance: "五险一金",
  incomeTax: "个人所得税",
  threshold: "免征额",
  specialDeductions: "专项附加扣除",
} as const;
