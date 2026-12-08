"use client";

import { useMemo, useState } from "react";
import RelatedTools from "@/components/RelatedTools";
import { useToolMeasurement } from "@/lib/useToolMeasurement";

export interface QuestionDeckProps {
  tool: string;
  emoji: string;
  title: string;
  intro: string;
  /** "질문", "제시어", "명령"처럼 카드 한 장을 부르는 말 */
  noun: string;
  listHeading: string;
  listIntro: string;
  groups: Array<{ label: string; items: string[] }>;
  aboutHeading: string;
  about: string;
  rules: string[];
  tips: string[];
  faqs: Array<{ q: string; a: string }>;
}

const ALL = "전체";

export default function QuestionDeck(props: QuestionDeckProps) {
  const { tool, emoji, title, intro, noun, listHeading, listIntro, groups, aboutHeading, about, rules, tips, faqs } = props;
  const measurement = useToolMeasurement(tool);
  const [category, setCategory] = useState(ALL);
  const [order, setOrder] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);

  const base = useMemo(
    () => (category === ALL ? groups.flatMap((group) => group.items) : groups.find((group) => group.label === category)?.items ?? []),
    [category, groups],
  );
  const cards = order ?? base;
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  const changeCategory = (next: string) => {
    setCategory(next);
    setOrder(null);
    setIndex(0);
  };
  const move = (step: number) => {
    measurement.start();
    const next = (index + step + cards.length) % cards.length;
    setIndex(next);
    if (next >= 4) measurement.complete();
  };
  const shuffle = () => {
    measurement.start();
    const next = [...base];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setIndex(0);
  };

  return (
    <div className="py-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
        {emoji} {title}
      </h1>
      <p className="text-gray-500 mb-6">{intro}</p>

      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label={`${noun} 주제`}>
        {[ALL, ...groups.map((group) => group.label)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={category === label}
            onClick={() => changeCategory(label)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors ${category === label ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calc-card p-6 mb-4 text-center">
        <p className="text-xs font-semibold text-gray-400 mb-3">
          {index + 1} / {cards.length}
        </p>
        <p className="min-h-24 flex items-center justify-center text-xl sm:text-2xl font-bold text-gray-900 leading-snug" aria-live="polite">
          {cards[index]}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-8">
        <button type="button" onClick={() => move(-1)} className="calc-btn-secondary min-h-11">이전</button>
        <button type="button" onClick={shuffle} className="calc-btn-secondary min-h-11">섞기</button>
        <button type="button" onClick={() => move(1)} className="min-h-11 rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700">다음 {noun}</button>
      </div>

      <div className="calc-card p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">게임 방법</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-600">
          {rules.map((rule) => <li key={rule}>{rule}</li>)}
        </ol>
      </div>

      <section className="mt-12 space-y-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">{listHeading} {total}개</h2>
          <p className="text-gray-600 leading-relaxed mb-4">{listIntro}</p>
          <div className="space-y-6">
            {groups.map((group) => (
              <div key={group.label}>
                <h3 className="font-medium text-gray-900 mb-2">{group.label} {noun} {group.items.length}개</h3>
                <ol className="list-decimal space-y-1 pl-5 text-sm text-gray-600">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">{aboutHeading}</h2>
          <p className="text-gray-600 leading-relaxed">{about}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">더 재미있게 하는 팁</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600">
            {tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">자주 묻는 질문 (FAQ)</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-medium text-gray-900">{faq.q}</h3>
                <p className="text-gray-600 text-sm mt-1">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedTools current={tool} />
    </div>
  );
}
