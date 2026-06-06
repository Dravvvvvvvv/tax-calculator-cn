"use client";

import { useMemo } from "react";

import type { TaxResult } from "@/types/tax";
import { useTax } from "@/hooks/useTaxState";
import { calculateTakeHomePay } from "@/utils/calculations/tax";
import { useLicense } from "@/hooks/useLicense";

/**
 * 从 TaxContext 读取输入，派生计算结果。
 * Pro 用户会额外获得年度规划数据。
 */
export function useTaxResult(): TaxResult {
  const { state } = useTax();
  const { isPro } = useLicense();

  return useMemo(() => calculateTakeHomePay(state, isPro), [state, isPro]);
}
