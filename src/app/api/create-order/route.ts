import { NextRequest, NextResponse } from "next/server";
import { createAlipayOrder, createWechatH5Order } from "@/lib/mianbaoduo";

function generateOrderNo(): string {
  return `mbd_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function POST(request: NextRequest) {
  try {
    const { paymentMethod } = await request.json();
    if (paymentMethod !== "alipay" && paymentMethod !== "wechat") {
      return NextResponse.json({ error: "无效的支付方式" }, { status: 400 });
    }

    const origin = request.headers.get("origin") || "";
    const orderNo = generateOrderNo();

    if (paymentMethod === "alipay") {
      // returnUrl 携带 order_no，支付完成后自动激活
      const returnUrl = `${origin}/success?order_no=${orderNo}`;
      const result = await createAlipayOrder(returnUrl, orderNo);
      return NextResponse.json({
        orderNo: result.orderNo,
        paymentHtml: result.paymentHtml,
      });
    } else {
      const result = await createWechatH5Order(orderNo);
      return NextResponse.json({
        orderNo: result.orderNo,
        h5Url: result.h5Url,
      });
    }
  } catch (error) {
    console.error("创建订单失败:", error);
    return NextResponse.json({ error: "创建订单失败" }, { status: 500 });
  }
}
