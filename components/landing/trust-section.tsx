"use client"

import { Shield, Leaf, Award, Factory } from "lucide-react"

const trustItems = [
  {
    icon: Award,
    title: "식약처 인증",
    description: "건강기능식품 인증 완료"
  },
  {
    icon: Leaf,
    title: "100% 자연 원료",
    description: "검증된 천연 성분만 사용"
  },
  {
    icon: Shield,
    title: "부작용 제로",
    description: "의존성 없이 안전하게 섭취"
  },
  {
    icon: Factory,
    title: "GMP 시설 생산",
    description: "철저한 품질 관리 시스템"
  }
]

export function TrustSection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              믿고 드실 수 있습니다
            </h2>
            <p className="text-muted-foreground text-lg">
              안전과 품질을 최우선으로 생각합니다
            </p>
          </div>
          
          {/* Trust indicators grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map((item, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl bg-background border border-border/50"
              >
                <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="size-8 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          
          {/* Additional trust message */}
          <div className="mt-12 p-8 rounded-3xl bg-background border border-border text-center">
            <p className="text-muted-foreground leading-relaxed">
              저희 제품은 <span className="text-foreground font-semibold">국내 GMP 인증 시설</span>에서 엄격한 품질 관리 하에 생산됩니다.
              <br className="hidden md:block" />
              모든 원료는 원산지 확인 및 안전성 검사를 거쳐 사용되며, 제품 출시 전 <span className="text-foreground font-semibold">인체적용시험</span>을 완료했습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
