import React, { useState, useEffect } from "react";
import { LayoutDashboard, Package, FileText, Settings as SettingsIcon, Plus, Trash2, Edit } from "lucide-react";
import { Product, Post, Settings } from "../types";
import { formatPrice, cn } from "../lib/utils";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<Settings>({});
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      Promise.all([
        fetch("/api/products").then((res) => res.json()),
        fetch("/api/posts").then((res) => res.json()),
        fetch("/api/settings").then((res) => res.json()),
      ]).then(([productsData, postsData, settingsData]) => {
        setProducts(productsData);
        setPosts(postsData);
        setSettings(settingsData);
        setLoading(false);
      });
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "2797") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("비밀번호가 일치하지 않습니다.");
    }
  };

  const handleUpdateSetting = async (key: string, value: string) => {
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 space-y-6 border border-gray-100">
          <div className="text-center space-y-2">
            <span className="text-4xl">🔒</span>
            <h2 className="text-2xl font-bold text-gray-900">관리자 인증</h2>
            <p className="text-sm text-gray-500">관리자 페이지 접속을 위해 비밀번호를 입력해주세요.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <input
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                autoFocus
              />
              {error && <p className="text-xs text-red-500 font-medium ml-1">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-red-100"
            >
              인증하기
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) return <div className="p-20 text-center">관리자 페이지 로딩 중... 🍅</div>;

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6 space-y-8">
        <div className="flex items-center gap-2 px-2">
          <span className="text-2xl">🍅</span>
          <h2 className="font-bold text-gray-900">관리자 센터</h2>
        </div>
        <nav className="space-y-1">
          {[
            { id: "products", label: "상품 관리", icon: Package },
            { id: "posts", label: "게시글 관리", icon: FileText },
            { id: "settings", label: "사이트 설정", icon: SettingsIcon },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                activeTab === item.id
                  ? "bg-red-50 text-red-500"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900">
              {activeTab === "products" && "상품 관리"}
              {activeTab === "posts" && "게시글 관리"}
              {activeTab === "settings" && "사이트 설정"}
            </h3>
            {activeTab !== "settings" && (
              <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-all">
                <Plus className="w-4 h-4" /> 추가하기
              </button>
            )}
          </div>

          {activeTab === "products" && (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">상품 정보</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">가격</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">재고</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">카테고리</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img src={product.image_url} className="w-12 h-12 rounded-lg object-cover" alt="" />
                          <div>
                            <div className="font-bold text-gray-900">{product.name}</div>
                            <div className="text-xs text-gray-400">{product.summary}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium">{formatPrice(product.price)}</td>
                      <td className="px-6 py-4">{product.stock}개</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-full">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                            <Edit className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "posts" && (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              {posts.length === 0 ? (
                <div className="text-center py-20 text-gray-400">등록된 게시글이 없습니다.</div>
              ) : (
                <div className="space-y-4">
                  {posts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between p-4 border rounded-2xl hover:border-red-500 transition-colors">
                      <div>
                        <h4 className="font-bold">{post.title}</h4>
                        <p className="text-xs text-gray-400">{post.author} | {post.created_at}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg"><Edit className="w-4 h-4" /></button>
                        <button className="p-2 hover:bg-red-50 rounded-lg text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">사이트 이름</label>
                  <input
                    type="text"
                    value={settings.site_name || "헬로팜"}
                    onChange={(e) => handleUpdateSetting("site_name", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">포인트 컬러</label>
                  <div className="flex gap-4">
                    <input
                      type="color"
                      value={settings.point_color || "#EF4444"}
                      onChange={(e) => handleUpdateSetting("point_color", e.target.value)}
                      className="h-12 w-20 rounded-xl cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.point_color || "#EF4444"}
                      readOnly
                      className="flex-grow px-4 py-3 rounded-xl border border-gray-200 bg-gray-50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">대표 폰트</label>
                  <select
                    value={settings.font_family || "sans"}
                    onChange={(e) => handleUpdateSetting("font_family", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  >
                    <option value="sans">기본 고딕 (Noto Sans KR)</option>
                    <option value="serif">명조체 (Noto Serif KR)</option>
                    <option value="mono">고정폭 (JetBrains Mono)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">SEO 설명</label>
                  <textarea
                    value={settings.seo_description || "신선한 토마토 산지 직송 헬로팜"}
                    onChange={(e) => handleUpdateSetting("seo_description", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all h-32"
                  />
                </div>
              </div>
              <div className="pt-8 border-t">
                <button className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all">
                  설정 저장하기
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
