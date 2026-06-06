import { Suspense } from "react";
import type { Metadata } from "next";
import { TaxProvider } from "@/hooks/useTaxState";
import { CalculatorShell } from "./_components/CalculatorShell";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} — 在线计算到手工资`,
  description: SITE_DESCRIPTION,
};

export default function CalculatorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-sm text-[#86868B]">加载中...</div>
        </div>
      }
    >
      <TaxProvider>
        <CalculatorShell />
      </TaxProvider>
    </Suspense>
  );
}
