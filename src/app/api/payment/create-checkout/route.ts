import { NextResponse } from "next/server";

const PRICING = {
  "100": { credits: 100, price: 9.9 },
  "300": { credits: 300, price: 29 },
  "1000": { credits: 1000, price: 79 },
};

// TODO: 接入 Stripe 真实支付
export async function POST(request: Request) {
  try {
    const { plan_id } = await request.json();
    const plan = PRICING[plan_id as keyof typeof PRICING];

    if (!plan) {
      return NextResponse.json({ message: "无效的套餐" }, { status: 400 });
    }

    // Mock: 返回模拟支付链接
    return NextResponse.json({
      url: `/pricing?checkout=mock&plan=${plan_id}`,
    });
  } catch (error) {
    console.error("Create checkout error:", error);
    return NextResponse.json({ message: "创建支付失败" }, { status: 500 });
  }
}
