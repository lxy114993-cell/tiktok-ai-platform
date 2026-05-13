import { NextResponse } from "next/server";

// TODO: 接入 Supabase Auth 真实发送验证码
export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json({ message: "无效的邮箱地址" }, { status: 400 });
    }

    // Mock: 模拟发送验证码
    console.log(`[Mock] 验证码已发送至 ${email}: 123456`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Send code error:", error);
    return NextResponse.json({ message: "发送验证码失败" }, { status: 500 });
  }
}
