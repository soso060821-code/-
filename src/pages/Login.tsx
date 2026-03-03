import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-10 rounded-3xl border border-gray-100 shadow-xl shadow-red-50 space-y-8"
      >
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block text-4xl mb-4">🍅</Link>
          <h2 className="text-3xl font-bold text-gray-900">반가워요! 헬로팜입니다</h2>
          <p className="text-sm text-gray-500">신선한 토마토를 만나보세요</p>
        </div>

        <form className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">이메일</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
              <input
                type="email"
                placeholder="example@hellofarm.com"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">비밀번호</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500 focus:ring-red-500" />
              <span className="text-gray-500 group-hover:text-gray-700 transition-colors">로그인 유지</span>
            </label>
            <Link to="/" className="text-red-500 font-bold hover:underline">비밀번호 찾기</Link>
          </div>

          <button className="w-full py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-red-100 flex items-center justify-center gap-2 group">
            로그인 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400">또는</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all">
              <img src="https://picsum.photos/seed/kakao/20/20" className="rounded-full" alt="Kakao" />
              <span className="text-sm font-medium">카카오</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all">
              <img src="https://picsum.photos/seed/naver/20/20" className="rounded-full" alt="Naver" />
              <span className="text-sm font-medium">네이버</span>
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          계정이 없으신가요? <Link to="/signup" className="text-red-500 font-bold hover:underline">회원가입</Link>
        </p>
      </motion.div>
    </div>
  );
}
