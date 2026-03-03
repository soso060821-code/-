import React, { useState } from "react";
import { Search, Package, Truck, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function OrderTracking() {
  const [orderNumber, setOrderNumber] = useState("");
  const [isSearched, setIsSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber) setIsSearched(true);
  };

  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl font-bold text-gray-900">주문 조회 📦</h2>
        <p className="text-gray-500">주문하신 상품의 배송 현황을 확인하실 수 있습니다.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-red-50 space-y-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
            <input
              type="text"
              placeholder="주문번호를 입력해주세요"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-red-500 focus:outline-none transition-all"
            />
          </div>
          <button className="px-10 py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-red-100 whitespace-nowrap">
            조회하기
          </button>
        </form>

        {!isSearched ? (
          <div className="bg-red-50 p-6 rounded-2xl flex gap-4 items-start">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-red-500">안내사항</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                비회원 주문의 경우 주문번호를 입력하여 조회가 가능합니다.<br />
                회원 주문은 로그인 후 마이페이지에서 상세 내역을 확인하실 수 있습니다.
              </p>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 pt-8 border-t"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">주문번호</span>
                <h3 className="text-xl font-bold text-gray-900">{orderNumber}</h3>
              </div>
              <span className="px-4 py-2 bg-red-500 text-white text-sm font-bold rounded-full">배송 중</span>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[
                { label: "주문완료", icon: CheckCircle2, active: true },
                { label: "상품준비중", icon: Package, active: true },
                { label: "배송중", icon: Truck, active: true },
                { label: "배송완료", icon: CheckCircle2, active: false },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    step.active ? "bg-red-500 text-white shadow-lg shadow-red-100" : "bg-gray-100 text-gray-400"
                  )}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className={cn("text-xs font-bold", step.active ? "text-gray-900" : "text-gray-400")}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">배송지</span>
                <span className="font-bold">충청남도 논산시 중앙로384번길 31-9, 2층 205호(취암동, 화영오피스텔)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">택배사</span>
                <span className="font-bold">CJ대한통운 (운송장번호: 1234567890)</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
