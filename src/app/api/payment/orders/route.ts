import { NextResponse } from "next/server";

// TODO: 从数据库查询真实订单
export async function GET() {
  try {
    // Mock: 返回空订单
    return NextResponse.json({ orders: [] });
  } catch (error) {
    console.error("Orders error:", error);
    return NextResponse.json({ message: "查询订单失败" }, { status: 500 });
  }
}
