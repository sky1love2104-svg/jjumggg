"use client"

import { ArrowRight } from "lucide-react"

const beforeItems = [
  { text: "자다가 여러 번 깸", emoji: "😴" },
  { text: "누워도 잠이 안 옴", emoji: "😩" },
  { text: "새벽 각성으로 피로", emoji: "😫" }
]

const afterItems = [
  { text: "빠르게 잠듦", emoji: "😌" },
  { text: "깊은 수면 유지", emoji: "😊" },
  { text: "개운한 아침", emoji: "✨" }
]

export function BeforeAfterSection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              이런 변화를 경험하게 됩니다
            </h2>
            <p className="text-muted-foreground text-lg">
              꾸준한 섭취로 달라지는 수면의 질
            </p>
          </div>
          
          {/* Before / After comparison */}
          <div className="grid md:grid-cols-[1fr,auto,1fr] gap-6 md:gap-4 items-center">
            {/* Before */}
            <div className="p-8 rounded-3xl bg-background border border-border">
              <h3 className="text-center font-bold text-lg text-muted-foreground mb-6">
                BEFORE
              </h3>
              <div className="space-y-4">
                {beforeItems.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Arrow */}
            <div className="flex justify-center">
              <div className="size-14 rounded-full bg-primary flex items-center justify-center rotate-90 md:rotate-0">
                <ArrowRight className="size-7 text-primary-foreground" />
              </div>
            </div>
            
            {/* After */}
            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
              <h3 className="text-center font-bold text-lg text-primary mb-6">
                AFTER
              </h3>
              <div className="space-y-4">
                {afterItems.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-background"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Timeline indicator */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground">
              평균 <span className="font-bold text-foreground">2-4주</span> 후 변화 체감 시작
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
