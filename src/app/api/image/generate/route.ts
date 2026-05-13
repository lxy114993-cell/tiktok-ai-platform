import { NextResponse } from "next/server";

// TODO: 接入真实 AI 生图 API (Nano Banana / Gemini Image)
export async function POST(request: Request) {
  try {
    const { prompt, size = "512x512", model = "nano-banana" } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ message: "请提供 prompt" }, { status: 400 });
    }

    // Mock: 返回占位图片
    const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(prompt.slice(0, 20))}/512/512`;

    return NextResponse.json({
      id: crypto.randomUUID(),
      image_url: imageUrl,
    });
  } catch (error) {
    console.error("Image generate error:", error);
    return NextResponse.json({ message: "图片生成失败" }, { status: 500 });
  }
}
