"use client";

import { useTaxResult } from "@/hooks/useTaxResult";
import { useLicense } from "@/hooks/useLicense";
import { FeatureGate } from "@/components/shared/FeatureGate";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { COLORS, CHART_COLORS, INCOME_BREAKDOWN_LABELS, TAX_BRACKETS_DISPLAY } from "@/lib/constants";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Wallet,
  TrendingDown,
  TrendingUp,
  Percent,
  FileText,
  ArrowRight,
  ArrowLeftRight,
} from "lucide-react";

/** 格式化金额 */
function fmt(n: number): string {
  return n.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function ResultsPanel() {
  const result = useTaxResult();
  const { isPro } = useLicense();

  // --- 收入构成饼图数据 ---
  const pieData = [
    { name: INCOME_BREAKDOWN_LABELS.takeHome, value: Math.max(0, result.monthlyTakeHome) },
    { name: INCOME_BREAKDOWN_LABELS.socialInsurance, value: result.socialInsurance },
    { name: INCOME_BREAKDOWN_LABELS.incomeTax, value: Math.max(0, result.monthlyTax) },
  ].filter((d) => d.value > 0);

  // --- 逐月柱状图数据 (Pro) ---
  const monthlyBarData = result.annualPlan?.monthlyDetails.map((d) => ({
    month: `${d.month}月`,
    个税: Math.round(d.monthlyTax),
    到手: Math.round(d.monthlyTakeHome),
  })) ?? [];

  return (
    <div className="flex flex-col gap-5">
      {/* ====== 核心结果卡片 ====== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 月到手工资 */}
        <Card className="border-0 shadow-sm rounded-2xl bg-gradient-to-br from-[#007AFF] to-[#0055CC] text-white">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-4 h-4 opacity-80" />
              <span className="text-sm opacity-80">月到手工资</span>
            </div>
            <p className="text-2xl font-bold">
              ¥{fmt(result.monthlyTakeHome)}
            </p>
            <p className="text-xs opacity-70 mt-1">
              年收入到手 ¥{fmt(result.annualTakeHome)}
            </p>
          </CardContent>
        </Card>

        {/* 月缴个税 */}
        <Card className="border-0 shadow-sm rounded-2xl">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-[#FF3B30]" />
              <span className="text-sm text-[#86868B]">月缴个税</span>
            </div>
            <p className="text-2xl font-bold text-[#1D1D1F]">
              ¥{fmt(result.monthlyTax)}
            </p>
            <p className="text-xs text-[#86868B] mt-1">
              年度合计 ¥{fmt(result.annualTax)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ====== 计算明细 ====== */}
      <Card className="border-0 shadow-sm rounded-2xl">
        <CardHeader className="pb-3 pt-5 px-5">
          <CardTitle className="text-sm font-semibold text-[#1D1D1F]">
            计算明细
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 space-y-2">
          <DetailRow label="税前月薪" value={`¥${fmt(result.grossSalary)}`} />
          <DetailRow label="五险一金" value={`-¥${fmt(result.socialInsurance)}`} negative />
          <DetailRow label="专项附加扣除" value={`-¥${fmt(result.totalSpecialDeductions)}`} negative />
          <DetailRow label="免征额" value={`-¥${fmt(result.threshold)}`} negative />
          <Separator />
          <DetailRow label="应纳税所得额" value={`¥${fmt(result.monthlyTaxableIncome)}`} bold />
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#86868B]">适用税率</span>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs bg-[#007AFF]/10 text-[#007AFF] border-0">
                {result.taxRate}%
              </Badge>
              <span className="text-xs text-[#86868B]">
                速算扣除 ¥{fmt(result.quickDeduction)}
              </span>
            </div>
          </div>
          <Separator />
          <DetailRow
            label="有效税率"
            value={`${result.effectiveTaxRate.toFixed(2)}%`}
            bold
          />
        </CardContent>
      </Card>

      {/* ====== 收入构成饼图 ====== */}
      <Card className="border-0 shadow-sm rounded-2xl">
        <CardHeader className="pb-2 pt-5 px-5">
          <CardTitle className="text-sm font-semibold text-[#1D1D1F]">
            月收入构成
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `¥${fmt(Number(value))}`}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                />
                <span className="text-[11px] text-[#86868B]">{entry.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ====== 税率表速查 ====== */}
      <Card className="border-0 shadow-sm rounded-2xl">
        <CardHeader className="pb-2 pt-5 px-5">
          <CardTitle className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#007AFF]" />
            个税税率表（年度）
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <div className="text-xs">
            <div className="grid grid-cols-3 gap-1 text-[#86868B] font-medium pb-2 border-b border-[#E5E5EA]">
              <span>应纳税所得额</span>
              <span className="text-center">税率</span>
              <span className="text-right">速算扣除数</span>
            </div>
            {TAX_BRACKETS_DISPLAY.map((row, i) => {
              const isActive =
                result.monthlyTaxableIncome * 12 >= (row === TAX_BRACKETS_DISPLAY[0] ? 0 : TAX_BRACKETS_DISPLAY[i > 0 ? i - 1 : 0].range.includes("超过") ? 960000 : 0);
              return (
                <div
                  key={i}
                  className={`grid grid-cols-3 gap-1 py-1.5 border-b border-[#E5E5EA]/50 ${
                    isActive ? "text-[#007AFF] font-medium" : "text-[#1D1D1F]"
                  }`}
                >
                  <span>{row.range}</span>
                  <span className="text-center">{row.rate}</span>
                  <span className="text-right">
                    {row.quickDeduction > 0 ? `¥${row.quickDeduction.toLocaleString()}` : "-"}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ====== Pro: 年度规划 ====== */}
      {result.annualPlan && (
        <FeatureGate feature="annual_plan">
          <Card className="border-0 shadow-sm rounded-2xl">
            <CardHeader className="pb-2 pt-5 px-5">
              <CardTitle className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#34C759]" />
                年度税务规划
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <MiniStat label="年度总收入" value={`¥${fmt(result.annualPlan.totalIncome)}`} />
                <MiniStat label="年度到手" value={`¥${fmt(result.annualPlan.totalTakeHome)}`} highlight />
                <MiniStat label="年度总个税" value={`¥${fmt(result.annualPlan.totalTax)}`} />
                <MiniStat label="五险一金合计" value={`¥${fmt(result.annualPlan.totalSocialInsurance)}`} />
              </div>

              {/* 年终奖优化 */}
              {result.monthlyTaxableIncome > 0 && (
                <div className="bg-[#F5F5F7] rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-[#FF9500]" />
                    <span className="text-xs font-medium text-[#1D1D1F]">年终奖优化建议</span>
                  </div>
                  <p className="text-xs text-[#86868B]">
                    推荐使用
                    <span className="font-medium text-[#007AFF]">
                      {result.annualPlan.optimalBonusMethod === "separate"
                        ? "单独计税"
                        : "合并计税"}
                    </span>
                    方式{result.annualPlan.bonusTaxSavings > 0 && (
                      <span>
                        ，可节省
                        <span className="font-medium text-[#34C759]">
                          ¥{fmt(result.annualPlan.bonusTaxSavings)}
                        </span>
                      </span>
                    )}
                  </p>
                </div>
              )}

              {/* 逐月柱状图 */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyBarData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5EA" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#86868B" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#86868B" }} />
                    <Tooltip
                      formatter={(value) => `¥${Number(value).toLocaleString()}`}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Bar dataKey="到手" fill={COLORS.chartPrimary} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="个税" fill={COLORS.chartWarning} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </FeatureGate>
      )}

      {/* ====== Pro: 逐月明细表 ====== */}
      {result.annualPlan && (
        <FeatureGate feature="annual_plan">
          <Card className="border-0 shadow-sm rounded-2xl">
            <CardHeader className="pb-2 pt-5 px-5">
              <CardTitle className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
                <Percent className="w-4 h-4 text-[#007AFF]" />
                逐月累计预扣明细
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5EA] text-[#86868B]">
                      <th className="py-2 text-left font-medium">月份</th>
                      <th className="py-2 text-right font-medium">累计收入</th>
                      <th className="py-2 text-right font-medium">月个税</th>
                      <th className="py-2 text-right font-medium">月到手</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.annualPlan.monthlyDetails.map((d) => (
                      <tr key={d.month} className="border-b border-[#E5E5EA]/50">
                        <td className="py-1.5 text-[#1D1D1F]">{d.month}月</td>
                        <td className="py-1.5 text-right text-[#1D1D1F]">
                          ¥{Math.round(d.cumulativeIncome).toLocaleString()}
                        </td>
                        <td className="py-1.5 text-right text-[#FF3B30]">
                          ¥{Math.round(d.monthlyTax).toLocaleString()}
                        </td>
                        <td className="py-1.5 text-right text-[#34C759] font-medium">
                          ¥{Math.round(d.monthlyTakeHome).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </FeatureGate>
      )}

      {/* ====== Pro 功能入口 ====== */}
      {!isPro && (
        <Card className="border-0 shadow-sm rounded-2xl bg-gradient-to-r from-[#007AFF]/5 to-[#34C759]/5">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">解锁更多功能</p>
              <p className="text-xs text-[#86868B] mt-0.5">
                全年税务规划、年终奖优化、PDF 导出
              </p>
            </div>
            <a
              href="/pricing"
              className="flex items-center gap-1 text-sm font-medium text-[#007AFF] hover:text-[#0066DD] transition-colors"
            >
              升级 Pro
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 内部组件
// ---------------------------------------------------------------------------

function DetailRow({
  label,
  value,
  negative,
  bold,
}: {
  label: string;
  value: string;
  negative?: boolean;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-xs ${bold ? "text-[#1D1D1F] font-medium" : "text-[#86868B]"}`}>
        {label}
      </span>
      <span
        className={`text-xs ${bold ? "font-semibold text-[#1D1D1F]" : ""} ${
          negative ? "text-[#FF3B30]" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function MiniStat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-[#F5F5F7] rounded-xl p-3">
      <p className="text-[10px] text-[#86868B] mb-0.5">{label}</p>
      <p className={`text-sm font-semibold ${highlight ? "text-[#007AFF]" : "text-[#1D1D1F]"}`}>
        {value}
      </p>
    </div>
  );
}
