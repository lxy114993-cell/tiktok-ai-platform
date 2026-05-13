import { NextResponse } from "next/server";

// TODO: 接入真实 Veo API
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const prompt = formData.get("prompt") as string;
    const referenceImage = formData.get("reference_image") as File | null;

    if (!prompt) {
      return NextResponse.json({ message: "请提供 prompt" }, { status: 400 });
    }

    // Mock: 返回任务 ID
    const taskId = crypto.randomUUID();

    return NextResponse.json({ id: taskId });
  } catch (error) {
    console.error("Video generate error:", error);
    return NextResponse.json({ message: "视频生成失败" }, { status: 500 });
  }
}
