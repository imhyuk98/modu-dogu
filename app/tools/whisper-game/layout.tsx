import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "귓속말 게임 질문 50개 - 술자리 귓속말게임 질문 카드",
  description:
    "귓속말 게임 질문 50개를 가벼운 질문, 연애 질문, 속마음 질문으로 나눠 모았습니다. 카드를 넘기며 옆 사람 귀에 속삭일 질문을 고르세요.",
  keywords: ["귓속말 게임", "귓속말 게임 질문", "귓속말게임 질문", "술게임 질문", "이미지게임 질문", "모임 게임"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/whisper-game",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "귓속말 게임 질문 50개 - 술자리 귓속말게임 질문 카드 | 모두의도구",
    description:
      "귓속말 게임 질문 50개를 가벼운 질문, 연애 질문, 속마음 질문으로 나눠 모았습니다. 카드를 넘기며 옆 사람 귀에 속삭일 질문을 고르세요.",
    url: "https://modu-dogu.pages.dev/tools/whisper-game",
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
            name: "귓속말 게임 질문",
            description: "귓속말 게임 질문 50개를 가벼운 질문, 연애 질문, 속마음 질문으로 나눠 모았습니다. 카드를 넘기며 옆 사람 귀에 속삭일 질문을 고르세요.",
            url: "https://modu-dogu.pages.dev/tools/whisper-game",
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
