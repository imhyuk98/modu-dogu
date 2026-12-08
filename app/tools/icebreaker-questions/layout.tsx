import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "아이스브레이킹 질문 60개 - 회의·모임 첫 질문 카드",
  description:
    "아이스브레이킹 질문 60개를 가벼운 질문, 회사·팀 질문, 깊이 있는 질문으로 나눠 모았습니다. 회의, 워크숍, 첫 모임에서 카드를 넘기며 바로 쓰세요.",
  keywords: ["아이스브레이킹 질문", "아이스브레이킹", "아이스브레이킹 게임", "아이스브레이킹 주제", "워크숍 질문", "첫 모임 질문"],
  alternates: {
    canonical: "https://modu-dogu.pages.dev/tools/icebreaker-questions",
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "아이스브레이킹 질문 60개 - 회의·모임 첫 질문 카드 | 모두의도구",
    description:
      "아이스브레이킹 질문 60개를 가벼운 질문, 회사·팀 질문, 깊이 있는 질문으로 나눠 모았습니다. 회의, 워크숍, 첫 모임에서 카드를 넘기며 바로 쓰세요.",
    url: "https://modu-dogu.pages.dev/tools/icebreaker-questions",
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
            name: "아이스브레이킹 질문 카드",
            description: "아이스브레이킹 질문 60개를 가벼운 질문, 회사·팀 질문, 깊이 있는 질문으로 나눠 모았습니다. 회의, 워크숍, 첫 모임에서 카드를 넘기며 바로 쓰세요.",
            url: "https://modu-dogu.pages.dev/tools/icebreaker-questions",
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
