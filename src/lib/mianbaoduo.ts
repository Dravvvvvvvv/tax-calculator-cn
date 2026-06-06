// ============================================================================
// 面包多 (MianBaoDuo) 支付 SDK 封装
// ============================================================================

import { createHash } from "crypto";

const MBD_CONFIG = {
  appId: process.env.MBD_APP_ID || "",
  appKey: process.env.MBD_APP_KEY || "",
  amountFen: 990, // ¥9.9
  description: "个税计算器 Pro 专业版",
  baseUrl: "https://newapi.mbd.pub/release",
};

// ---------------------------------------------------------------------------
// 签名
// ---------------------------------------------------------------------------

export function signParams(
  params: Record<string, string>,
  appKey: string
): string {
  const sorted = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("md5")
    .update(`${sorted}&key=${appKey}`)
    .digest("hex");
}

// ---------------------------------------------------------------------------
// 查询订单
// ---------------------------------------------------------------------------

export async function queryOrder(
  outTradeNo: string
): Promise<{ paid: boolean }> {
  const { appId, appKey, baseUrl } = MBD_CONFIG;
  if (!appId || !appKey) throw new Error("面包多 API 密钥未配置");

  const params: Record<string, string> = {
    out_trade_no: outTradeNo,
    app_id: appId,
  };
  params.sign = signParams(params, appKey);

  const res = await fetch(`${baseUrl}/main/search_order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  return { paid: data.state === "1" };
}

// ---------------------------------------------------------------------------
// 创建支付宝订单
// ---------------------------------------------------------------------------

export async function createAlipayOrder(
  returnUrl: string,
  orderNo?: string
): Promise<{ orderNo: string; paymentHtml: string }> {
  const { appId, appKey, amountFen, description, baseUrl } = MBD_CONFIG;
  if (!appId || !appKey) throw new Error("面包多 API 密钥未配置");

  const finalOrderNo =
    orderNo || `mbd_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const params: Record<string, string> = {
    app_id: appId,
    description,
    amount_total: String(amountFen),
    url: returnUrl,
    out_trade_no: finalOrderNo,
  };
  params.sign = signParams(params, appKey);

  const res = await fetch(`${baseUrl}/alipay/pay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return { orderNo: finalOrderNo, paymentHtml: data.body };
}

// ---------------------------------------------------------------------------
// 创建微信 H5 订单
// ---------------------------------------------------------------------------

export async function createWechatH5Order(
  orderNo?: string
): Promise<{ orderNo: string; h5Url: string }> {
  const { appId, appKey, amountFen, description, baseUrl } = MBD_CONFIG;
  if (!appId || !appKey) throw new Error("面包多 API 密钥未配置");

  const finalOrderNo =
    orderNo || `mbd_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const params: Record<string, string> = {
    app_id: appId,
    channel: "h5",
    description,
    amount_total: String(amountFen),
    out_trade_no: finalOrderNo,
  };
  params.sign = signParams(params, appKey);

  const res = await fetch(`${baseUrl}/wx/prepay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return { orderNo: finalOrderNo, h5Url: data.h5_url };
}
