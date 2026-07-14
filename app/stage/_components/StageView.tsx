import Link from "next/link";
import { stages, type Stage, type Tone } from "../stageData";

const toneMap: Record<Tone, { bar: string; dot: string; tag: string }> = {
  intj: {
    bar: "from-intj-400 to-intj-700",
    dot: "bg-intj-500",
    tag: "bg-intj-50 text-intj-700 border-intj-100",
  },
  sci: {
    bar: "from-sci-400 to-sci-700",
    dot: "bg-sci-500",
    tag: "bg-sci-50 text-sci-700 border-sci-100",
  },
};

export default function StageView({ stage }: { stage: Stage }) {
  const prev = stages.find((s) => s.lv === stage.lv - 1);
  const next = stages.find((s) => s.lv === stage.lv + 1);
  const num = String(stage.lv).padStart(2, "0");

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <header className="sticky top-0 z-20 border-b border-intj-100/60 glass">
        <div className="container-page flex items-center justify-between py-4">
          <Link href="/" className="text-sm text-intj-600 transition hover:text-intj-900">
            ← 成长地图
          </Link>
          <span className="flex items-center gap-2 text-sm font-medium text-intj-900">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-intj-200 text-[11px] font-semibold text-white">
              {stage.lv}
            </span>
            {stage.name}
          </span>
        </div>
      </header>

      {/* 英雄区 */}
      <section className="container-page pt-14 sm:pt-20">
        <div className="relative overflow-hidden rounded-3xl border border-intj-100 bg-gradient-to-br from-intj-50 via-white to-sci-50 p-8 sm:p-12">
          <span className="pointer-events-none absolute -right-6 -top-10 select-none font-serif text-[180px] font-bold leading-none text-intj-100/70">
            {num}
          </span>
          <div className="relative">
            <p className="eyebrow">{stage.stageLabel}</p>
            <h1 className="display mt-4 text-3xl font-semibold leading-tight text-intj-900 sm:text-5xl">
              {stage.heroLead.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < stage.heroLead.split("\n").length - 1 && <br className="sm:hidden" />}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-intj-600">
              {stage.heroDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {stage.heroTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-intj-200 bg-white/70 px-3 py-1 text-xs text-intj-600"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 现象画像 */}
      <section className="container-page py-14">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-intj-100 text-intj-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" strokeWidth="1.5" />
            </svg>
          </span>
          <div>
            <p className="eyebrow">现象画像</p>
            <h2 className="mt-0.5 text-2xl font-semibold text-intj-900">你大概是这样的</h2>
          </div>
        </div>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {stage.portraits.map((p, i) => (
            <li
              key={i}
              className="card-lift flex gap-3 rounded-xl border border-intj-100 bg-white p-4 text-sm leading-relaxed text-intj-700"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-intj-50 text-[11px] font-semibold text-intj-500">
                {i + 1}
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 大五人格画像 */}
      <section className="border-y border-intj-100 bg-gradient-to-b from-white to-intj-50/40">
        <div className="container-page py-14">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-intj-100 text-intj-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="eyebrow">测量底盘 · 大五人格</p>
              <h2 className="mt-0.5 text-2xl font-semibold text-intj-900">这个阶段的人格画像</h2>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-intj-600">{stage.bigFiveIntro}</p>
          <div className="mt-8 space-y-5">
            {stage.bigFive.map((d) => {
              const t = toneMap[d.tone];
              return (
                <div key={d.dim} className="grid gap-2 sm:grid-cols-[160px_1fr] sm:items-start sm:gap-5">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${t.dot}`} />
                    <span className="text-sm font-semibold text-intj-900">{d.dim}</span>
                    <span className="text-[11px] uppercase tracking-wide text-intj-400">{d.en}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-intj-100/70">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${t.bar}`}
                          style={{ width: `${d.level}%` }}
                        />
                      </div>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${t.tag}`}>
                        {d.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-intj-500">{d.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-7 rounded-xl border border-intj-100 bg-white/70 p-4 text-xs leading-relaxed text-intj-500">
            {stage.bigFiveSignal}
          </p>
        </div>
      </section>

      {/* 心理学机制 */}
      <section className="border-b border-intj-100 bg-sci-50/40">
        <div className="container-page py-14">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sci-100 text-sci-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3h6v4a3 3 0 003 3 5 5 0 01-4 8H10a5 5 0 01-4-8 3 3 0 003-3V3z" strokeWidth="1.5" />
                <path d="M9 21h6" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="eyebrow text-sci-600">心理学机制</p>
              <h2 className="mt-0.5 text-2xl font-semibold text-intj-900">{stage.mechIntro}</h2>
            </div>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {stage.mechanisms.map((m, i) => (
              <div key={i} className="card-lift rounded-2xl border border-sci-100 bg-white p-6">
                <span className="text-xs font-semibold text-sci-400">0{i + 1}</span>
                <h3 className="mt-1 text-base font-semibold text-sci-800">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sci-600/90">{m.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-intj-500">关键词</span>
            {stage.keywords.map((k) => (
              <span
                key={k}
                className="rounded-full border border-sci-100 bg-sci-50 px-3 py-1 text-xs font-medium text-sci-700"
              >
                {k}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 突破方法 */}
      <section className="container-page py-14">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-intj-100 text-intj-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3 6 6 .9-4.5 4.3L18 20l-6-3-6 3 1.5-6.8L3 8.9 9 8l3-6z" strokeWidth="1.5" />
            </svg>
          </span>
          <div>
            <p className="eyebrow">突破方法</p>
            <h2 className="mt-0.5 text-2xl font-semibold text-intj-900">怎么破</h2>
          </div>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-intj-600">
          以下方法都有研究支撑，不是「你要更努力」那种废话。挑一个最小的先开始。
        </p>
        <div className="mt-7 space-y-4">
          {stage.methods.map((m, i) => (
            <div key={i} className="card-lift flex gap-4 rounded-2xl border border-intj-100 bg-white p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-intj-600 to-intj-800 text-sm font-semibold text-white shadow-md shadow-intj-600/25">
                {i + 1}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-intj-900">{m.title}</h3>
                  <span className="rounded-full border border-sci-100 bg-sci-50 px-2 py-0.5 text-[11px] font-medium text-sci-600">
                    {m.evidence}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-intj-600">{m.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 研究证据 */}
      <section className="border-t border-intj-100 bg-gradient-to-b from-intj-50/50 to-white">
        <div className="container-page py-14">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sci-100 text-sci-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeWidth="1.5" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="eyebrow text-sci-600">研究证据</p>
              <h2 className="mt-0.5 text-2xl font-semibold text-intj-900">这些说法的来源</h2>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-intj-600">
            这一页的每个机制和方法都不是拍脑袋，而是来自以下心理学研究。你可以自己去查证——这正是本站与「MBTI 玄学」的区别。
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {stage.research.map((r) => (
              <div key={r.who} className="card-lift rounded-xl border border-intj-100 bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-intj-900">{r.who}</span>
                  <span className="rounded-full bg-sci-50 px-2 py-0.5 text-[11px] font-medium text-sci-600">
                    {r.field}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-intj-500">{r.finding}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 阶段间导航 */}
      <section className="container-page py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/stage/${prev.slug}`}
              className="card-lift group rounded-2xl border border-intj-100 bg-white p-6"
            >
              <span className="text-xs text-intj-400">← 上一阶段</span>
              <p className="mt-1 text-base font-semibold text-intj-900 group-hover:text-intj-700">
                Lv.{prev.lv} {prev.name}
              </p>
            </Link>
          ) : (
            <Link
              href="/"
              className="card-lift group rounded-2xl border border-intj-100 bg-white p-6"
            >
              <span className="text-xs text-intj-400">←</span>
              <p className="mt-1 text-base font-semibold text-intj-900 group-hover:text-intj-700">
                回到成长地图
              </p>
            </Link>
          )}
          {next ? (
            <Link
              href={`/stage/${next.slug}`}
              className="card-lift group rounded-2xl border border-intj-100 bg-gradient-to-br from-intj-600 to-intj-800 p-6 text-right"
            >
              <span className="text-xs text-intj-100">下一阶段 →</span>
              <p className="mt-1 text-base font-semibold text-white">
                Lv.{next.lv} {next.name}
              </p>
            </Link>
          ) : (
            <Link
              href="/"
              className="card-lift group rounded-2xl border border-intj-100 bg-gradient-to-br from-intj-600 to-intj-800 p-6 text-right"
            >
              <span className="text-xs text-intj-100">完成整段路径 →</span>
              <p className="mt-1 text-base font-semibold text-white">回到成长地图</p>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
