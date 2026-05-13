"use client";

import { useRouter, usePathname } from "next/navigation";
import { Sparkles, Video, History, Zap, Settings } from "lucide-react";

const NAV_ITEMS = [
  { href: "/image", icon: Sparkles, label: "图片生成" },
  { href: "/video", icon: Video, label: "视频生成" },
  { href: "/history", icon: History, label: "历史记录" },
];

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-[72px] flex flex-col py-8 z-40 bg-slate-950/95 backdrop-blur-xl shadow-2xl items-center border-r border-white/5">
      <nav className="flex-1 flex flex-col gap-5 w-full items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <div key={item.href} className="relative group w-full flex justify-center">
              <button
                onClick={() => router.push(item.href)}
                className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300 relative ${
                  isActive
                    ? "bg-primary/20 text-white border-l-[3px] border-primary shadow-lg shadow-primary/10"
                    : "text-slate-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </button>
              <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 px-3 py-1 bg-inverse-surface text-inverse-on-surface text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-6 pb-4">
        <div className="relative group">
          <Zap
            size={20}
            className="text-slate-400 cursor-pointer hover:text-primary transition-colors"
            onClick={() => router.push("/pricing")}
          />
          <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 px-3 py-1 bg-inverse-surface text-inverse-on-surface text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap">
            算力中心
          </div>
        </div>
        <div className="relative group">
          <Settings
            size={20}
            className="text-slate-400 cursor-pointer hover:rotate-90 hover:text-primary transition-all duration-500"
            onClick={() => router.push("/settings")}
          />
          <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 px-3 py-1 bg-inverse-surface text-inverse-on-surface text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap">
            系统设置
          </div>
        </div>
      </div>
    </aside>
  );
}
