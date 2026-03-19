"use client"

import { Button } from "@/components/ui/button"
import { Check, ShieldCheck } from "lucide-react"

export function CTASection() {
  return (
    <section id="purchase" className="py-20 md:py-28 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* CTA card */}
          <div className="p-8 md:p-12 rounded-3xl bg-background border border-primary/20 shadow-lg">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                오늘 밤부터 달라지는 수면
              </h2>
              <p className="text-lg text-muted-foreground">
                자연스럽게 잠들고, 깊게 자고, 개운하게 일어나세요
              </p>
            </div>
            
            {/* What's included */}
            <div className="p-6 rounded-2xl bg-muted/50 mb-8">
              <p className="font-medium text-foreground mb-3">굿나잇 슬립과 함께하면</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="size-4 text-primary" />
                  <span>자연 유래 성분으로 부담 없이</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="size-4 text-primary" />
                  <span>수면 전문가의 1:1 상담 지원</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="size-4 text-primary" />
                  <span>30일 만족 보장</span>
                </li>
              </ul>
            </div>

            {/* Trust badge */}
            <div className="flex items-center justify-center gap-2 mb-6 text-muted-foreground">
              <ShieldCheck className="size-5 text-primary" />
              <span className="text-sm">만족하지 않으시면 100% 환불해드립니다</span>
            </div>
            
            {/* CTA Button */}
            <Button 
              size="lg" 
              className="w-full h-16 text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              자세히 알아보기
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
