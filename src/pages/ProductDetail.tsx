import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Share2, Truck, ShieldCheck, Clock, Minus, Plus } from "lucide-react";
import { Product } from "../types";
import { formatPrice, cn } from "../lib/utils";
import { motion } from "motion/react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mx-auto px-4 py-20 text-center">로딩 중... 🍅</div>;
  if (!product) return <div className="container mx-auto px-4 py-20 text-center">상품을 찾을 수 없습니다.</div>;

  const totalPrice = product.price * quantity;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Images */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[
              "photo-1546473427-e1e66662f647",
              "photo-1561131245-c9e2c0be32f8",
              "photo-1524593169159-d237cddf2927",
              "photo-1518977822534-7049a61ee0c2"
            ].map((id, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden border border-gray-100 cursor-pointer hover:border-red-500 transition-colors">
                <img
                  src={`https://images.unsplash.com/${id}?w=400&q=80`}
                  alt={`Thumbnail ${i}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-red-50 text-red-500 text-xs font-bold rounded-full">
                {product.category}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded-full">
                국내배송
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-lg text-gray-500">{product.summary}</p>
            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-bold text-red-500">{formatPrice(product.price)}</span>
              <span className="text-lg text-gray-400 line-through">{formatPrice(product.price * 1.2)}</span>
            </div>
          </div>

          <div className="border-y border-gray-100 py-6 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">배송방법</span>
              <span className="font-medium">{product.shipping_method}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">배송비</span>
              <span className="font-medium">{product.shipping_fee === 0 ? "무료배송" : formatPrice(product.shipping_fee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">원산지</span>
              <span className="font-medium">국내산 (충남 논산)</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl">
              <span className="font-bold text-gray-900">수량 선택</span>
              <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl px-3 py-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-2xl font-bold">
              <span>총 상품 금액</span>
              <span className="text-red-500">{formatPrice(totalPrice)}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="py-4 bg-white border-2 border-red-500 text-red-500 font-bold rounded-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" /> 장바구니
              </button>
              <button className="py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2">
                바로 구매하기
              </button>
            </div>
            
            <button className="w-full py-3 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-2">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=40" className="rounded-sm w-5 h-5" alt="NPay" /> N Pay 구매
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="flex flex-col items-center gap-2 text-center">
              <Truck className="w-6 h-6 text-gray-400" />
              <span className="text-[10px] text-gray-500">무료배송 혜택</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <ShieldCheck className="w-6 h-6 text-gray-400" />
              <span className="text-[10px] text-gray-500">안심 결제 시스템</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Clock className="w-6 h-6 text-gray-400" />
              <span className="text-[10px] text-gray-500">빠른 고객 응대</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-24">
        <div className="flex border-b border-gray-100">
          {["description", "reviews", "qna", "shipping"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-8 py-4 font-bold text-sm transition-all relative",
                activeTab === tab ? "text-red-500" : "text-gray-400 hover:text-gray-600"
              )}
            >
              {tab === "description" && "상세정보"}
              {tab === "reviews" && "구매후기 (12)"}
              {tab === "qna" && "Q&A (3)"}
              {tab === "shipping" && "배송/교환/반품"}
              {activeTab === tab && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-red-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
        <div className="py-12 min-h-[400px]">
          {activeTab === "description" && (
            <div className="space-y-12 max-w-4xl mx-auto">
              <div className="text-center space-y-6">
                <h3 className="text-3xl font-bold">신선함이 살아있는 헬로팜 토마토 🍅</h3>
                <p className="text-gray-600 leading-relaxed">
                  헬로팜은 가장 좋은 품질의 토마토를 선별하여 고객님께 전달합니다.<br />
                  자연의 맛 그대로, 건강한 식탁을 만들어보세요.
                </p>
              </div>
              <img src="https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=1200&q=80" className="rounded-3xl shadow-xl w-full" alt="Detail" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-red-50 p-8 rounded-3xl space-y-4">
                  <h4 className="text-xl font-bold text-red-500">01. 당도 보장</h4>
                  <p className="text-sm text-gray-600">엄격한 당도 체크를 통해 선별된 토마토만을 발송합니다.</p>
                </div>
                <div className="bg-red-50 p-8 rounded-3xl space-y-4">
                  <h4 className="text-xl font-bold text-red-500">02. 산지 직송</h4>
                  <p className="text-sm text-gray-600">중간 유통 단계 없이 산지에서 바로 고객님께 배송됩니다.</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === "reviews" && <div className="text-center text-gray-400 py-20">구매후기가 준비 중입니다.</div>}
          {activeTab === "qna" && <div className="text-center text-gray-400 py-20">문의사항이 없습니다.</div>}
          {activeTab === "shipping" && <div className="text-center text-gray-400 py-20">배송 및 반품 안내 정보입니다.</div>}
        </div>
      </div>
    </div>
  );
}
