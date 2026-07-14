import Link from "next/link";
import { concepts } from "./concepts";
import { stages } from "../stage/stageData";
import SiteHeader from "../_components/SiteHeader";

export default function ConceptsIndex() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <SiteHeader active="concepts" />

      {/* 英雄区 */}
      <section className="container-page pb-8 pt-14 sm:pt-20">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">概念库</p>
          <h1 className="display mt-4 text-3xl font-semibold leading-tight text-intj-900 sm:text-5xl">
            把<span className="text-gradient">心理学名词</span>
            <br />
            讲清楚、可溯源。
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-intj-600">
            阶段页里涉及的每一个心理学概念，都可以在这里深入阅读：它的定义、机制、关键研究与相关阶段。
            概念不是装饰，而是你理解自己时真正用得上的工具。
          </p>
        </div>
      </section>

      {/* 按阶段分组 */}
      <section className="container-page space-y-12 pb-20">
        {stages.map((s) => {
          const cs = concepts.filter((c) => c.relatedStages.includes(s.lv));
          if (cs.length === 0) return null;
          return (
            <div key={s.lv}>
              <div className="flex items-baseline gap-3 border-b border-intj-100 pb-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-intj-600 text-xs font-semibold text-white">
                  {s.lv}
                </span>
                <h2 className="display text-xl font-semibold text-intj-900">
                  {s.name}的概念
                </h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cs.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/concepts/${c.slug}`}
                    className="card-lift group flex h-full flex-col rounded-2xl border border-intj-100 bg-white p-5"
                  >
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-base font-semibold text-intj-900">{c.name}</h3>
                      <span className="text-[10px] font-medium uppercase tracking-wide text-intj-400">
                        {c.en}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-intj-600">{c.tagline}</p>
                    <span className="mt-3 text-xs font-medium text-intj-700 transition group-hover:text-intj-900">
                      阅读 →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}

        {/* 跨阶段底盘 */}
        <div>
          <div className="flex items-baseline gap-3 border-b border-intj-100 pb-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sci-500 text-xs font-semibold text-white">
              ◎
            </span>
            <h2 className="display text-xl font-semibold text-intj-900">测量底盘</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {concepts
              .filter((c) => c.relatedStages.length === 5)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/concepts/${c.slug}`}
                  className="card-lift group flex h-full flex-col rounded-2xl border border-intj-100 bg-white p-5"
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-base font-semibold text-intj-900">{c.name}</h3>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-intj-400">
                      {c.en}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-intj-600">{c.tagline}</p>
                  <span className="mt-3 text-xs font-medium text-intj-700 transition group-hover:text-intj-900">
                    阅读 →
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-intj-100 py-8">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
          <span>INTJ 成长地图 · 用心理学理解 INTJ 的成长</span>
          <span>以大五人格与发展心理学为底盘</span>
        </div>
      </footer>
    </main>
  );
}
