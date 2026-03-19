"use client"

import { Moon } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Logo and company info */}
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Moon className="size-6 text-primary" />
                <span className="font-bold text-lg text-foreground">굿나잇슬립</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                갱년기 여성을 위한 자연 수면 솔루션.
                <br />
                억지로 재우지 않고, 몸이 스스로 편안해지도록 도와드립니다.
              </p>
            </div>
            
            {/* Links */}
            <div className="flex gap-12">
              <div>
                <p className="font-medium text-foreground mb-3">고객지원</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">자주 묻는 질문</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">배송 안내</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">반품/교환</a></li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-foreground mb-3">회사정보</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">회사소개</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">이용약관</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">개인정보처리방침</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-t border-border pt-8">
            <div className="text-xs text-muted-foreground space-y-2">
              <p>
                <strong>상호명:</strong> (주)굿나잇헬스 | <strong>대표:</strong> 홍길동 | <strong>사업자등록번호:</strong> 123-45-67890
              </p>
              <p>
                <strong>주소:</strong> 서울특별시 강남구 테헤란로 123 | <strong>고객센터:</strong> 1588-0000 (평일 09:00-18:00)
              </p>
              <p>
                <strong>통신판매업신고:</strong> 제2024-서울강남-12345호 | <strong>이메일:</strong> help@goodnightsleep.kr
              </p>
            </div>
            
            <p className="text-xs text-muted-foreground mt-6">
              © 2024 굿나잇헬스. All rights reserved. 본 제품은 질병의 예방 및 치료를 위한 의약품이 아닙니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
