import { NextResponse } from "next/server";

// TODO: 从数据库查询真实余额
export async function GET() {
  try {
    // Mock: 返回 20 积分
    return NextResponse.json({ balance: 20 });
  } catch (error) {
    console.error("Balance error:", error);
    return NextResponse.json({ message: "查询余额失败" }, { status: 500 });
  }
}
