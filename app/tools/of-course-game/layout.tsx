import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "당연하지 게임 질문 50개 - 친구·커플 질문 카드",
  description:
    "당연하지 게임 질문 50개를 친구용, 커플용, 직장·모임용으로 나눠 모았습니다. 카드를 넘기며 상대가 “당연하지!”라고 답하기 어려운 질문을 골라 보세요.",
  keywords: ["당연하지 게임", "당연하지 게임 질문", "당연하지 게임 질문 추천", "술게임", "커플 게임", "모임 게임"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/of-course-game",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "당연하지 게임 질문 50개 - 친구·커플 질문 카드 | 모두의도구",
    description:
      "당연하지 게임 질문 50개를 친구용, 커플용, 직장·모임용으로 나눠 모았습니다. 카드를 넘기며 상대가 “당연하지!”라고 답하기 어려운 질문을 골라 보세요.",
    url: "https://modu-dogu.pages.dev/tools/of-course-game",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "당연하지 게임 질문",
            description: "당연하지 게임 질문 50개를 친구용, 커플용, 직장·모임용으로 나눠 모았습니다. 카드를 넘기며 상대가 “당연하지!”라고 답하기 어려운 질문을 골라 보세요.",
            url: "https://modu-dogu.pages.dev/tools/of-course-game",
            applicationCategory: "GameApplication",
            operatingSystem: "All",
            offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
          }),
        }}
      />
      {children}
    </>
  );
}
