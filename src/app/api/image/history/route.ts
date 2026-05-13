import { NextResponse } from "next/server";

// TODO: 从数据库查询真实历史记录
export async function GET() {
  try {
    // Mock: 返回空历史
    const images: any[] = [];

    return NextResponse.json({ images });
  } catch (error) {
    console.error("Image history error:", error);
    return NextResponse.json({ message: "获取历史失败" }, { status: 500 });
  }
}
