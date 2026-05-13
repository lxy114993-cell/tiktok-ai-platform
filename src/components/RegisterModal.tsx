"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Eye, EyeOff, Sparkles, Loader2, Check, Mail, Key } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api";

export function RegisterModal() {
  const {
    showAuthModal, setShowAuthModal,
    authStep, setAuthStep,
    authEmail, setAuthEmail,
    isLoading, setLoading,
    error, setError,
    resetAuth, setUser,
  } = useAuthStore();

  const [code, setCode] = useState("");

  const handleSendCode = async () => {
    if (!authEmail || !/\S+@\S+\.\S+/.test(authEmail)) {
      setError("请输入有效的邮箱地址");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await authApi.sendCode(authEmail);
      setAuthStep("code");
    } catch (err) {
      setError(err instanceof Error ? err.message : "发送验证码失败");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!code || code.length < 4) {
      setError("请输入验证码");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.verify(authEmail, code);
      setUser(data.user, data.token);
      setTimeout(() => {
        setShowAuthModal(false);
        resetAuth();
        setCode("");
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "验证失败");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setShowAuthModal(false);
    resetAuth();
    setCode("");
  };

  return (
    <AnimatePresence>
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-[420px] bg-[#f5f5f5] rounded-[2rem] p-8 pb-10 shadow-2xl relative z-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-orange-400/10 blur-3xl rounded-full -mr-20 -mt-20" />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-slate-400 hover:text-slate-600 transition-all z-20"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#ff6c37]/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-[#ff6c37]" />
              </div>
              <h2 className="text-[28px] font-bold text-slate-800 mb-2">
                {authStep === "email" ? "欢迎加入" : "输入验证码"}
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                {authStep === "email"
                  ? "加入 AI 创意工坊，开启您的出海生图之旅"
                  : `验证码已发送至 ${authEmail}`}
              </p>
            </div>

            {authStep === "email" && (
              <div className="space-y-5 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">邮箱地址</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      className="w-full bg-[#ebebeb] border-none rounded-2xl py-4 pl-11 pr-5 text-slate-800 placeholder:text-slate-400 font-medium outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                      placeholder="请输入您的邮箱地址"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSendCode()}
                    />
                  </div>
                </div>

                {error && <p className="text-xs text-red-500 px-1">{error}</p>}

                <button
                  onClick={handleSendCode}
                  disabled={isLoading}
                  className="w-full bg-[#ff6c37] text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Key className="w-5 h-5" />
                  )}
                  {isLoading ? "发送中..." : "发送验证码"}
                </button>
              </div>
            )}

            {authStep === "code" && (
              <div className="space-y-5 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">验证码</label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      required
                      className="flex-1 bg-[#ebebeb] border-none rounded-2xl py-4 px-5 text-slate-800 placeholder:text-slate-400 font-medium outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                      placeholder="请输入验证码"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && !isLoading && handleVerify()}
                    />
                    <button
                      type="button"
                      onClick={handleSendCode}
                      disabled={isLoading}
                      className="bg-[#ebebeb] text-[#c0734e] px-4 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-colors whitespace-nowrap"
                    >
                      重新发送
                    </button>
                  </div>
                </div>

                {error && <p className="text-xs text-red-500 px-1">{error}</p>}

                <button
                  onClick={handleVerify}
                  disabled={isLoading}
                  className="w-full bg-[#ff6c37] text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Check className="w-5 h-5" />
                  )}
                  {isLoading ? "验证中..." : "确认登录"}
                </button>

                <button
                  onClick={() => { setAuthStep("email"); setError(null); }}
                  className="w-full text-center text-sm text-slate-400 font-medium hover:text-[#c0734e] transition-colors"
                >
                  换个邮箱
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
