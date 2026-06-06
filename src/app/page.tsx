import Link from "next/link";
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  FREE_FEATURES,
  PRO_FEATURES,
  PRO_PRICE,
} from "@/lib/constants";
import {
  Calculator,
  Shield,
  Zap,
  ArrowRight,
  Check,
  Lock,
  Smartphone,
  TrendingUp,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ====== Hero ====== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#007AFF]/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 shadow-sm mb-6">
            <span className="w-2 h-2 bg-[#34C759] rounded-full animate-pulse" />
            <span className="text-xs text-[#86868B]">2024 最新税率，实时更新</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight mb-4">
            {SITE_NAME}
          </h1>
          <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
            {SITE_DESCRIPTION}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0066DD] text-white font-medium text-sm h-11 px-6 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4" />
              开始计算
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] font-medium text-sm h-11 px-6 rounded-xl border border-[#E5E5EA] transition-colors"
            >
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* ====== 功能特性 ====== */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-[#1D1D1F] mb-3">
              精准计算，一目了然
            </h2>
            <p className="text-sm text-[#86868B] max-w-lg mx-auto">
              基于国家税务总局发布的 2024 年最新个人所得税法和专项附加扣除政策
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Zap className="w-5 h-5 text-[#007AFF]" />}
              title="实时计算"
              description="输入月薪即可实时看到到手工资、个税金额、五险一金扣缴明细"
            />
            <FeatureCard
              icon={<Shield className="w-5 h-5 text-[#34C759]" />}
              title="隐私优先"
              description="所有计算均在浏览器本地完成，不上传任何个人数据，零数据收集"
            />
            <FeatureCard
              icon={<Smartphone className="w-5 h-5 text-[#FF9500]" />}
              title="移动端友好"
              description="完美适配手机屏幕，随时随地快速查询个税和到手工资"
            />
          </div>
        </div>
      </section>

      {/* ====== 价格方案 ====== */}
      <section id="pricing" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-[#1D1D1F] mb-3">
              选择适合您的方案
            </h2>
            <p className="text-sm text-[#86868B]">
              免费版已包含核心功能，Pro 版解锁深度分析
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* 免费版 */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E5EA]/50 p-6">
              <h3 className="text-lg font-semibold text-[#1D1D1F] mb-1">免费版</h3>
              <p className="text-2xl font-bold text-[#1D1D1F] mb-4">
                ¥0
                <span className="text-sm font-normal text-[#86868B]">/永久</span>
              </p>
              <ul className="space-y-2.5 mb-6">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#1D1D1F]">
                    <Check className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/calculator"
                className="block text-center h-10 leading-10 rounded-xl border border-[#E5E5EA] text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
              >
                免费使用
              </Link>
            </div>

            {/* Pro 版 */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-[#007AFF]/20 p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[#007AFF] text-white text-[10px] font-medium px-3 py-0.5 rounded-full">
                  推荐
                </span>
              </div>
              <h3 className="text-lg font-semibold text-[#1D1D1F] mb-1">Pro 专业版</h3>
              <p className="text-2xl font-bold text-[#007AFF] mb-4">
                {PRO_PRICE}
                <span className="text-sm font-normal text-[#86868B]">/永久</span>
              </p>
              <ul className="space-y-2.5 mb-6">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#1D1D1F]">
                    <Check className="w-4 h-4 text-[#007AFF] shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="flex items-center justify-center gap-1 h-10 rounded-xl bg-[#007AFF] hover:bg-[#0066DD] text-white text-sm font-medium transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                立即购买
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1D1D1F] mb-3">
            立即计算您的到手工资
          </h2>
          <p className="text-sm text-[#86868B] mb-6">
            无需注册，无需登录，打开即用
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0066DD] text-white font-medium text-sm h-11 px-8 rounded-xl transition-colors"
          >
            <TrendingUp className="w-4 h-4" />
            开始计算
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 内部组件
// ---------------------------------------------------------------------------

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-[#F5F5F7] rounded-2xl p-6">
      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#1D1D1F] mb-2">{title}</h3>
      <p className="text-sm text-[#86868B] leading-relaxed">{description}</p>
    </div>
  );
}
