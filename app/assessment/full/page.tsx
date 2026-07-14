"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SiteHeader from "../../_components/SiteHeader";
import {
  dimMeta,
  order,
  dimGroups,
  scale,
  ipipItems,
  computeScores,
  locateStage,
  type DimKey,
  type Q,
} from "../_lib";
import type { Stage } from "../../stage/stageData";

export default function AssessmentFull() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<{ scores: Record<string, number>; stage: Stage } | null>(
    null
  );

  const questions = ipipItems;

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id]).length,
    [answers]
  );
  const allAnswered = answeredCount === questions.length;

  const set = (id: number, v: number) => {
    setAnswers((prev) => ({ ...prev, [id]: v }));
  };

  const submit = () => {
    if (!allAnswered) return;
    const scores = computeScores(answers, questions);
    const stage = locateStage(scores);
    setResult({ scores, stage });
    requestAnimationFrame(() => {
      const el = document.getElementById("result");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
    window.scrollTo({ behavior: "smooth", top: 0 });
  };

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <SiteHeader active="assessment" />

      {/* 英雄区 */}
      <section className="container-page pb-10 pt-14 sm:pt-20">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">大五人格自测 · 完整版</p>
          <h1 className="display mt-4 text-3xl font-semibold leading-tight text-intj-900 sm:text-5xl">
            标准化量表：
            <br />
            <span className="text-gradient">IPIP-NEO-60</span>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-intj-600">
            这是基于 <strong className="text-intj-800">International Personality Item Pool（IPIP）</strong> 的 60 题标准化量表，
            每维度 12 题，信度充分（各维度 α ≈ 0.90–0.95），约 6 分钟。题目来自公有领域，可自由使用。
            测出你在大五五个维度上的倾向，再对照五阶段典型画像，定位你大概率所处的成长位置。
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-intj-500">
            <span className="inline-flex h-7 items-center rounded-full bg-intj-50 px-3 font-medium text-intj-700">
              {answeredCount}/{questions.length} 已作答
            </span>
            <span>李克特 5 点量表 · 无对错之分</span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-intj-400">
            想要更快？返回
            <Link href="/assessment" className="font-medium text-intj-600 underline-offset-2 hover:underline">
              15 题速测版（~3 分钟）
            </Link>
            。
          </p>
        </div>
      </section>

      {/* 题目 */}
      <section className="container-page pb-16">
        <div className="space-y-6">
          {dimGroups.map((dk) => {
            const meta = dimMeta[dk];
            const qs = questions.filter((q) => q.dim === dk);
            return (
              <div
                key={dk}
                className="card-lift rounded-2xl border border-intj-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-baseline justify-between border-b border-intj-50 pb-3">
                  <h2 className="text-base font-semibold text-intj-900">
                    {meta.name}
                    <span className="ml-2 text-xs font-normal text-gray-400">{meta.en}</span>
                  </h2>
                  <span className="text-xs text-gray-400">12 题</span>
                </div>
                <div className="mt-2 divide-y divide-intj-50/70">
                  {qs.map((q: Q) => (
                    <div key={q.id} className="py-4">
                      <p className="text-sm leading-relaxed text-intj-800">
                        {q.text}
                        {q.reverse && (
                          <span className="ml-2 rounded bg-sci-50 px-1.5 py-0.5 text-[10px] font-medium text-sci-700">
                            反向
                          </span>
                        )}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {scale.map((opt) => {
                          const selected = answers[q.id] === opt.v;
                          return (
                            <button
                              key={opt.v}
                              type="button"
                              onClick={() => set(q.id, opt.v)}
                              aria-pressed={selected}
                              className={`rounded-lg border px-3 py-1.5 text-xs transition ${
                                selected
                                  ? "border-intj-600 bg-intj-600 font-medium text-white shadow-sm"
                                  : "border-intj-100 bg-intj-50/40 text-intj-600 hover:border-intj-300 hover:bg-intj-50"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={submit}
            disabled={!allAnswered}
            className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white shadow-lg transition ${
              allAnswered
                ? "bg-intj-600 shadow-intj-600/25 hover:bg-intj-800"
                : "cursor-not-allowed bg-gray-300"
            }`}
          >
            生成我的画像
            <span>→</span>
          </button>
          {!allAnswered && (
            <span className="text-xs text-gray-400">答完 60 题即可生成</span>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="text-xs text-intj-500 underline-offset-2 hover:underline"
            >
              清空重答
            </button>
          )}
        </div>
      </section>

      {/* 结果 */}
      {result && (
        <section id="result" className="container-page scroll-mt-20 pb-20">
          <div className="rounded-3xl border border-intj-100 bg-gradient-to-b from-intj-50/60 to-white p-7 sm:p-10">
            <p className="eyebrow">你的结果 · IPIP-NEO-60</p>
            <h2 className="display mt-3 text-2xl font-semibold text-intj-900">
              你的大五画像
            </h2>

            {/* OCEAN 条形 */}
            <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {order.map((en) => {
                const dk = (Object.keys(dimMeta) as DimKey[]).find(
                  (k) => dimMeta[k].en === en
                )!;
                const meta = dimMeta[dk];
                const level = result.scores[en] ?? 50;
                const color = meta.tone === "sci" ? "bg-sci-500" : "bg-intj-500";
                return (
                  <div key={en}>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-medium text-intj-900">
                        {meta.name}
                        <span className="ml-1.5 text-gray-400">{en}</span>
                      </span>
                      <span className="font-semibold text-intj-700">{level}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-intj-50">
                      <div
                        className={`h-2.5 rounded-full ${color} transition-all duration-700`}
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 max-w-2xl text-xs leading-relaxed text-intj-500">
              分数代表你在该维度上相对常模的高低倾向（0–100）。注意 INTJ 普遍高开放性、低外向性，
              因此真正区分成长阶段的是<strong className="text-intj-700">尽责性、宜人性、神经质</strong>这三维的变化。
            </p>

            {/* 定位阶段 */}
            <div className="mt-8 rounded-2xl border border-intj-200 bg-white p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-intj-400">
                你大概率处于
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-2xl font-semibold text-intj-900">
                  Lv.{result.stage.lv} {result.stage.name}
                </span>
                <span className="text-sm text-intj-500">{result.stage.funcLabel}</span>
              </div>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-intj-600">
                你的大五画像最接近「{result.stage.name}」阶段的典型特征 ——{" "}
                {result.stage.bigFiveSignal.split("：")[0]}。进入该阶段页，看看它背后的心理学机制与突破方法。
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/stage/${result.stage.slug}`}
                  className="group inline-flex items-center gap-2 rounded-lg bg-intj-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-intj-800"
                >
                  进入 {result.stage.name}
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </Link>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-lg border border-intj-200 px-5 py-2.5 text-sm font-medium text-intj-700 transition hover:border-intj-400"
                >
                  重新测试
                </button>
              </div>
            </div>
          </div>

          {/* 可信度说明 */}
          <div className="mt-6 rounded-2xl border border-intj-100 bg-white/70 p-5 text-xs leading-relaxed text-intj-500">
            <p className="font-medium text-intj-700">关于这个自测</p>
            <p className="mt-2">
              本测评为 <strong className="text-intj-700">IPIP-NEO-60</strong>（International Personality Item Pool 的 60 题表征），
              题目来自公有领域，可自由复制、翻译与使用；其维度与计分键依据 Maples-Keller 等（2019）的 IPIP-NEO-60 量表。
              各维度内部一致性 α ≈ 0.90–0.95。结果仅供参考、不作诊断。
              阶段定位采用「用户画像与各阶段典型画像的欧氏距离最近匹配」，其依据见各阶段页的「研究证据」与「关于 / 方法论」页的参考文献。
            </p>
          </div>
        </section>
      )}

      <footer className="border-t border-intj-100 py-8">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
          <span>INTJ 成长地图 · 用心理学理解 INTJ 的成长</span>
          <span>以大五人格与发展心理学为底盘</span>
        </div>
      </footer>
    </main>
  );
}
