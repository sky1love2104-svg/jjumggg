"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Moon, Stars } from "lucide-react"

export function HeroSection() {
  const scrollToProduct = () => {
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 opacity-20">
          <Moon className="size-24 text-primary" />
        </div>
        <div className="absolute top-40 right-20 opacity-10">
          <Stars className="size-32 text-accent" />
        </div>
        <div className="absolute bottom-20 left-1/4 opacity-15">
          <Stars className="size-16 text-primary" />
        </div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Moon className="size-4" />
            <span>갱년기 수면 전문 솔루션</span>
          </div>
          
          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            요즘… 밤마다 깨시나요?
          </h1>
          
          {/* Hero Image */}
          <div className="relative w-full max-w-lg mx-auto h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-y1oxF5saBJUBOMkp8FTXoXA28cq3sn.png"
              alt="상쾌하게 기지개를 켜며 일어나는 여성"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            갱년기로 무너진 수면, 이제는 억지로 참지 마세요.
            <br className="hidden md:block" />
            자연스럽게 잠들고, 깊게 자고, 아침이 편안해지는 변화를 경험하세요.
          </p>
          
          {/* CTA Button */}
          <div className="pt-6">
            <Button 
              onClick={scrollToProduct}
              size="lg" 
              className="h-14 px-10 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              지금 편안한 수면 시작하기
            </Button>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500"></span>
              <span>100% 자연 성분</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500"></span>
              <span>부작용 걱정 없음</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500"></span>
              <span>30일 만족 보장</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
