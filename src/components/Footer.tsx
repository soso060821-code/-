import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">🍅</span>
              <span className="text-xl font-bold text-red-500">헬로팜</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              신선한 토마토를 산지 직송으로<br />
              가장 빠르게 전해드립니다.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">쇼핑 정보</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/order-tracking" className="hover:text-red-500">주문조회</Link></li>
              <li><Link to="/signup" className="hover:text-red-500">회원가입</Link></li>
              <li><Link to="/login" className="hover:text-red-500">로그인</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">고객센터</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/customer-center" className="hover:text-red-500">자주 묻는 질문</Link></li>
              <li><Link to="/customer-center" className="hover:text-red-500">1:1 문의</Link></li>
              <li className="text-red-500 font-bold">010-8309-3164</li>
              <li className="text-xs text-gray-400">평일 09:00 - 18:00 (주말/공휴일 휴무)</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">회사 정보</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              상호명: 헬로 팜 | 대표: 배경동<br />
              사업자등록번호: 103-90-02161<br />
              통신판매업신고: 제 2025-충남논산-0000호<br />
              주소: 충청남도 논산시 중앙로384번길 31-9, 2층 205호(취암동, 화영오피스텔)
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-xs text-gray-400">
          &copy; 2025 헬로 팜. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
