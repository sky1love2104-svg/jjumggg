"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "얼마나 먹어야 효과가 있나요?",
    answer: "개인차가 있지만, 대부분의 분들이 2-4주 섭취 후 수면의 질 개선을 체감하십니다. 최소 1개월 이상 꾸준히 섭취하시면 수면 리듬이 안정화되어 더 좋은 효과를 보실 수 있습니다."
  },
  {
    question: "부작용은 없나요?",
    answer: "100% 자연 유래 성분으로 구성되어 있어 부작용 걱정이 없습니다. 다만, 기저질환이 있거나 다른 약물을 복용 중이신 분은 의사와 상담 후 섭취하시는 것을 권장드립니다."
  },
  {
    question: "언제 먹는 게 가장 좋나요?",
    answer: "취침 30분-1시간 전에 물과 함께 2정을 섭취하시는 것이 가장 효과적입니다. 매일 같은 시간에 드시면 수면 리듬 형성에 더 도움이 됩니다."
  },
  {
    question: "수면제와 함께 먹어도 되나요?",
    answer: "현재 수면제를 복용 중이시라면, 반드시 담당 의사와 상담 후 결정해 주세요. 수면제에서 자연스럽게 전환하고 싶으신 분들도 의료 전문가의 조언을 받으시는 것이 좋습니다."
  },
  {
    question: "효과가 없으면 환불되나요?",
    answer: "네, 30일 만족 보장 제도를 운영하고 있습니다. 제품 수령 후 30일 이내에 효과를 못 느끼셨다면 전액 환불해 드립니다. 고객센터로 연락해 주세요."
  },
  {
    question: "갱년기가 아니어도 효과가 있나요?",
    answer: "네, 갱년기 여성에게 특히 효과적이지만, 스트레스성 불면이나 수면의 질 개선이 필요한 분들에게도 도움이 됩니다. 자연 성분으로 수면 리듬을 개선하는 원리입니다."
  }
]

export function FAQSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              자주 묻는 질문
            </h2>
            <p className="text-muted-foreground text-lg">
              궁금하신 점이 있으시면 언제든 문의해 주세요
            </p>
          </div>
          
          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="px-6 rounded-2xl bg-card border border-border/50 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left text-lg font-medium py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          {/* Additional help */}
          <div className="text-center mt-12 p-6 rounded-2xl bg-muted/50">
            <p className="text-muted-foreground">
              다른 궁금한 점이 있으신가요?
            </p>
            <p className="text-foreground font-medium mt-2">
              카카오톡 상담: <span className="text-primary">@굿나잇슬립</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
