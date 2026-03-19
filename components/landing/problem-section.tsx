"use client"

import { Activity, Brain, Clock } from "lucide-react"

const causes = [
  {
    icon: Activity,
    title: "호르몬 변화",
    description: "에스트로겐 감소로 인한 신체 리듬 불균형이 수면에 영향을 줍니다."
  },
  {
    icon: Clock,
    title: "수면 리듬 붕괴",
    description: "멜라토닌 분비 감소로 잠드는 시간과 깊은 수면 유지가 어려워집니다."
  },
  {
    icon: Brain,
    title: "신경 과민 상태 지속",
    description: "자율신경계 불안정으로 작은 자극에도 쉽게 각성하게 됩니다."
  }
]

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              왜 잠이 점점 어려워질까요?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              갱년기에 수면 문제가 생기는 건 자연스러운 현상입니다
            </p>
          </div>
          
          {/* Causes infographic */}
          <div className="grid md:grid-cols-3 gap-8">
            {causes.map((cause, index) => (
              <div 
                key={index}
                className="relative text-center p-8 rounded-3xl bg-card border border-border/50"
              >
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 size-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <cause.icon className="size-8 text-primary" />
                </div>
                
                {/* Content */}
                <h3 className="font-bold text-xl text-foreground mb-3">
                  {cause.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {cause.description}
                </p>
              </div>
            ))}
          </div>
          
          {/* Connection line for desktop */}
          <div className="hidden md:flex justify-center mt-12">
            <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-muted text-muted-foreground text-sm">
              <span>이 모든 변화가</span>
              <span className="font-semibold text-foreground">수면의 질 저하</span>
              <span>로 이어집니다</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
