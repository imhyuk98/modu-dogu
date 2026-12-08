import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "만약에 게임 질문 60개 - 커플·친구 만약에 질문 카드",
  description:
    "만약에 게임 질문 60개를 일상, 연애, 상상 주제로 나눠 모았습니다. 커플이나 친구끼리 카드를 넘기며 서로의 답을 들어 보세요.",
  keywords: ["만약에 게임", "만약에 게임 질문", "만약에 질문", "커플 질문", "커플 게임", "대화 주제"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/what-if-game",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "만약에 게임 질문 60개 - 커플·친구 만약에 질문 카드 | 모두의도구",
    description:
      "만약에 게임 질문 60개를 일상, 연애, 상상 주제로 나눠 모았습니다. 커플이나 친구끼리 카드를 넘기며 서로의 답을 들어 보세요.",
    url: "https://modu-dogu.pages.dev/tools/what-if-game",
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
            name: "만약에 게임 질문",
            description: "만약에 게임 질문 60개를 일상, 연애, 상상 주제로 나눠 모았습니다. 커플이나 친구끼리 카드를 넘기며 서로의 답을 들어 보세요.",
            url: "https://modu-dogu.pages.dev/tools/what-if-game",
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
