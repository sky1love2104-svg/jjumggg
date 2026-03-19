"use client"

import { Check } from "lucide-react"

const symptoms = [
  {
    title: "자다가 2~3번 깨는 수면",
    description: "새벽에 갑자기 깨서 다시 잠들기 어렵다"
  },
  {
    title: "누워도 잠이 안 옴",
    description: "피곤한데도 눈이 말똥말똥"
  },
  {
    title: "이유 없이 예민해짐",
    description: "작은 일에도 쉽게 짜증이 난다"
  },
  {
    title: "아침에 더 피곤함",
    description: "자고 일어나도 개운하지 않다"
  }
]

export function EmpathySection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              혹시 이런 증상 있으세요?
            </h2>
            <p className="text-muted-foreground text-lg">
              많은 분들이 비슷한 어려움을 겪고 계십니다
            </p>
          </div>
          
          {/* Symptom cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {symptoms.map((symptom, index) => (
              <div 
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-colors duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="size-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-1">
                    {symptom.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {symptom.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Emphasis message */}
          <div className="text-center p-8 rounded-2xl bg-primary/5 border border-primary/20">
            <p className="text-xl md:text-2xl font-semibold text-foreground">
              &ldquo;이건 의지가 아니라, <span className="text-primary">몸의 문제</span>입니다&rdquo;
            </p>
            <p className="text-muted-foreground mt-3">
              갱년기에 나타나는 자연스러운 신체 변화입니다. 자책하지 마세요.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
