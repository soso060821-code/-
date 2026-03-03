import React, { useState } from "react";
import { MessageSquare, Phone, HelpCircle, ChevronDown, ChevronUp, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const FAQS = [
  {
    q: "배송은 얼마나 걸리나요?",
    a: "수확 당일 발송을 원칙으로 하며, 보통 발송 후 1~2일 이내에 수령하실 수 있습니다. (제주/도서산간 제외)",
  },
  {
    q: "토마토가 터져서 왔어요. 어떻게 해야 하나요?",
    a: "배송 중 파손이 발생한 경우, 수령 즉시 사진을 찍어 고객센터로 연락 주시면 확인 후 즉시 재발송 또는 환불 처리를 도와드립니다.",
  },
  {
    q: "대량 주문이 가능한가요?",
    a: "네, 가능합니다. 고객센터(010-8309-3164) 또는 1:1 문의를 통해 연락 주시면 별도의 견적과 혜택을 안내해 드립니다.",
  },
  {
    q: "보관은 어떻게 해야 하나요?",
    a: "토마토는 냉장 보관보다는 상온(15~25도)에서 보관하시는 것이 맛과 향을 유지하는 데 좋습니다. 완숙된 경우에만 냉장 보관을 권장합니다.",
  },
];

export default function CustomerCenter() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="container mx-auto px-4 py-20 max-w-5xl">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl font-bold text-gray-900">고객센터 🍅</h2>
        <p className="text-gray-500">도움이 필요하신가요? 무엇이든 물어보세요.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all text-center space-y-4 group">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Phone className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">전화 상담</h3>
          <p className="text-sm text-gray-500">010-8309-3164</p>
          <p className="text-xs text-gray-400">평일 09:00 - 18:00</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all text-center space-y-4 group">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <MessageSquare className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">1:1 문의</h3>
          <p className="text-sm text-gray-500">게시판을 통해 문의주세요</p>
          <button className="px-6 py-2 bg-red-500 text-white text-xs font-bold rounded-full">문의하기</button>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-50 transition-all text-center space-y-4 group">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">자주 묻는 질문</h3>
          <p className="text-sm text-gray-500">빠른 해결을 원하신다면</p>
          <p className="text-xs text-gray-400">FAQ를 확인해보세요</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-900">자주 묻는 질문 (FAQ)</h3>
          <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="검색어를 입력하세요"
              className="pl-10 pr-4 py-2 bg-gray-50 border border-transparent rounded-full text-sm focus:bg-white focus:border-red-500 focus:outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-gray-900">{faq.q}</span>
                {openFaq === i ? <ChevronUp className="w-5 h-5 text-red-500" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-gray-50/30">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
