"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Image,
  Video,
  Clock,
  AlertCircle,
  ExternalLink,
  History,
} from "lucide-react";
import { imageApi, videoApi, type ImageRecord, type VideoRecord } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

type Tab = "image" | "video";

/* ── Skeleton ── */
function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse bg-on-surface/10 rounded-2xl",
        className
      )}
    />
  );
}

function HistorySkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="flex gap-4 p-4 bg-surface-container-low/50 rounded-2xl"
        >
          <SkeletonBlock className="w-24 h-24 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-3 py-1">
            <SkeletonBlock className="h-4 w-3/4" />
            <SkeletonBlock className="h-3 w-1/3" />
            <SkeletonBlock className="h-3 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Status Badge ── */
function StatusBadge({ status }: { status: VideoRecord["status"] }) {
  const config: Record<string, { label: string; ring: string }> = {
    completed: {
      label: "已完成",
      ring: "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
    },
    failed: {
      label: "失败",
      ring: "border-red-500/30 text-red-600 dark:text-red-400 bg-red-500/10",
    },
    processing: {
      label: "处理中",
      ring: "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/10",
    },
    pending: {
      label: "等待中",
      ring: "border-sky-500/30 text-sky-600 dark:text-sky-400 bg-sky-500/10",
    },
  };
  const c = config[status] ?? config.pending;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border",
        c.ring
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {c.label}
    </span>
  );
}

/* ── Main Page ── */
export default function HistoryPage() {
  const { isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<Tab>("image");
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [videos, setVideos] = useState<VideoRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      if (activeTab === "image") {
        const data = await imageApi.getHistory();
        setImages(data.images || []);
      } else {
        const data = await videoApi.getHistory();
        setVideos(data.videos || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "获取历史记录失败");
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, isAuthenticated]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const displayedItems = activeTab === "image" ? images : videos;
  const isEmpty = !isLoading && !error && displayedItems.length === 0;

  /* ── Empty State ── */
  function EmptyState() {
    const Icon = activeTab === "image" ? Image : Video;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-surface-container-low flex items-center justify-center mb-6">
          <Icon size={36} className="text-on-surface-variant/40" />
        </div>
        <p className="text-lg font-black text-on-surface mb-1">
          还没有生成记录
        </p>
        <p className="text-sm font-medium text-on-surface-variant">
          {activeTab === "image"
            ? "去图片生成页面开始你的第一个创作吧"
            : "去视频生成页面开始你的第一个创作吧"}
        </p>
      </motion.div>
    );
  }

  /* ── Image Card ── */
  function ImageCard(record: ImageRecord, index: number) {
    return (
      <motion.div
        key={record.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04 }}
        className="group bg-surface-container-low/50 rounded-2xl p-4 border border-outline-variant/20 hover:border-primary/20 transition-all hover:shadow-md"
      >
        {/* Thumbnail */}
        <div className="aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container">
          <img
            src={record.image_url}
            alt={record.prompt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Prompt */}
        <p className="text-sm font-bold text-on-surface line-clamp-2 mb-2 leading-snug">
          {record.prompt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-on-surface-variant flex items-center gap-1.5">
            <Clock size={12} />
            {new Date(record.created_at).toLocaleDateString("zh-CN", {
              month: "short",
              day: "numeric",
            })}
          </span>
          <a
            href={record.image_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </motion.div>
    );
  }

  /* ── Video Card ── */
  function VideoCard(record: VideoRecord, index: number) {
    return (
      <motion.div
        key={record.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group bg-surface-container-low/50 rounded-3xl p-5 border border-outline-variant/20 hover:border-primary/20 transition-all hover:shadow-md"
      >
        <div className="flex gap-4">
          {/* Thumbnail */}
          <div className="w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-surface-container flex items-center justify-center">
            {record.video_url ? (
              <video
                src={record.video_url}
                className="w-full h-full object-cover"
                muted
                playsInline
              />
            ) : (
              <Video size={28} className="text-on-surface-variant/40" />
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <p className="text-sm font-bold text-on-surface line-clamp-2 leading-snug">
              {record.prompt}
            </p>
            <div className="flex items-center gap-3 mt-2">
              <StatusBadge status={record.status} />
              <span className="text-[11px] font-medium text-on-surface-variant flex items-center gap-1">
                <Clock size={11} />
                {new Date(record.created_at).toLocaleDateString("zh-CN", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-black text-on-surface flex items-center gap-3 mb-1">
          <History size={28} className="text-primary" />
          历史记录
        </h1>
        <p className="text-sm font-medium text-on-surface-variant ml-1">
          回顾您所有的图片与视频生成记录
        </p>
      </motion.div>

      {/* Not Authenticated */}
      {!isAuthenticated ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center bg-surface-container-low/50 rounded-3xl"
        >
          <AlertCircle size={40} className="text-on-surface-variant/40 mb-4" />
          <p className="text-lg font-bold text-on-surface-variant">
            请先登录以查看历史记录
          </p>
        </motion.div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {[
              { id: "image" as Tab, label: "图片生成", icon: Image },
              { id: "video" as Tab, label: "视频生成", icon: Video },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all",
                    activeTab === tab.id
                      ? "bg-primary text-on-primary shadow-md shadow-primary/20"
                      : "bg-surface-container-low/50 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-outline-variant/20"
                  )}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 mb-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-2"
            >
              <AlertCircle size={16} className="text-red-500 shrink-0" />
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            </motion.div>
          )}

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isLoading ? (
                <HistorySkeleton />
              ) : isEmpty ? (
                <EmptyState />
              ) : activeTab === "image" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {images.map((img, i) => ImageCard(img, i))}
                </div>
              ) : (
                <div className="space-y-3">
                  {videos.map((vid, i) => VideoCard(vid, i))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
