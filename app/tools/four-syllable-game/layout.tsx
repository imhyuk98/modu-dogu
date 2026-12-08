import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "이구동성 게임 제시어 80개 - 4글자 단어 모음과 게임 방법",
  description:
    "이구동성 게임 제시어 80개를 음식, 사자성어, 일상, 캐릭터·이야기 주제로 나눠 모았습니다. 모두 4글자 단어라 네 명이 한 글자씩 외치기 좋습니다.",
  keywords: ["이구동성 게임", "이구동성 게임 제시어", "이구동성 게임 단어", "이구동성 게임 방법", "4글자 단어", "레크리에이션 게임"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/four-syllable-game",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "이구동성 게임 제시어 80개 - 4글자 단어 모음과 게임 방법 | 모두의도구",
    description:
      "이구동성 게임 제시어 80개를 음식, 사자성어, 일상, 캐릭터·이야기 주제로 나눠 모았습니다. 모두 4글자 단어라 네 명이 한 글자씩 외치기 좋습니다.",
    url: "https://modu-dogu.pages.dev/tools/four-syllable-game",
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
            name: "이구동성 게임 제시어",
            description: "이구동성 게임 제시어 80개를 음식, 사자성어, 일상, 캐릭터·이야기 주제로 나눠 모았습니다. 모두 4글자 단어라 네 명이 한 글자씩 외치기 좋습니다.",
            url: "https://modu-dogu.pages.dev/tools/four-syllable-game",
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
