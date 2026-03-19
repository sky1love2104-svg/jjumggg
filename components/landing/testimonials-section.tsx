"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "김**",
    age: "52세 여성",
    rating: 5,
    text: "갱년기 시작하면서 잠을 통 못잤는데, 이제는 밤새 푹 자요. 정말 오랜만에 아침이 기다려져요."
  },
  {
    name: "이**",
    age: "48세 여성",
    rating: 5,
    text: "새벽 3시에 꼭 깼는데 요즘은 안 깨요. 남편도 제가 덜 예민해졌다고 좋아해요."
  },
  {
    name: "박**",
    age: "55세 여성",
    rating: 5,
    text: "자연 성분이라 안심하고 먹어요. 약이랑 달리 다음 날 머리가 안 무겁고 개운해요."
  },
  {
    name: "정**",
    age: "50세 여성",
    rating: 5,
    text: "병원 약 먹다가 바꿨는데 훨씬 나아요. 잠드는 시간이 확 줄었어요."
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              먼저 경험한 분들의 변화
            </h2>
            <p className="text-muted-foreground text-lg">
              실제 고객분들의 생생한 후기입니다
            </p>
          </div>
          
          {/* Testimonials grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="relative p-8 rounded-3xl bg-card border border-border/50"
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="size-12 text-primary" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* Review text */}
                <p className="text-foreground leading-relaxed mb-6 text-lg">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                {/* Author info */}
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.age}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 p-8 rounded-3xl bg-primary/5 border border-primary/20">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">94%</p>
              <p className="text-muted-foreground text-sm mt-1">수면 개선 체감</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">89%</p>
              <p className="text-muted-foreground text-sm mt-1">재구매 의향</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">4.8</p>
              <p className="text-muted-foreground text-sm mt-1">평균 만족도</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
