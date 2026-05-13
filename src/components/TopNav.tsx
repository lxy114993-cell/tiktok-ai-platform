"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Megaphone, Repeat, Bell, Settings, LogOut, Palette,
  ChevronRight, Zap, History, User, Sun, Moon, Monitor, Sparkles
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export function TopNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user, setShowAuthModal, logout } = useAuthStore();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("theme") as "light" | "dark" | "system") || "system";
    }
    return "system";
  });

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (t: "light" | "dark" | "system") => {
      if (t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    };
    applyTheme(theme);
    localStorage.setItem("theme", theme);
    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = () => applyTheme("system");
      mq.addEventListener("change", listener);
      return () => mq.removeEventListener("change", listener);
    }
  }, [theme]);

  const isActive = (path: string) => pathname === path;
  const isWorkbench = ["/image", "/video", "/history"].includes(pathname);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm z-50 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-8 md:gap-12">
        <span
          onClick={() => router.push("/")}
          className="text-xl md:text-2xl font-extrabold text-primary font-display tracking-tight cursor-pointer"
        >
          AI图片工作室
        </span>
        <nav className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => router.push("/")}
            className={`px-4 py-2 rounded-xl transition-all text-sm font-bold ${
              pathname === "/"
                ? "bg-on-surface text-surface dark:bg-surface-container-highest dark:text-on-surface"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
            }`}
          >
            首页
          </button>
          <button
            onClick={() => router.push("/image")}
            className={`px-4 py-2 rounded-xl transition-all text-sm font-bold ${
              isWorkbench
                ? "bg-on-surface text-surface dark:bg-surface-container-highest dark:text-on-surface"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
            }`}
          >
            工作台
          </button>
          {["功能", "教程", "关于我们"].map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all text-sm font-bold whitespace-nowrap cursor-pointer"
            >
              {item}
            </span>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-1 mr-4">
          <button className="p-2 rounded-xl transition-all relative group text-on-surface-variant hover:bg-surface-container">
            <Repeat size={20} />
            <div className="absolute top-full mt-2 right-0 bg-inverse-surface text-inverse-on-surface text-[10px] px-2 py-1 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap">
              更新日志
            </div>
          </button>
          <button className="p-2 rounded-xl transition-all relative group text-on-surface-variant hover:bg-surface-container">
            <Bell size={20} />
            <div className="absolute top-full mt-2 right-0 bg-inverse-surface text-inverse-on-surface text-[10px] px-2 py-1 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap">
              公告通知
            </div>
          </button>
        </div>

        <div className="relative group flex items-center gap-2 md:gap-4">
          {!isAuthenticated && (
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-primary-container text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200"
            >
              立即体验
            </button>
          )}
          <div
            className="relative z-50"
            onMouseEnter={() => setShowProfileMenu(true)}
            onMouseLeave={() => setShowProfileMenu(false)}
          >
            <div
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-primary/20 p-0.5 cursor-pointer hover:border-primary transition-all overflow-hidden shrink-0 shadow-sm bg-surface-container"
            >
              <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                {user?.email?.charAt(0).toUpperCase() || "U"}
              </div>
            </div>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-3 w-72 md:w-80 bg-surface rounded-3xl border border-outline-variant shadow-2xl overflow-hidden p-4 md:p-6"
                >
                  {/* User Info Header */}
                  <div
                    onClick={() => { router.push("/profile"); setShowProfileMenu(false); }}
                    className="flex items-center gap-4 mb-6 cursor-pointer group/header"
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-primary/10 p-0.5 overflow-hidden group-hover/header:border-primary transition-all bg-surface-container flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center text-primary text-lg md:text-xl font-bold">
                        {user?.email?.charAt(0).toUpperCase() || "U"}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-black tracking-tight leading-tight group-hover/header:text-primary transition-colors text-on-surface">
                        {user?.email || "用户 9527"}
                      </h4>
                      <p className="text-[10px] md:text-xs font-bold text-on-surface-variant flex items-center gap-1">
                        账号设置 <ChevronRight size={12} />
                      </p>
                    </div>
                  </div>

                  {/* Points Section */}
                  <div className="mb-6">
                    <div className="p-4 md:p-5 bg-primary/5 rounded-[1.5rem] border border-primary/10">
                      <div className="text-[10px] font-black uppercase tracking-widest text-primary/60 mb-1">
                        剩余积分
                      </div>
                      <div className="text-2xl md:text-3xl font-black text-primary">
                        {user?.credits ?? 0}{" "}
                        <span className="text-xs md:text-sm font-bold opacity-60">PTS</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <button
                          onClick={() => { router.push("/pricing"); setShowProfileMenu(false); }}
                          className="flex items-center justify-center gap-2 py-2 md:py-3 bg-primary text-on-primary rounded-xl text-[10px] md:text-xs font-black shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                        >
                          <Zap size={14} />
                          升级
                        </button>
                        <button
                          onClick={() => { router.push("/history"); setShowProfileMenu(false); }}
                          className="flex items-center justify-center gap-2 py-2 md:py-3 bg-surface border border-outline-variant rounded-xl text-[10px] md:text-xs font-black hover:bg-on-surface hover:text-surface transition-all"
                        >
                          <History size={14} />
                          使用详情
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="space-y-1">
                    <div className="w-full flex items-center justify-between p-3 md:p-4 bg-surface-container/50 rounded-2xl transition-all">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 md:p-2 bg-on-surface/5 rounded-xl text-primary">
                          <Palette size={16} />
                        </div>
                        <span className="text-xs md:text-sm font-bold text-on-surface">主题颜色</span>
                      </div>
                      <div className="flex bg-surface-container rounded-xl border border-outline-variant p-1 shadow-inner">
                        <button
                          onClick={() => setTheme("light")}
                          title="浅色"
                          className={`p-1.5 md:p-2 rounded-lg transition-all ${
                            theme === "light"
                              ? "bg-primary text-on-primary shadow-sm"
                              : "hover:bg-surface-container-high text-on-surface-variant"
                          }`}
                        >
                          <Sun size={12} strokeWidth={3} />
                        </button>
                        <button
                          onClick={() => setTheme("dark")}
                          title="深色"
                          className={`p-1.5 md:p-2 rounded-lg transition-all ${
                            theme === "dark"
                              ? "bg-primary text-on-primary shadow-sm"
                              : "hover:bg-surface-container-high text-on-surface-variant"
                          }`}
                        >
                          <Moon size={12} strokeWidth={3} />
                        </button>
                        <button
                          onClick={() => setTheme("system")}
                          title="跟随系统"
                          className={`p-1.5 md:p-2 rounded-lg transition-all ${
                            theme === "system"
                              ? "bg-primary text-on-primary shadow-sm"
                              : "hover:bg-surface-container-high text-on-surface-variant"
                          }`}
                        >
                          <Monitor size={12} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => { router.push("/settings"); setShowProfileMenu(false); }}
                      className="w-full flex items-center justify-between p-3 md:p-4 hover:bg-surface-container rounded-2xl transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 md:p-2 bg-on-surface/5 rounded-xl group-hover:bg-primary group-hover:text-on-primary transition-all">
                          <Settings size={16} />
                        </div>
                        <span className="text-xs md:text-sm font-bold text-on-surface">设置</span>
                      </div>
                      <ChevronRight size={16} className="text-on-surface-variant" />
                    </button>
                    <div className="h-px bg-outline-variant my-2" />
                    <button
                      onClick={() => { logout(); setShowProfileMenu(false); }}
                      className="w-full flex items-center justify-between p-3 md:p-4 hover:bg-rose-500/10 text-rose-600 rounded-2xl transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 md:p-2 bg-rose-500/10 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-all">
                          <LogOut size={16} />
                        </div>
                        <span className="text-xs md:text-sm font-black">退出登录</span>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
