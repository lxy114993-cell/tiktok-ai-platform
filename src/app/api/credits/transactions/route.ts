import { NextResponse } from "next/server";

// TODO: 从数据库查询真实流水
export async function GET() {
  try {
    // Mock: 返回空流水
    return NextResponse.json({ transactions: [] });
  } catch (error) {
    console.error("Transactions error:", error);
    return NextResponse.json({ message: "查询流水失败" }, { status: 500 });
  }
}
