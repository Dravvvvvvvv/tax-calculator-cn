import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export function AppFooter() {
  return (
    <footer className="border-t border-[#E5E5EA] bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#86868B]">
              {SITE_NAME} &copy; {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/calculator"
              className="text-sm text-[#86868B] hover:text-[#1D1D1F] transition-colors"
            >
              个税计算
            </Link>
            <Link
              href="/pricing"
              className="text-sm text-[#86868B] hover:text-[#1D1D1F] transition-colors"
            >
              专业版
            </Link>
          </div>

          <p className="text-xs text-[#86868B]">
            所有计算均在浏览器本地完成，零数据收集
          </p>
        </div>
      </div>
    </footer>
  );
}
