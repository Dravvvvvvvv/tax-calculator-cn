"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useLicense } from "@/hooks/useLicense";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  KeyRound,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

const PENDING_ORDER_KEY = "pending_order";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { activateLicense, isPro } = useLicense();

  const [orderNo, setOrderNo] = useState("");
  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);

  const tryAutoActivate = useCallback(
    async (no: string) => {
      setVerifying(true);
      setLoading(true);
      setError("");
      try {
        const success = await activateLicense(no.trim());
        if (success) {
          setActivated(true);
          setLoading(false);
          sessionStorage.removeItem(PENDING_ORDER_KEY);
        } else {
          setLoading(false);
          setError("订单号无效或尚未支付，请稍后再试");
        }
      } catch {
        setLoading(false);
        setError("验证失败，请稍后重试");
      } finally {
        setVerifying(false);
      }
    },
    [activateLicense]
  );

  useEffect(() => {
    // 1. URL 自动激活（支付宝回跳带 order_no 参数）
    const urlOrderNo =
      searchParams.get("order_no") || searchParams.get("out_trade_no");
    if (urlOrderNo) {
      setOrderNo(urlOrderNo);
      tryAutoActivate(urlOrderNo);
      return;
    }

    // 2. sessionStorage 兜底（微信回跳或手动导航）
    const pending = sessionStorage.getItem(PENDING_ORDER_KEY);
    if (pending) {
      sessionStorage.removeItem(PENDING_ORDER_KEY);
      setOrderNo(pending);
      // 预填，不自动激活（可能还没支付完）
    }
  }, [searchParams, tryAutoActivate]);

  async function handleActivate() {
    if (!orderNo.trim()) {
      setError("请输入订单号");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const success = await activateLicense(orderNo.trim());
      if (success) {
        setActivated(true);
        sessionStorage.removeItem(PENDING_ORDER_KEY);
      } else {
        setError("订单号无效或未支付");
      }
    } catch {
      setError("验证失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  // 已激活状态
  if (activated || isPro) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="w-20 h-20 bg-[#34C759]/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-[#34C759]" />
        </div>
        <h1 className="text-2xl font-bold text-[#1D1D1F] mb-2">
          激活成功
        </h1>
        <p className="text-sm text-[#86868B] mb-8 text-center max-w-sm">
          Pro 专业版已解锁，所有高级功能现在可以使用了
        </p>
        <Link
          href="/calculator"
          className="inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0066DD] text-white font-medium text-sm h-11 px-6 rounded-xl transition-colors"
        >
          开始使用
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <Link
        href="/pricing"
        className="inline-flex items-center gap-1 text-xs text-[#86868B] hover:text-[#1D1D1F] transition-colors mb-6"
      >
        <ArrowLeft className="w-3 h-3" />
        返回定价页
      </Link>

      <div className="text-center mb-8">
        <div className="w-14 h-14 bg-[#007AFF]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <KeyRound className="w-7 h-7 text-[#007AFF]" />
        </div>
        <h1 className="text-xl font-semibold text-[#1D1D1F] mb-2">
          激活 Pro 版
        </h1>
        <p className="text-sm text-[#86868B]">
          输入您的订单号以激活专业版功能
        </p>
      </div>

      <Card className="border-0 shadow-sm rounded-2xl">
        <CardContent className="p-5">
          {verifying ? (
            <div className="flex flex-col items-center py-8">
              <Loader2 className="w-8 h-8 text-[#007AFF] animate-spin mb-3" />
              <p className="text-sm text-[#86868B]">正在验证订单...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#86868B] block mb-1.5">
                  订单号
                </label>
                <Input
                  value={orderNo}
                  onChange={(e) => {
                    setOrderNo(e.target.value);
                    setError("");
                  }}
                  placeholder="请输入面包多订单号"
                  className="h-10"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-xs text-[#FF3B30] bg-[#FF3B30]/5 rounded-lg p-3">
                  <XCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                onClick={handleActivate}
                disabled={loading || !orderNo.trim()}
                className="w-full h-10 bg-[#007AFF] hover:bg-[#0066DD] text-white rounded-xl font-medium"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "验证并激活"
                )}
              </Button>

              <p className="text-[10px] text-[#86868B] text-center">
                订单号可在支付完成页面或面包多订单记录中找到
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-24">
          <Loader2 className="w-6 h-6 text-[#007AFF] animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
