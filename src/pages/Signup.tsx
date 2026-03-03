import React from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function Signup() {
  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white p-10 rounded-3xl border border-gray-100 shadow-xl shadow-red-50 space-y-10"
      >
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block text-4xl mb-4">🍅</Link>
          <h2 className="text-3xl font-bold text-gray-900">헬로팜에 오신 것을 환영합니다</h2>
          <p className="text-sm text-gray-500">간단한 정보 입력으로 신선한 토마토를 만나보세요</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">이름</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
                <input
                  type="text"
                  placeholder="홍길동"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">연락처</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
                <input
                  type="tel"
                  placeholder="010-0000-0000"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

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
                type="password"
                placeholder="8자 이상 입력해주세요"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h4 className="text-sm font-bold text-gray-900 px-1">약관 동의</h4>
            <div className="space-y-3 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded-full border-gray-300 text-red-500 focus:ring-red-500" />
                <span className="text-sm font-bold text-gray-900">전체 동의하기</span>
              </label>
              <div className="h-px bg-gray-200 my-2"></div>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500 focus:ring-red-500" />
                <span className="text-xs text-gray-500">[필수] 이용약관 동의</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500 focus:ring-red-500" />
                <span className="text-xs text-gray-500">[필수] 개인정보 수집 및 이용 동의</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500 focus:ring-red-500" />
                <span className="text-xs text-gray-500">[선택] 마케팅 정보 수신 동의</span>
              </label>
            </div>
          </div>

          <button className="w-full py-5 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-red-100 flex items-center justify-center gap-2 group">
            가입하기 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          이미 계정이 있으신가요? <Link to="/login" className="text-red-500 font-bold hover:underline">로그인</Link>
        </p>
      </motion.div>
    </div>
  );
}
