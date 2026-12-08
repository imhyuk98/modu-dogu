import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "왕게임 질문·명령 60개 - 온라인 왕게임 벌칙 카드",
  description:
    "왕게임에서 바로 쓸 수 있는 질문과 명령 60개를 가벼운 명령, 웃긴 명령, 질문형 명령으로 나눠 모았습니다. 카드를 넘기며 왕게임 벌칙을 고르세요.",
  keywords: ["왕게임", "왕게임 질문", "왕게임 명령", "왕게임 벌칙", "술게임", "모임 게임"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/king-game",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "왕게임 질문·명령 60개 - 온라인 왕게임 벌칙 카드 | 모두의도구",
    description:
      "왕게임에서 바로 쓸 수 있는 질문과 명령 60개를 가벼운 명령, 웃긴 명령, 질문형 명령으로 나눠 모았습니다. 카드를 넘기며 왕게임 벌칙을 고르세요.",
    url: "https://modu-dogu.pages.dev/tools/king-game",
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
            name: "왕게임 질문·명령 카드",
            description: "왕게임에서 바로 쓸 수 있는 질문과 명령 60개를 가벼운 명령, 웃긴 명령, 질문형 명령으로 나눠 모았습니다. 카드를 넘기며 왕게임 벌칙을 고르세요.",
            url: "https://modu-dogu.pages.dev/tools/king-game",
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
