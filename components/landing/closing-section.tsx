"use client"

import { Button } from "@/components/ui/button"
import { Moon } from "lucide-react"

export function ClosingSection() {
  const scrollToPurchase = () => {
    document.getElementById("purchase")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-20 md:py-28 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="size-20 rounded-full bg-background/10 flex items-center justify-center mx-auto mb-8">
            <Moon className="size-10 text-background" />
          </div>
          
          {/* Closing message */}
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            오늘 밤도 참고 주무실 건가요?
          </h2>
          
          <p className="text-xl text-background/80 mb-10 leading-relaxed">
            더 이상 뒤척이는 밤을 보내지 마세요.
            <br />
            편안하게 잠들고, 깊이 자고, 개운하게 일어나는 아침을 경험해 보세요.
          </p>
          
          {/* Final CTA */}
          <Button 
            onClick={scrollToPurchase}
            size="lg" 
            variant="secondary"
            className="h-16 px-12 text-lg font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-background text-foreground hover:bg-background/90"
          >
            지금 시작하기
          </Button>
          
          {/* Reassurance */}
          <p className="text-sm text-background/60 mt-6">
            30일 만족 보장 · 언제든 취소 가능
          </p>
        </div>
      </div>
    </section>
  )
}
