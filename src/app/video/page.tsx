"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles, Video, UploadCloud, Download, ChevronDown,
  Clock, Film, Play, History, Cpu, Zap, Layers, Check
} from "lucide-react";
import { useRouter } from "next/navigation";

const videoModels = [
  { value: "Veo v2.0", label: "Veo v2.0", icon: Cpu },
  { value: "Runway Gen-3", label: "Runway Gen-3", icon: Zap },
  { value: "Pika Labs", label: "Pika Labs", icon: Layers },
];

const durationOptions = ["15秒", "30秒", "60秒"];

export default function VideoGenPage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [currentModel, setCurrentModel] = useState("Veo v2.0");
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [duration, setDuration] = useState("30秒");
  const [hasReference, setHasReference] = useState(false);
  const ModelIcon = videoModels.find((m) => m.value === currentModel)?.icon || Cpu;
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "generating" | "done">("idle");

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setStatus("pending");
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setStatus("generating");
      setTimeout(() => {
        setStatus("done");
        setIsGenerating(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full">
      {/* Left Panel - Dark */}
      <section className="w-[300px] xl:w-[350px] shrink-0 h-full bg-slate-900 border-r border-white/5 p-4 md:p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
        {/* Model Select - Dropdown */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">
            模型选择
          </label>
          <div className="relative">
            <button
              onClick={() => setIsModelOpen(!isModelOpen)}
              className={`w-full bg-slate-800/50 border rounded-2xl px-4 md:px-5 py-3 md:py-4 flex items-center justify-between font-bold text-sm transition-all shadow-sm outline-none ${
                isModelOpen ? "border-primary ring-4 ring-primary/10" : "border-white/10 hover:border-primary/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <ModelIcon size={16} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-slate-500 uppercase tracking-wider leading-none mb-0.5">当前模型</span>
                  <span className="block text-white">{currentModel}</span>
                </div>
              </div>
              <ChevronDown size={18} className={`text-slate-500 transition-transform duration-300 ${isModelOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {isModelOpen && (
                <>
                  <div className="fixed inset-0 z-[60]" onClick={() => setIsModelOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute bottom-full mb-3 left-0 right-0 bg-slate-800 border border-white/10 rounded-2xl p-2 shadow-2xl z-[70]"
                  >
                    {videoModels.map((model) => {
                      const Icon = model.icon;
                      const isActive = currentModel === model.value;
                      return (
                        <button
                          key={model.value}
                          onClick={() => { setCurrentModel(model.value); setIsModelOpen(false); }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                            isActive ? "bg-primary/20 text-primary" : "text-slate-300 hover:bg-white/5"
                          }`}
                        >
                          <Icon size={18} />
                          <span className="flex-1 text-left">{model.label}</span>
                          {isActive && <Check size={16} className="text-primary" />}
                        </button>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Reference Image Upload */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">
            参考图（可选）
          </label>
          <div
            onClick={() => setHasReference(true)}
            className={`w-full border-2 border-dashed rounded-2xl h-24 flex flex-col items-center justify-center transition-all cursor-pointer group shadow-inner ${
              hasReference
                ? "border-primary/40 bg-primary/5"
                : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/40"
            }`}
          >
            {hasReference ? (
              <div className="flex items-center gap-2 text-primary">
                <UploadCloud size={20} />
                <span className="text-xs font-bold">已上传参考图</span>
              </div>
            ) : (
              <>
                <UploadCloud size={24} className="text-slate-500 group-hover:text-primary transition-all group-hover:-translate-y-1" />
                <span className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-widest group-hover:text-white transition-colors">
                  上传或拖拽图片
                </span>
              </>
            )}
          </div>
        </div>

        {/* Prompt */}
        <div className="space-y-4">
          <div className="flex justify-between items-end px-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
              提示词
            </label>
            <button className="flex items-center gap-1.5 text-[10px] font-black text-primary hover:bg-white/5 px-2 py-1 rounded-md transition-all uppercase tracking-wider">
              <Sparkles size={12} className="text-cyan-400" />
              优化提示词
            </button>
          </div>
          <div className="relative group">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-800/50 border border-white/10 rounded-2xl p-4 md:p-5 h-36 font-medium text-sm leading-relaxed resize-y min-h-[144px] max-h-[400px] focus:ring-4 focus:ring-primary/20 focus:border-primary/50 outline-none shadow-sm transition-all placeholder:text-slate-600 text-white"
              placeholder="请描述您想要生成的视频画面和动作..."
            />
            <span className="absolute bottom-4 right-5 text-[10px] font-bold text-slate-600 uppercase tracking-widest">{prompt.length} / 500</span>
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">
            视频时长
          </label>
          <div className="flex gap-2 p-1 bg-slate-800 rounded-xl border border-white/5">
            {durationOptions.map((dur) => (
              <button
                key={dur}
                onClick={() => setDuration(dur)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  duration === dur
                    ? "bg-slate-700 text-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Clock size={12} />
                {dur}
              </button>
            ))}
          </div>
        </div>

        {/* Credits Info */}
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">预估消耗</span>
            <span className="text-amber-400 font-black">{hasReference ? "40" : "30"} 积分</span>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full bg-primary text-white py-4 rounded-2xl font-black text-base uppercase tracking-[0.1em] mt-2 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 active:scale-95 active:translate-y-0 transition-all flex items-center justify-center gap-3 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <Film size={20} />
              开始生成视频
            </>
          )}
        </button>
      </section>

      {/* Right Panel - Preview */}
      <section className="flex-1 h-full bg-surface relative flex flex-col p-4 md:p-10 overflow-hidden">
        <div className="flex-1 overflow-y-auto flex flex-col custom-scrollbar">
          {/* Status Timeline */}
          <div className="bg-surface-container-low/50 rounded-[2.5rem] p-8 md:p-12 mb-8 flex items-center justify-center relative min-h-[400px]">
            {status === "idle" && (
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
                  <Film size={36} className="text-on-surface-variant/50" />
                </div>
                <p className="text-on-surface-variant font-medium">输入提示词并点击生成</p>
                <p className="text-on-surface-variant/50 text-sm mt-1">AI 将为您创建短视频内容</p>
              </div>
            )}

            {status === "pending" && (
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4"
                >
                  <Clock size={36} className="text-amber-500" />
                </motion.div>
                <p className="text-lg font-bold text-on-surface">任务已提交</p>
                <p className="text-on-surface-variant text-sm mt-1">正在排队等待处理...</p>
              </div>
            )}

            {status === "generating" && (
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  <Film size={36} className="text-primary" />
                </div>
                <p className="text-lg font-bold text-on-surface">正在生成视频</p>
                <p className="text-on-surface-variant text-sm mt-1">AI 正在创作中，请稍候...</p>
              </div>
            )}

            {status === "done" && (
              <div className="w-full max-w-2xl">
                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900 relative group shadow-2xl">
                  <video
                    className="w-full h-full object-cover"
                    src="https://www.w3schools.com/html/mov_bbb.mp4"
                    controls
                    autoPlay
                  />
                  <div className="absolute inset-x-0 bottom-0 py-8 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="w-12 h-12 rounded-full bg-white/95 text-primary flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Recent Videos */}
          <div className="bg-surface-container-low/50 rounded-[2rem] p-4 md:p-8 mt-auto">
            <div className="flex justify-between items-center px-1 mb-6">
              <h4 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">
                最近生成
              </h4>
              <button
                onClick={() => router.push("/history")}
                className="bg-primary/10 text-primary px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary/20 hover:scale-105 active:scale-95 flex items-center gap-1.5"
              >
                <History size={12} />
                历史记录
              </button>
            </div>
            <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="flex-shrink-0 w-44 md:w-52 rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50">
                  <div className="aspect-video bg-slate-800 flex items-center justify-center">
                    <Play size={24} className="text-slate-600" />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-slate-400 truncate">示例视频 {idx}</p>
                    <p className="text-[10px] text-slate-600">30秒</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
