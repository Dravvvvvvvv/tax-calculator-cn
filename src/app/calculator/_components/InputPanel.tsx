"use client";

import { useTax } from "@/hooks/useTaxState";
import { estimateSocialInsurance } from "@/utils/calculations/tax";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SPECIAL_DEDUCTION_ITEMS, CITY_TIER_OPTIONS } from "@/lib/constants";
import type { SpecialDeductions, TaxInputs } from "@/types/tax";
import { RotateCcw, Sparkles } from "lucide-react";

export function InputPanel() {
  const { state, dispatch } = useTax();

  function handleNumberChange(
    type: "SET_MONTHLY_SALARY" | "SET_ANNUAL_BONUS" | "SET_SOCIAL_INSURANCE",
    raw: string
  ) {
    const value = parseFloat(raw) || 0;
    dispatch({ type, payload: Math.max(0, value) });
  }

  function handleSpecialDeduction(key: keyof SpecialDeductions, raw: string) {
    const value = parseFloat(raw) || 0;
    dispatch({
      type: "SET_SPECIAL_DEDUCTION",
      payload: { key, value: Math.max(0, value) },
    });
  }

  function handleAutoEstimate() {
    const estimated = estimateSocialInsurance(state.monthlySalary, state.cityTier);
    dispatch({ type: "SET_SOCIAL_INSURANCE", payload: estimated });
  }

  return (
    <div className="flex flex-col gap-5">
      {/* --- 收入信息 --- */}
      <section>
        <h3 className="text-sm font-semibold text-[#1D1D1F] mb-3">收入信息</h3>

        <div className="space-y-3">
          <div>
            <Label className="text-xs text-[#86868B]">税前月薪（元）</Label>
            <Input
              type="number"
              min={0}
              step={100}
              value={state.monthlySalary || ""}
              onChange={(e) => handleNumberChange("SET_MONTHLY_SALARY", e.target.value)}
              placeholder="请输入税前月薪"
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-xs text-[#86868B]">年终奖（元）</Label>
            <Input
              type="number"
              min={0}
              step={1000}
              value={state.annualBonus || ""}
              onChange={(e) => handleNumberChange("SET_ANNUAL_BONUS", e.target.value)}
              placeholder="可选，填入全年年终奖金额"
              className="mt-1"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* --- 五险一金 --- */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#1D1D1F]">五险一金（个人月缴）</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleAutoEstimate}
            className="h-7 text-xs text-[#007AFF] hover:text-[#0066DD] gap-1"
          >
            <Sparkles className="w-3 h-3" />
            自动估算
          </Button>
        </div>

        <div className="space-y-3">
          <div>
            <Label className="text-xs text-[#86868B]">城市类型</Label>
            <Select
              value={state.cityTier}
              onValueChange={(v) =>
                dispatch({ type: "SET_CITY_TIER", payload: v as TaxInputs["cityTier"] })
              }
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CITY_TIER_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-[10px] text-[#86868B] mt-1">
              {CITY_TIER_OPTIONS.find((o) => o.value === state.cityTier)?.description}
            </p>
          </div>

          <div>
            <Label className="text-xs text-[#86868B]">个人月缴额（元）</Label>
            <Input
              type="number"
              min={0}
              step={10}
              value={state.socialInsurance || ""}
              onChange={(e) => handleNumberChange("SET_SOCIAL_INSURANCE", e.target.value)}
              placeholder="五险一金个人部分合计"
              className="mt-1"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* --- 专项附加扣除 --- */}
      <section>
        <h3 className="text-sm font-semibold text-[#1D1D1F] mb-3">专项附加扣除（月额）</h3>

        <div className="space-y-3">
          {SPECIAL_DEDUCTION_ITEMS.map((item) => (
            <div key={item.key}>
              <Label className="text-xs text-[#1D1D1F]">{item.label}</Label>
              <Input
                type="number"
                min={0}
                max={item.max}
                step={100}
                value={state.specialDeductions[item.key] || ""}
                onChange={(e) => handleSpecialDeduction(item.key, e.target.value)}
                placeholder="0"
                className="mt-1"
              />
              <p className="text-[10px] text-[#86868B] mt-0.5">{item.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* --- 重置 --- */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => dispatch({ type: "RESET" })}
        className="w-full h-9 text-xs gap-1"
      >
        <RotateCcw className="w-3 h-3" />
        重置为默认值
      </Button>
    </div>
  );
}
