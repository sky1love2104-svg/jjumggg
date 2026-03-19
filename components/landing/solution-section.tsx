"use client"

import { X, Check, Sparkles } from "lucide-react"

export function SolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              이제는 &apos;자연스럽게&apos; 잠들어야 합니다
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              억지로 재우는 것이 아닌, 몸이 스스로 잠들 수 있도록 도와주는 방법
            </p>
          </div>
          
          {/* Comparison */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Wrong approach */}
            <div className="p-8 rounded-3xl bg-red-50 border border-red-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-10 rounded-full bg-red-100 flex items-center justify-center">
                  <X className="size-5 text-red-500" />
                </div>
                <h3 className="font-bold text-xl text-red-700">억지 수면</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-red-700/80">
                  <X className="size-5 mt-0.5 text-red-400 flex-shrink-0" />
                  <span>강제로 수면을 유도하는 약물</span>
                </li>
                <li className="flex items-start gap-3 text-red-700/80">
                  <X className="size-5 mt-0.5 text-red-400 flex-shrink-0" />
                  <span>의존성과 부작용 우려</span>
                </li>
                <li className="flex items-start gap-3 text-red-700/80">
                  <X className="size-5 mt-0.5 text-red-400 flex-shrink-0" />
                  <span>근본 원인 해결 안됨</span>
                </li>
              </ul>
            </div>
            
            {/* Right approach */}
            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="size-5 text-primary" />
                </div>
                <h3 className="font-bold text-xl text-primary">자연 유도</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-foreground/80">
                  <Check className="size-5 mt-0.5 text-primary flex-shrink-0" />
                  <span>자연 성분으로 수면 리듬 회복</span>
                </li>
                <li className="flex items-start gap-3 text-foreground/80">
                  <Check className="size-5 mt-0.5 text-primary flex-shrink-0" />
                  <span>부작용 없이 꾸준히 섭취 가능</span>
                </li>
                <li className="flex items-start gap-3 text-foreground/80">
                  <Check className="size-5 mt-0.5 text-primary flex-shrink-0" />
                  <span>갱년기 증상까지 함께 케어</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Transition message */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">
              <Sparkles className="size-5" />
              <span>그래서 준비했습니다</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
