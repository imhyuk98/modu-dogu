import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools/chosung-quiz" },
  title: "초성 게임 제시어 345개 - 온라인 초성 퀴즈",
  description:
    "초성 게임 제시어 345개를 음식, 동물, 나라, 연예인 등 주제별로 모았습니다. 목록에서 골라 문제를 내거나 온라인 초성 퀴즈로 바로 플레이하세요.",
  keywords: [
    "초성 게임 제시어",
    "초성 게임 주제",
    "초성퀴즈",
    "초성 퀴즈 온라인",
    "초성게임",
    "훈민정음 게임",
    "술게임",
    "단어 맞추기",
  ],
  openGraph: {
    images: ["/og-image.png"],
    title: "초성 게임 제시어 345개 - 온라인 초성 퀴즈 - 모두의도구",
    description:
      "랜덤 초성이 주어지면 해당하는 단어를 맞추는 게임! 술자리, 모임에서 활용하세요.",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
