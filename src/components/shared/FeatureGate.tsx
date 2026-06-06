"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { useLicense } from "@/hooks/useLicense";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

interface FeatureGateProps {
  /** 功能标识，用于分析 */
  feature: string;
  children: ReactNode;
}

/**
 * Pro 功能门控组件。
 * Pro 用户正常显示内容；免费用户看到模糊预览 + 升级提示。
 */
export function FeatureGate({ feature, children }: FeatureGateProps) {
  const { isPro } = useLicense();

  if (isPro) return <>{children}</>;

  return (
    <div className="relative">
      {/* 模糊预览 */}
      <div className="blur-sm select-none pointer-events-none">{children}</div>

      {/* 升级提示覆盖层 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center max-w-xs mx-4">
          <div className="w-10 h-10 bg-[#007AFF]/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5 text-[#007AFF]" />
          </div>
          <h3 className="text-sm font-semibold text-[#1D1D1F] mb-1">
            专业版功能
          </h3>
          <p className="text-xs text-[#86868B] mb-4">
            解锁{getFeatureLabel(feature)}，全面掌握您的税务状况
          </p>
          <Link href="/pricing">
            <Button
              size="sm"
              className="bg-[#007AFF] hover:bg-[#0066DD] text-white rounded-xl h-9"
            >
              升级 Pro 版
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function getFeatureLabel(feature: string): string {
  const labels: Record<string, string> = {
    annual_plan: "全年逐月税务规划",
    bonus_optimization: "年终奖最优方案",
    export: "PDF 税务报告导出",
    comparison: "多方案对比分析",
  };
  return labels[feature] ?? "高级功能";
}
