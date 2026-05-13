"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles, Image, Video, ArrowRight, Star, Shield, Zap } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

function DotNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];

    const init = () => {
      dots = [];
      const count = Math.floor((window.innerWidth * window.innerHeight) / 8000);
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
        });
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const animate = () => {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas!.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas!.height) d.vy *= -1;
        ctx!.fillStyle = "rgba(255, 255, 255, 0.4)";
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, 1, 0, Math.PI * 2);
        ctx!.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const dx = d.x - dots[j].x;
          const dy = d.y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.strokeStyle = `rgba(34, 211, 238, ${0.3 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.8;
            ctx!.beginPath();
            ctx!.moveTo(d.x, d.y);
            ctx!.lineTo(dots[j].x, dots[j].y);
            ctx!.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animate();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 opacity-50" />;
}

const features = [
  {
    icon: Image,
    title: "AI 生图",
    desc: "输入描述，即时生成高质量商品图片",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Video,
    title: "AI 生视频",
    desc: "文字转视频，快速制作营销短片",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "一键导出",
    desc: "生成的素材可直接用于 TikTok 发布",
    gradient: "from-purple-500 to-pink-500",
  },
];

const stats = [
  { icon: Star, value: "10K+", label: "活跃用户" },
  { icon: Shield, value: "50K+", label: "生成内容" },
  { icon: Zap, value: "99.9%", label: "可用率" },
];

export default function HomePage() {
  const { isAuthenticated, setShowAuthModal } = useAuthStore();
  const router = useRouter();

  const handleCTA = () => {
    if (isAuthenticated) {
      router.push("/image");
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <div className="bg-[#020617] min-h-screen">
      {/* === HERO SECTION === */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial from-cyan-500/10 via-transparent to-transparent z-0 pointer-events-none" />
        <DotNetwork />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-8 shadow-xl">
            <Sparkles className="text-cyan-400" size={20} />
            <span className="text-white font-bold tracking-widest text-sm uppercase">欢迎来到 AI 创意空间</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter leading-tight">
            无限可能的<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">视觉盛宴</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl lg:text-2xl font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
            在这里，您的灵感将转化为触手可及的艺术。探索最先进 AI 图像与视频生成技术，开启您的创作之旅。
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <button onClick={handleCTA}
              className="px-8 md:px-10 py-4 md:py-5 bg-cyan-500 text-white rounded-2xl font-black text-base md:text-lg shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 hover:bg-cyan-400"
            >
              {isAuthenticated ? "开始创作" : "立即开始"}
            </button>
            {!isAuthenticated && (
              <button onClick={() => setShowAuthModal(true)}
                className="px-8 md:px-10 py-4 md:py-5 bg-white/5 backdrop-blur-lg text-white border-2 border-white/10 rounded-2xl font-black text-base md:text-lg hover:bg-white/10 transition-all duration-300 hover:border-white/20"
              >
                注册账号
              </button>
            )}
          </div>
        </motion.div>
      </section>

      {/* === FEATURES SECTION === */}
      <section className="relative z-10 px-4 md:px-8 pb-20 -mt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="relative p-8 rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:scale-[1.02] transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* === STATS SECTION === */}
      <section className="relative z-10 px-4 pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-8 md:gap-20 max-w-3xl mx-auto bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 py-10 md:py-14"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <Icon className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-black text-white">{stat.value}</div>
                <div className="text-sm text-white/50 font-medium mt-1">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
