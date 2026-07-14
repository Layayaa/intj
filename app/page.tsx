import Link from "next/link";
import SiteHeader from "./_components/SiteHeader";

type Stage = {
  lv: number;
  name: string;
  func: string;
  trait: string;
  desc: string;
  href?: string;
  ready: boolean;
  dot: string;
  ring: string;
  tone: string;
};

const stages: Stage[] = [
  {
    lv: 1,
    name: "觉醒期",
    func: "Ni 主导",
    trait: "想多做少",
    desc: "点子工厂满负荷，产线另一端却空着。",
    href: "/stage/lv1",
    ready: true,
    dot: "bg-intj-200",
    ring: "ring-intj-200",
    tone: "from-intj-50 to-white",
  },
  {
    lv: 2,
    name: "构建期",
    func: "Ni + Te",
    trait: "高效但冷漠",
    desc: "能执行能系统化，却把人当变量处理。",
    href: "/stage/lv2",
    ready: true,
    dot: "bg-intj-400",
    ring: "ring-intj-400",
    tone: "from-intj-50 to-white",
  },
  {
    lv: 3,
    name: "整合期",
    func: "+ Fi",
    trait: "通透但悬浮",
    desc: "开始真正在乎，人却飘在抽象层。",
    href: "/stage/lv3",
    ready: true,
    dot: "bg-intj-600",
    ring: "ring-intj-600",
    tone: "from-intj-50 to-white",
  },
  {
    lv: 4,
    name: "融通期",
    func: "+ Se",
    trait: "自洽但封闭",
    desc: "四能初步平衡，却困在自己的岛上。",
    href: "/stage/lv4",
    ready: true,
    dot: "bg-intj-800",
    ring: "ring-intj-800",
    tone: "from-intj-100 to-white",
  },
  {
    lv: 5,
    name: "建筑师",
    func: "四能合一",
    trait: "远见且落地",
    desc: "懂系统也懂人，能构建改变现实的东西。",
    href: "/stage/lv5",
    ready: true,
    dot: "bg-intj-900",
    ring: "ring-intj-900",
    tone: "from-sci-50 to-white",
  },
];

const pillars = [
  {
    title: "INTJ 作入口",
    body: "你是通过 INTJ 认识自己的，我们不否定它，而是接住你，带你往下走。",
    icon: (
      <path
        d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z"
        strokeWidth="1.5"
      />
    ),
  },
  {
    title: "大五作测量",
    body: "大五人格有大量实证研究支撑。成长不再靠感觉，而能观测维度变化。",
    icon: (
      <>
        <path d="M4 19V5M4 19h16" strokeWidth="1.5" />
        <path d="M8 15l3-4 3 2 4-6" strokeWidth="1.5" />
      </>
    ),
  },
  {
    title: "心理学作底盘",
    body: "每个困境都有机制，每个突破都有方法。不灌鸡汤，只给有证据的东西。",
    icon: (
      <>
        <path d="M9 3h6v4a3 3 0 003 3 5 5 0 01-4 8H10a5 5 0 01-4-8 3 3 0 003-3V3z" strokeWidth="1.5" />
        <path d="M9 21h6" strokeWidth="1.5" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* 氛围底：光晕 + 网格 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[820px]">
        <div className="aurora absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </div>

      <SiteHeader active="home" />

      {/* 英雄区 */}
      <section className="container-page grid items-center gap-10 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal">
          <p className="eyebrow">INTJ GROWTH MAP</p>
          <h1 className="display mt-5 text-4xl font-semibold leading-[1.12] text-intj-900 sm:text-6xl">
            INTJ 不是标签，
            <br />
            是一段<span className="text-gradient">没走完的成长</span>。
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-intj-600">
            低阶 INTJ 和高阶 INTJ 之间，差的不是天赋，是认知功能的整合程度。这个站用心理学——而不是
            MBTI 玄学——把从低阶到高阶的路径讲清楚。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#map"
              className="group inline-flex items-center gap-2 rounded-lg bg-intj-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-intj-600/20 transition hover:bg-intj-800"
            >
              浏览五个阶段
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
            <Link
              href="/assessment"
              className="group inline-flex items-center gap-2 rounded-lg border border-intj-200 px-5 py-2.5 text-sm font-medium text-intj-700 transition hover:border-intj-400 hover:text-intj-900"
            >
              测测你在哪
              <span className="transition group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-intj-600">
            <span><span className="font-semibold text-intj-900">5</span> 个成长阶段</span>
            <span><span className="font-semibold text-intj-900">大五</span> 实证测量</span>
            <span><span className="font-semibold text-intj-900">0</span> 玄学话术</span>
          </div>
        </div>

        {/* 认知功能星轨 SVG */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <OrbitArt />
        </div>
      </section>

      {/* 五阶段路径 */}
      <section id="map" className="container-page scroll-mt-20 py-16">
        <p className="eyebrow">五阶段路径</p>
        <h2 className="display mt-3 text-3xl font-semibold text-intj-900">从空想者到建筑师</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-intj-600">
          每个阶段对应一类典型的思维困境，以及它在心理学上的真实机制。颜色由浅入深，是认知功能逐步整合的过程。五个阶段现已全部开放，点击进入。
        </p>

        {/* 递进连接线（桌面端） */}
        <div className="relative mt-10">
          <div className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px bg-gradient-to-r from-intj-200 via-intj-500 to-intj-900 lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((s) => {
              const Card = (
                <div
                  className={`card-lift group relative flex h-full flex-col rounded-2xl border border-intj-100 bg-gradient-to-b ${s.tone} p-5`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${s.dot} text-xs font-semibold text-white ring-4 ring-white`}
                    >
                      {s.lv}
                    </span>
                    {s.ready ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                        可进入
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-400">
                        待上线
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-intj-900">{s.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-intj-400">{s.func}</p>
                  <p className="mt-3 text-xs font-medium text-intj-700">{s.trait}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-intj-500">{s.desc}</p>
                  <div className="mt-4 pt-1">
                    {s.ready ? (
                      <span className="text-xs font-medium text-intj-700 transition group-hover:text-intj-900">
                        进入 →
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">敬请期待</span>
                    )}
                  </div>
                </div>
              );
              return s.ready ? (
                <Link key={s.lv} href={s.href!} className="block h-full">
                  {Card}
                </Link>
              ) : (
                <div key={s.lv} className="h-full">
                  {Card}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 方法论 */}
      <section className="relative py-16">
        <div className="container-page">
          <p className="eyebrow">方法论</p>
          <h2 className="display mt-3 text-3xl font-semibold text-intj-900">
            为什么不用 MBTI 那套？
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-intj-600">
            MBTI 重测信度低、维度不独立，学术界主流用大五。所以 INTJ 只当入口，底盘全部换成有实证的心理学。
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="card-lift rounded-2xl border border-intj-100 bg-white p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-intj-50 text-intj-600">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="h-6 w-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {p.icon}
                  </svg>
                </span>
                <h3 className="mt-4 text-base font-semibold text-intj-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-intj-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 收束 */}
      <section className="container-page py-8">
        <div className="relative overflow-hidden rounded-3xl border border-intj-100 bg-gradient-to-br from-intj-900 to-intj-600 px-8 py-12 text-center sm:px-12">
          <div className="aurora absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="display text-2xl font-semibold text-white sm:text-3xl">
              先搞清楚：你现在在哪个阶段？
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-intj-100">
              一个基于大五人格的轻量自测，帮你定位当前位置，再进入对应的成长页。
            </p>
            <Link
              href="/assessment"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white/90 px-5 py-2.5 text-sm font-medium text-intj-800 transition hover:bg-white"
            >
              开始自测
              <span>→</span>
            </Link>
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

/* 认知功能星轨：Ni / Te / Fi / Se 四个功能环绕核心 */
function OrbitArt() {
  const funcs = [
    { label: "Ni", angle: -90, r: 150, color: "#534AB7", size: 30 },
    { label: "Te", angle: -18, r: 150, color: "#7F77DD", size: 26 },
    { label: "Fi", angle: 54, r: 150, color: "#378ADD", size: 22 },
    { label: "Se", angle: 126, r: 150, color: "#AFA9EC", size: 18 },
  ];
  const cx = 200;
  const cy = 200;
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full animate-floatSlow">
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#534AB7" />
          <stop offset="100%" stopColor="#26215C" />
        </radialGradient>
        <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7F77DD" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#378ADD" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* 轨道环 */}
      {[80, 120, 150].map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="url(#orbit)"
          strokeWidth={i === 2 ? 1.5 : 1}
          strokeDasharray={i === 1 ? "4 6" : undefined}
        />
      ))}

      {/* 连接线 */}
      {funcs.map((f) => {
        const rad = (f.angle * Math.PI) / 180;
        const x = cx + f.r * Math.cos(rad);
        const y = cy + f.r * Math.sin(rad);
        return (
          <line
            key={`l-${f.label}`}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#AFA9EC"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        );
      })}

      {/* 核心 */}
      <circle cx={cx} cy={cy} r="34" fill="url(#core)" />
      <text
        x={cx}
        y={cy + 5}
        textAnchor="middle"
        className="fill-white"
        fontSize="15"
        fontWeight="600"
      >
        INTJ
      </text>

      {/* 功能节点 */}
      {funcs.map((f, i) => {
        const rad = (f.angle * Math.PI) / 180;
        const x = cx + f.r * Math.cos(rad);
        const y = cy + f.r * Math.sin(rad);
        return (
          <g key={f.label}>
            <circle
              cx={x}
              cy={y}
              r={f.size}
              fill={f.color}
              className="animate-pulseSoft"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              className="fill-white"
              fontSize="14"
              fontWeight="600"
            >
              {f.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
