"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLicense } from "@/hooks/useLicense";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRO_PRICE, PRO_FEATURES, FREE_FEATURES, SITE_NAME } from "@/lib/constants";
import { Check, Crown, Loader2, CreditCard, Smartphone } from "lucide-react";

const PENDING_ORDER_KEY = "pending_order";

export default function PricingPage() {
  const router = useRouter();
  const { isPro, activateLicense } = useLicense();
  const [loading, setLoading] = useState<"alipay" | "wechat" | null>(null);

  // 微信 H5 支付返回检测
  useEffect(() => {
    const pending = sessionStorage.getItem(PENDING_ORDER_KEY);
    if (pending) {
      sessionStorage.removeItem(PENDING_ORDER_KEY);
      router.replace(`/success?order_no=${encodeURIComponent(pending)}`);
    }
  }, [router]);

  async function handlePayment(method: "alipay" | "wechat") {
    setLoading(method);
    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethod: method }),
      });
      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      // 持久化订单号，支付中断后可恢复
      sessionStorage.setItem(PENDING_ORDER_KEY, data.orderNo);

      if (method === "alipay" && data.paymentHtml) {
        // 支付宝：插入 HTML 表单并自动提交
        const div = document.createElement("div");
        div.innerHTML = data.paymentHtml;
        const form = div.querySelector("form");
        if (form) {
          document.body.appendChild(form);
          form.submit();
        }
      } else if (method === "wechat" && data.h5Url) {
        // 微信：当前页跳转（不是新标签），支付后自动返回此页
        window.location.href = data.h5Url;
      }
    } catch (err) {
      console.error("支付发起失败:", err);
      alert("支付发起失败，请稍后重试");
    } finally {
      setLoading(null);
    }
  }

  if (isPro) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="w-16 h-16 bg-[#34C759]/10 rounded-full flex items-center justify-center mb-4">
          <Crown className="w-8 h-8 text-[#34C759]" />
        </div>
        <h1 className="text-xl font-semibold text-[#1D1D1F] mb-2">
          您已是 Pro 用户
        </h1>
        <p className="text-sm text-[#86868B] mb-6">
          所有专业版功能已解锁
        </p>
        <Button
          onClick={() => router.push("/calculator")}
          className="bg-[#007AFF] hover:bg-[#0066DD] text-white rounded-xl"
        >
          返回计算器
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      {/* 标题 */}
      <div className="text-center mb-10">
        <Badge
          variant="secondary"
          className="bg-[#007AFF]/10 text-[#007AFF] border-0 mb-4"
        >
          <Crown className="w-3 h-3 mr-1" />
          Pro 专业版
        </Badge>
        <h1 className="text-3xl font-bold text-[#1D1D1F] mb-3">
          解锁全部功能
        </h1>
        <p className="text-sm text-[#86868B] max-w-md mx-auto">
          一次性购买，永久使用。全面掌握您的税务状况，做出更明智的财务决策。
        </p>
      </div>

      {/* 价格卡 */}
      <Card className="border-0 shadow-lg rounded-2xl mb-8">
        <CardContent className="p-6">
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-[#007AFF]">{PRO_PRICE}</span>
            <span className="text-sm text-[#86868B]">/永久</span>
          </div>

          <div className="space-y-3 mb-6">
            {[...FREE_FEATURES, ...PRO_FEATURES].map((f) => (
              <div key={f} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                <span className="text-sm text-[#1D1D1F]">{f}</span>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          {/* 支付按钮 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              onClick={() => handlePayment("alipay")}
              disabled={loading !== null}
              className="h-12 rounded-xl bg-[#1677FF] hover:bg-[#0958d9] text-white font-medium gap-2"
            >
              {loading === "alipay" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4" />
              )}
              支付宝支付
            </Button>
            <Button
              onClick={() => handlePayment("wechat")}
              disabled={loading !== null}
              className="h-12 rounded-xl bg-[#07C160] hover:bg-[#06AD56] text-white font-medium gap-2"
            >
              {loading === "wechat" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Smartphone className="w-4 h-4" />
              )}
              微信支付
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 说明 */}
      <div className="text-center space-y-2">
        <p className="text-xs text-[#86868B]">
          支付成功后将自动激活，也可在激活页手动输入订单号
        </p>
        <p className="text-xs text-[#86868B]">
          如遇问题，请通过面包多平台联系客服
        </p>
      </div>
    </div>
  );
}

function Separator({ className }: { className?: string }) {
  return <div className={`border-t border-[#E5E5EA] ${className ?? ""}`} />;
}
