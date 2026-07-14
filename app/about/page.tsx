import { stages } from "../stage/stageData";
import { concepts } from "../concepts/concepts";
import SiteHeader from "../_components/SiteHeader";

// 从阶段页与概念库自动汇总参考文献，去重后按作者排序
const rawRefs: { who: string; note: string }[] = [];
stages.forEach((s) => s.research.forEach((r) => rawRefs.push({ who: r.who, note: r.finding })));
concepts.forEach((c) => c.refs.forEach((r) => rawRefs.push({ who: r.who, note: r.note })));
// 自测量表依据（双轨：15 题速测 + IPIP-NEO-60 完整版）
rawRefs.push({
  who: "Goldberg (1999)",
  note: "A broad-bandwidth, public domain, personality inventory: The IPIP-NEO。国际人格项目库（IPIP）的奠基文献，题目公有领域、可自由使用。",
});
rawRefs.push({
  who: "Maples-Keller et al. (2019)",
  note: "Using item response theory to develop a 60-item representation of the NEO PI-R using the International Personality Item Pool: Development of the IPIP-NEO-60。本站在完整版自测中使用其 60 题与计分键，各维度 α ≈ 0.90–0.95。",
});
const refMap = new Map<string, string>();
rawRefs.forEach((r) => {
  if (!refMap.has(r.who)) refMap.set(r.who, r.note);
});
const references = [...refMap.entries()].sort((a, b) => a[0].localeCompare(b[0]));

const pillars = [
  {
    title: "INTJ 作入口",
    body: "MBTI 是你认识自己的起点，我们不否定它。但标签只是入口——真正有价值的是入口之后的路。",
  },
  {
    title: "大五作测量",
    body: "大五人格（Big Five）有大量实证研究支撑、结构稳定。成长不再靠感觉，而能被量表观测为维度变化。",
  },
  {
    title: "心理学作底盘",
    body: "每个困境都有机制，每个突破都有方法。我们只给有证据支撑的东西，不灌鸡汤、不造玄学。",
  },
];

export default function About() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <SiteHeader active="about" />

      {/* 英雄区 */}
      <section className="container-page pb-10 pt-14 sm:pt-20">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">关于 / 方法论</p>
          <h1 className="display mt-4 text-3xl font-semibold leading-tight text-intj-900 sm:text-5xl">
            为什么这个站
            <br />
            <span className="text-gradient">不用 MBTI 那套</span>？
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-intj-600">
            INTJ 只是一个把你带进来的标签。往下走的每一步，底盘都换成有实证的心理学——
            这样你得到的不是认同，而是真正能用来理解自己、改变自己的东西。
          </p>
        </div>
      </section>

      {/* 三支柱 */}
      <section className="container-page pb-12">
        <div className="grid gap-5 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="card-lift rounded-2xl border border-intj-100 bg-white p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-intj-50 text-base font-semibold text-intj-600">
                ◆
              </span>
              <h3 className="mt-4 text-base font-semibold text-intj-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-intj-600">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 为什么不用 MBTI */}
      <section className="container-page pb-12">
        <div className="rounded-3xl border border-intj-100 bg-gradient-to-b from-intj-50/50 to-white p-7 sm:p-10">
          <h2 className="display text-2xl font-semibold text-intj-900">关于 MBTI 的诚实说明</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-intj-700">
            <p>
              MBTI 流行、易传播，但它不是硬科学：重测信度低（隔段时间重测可能得到不同类型）、
              四个维度彼此不独立、二分法粗暴（把连续特质砍成「非此即彼」）。学术界主流人格模型是大五人格（Big Five / OCEAN）。
            </p>
            <p>
              所以我们这样处理：<strong className="text-intj-900">INTJ 作为入口</strong>，
              接住你；<strong className="text-intj-900">大五作为测量底盘</strong>，
              让你看到自己在不同维度上的真实倾向；<strong className="text-intj-900">发展心理学作为成长框架</strong>，
              把「低阶到高阶」讲成有机制、有方法、有研究的路径。
            </p>
            <p>
              阶段划分的逻辑，是按 INTJ 认知功能（Ni → Te → Fi → Se）的真实发育顺序来分段的：
              每个阶段卡住人的，正是那个还没整合好的功能。它不是随便排的关卡，而是有心理学依据的进阶地图。
            </p>
          </div>
        </div>
      </section>

      {/* 参考文献 */}
      <section className="container-page pb-10">
        <h2 className="display text-2xl font-semibold text-intj-900">参考文献</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-intj-600">
          本站所有阶段页与概念页引用的研究，在此统一列出。内容来自公开心理学文献，建议上线前再逐条核对年份与效应量。
        </p>
        <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {references.map(([who, note]) => (
            <div key={who} className="rounded-xl border border-intj-100 bg-white px-4 py-3">
              <p className="text-sm font-semibold text-intj-900">{who}</p>
              <p className="mt-1 text-xs leading-relaxed text-intj-600">{note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 免责声明 */}
      <section className="container-page pb-20">
        <div className="rounded-2xl border border-intj-100 bg-white/70 p-5 text-xs leading-relaxed text-intj-500">
          <p className="font-medium text-intj-700">免责声明</p>
          <p className="mt-2">
            本网站内容用于自我探索与科普，不构成任何医学、心理诊断或治疗建议。若你正经历持续的情绪困扰或心理危机，
            请寻求持证心理健康专业人士的帮助。
          </p>
          <p className="mt-3">
            关于自测（双轨）：<strong className="text-intj-700">速测版</strong>为 15 题精简量表，仅作粗略定位；
            <strong className="text-intj-700">完整版 IPIP-NEO-60</strong>为标准化公有领域量表（α ≈ 0.90–0.95），信度更高。
            两者结果均仅供参考、不作诊断。需要强调的是：阶段定位采用「用户画像与五阶段典型画像的欧氏距离最近匹配」，
            这一映射是<strong className="text-intj-700">启发式</strong>，目前没有已发表的研究证明这五个「INTJ 成长阶段」对应可分离的大五人格聚类——
            这是本站的框架性设定，而非已被实证确立的结论。
          </p>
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
