"use client";

import Link from "next/link";
import { useLicense } from "@/hooks/useLicense";
import { Badge } from "@/components/ui/badge";
import { Calculator, Crown } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

export function AppHeader() {
  const { isPro } = useLicense();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E5EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#007AFF] rounded-lg flex items-center justify-center">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-semibold text-[#1D1D1F] group-hover:text-[#007AFF] transition-colors">
              {SITE_NAME}
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            <Link
              href="/calculator"
              className="text-sm text-[#86868B] hover:text-[#1D1D1F] transition-colors"
            >
              开始计算
            </Link>

            {isPro ? (
              <Badge
                variant="secondary"
                className="bg-[#007AFF]/10 text-[#007AFF] border-0 gap-1"
              >
                <Crown className="w-3 h-3" />
                Pro
              </Badge>
            ) : (
              <Link
                href="/pricing"
                className="text-sm font-medium text-[#007AFF] hover:text-[#0066DD] transition-colors"
              >
                升级 Pro
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
