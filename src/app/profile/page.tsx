"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Coins,
  Image,
  Video,
  Calendar,
  Mail,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useCreditStore } from "@/store/creditStore";
import { cn } from "@/lib/utils";

/* ── Types ── */
interface Transaction {
  id: string;
  type: "earn" | "spend";
  amount: number;
  description: string;
  created_at: string;
}

/* ── Main Page ── */
export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const { balance, isLoading: creditLoading, error: creditError, fetchBalance } = useCreditStore();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [txLoading, setTxLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBalance();
      fetchTransactions();
    }
  }, [isAuthenticated, fetchBalance]);

  async function fetchTransactions() {
    setTxLoading(true);
    try {
      const res = await fetch("/api/credits/transactions");
      if (res.ok) {
        const data = await res.json();
        setTransactions(data.transactions || []);
      }
    } catch {
      // silently ignore
    } finally {
      setTxLoading(false);
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-32 text-center bg-surface-container-low/50 rounded-3xl"
        >
          <AlertCircle size={40} className="text-on-surface-variant/40 mb-4" />
          <p className="text-lg font-bold text-on-surface-variant">
            请先登录以查看个人信息
          </p>
        </motion.div>
      </div>
    );
  }

  const avatarLetter = user?.email?.charAt(0).toUpperCase() || "U";

  /* ── Stats Data ── */
  const stats = [
    {
      icon: Coins,
      label: "当前积分",
      value: creditLoading ? "—" : balance.toLocaleString(),
      gradient: "from-orange-500 to-amber-500",
      large: true,
    },
    {
      icon: Image,
      label: "生成图片",
      value: (user?.total_images_generated ?? 0).toLocaleString(),
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Video,
      label: "生成视频",
      value: (user?.total_videos_generated ?? 0).toLocaleString(),
      gradient: "from-rose-500 to-pink-500",
    },
  ];

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-black text-on-surface flex items-center gap-3 mb-1">
          <User size={28} className="text-primary" />
          个人中心
        </h1>
        <p className="text-sm font-medium text-on-surface-variant ml-1">
          管理您的账号信息与使用数据
        </p>
      </motion.div>

      {/* ── Account Overview Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Avatar */}
          <div className="relative group shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-3xl font-black text-on-primary">
                {avatarLetter}
              </span>
            </div>
          </div>

          {/* Basic Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-black text-on-surface mb-1">
              {user?.email?.split("@")[0] || "用户"}
            </h2>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <Mail size={14} />
                {user?.email}
              </span>
              {user?.created_at && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  注册于{" "}
                  {new Date(user.created_at).toLocaleDateString("zh-CN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className={cn(
              "bg-surface-container-low/50 rounded-2xl border border-outline-variant/20 p-5",
              stat.large ? "sm:col-span-1" : ""
            )}
          >
            <div
              className={cn(
                "w-11 h-11 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-sm",
                stat.gradient
              )}
            >
              <stat.icon size={20} className="text-white" />
            </div>
            <p className={cn("font-black text-on-surface", stat.large ? "text-4xl" : "text-2xl")}>
              {stat.value}
            </p>
            <p className="text-xs font-medium text-on-surface-variant mt-1">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── Error ── */}
      {creditError && (
        <p className="text-sm font-medium text-red-500 flex items-center gap-1.5 bg-red-500/10 px-4 py-2 rounded-2xl">
          <AlertCircle size={14} />
          {creditError}
        </p>
      )}

      {/* ── Usage Statistics ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
      >
        <h3 className="text-sm font-black text-on-surface-variant uppercase tracking-[0.15em] flex items-center gap-2 mb-6">
          <TrendingUp size={16} className="text-primary" />
          使用统计
        </h3>
        <div className="space-y-2">
          {[
            { label: "总生成图片数", value: user?.total_images_generated ?? 0 },
            { label: "总生成视频数", value: user?.total_videos_generated ?? 0 },
            { label: "当前积分余额", value: balance, accent: true },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-4 py-3.5 bg-surface-container-low rounded-2xl"
            >
              <span className="text-sm font-medium text-on-surface-variant">
                {row.label}
              </span>
              <span
                className={cn(
                  "text-base font-black",
                  row.accent ? "text-primary" : "text-on-surface"
                )}
              >
                {row.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Credit Transactions ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-surface-container-low/50 rounded-3xl p-6 md:p-8 border border-outline-variant/20"
      >
        <h3 className="text-sm font-black text-on-surface-variant uppercase tracking-[0.15em] flex items-center gap-2 mb-6">
          <CreditCard size={16} className="text-primary" />
          积分流水
        </h3>

        {txLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-center gap-4 p-4 rounded-2xl bg-on-surface/5">
                <div className="w-10 h-10 rounded-xl bg-on-surface/10" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/2 bg-on-surface/10 rounded" />
                  <div className="h-2 w-1/4 bg-on-surface/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-low flex items-center justify-center mb-4">
              <CreditCard size={24} className="text-on-surface-variant/40" />
            </div>
            <p className="text-sm font-bold text-on-surface-variant">
              暂无积分流水记录
            </p>
            <p className="text-xs font-medium text-on-surface-variant/60 mt-1">
              生成图片或视频后将在此显示消耗记录
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx) => {
              const isEarn = tx.type === "earn";
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low/50 hover:bg-surface-container-low transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        isEarn
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-red-500/10 text-red-500"
                      )}
                    >
                      {isEarn ? (
                        <ArrowDownLeft size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">
                        {tx.description}
                      </p>
                      <p className="text-[11px] font-medium text-on-surface-variant">
                        {new Date(tx.created_at).toLocaleDateString("zh-CN", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "text-base font-black",
                      isEarn ? "text-emerald-500" : "text-red-500"
                    )}
                  >
                    {isEarn ? "+" : "-"}
                    {tx.amount}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
