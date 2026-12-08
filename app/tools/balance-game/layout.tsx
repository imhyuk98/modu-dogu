import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/balance-game" },
  title: "밸런스게임 질문 50개 - 연애·일상·직장·음식 밸런스 게임",
  description:
    "밸런스게임 질문 50개를 연애, 일상, 직장, 음식, 극한 선택 주제별로 모았습니다. 목록에서 골라 쓰거나 온라인 밸런스 게임으로 바로 플레이하세요.",
  keywords: [
    "밸런스게임 질문",
    "밸런스 게임",
    "밸런스게임",
    "이것저것 게임",
    "선택 게임",
    "연애 밸런스 게임",
    "직장 밸런스 게임",
    "음식 밸런스 게임",
    "극한 선택",
    "파티 게임",
  ],
  openGraph: {
    images: ["/og-image.png"],
    title: "밸런스게임 질문 50개 - 연애·일상·직장·음식 밸런스 게임 - 모두의도구",
    description:
      "밸런스게임 질문 50개를 연애, 일상, 직장, 음식, 극한 선택 주제별로 모았습니다. 목록에서 골라 쓰거나 온라인 밸런스 게임으로 바로 플레이하세요.",
    url: "https://modu-dogu.pages.dev/tools/balance-game",
  },
};

export default function BalanceGameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "밸런스 게임",
            description:
              "밸런스게임 질문 50개를 연애, 일상, 직장, 음식, 극한 선택 주제별로 모았습니다. 목록에서 골라 쓰거나 온라인 밸런스 게임으로 바로 플레이하세요.",
            url: "https://modu-dogu.pages.dev/tools/balance-game",
            applicationCategory: "GameApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
          }),
        }}
      />
      {children}
    </>
  );
}
