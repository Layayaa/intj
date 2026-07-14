import Link from "next/link";
import type { Concept } from "../concepts/concepts";
import { concepts } from "../concepts/concepts";
import { stages } from "../stage/stageData";
import SiteHeader from "./SiteHeader";

export default function ConceptView({ concept }: { concept: Concept }) {
  const stageMap = Object.fromEntries(stages.map((s) => [s.lv, s]));
  const relatedConcepts = concept.related
    .map((slug) => concepts.find((c) => c.slug === slug))
    .filter(Boolean) as Concept[];

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <SiteHeader active="concepts" />

      {/* 英雄区 */}
      <section className="container-page pb-8 pt-14 sm:pt-20">
        <Link
          href="/concepts"
          className="text-xs font-medium text-intj-500 transition hover:text-intj-800"
        >
          ← 返回概念库
        </Link>
        <div className="mt-5 max-w-3xl">
          <p className="eyebrow">{concept.en}</p>
          <h1 className="display mt-3 text-3xl font-semibold leading-tight text-intj-900 sm:text-5xl">
            {concept.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-intj-600">{concept.tagline}</p>
        </div>
      </section>

      {/* 正文 */}
      <section className="container-page pb-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <article className="max-w-2xl">
            <div className="rounded-2xl border border-intj-100 bg-white p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-intj-400">
                定义
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-intj-800">{concept.summary}</p>
            </div>

            <div className="mt-6 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-intj-400">
                机制与深入
              </h2>
              {concept.body.map((p, i) => (
                <p
                  key={i}
                  className="border-l-2 border-intj-200 pl-4 text-sm leading-relaxed text-intj-700"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* 关键研究 */}
            <div className="mt-8 rounded-2xl border border-intj-100 bg-intj-50/40 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-intj-400">
                关键研究 / 人物
              </h2>
              <ul className="mt-3 space-y-3">
                {concept.refs.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-intj-500" />
                    <span className="text-intj-700">
                      <strong className="text-intj-900">{r.who}</strong> —— {r.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 侧栏：相关阶段 + 相关概念 */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-intj-100 bg-white p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-intj-400">
                关联的成长阶段
              </h3>
              <div className="mt-3 space-y-2">
                {concept.relatedStages.map((lv) => {
                  const s = stageMap[lv];
                  if (!s) return null;
                  return (
                    <Link
                      key={lv}
                      href={`/stage/${s.slug}`}
                      className="card-lift flex items-center justify-between rounded-lg border border-intj-100 bg-intj-50/40 px-3 py-2 text-sm text-intj-700 transition hover:border-intj-300"
                    >
                      <span>
                        Lv.{s.lv} {s.name}
                      </span>
                      <span className="text-intj-400">→</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {relatedConcepts.length > 0 && (
              <div className="rounded-2xl border border-intj-100 bg-white p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-intj-400">
                  相关概念
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedConcepts.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/concepts/${c.slug}`}
                      className="rounded-full border border-intj-200 px-3 py-1 text-xs text-intj-700 transition hover:border-intj-500 hover:bg-intj-50"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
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
