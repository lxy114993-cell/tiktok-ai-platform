"use client";

import { motion } from "motion/react";
import {
  Settings,
  Sun,
  Moon,
  Monitor,
  LogOut,
  Shield,
  Info,
  AlertCircle,
} from "lucide-react";
import { useThemeStore } from "@/store/themeStore";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

type ThemeMode = "light" | "dark" | "system";

export default function SettingsPage() {
  const { mode, setMode } = useThemeStore();
  const { isAuthenticated, logout, setShowAuthModal } = useAuthStore();

  const themeOptions: { value: ThemeMode; icon: typeof Sun; label: string }[] = [
    { value: "light", icon: Sun, label: "浅色" },
    { value: "dark", icon: Moon, label: "深色" },
    { value: "system", icon: Monitor, label: "跟随系统" },
  ];

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-black text-on-surface flex items-center gap-3 mb-1">
          <Settings size={28} className="text-primary" />
          设置
        </h1>
        <p className="text-sm font-medium text-on-surface-variant ml-1">
          管理您的应用偏好与账户设置
        </p>
      </motion.div>

      {/* ── Theme Section ── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
      >
        <h3 className="text-xs font-black text-on-surface-variant uppercase tracking-[0.15em] flex items-center gap-2 mb-6">
          <Sun size={14} className="text-primary" />
          外观
        </h3>

        <div className="space-y-4">
          {/* Theme Switch Label */}
          <div>
            <p className="text-base font-black text-on-surface">主题模式</p>
            <p className="text-xs font-medium text-on-surface-variant mt-0.5">
              切换浅色、深色或跟随系统设置
            </p>
          </div>

          {/* Three-button toggle */}
          <div className="inline-flex gap-1 p-1 bg-surface-container-low rounded-2xl border border-outline-variant/20">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const isActive = mode === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setMode(opt.value)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all",
                    isActive
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  <Icon size={16} />
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Preview hint */}
          <p className="text-[11px] font-medium text-on-surface-variant/60">
            {mode === "light" && "当前为浅色模式"}
            {mode === "dark" && "当前为深色模式"}
            {mode === "system" &&
              "将跟随系统的亮暗模式自动切换"}
          </p>
        </div>
      </motion.section>

      {/* ── Account Section ── */}
      {isAuthenticated && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
        >
          <h3 className="text-xs font-black text-on-surface-variant uppercase tracking-[0.15em] flex items-center gap-2 mb-6">
            <Shield size={14} className="text-primary" />
            账户
          </h3>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                <LogOut size={18} />
              </div>
              <div className="text-left">
                <p className="text-sm font-black text-red-600 dark:text-red-400">
                  退出登录
                </p>
                <p className="text-[11px] font-medium text-red-500/70">
                  退出当前账户，返回登录页面
                </p>
              </div>
            </div>
            <div className="text-xs font-black text-red-500 group-hover:translate-x-0.5 transition-transform">
              →
            </div>
          </button>
        </motion.section>
      )}

      {/* ── Not Authenticated ── */}
      {!isAuthenticated && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-low/50 rounded-3xl p-8 border border-outline-variant/20 text-center"
        >
          <AlertCircle size={32} className="text-on-surface-variant/40 mx-auto mb-3" />
          <p className="text-sm font-bold text-on-surface-variant mb-4">
            请登录以访问账户设置
          </p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-6 py-2.5 rounded-2xl bg-primary text-on-primary text-sm font-black hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
          >
            立即登录
          </button>
        </motion.section>
      )}

      {/* ── Version Info ── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
      >
        <h3 className="text-xs font-black text-on-surface-variant uppercase tracking-[0.15em] flex items-center gap-2 mb-6">
          <Info size={14} className="text-primary" />
          关于
        </h3>

        <div className="space-y-3">
          {[
            { label: "应用版本", value: "v1.0.0" },
            { label: "框架版本", value: "Next.js 15 + React 19" },
            { label: "构建版本", value: `Build ${process.env.NEXT_PUBLIC_BUILD_ID || "2026.05"}` },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-surface-container-low"
            >
              <span className="text-sm font-medium text-on-surface-variant">
                {row.label}
              </span>
              <span className="text-sm font-bold text-on-surface">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
