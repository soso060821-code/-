import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-2" : "bg-white py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-3xl">🍅</span>
          <h1 className="text-2xl font-bold text-red-500 tracking-tight group-hover:scale-105 transition-transform">
            헬로팜
          </h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-red-500 transition-colors">홈</Link>
          <Link to="/order-tracking" className="hover:text-red-500 transition-colors">주문조회</Link>
          <Link to="/customer-center" className="hover:text-red-500 transition-colors">고객센터</Link>
          <Link to="/admin" className="hover:text-red-500 transition-colors">관리자</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          <Link to="/login" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <User className="w-5 h-5 text-gray-600" />
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-gray-600" />
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              0
            </span>
          </button>
          <button 
            className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col p-4 gap-4 text-sm font-medium">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>홈</Link>
            <Link to="/order-tracking" onClick={() => setIsMobileMenuOpen(false)}>주문조회</Link>
            <Link to="/customer-center" onClick={() => setIsMobileMenuOpen(false)}>고객센터</Link>
            <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>관리자</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
