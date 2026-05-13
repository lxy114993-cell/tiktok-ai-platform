import { NextResponse } from "next/server";

// TODO: 从数据库查询真实历史记录
export async function GET() {
  try {
    // Mock: 返回空历史
    const videos: any[] = [];

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("Video history error:", error);
    return NextResponse.json({ message: "获取历史失败" }, { status: 500 });
  }
}
