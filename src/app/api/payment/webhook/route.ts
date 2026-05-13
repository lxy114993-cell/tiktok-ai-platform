import { NextResponse } from "next/server";

// TODO: 接入 Stripe Webhook 真实处理
export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    console.log("[Mock] Webhook received:", { body: body.slice(0, 200), signature });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ message: "Webhook 处理失败" }, { status: 500 });
  }
}
