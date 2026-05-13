import { NextResponse } from "next/server";

// TODO: 从数据库/Veo API 查询真实状态
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Mock: 默认返回已完成
    return NextResponse.json({
      id,
      prompt: "",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      status: "completed",
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Video status error:", error);
    return NextResponse.json({ message: "查询状态失败" }, { status: 500 });
  }
}
