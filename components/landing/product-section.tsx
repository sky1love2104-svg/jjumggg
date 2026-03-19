"use client"

import { Leaf, Moon, Shield, RefreshCw } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "자연 유래 성분",
    description: "발레리안, 테아닌, 마그네슘 등 검증된 자연 성분으로 구성"
  },
  {
    icon: Moon,
    title: "수면 리듬 정상화",
    description: "멜라토닌 분비를 자연스럽게 유도하여 수면 사이클 회복"
  },
  {
    icon: Shield,
    title: "안전성 검증",
    description: "식약처 인증 건강기능식품, 장기 복용에도 안심"
  },
  {
    icon: RefreshCw,
    title: "꾸준한 개선",
    description: "2-4주 섭취 시 수면의 질 개선 체감 시작"
  }
]

export function ProductSection() {
  return (
    <section id="product" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              갱년기 수면 솔루션
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              편안한 수면을 위한 선택
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              억지로 재우지 않고, 몸이 스스로 편안해지도록 도와주는 자연 수면 솔루션
            </p>
          </div>
          
          {/* Product showcase */}
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
            {/* Product image placeholder */}
            <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center border border-primary/20 overflow-hidden">
              <div className="text-center p-8">
                <div className="size-32 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Moon className="size-16 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground mb-2">굿나잇 슬립</p>
                <p className="text-muted-foreground">갱년기 수면 개선 건강기능식품</p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-8 right-8 size-20 rounded-full bg-primary/5"></div>
              <div className="absolute bottom-12 left-8 size-16 rounded-full bg-accent/10"></div>
            </div>
            
            {/* Features list */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex gap-5 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="size-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Key ingredients */}
          <div className="p-8 rounded-3xl bg-card border border-border/50">
            <h3 className="text-xl font-bold text-foreground text-center mb-8">
              주요 성분 구성
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {["발레리안 추출물", "L-테아닌", "마그네슘", "비타민 B6"].map((ingredient, index) => (
                <div key={index} className="p-4 rounded-xl bg-background">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Leaf className="size-5 text-primary" />
                  </div>
                  <p className="font-medium text-foreground">{ingredient}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
