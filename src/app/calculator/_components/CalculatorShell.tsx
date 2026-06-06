"use client";

import { InputPanel } from "./InputPanel";
import { ResultsPanel } from "./ResultsPanel";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SlidersHorizontal } from "lucide-react";

/**
 * 响应式布局容器：
 * - 桌面端 (lg+): 左侧固定输入面板 + 右侧自适应结果面板
 * - 移动端 (<lg): 结果面板全屏 + 底部 Sheet 弹出输入
 */
export function CalculatorShell() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 sm:p-6 max-w-7xl mx-auto">
      {/* ====== 桌面端输入面板 ====== */}
      <aside className="hidden lg:block w-[380px] shrink-0">
        <div className="sticky top-20 bg-white rounded-2xl shadow-sm border border-[#E5E5EA]/50 p-5 max-h-[calc(100vh-6rem)] overflow-y-auto">
          <h2 className="text-base font-semibold text-[#1D1D1F] mb-4">参数输入</h2>
          <InputPanel />
        </div>
      </aside>

      {/* ====== 结果面板 ====== */}
      <main className="flex-1 min-w-0">
        {/* 移动端编辑按钮 */}
        <div className="lg:hidden mb-4">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  className="w-full h-10 rounded-xl border-dashed border-[#007AFF]/30 text-[#007AFF] gap-2"
                />
              }
            >
              <SlidersHorizontal className="w-4 h-4" />
              编辑参数
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-2xl max-h-[85vh]">
              <SheetHeader>
                <SheetTitle className="text-left">参数输入</SheetTitle>
              </SheetHeader>
              <div className="overflow-y-auto max-h-[70vh] mt-4 pb-8">
                <InputPanel />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <ResultsPanel />
      </main>
    </div>
  );
}
