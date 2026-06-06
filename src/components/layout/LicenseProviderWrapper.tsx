"use client";

import { type ReactNode } from "react";
import { LicenseProvider } from "@/hooks/useLicense";

/**
 * 在客户端组件树中注入 LicenseProvider。
 * 放在 layout 的 body 内部，确保所有页面都能访问 isPro 状态。
 */
export function LicenseProviderWrapper({ children }: { children: ReactNode }) {
  return <LicenseProvider>{children}</LicenseProvider>;
}
