import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ShoppingCart, Heart, ArrowRight } from "lucide-react";
import { Product } from "../types";
import { formatPrice } from "../lib/utils";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-red-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12 z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              신선한 산지 직송 🍅
            </span>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              가장 달콤한<br />
              <span className="text-red-500">토마토</span>를 만나보세요
            </h2>
            <p className="text-lg text-gray-600 max-w-md leading-relaxed">
              헬로팜은 정성을 다해 키운 신선한 토마토만을 엄선하여<br />
              고객님의 식탁까지 안전하게 배송해드립니다.
            </p>
            <div className="flex gap-4">
              <Link
                to="/customer-center"
                className="px-8 py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all hover:scale-105 flex items-center gap-2"
              >
                지금 쇼핑하기 <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/order-tracking"
                className="px-8 py-4 bg-white text-red-500 border-2 border-red-500 font-bold rounded-xl hover:bg-red-50 transition-all"
              >
                주문조회
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden md:block"
          >
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-red-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <img
              src="https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?q=80&w=1200&auto=format&fit=crop"
              alt="Fresh Tomatoes"
              className="relative z-10 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-gray-900">추천 상품 🍅</h3>
            <p className="text-gray-500">헬로팜이 자신있게 추천하는 신선한 토마토</p>
          </div>
          <Link to="/" className="text-red-500 font-bold hover:underline flex items-center gap-1">
            전체보기 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse space-y-4">
                <div className="bg-gray-200 aspect-square rounded-2xl"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-red-500 hover:text-white transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-red-500 hover:text-white transition-colors">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </Link>
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-red-500 uppercase tracking-tighter">
                      {product.category}
                    </span>
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <h4 className="font-bold text-gray-900 group-hover:text-red-500 transition-colors line-clamp-1">
                      {product.name}
                    </h4>
                  </Link>
                  <p className="text-sm text-gray-500 line-clamp-1">{product.summary}</p>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                    <span className="text-xs text-gray-400">무료배송</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mx-auto text-3xl">
              🚚
            </div>
            <h4 className="text-xl font-bold">산지 직송</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              수확 후 24시간 이내에 발송하여<br />
              가장 신선한 상태로 전해드립니다.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mx-auto text-3xl">
              🌿
            </div>
            <h4 className="text-xl font-bold">친환경 재배</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              농약 사용을 최소화하고 자연의<br />
              힘으로 건강하게 키웠습니다.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mx-auto text-3xl">
              📦
            </div>
            <h4 className="text-xl font-bold">안전 포장</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              토마토가 상하지 않도록 특수 제작된<br />
              완충 포장재로 꼼꼼히 포장합니다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
