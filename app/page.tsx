import { HeroSection } from "@/components/landing/hero-section"
import { EmpathySection } from "@/components/landing/empathy-section"
import { ProblemSection } from "@/components/landing/problem-section"
import { SolutionSection } from "@/components/landing/solution-section"
import { ProductSection } from "@/components/landing/product-section"
import { BeforeAfterSection } from "@/components/landing/before-after-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { TrustSection } from "@/components/landing/trust-section"
import { CTASection } from "@/components/landing/cta-section"
import { FAQSection } from "@/components/landing/faq-section"
import { ClosingSection } from "@/components/landing/closing-section"
import { Footer } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* 1. 히어로 섹션 - 메인 카피와 CTA */}
      <HeroSection />
      
      {/* 2. 공감 섹션 - 증상 체크리스트 */}
      <EmpathySection />
      
      {/* 3. 문제 원인 설명 - 왜 잠이 어려워지는지 */}
      <ProblemSection />
      
      {/* 4. 해결책 제시 - 자연스러운 수면 유도 */}
      <SolutionSection />
      
      {/* 5. 제품 소개 - 성분과 효능 */}
      <ProductSection />
      
      {/* 6. 효과 강조 - Before/After */}
      <BeforeAfterSection />
      
      {/* 7. 실제 후기 - 고객 testimonials */}
      <TestimonialsSection />
      
      {/* 8. 신뢰 요소 - 인증과 안전성 */}
      <TrustSection />
      
      {/* 9. 구매 유도 - 가격과 혜택 */}
      <CTASection />
      
      {/* 10. FAQ - 자주 묻는 질문 */}
      <FAQSection />
      
      {/* 11. 마지막 클로징 - 최종 CTA */}
      <ClosingSection />
      
      {/* 푸터 */}
      <Footer />
    </main>
  )
}
