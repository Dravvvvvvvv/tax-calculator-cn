import { NextRequest, NextResponse } from "next/server";
import { queryOrder } from "@/lib/mianbaoduo";

export async function POST(request: NextRequest) {
  const { orderNo } = await request.json();
  if (!orderNo) {
    return NextResponse.json({ error: "请提供订单号" }, { status: 400 });
  }

  try {
    const result = await queryOrder(orderNo);
    return NextResponse.json({ success: result.paid });
  } catch (error) {
    console.error("验证订单失败:", error);
    return NextResponse.json({ error: "验证失败" }, { status: 500 });
  }
}
