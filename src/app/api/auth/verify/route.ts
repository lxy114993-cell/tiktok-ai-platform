import { NextResponse } from "next/server";

// TODO: 接入 Supabase Auth 真实验证
export async function POST(request: Request) {
  try {
    const { email, code } = await request.json();

    if (!email || !code) {
      return NextResponse.json({ message: "参数不完整" }, { status: 400 });
    }

    // Mock: 验证码固定为 123456
    if (code !== "123456") {
      return NextResponse.json({ message: "验证码错误" }, { status: 400 });
    }

    // Mock: 返回模拟用户数据
    const user = {
      id: "mock-user-id",
      email,
      credits: 20,
      total_images_generated: 0,
      total_videos_generated: 0,
      created_at: new Date().toISOString(),
    };

    const token = "mock-jwt-token";

    return NextResponse.json({ user, token });
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json({ message: "验证失败" }, { status: 500 });
  }
}
