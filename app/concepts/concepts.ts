// 概念库数据：把阶段页涉及的心理学概念单独成页，可深入阅读
// 每个概念：定义 → 机制 → 相关阶段 → 相关概念 → 关键研究

export type Concept = {
  slug: string;
  name: string;
  en: string;
  tagline: string;
  summary: string;
  body: string[];
  relatedStages: number[]; // 主归属阶段 lv
  related: string[]; // 关联概念 slug
  refs: { who: string; note: string }[];
};

export const concepts: Concept[] = [
  {
    slug: "executive-function",
    name: "执行功能",
    en: "Executive Function",
    tagline: "让智力转化为行动的调度系统",
    summary:
      "执行功能是一组高级认知控制过程，负责协调思维与行动以达成目标。它不同于智力本身，而是「把知道变成做到」的底层能力。",
    body: [
      "认知心理学经典的三因素模型（Miyake 等，2000）把它拆成：工作记忆更新、抑制干扰、任务转换。三者共同决定我们能否从意图平滑过渡到动作。",
      "低阶 INTJ 的「知而不行」常源于执行功能的启动成本高——不是想不清，而是「开始」这一步的神经代价极高。这与智力无关，更像一台算力很强但调度系统没上线的机器。",
      "好消息是执行功能可被训练：执行意图、最小第一步、环境结构，都是绕过「临场意志」、降低启动成本的有效手段。",
    ],
    relatedStages: [1],
    related: ["analysis-paralysis", "implementation-intention", "perfectionism"],
    refs: [{ who: "Miyake et al. (2000)", note: "提出执行功能三因素模型，奠定认知神经基础。" }],
  },
  {
    slug: "analysis-paralysis",
    name: "分析瘫痪",
    en: "Analysis Paralysis",
    tagline: "想清楚被当成了行动的前提",
    summary:
      "因过度分析、追求完美信息而迟迟无法行动的状态。在 INTJ 身上尤其典型：看见终点，却迈不出第一步。",
    body: [
      "Ni 能瞬间看到终点，但把终点拆成可执行步骤的 Te 还没上线。于是「想清楚」被当成行动的前提，而想清楚没有尽头——分析本身成了回避行动的借口。",
      "它与完美主义、拖延高度共病。破局的关键不是「想得更透」，而是把「完成」置于「完美」之前：允许第一版很烂，用最小第一步打破循环。",
    ],
    relatedStages: [1],
    related: ["executive-function", "perfectionism"],
    refs: [{ who: "Flett & Hewitt", note: "非适应性完美主义与行动瘫痪稳定相关。" }],
  },
  {
    slug: "perfectionism",
    name: "完美主义",
    en: "Perfectionism",
    tagline: "标准可以是引擎，也可以是枷锁",
    summary:
      "对高标准的不懈追求。临床研究区分了适应性（推动卓越）与非适应性（制造拖延与焦虑）两类。",
    body: [
      "INTJ 容易落在非适应性一端：标准被设得过高过全，任何不完美的开始都「不值得开始」，于是永远停在规划阶段。",
      "识别自己属于哪类是第一步。把标准从「必须完美」调成「先完成再迭代」，完美主义就从枷锁变回引擎。",
    ],
    relatedStages: [1],
    related: ["analysis-paralysis", "executive-function"],
    refs: [{ who: "Flett & Hewitt", note: "区分适应性与非适应性完美主义。" }],
  },
  {
    slug: "implementation-intention",
    name: "执行意图",
    en: "Implementation Intention",
    tagline: "把决策提前做，行动时不再靠意志",
    summary:
      "把目标改写成「当情境 A 出现时，我就做 B」的如果—那么计划，是行为改变领域证据最充分的技术之一。",
    body: [
      "Gollwitzer 与 Sheeran（2006）对 94 项研究、逾 8000 名被试的元分析显示，执行意图对目标达成率有中等偏大的效应（d≈0.65）。",
      "其原理是把决策提前到冷静时完成，行动时不再依赖临场意志。对行动启动困难的 INTJ，这几乎是「外挂」级别的杠杆。",
    ],
    relatedStages: [1],
    related: ["executive-function", "analysis-paralysis"],
    refs: [{ who: "Gollwitzer & Sheeran (2006)", note: "元分析证实执行意图显著提升行动率。" }],
  },
  {
    slug: "alexithymia",
    name: "述情障碍",
    en: "Alexithymia",
    tagline: "情绪的「失读症」",
    summary:
      "识别与描述自身情绪的困难。它不是没有情绪，而是情绪信号没被命名、没被处理。在高理性、高智商人群中并不少见。",
    body: [
      "你能分析「情绪」这个概念，却读不通自己身体里正在发生的那股感受。情绪信号被「知道」挡在了「体验」之外。",
      "改善路径是重建情绪语言：情绪标签化、提升情绪粒度——把模糊的不适拆成可被命名的细致状态，情绪才重新变得可处理。",
    ],
    relatedStages: [2],
    related: ["expressive-suppression", "emotional-granularity"],
    refs: [{ who: "Sifneos (1973)", note: "提出 alexithymia（述情障碍）概念。" }],
  },
  {
    slug: "expressive-suppression",
    name: "表达抑制",
    en: "Expressive Suppression",
    tagline: "看起来平静，代价由身体承担",
    summary:
      "情绪已经产生后，把它强行压下去的调节策略。与「认知重评」不同，它的隐性成本很高。",
    body: [
      "Gross 的情绪调节过程模型区分两种策略：认知重评（在情绪产生前重新解读）与表达抑制（产生后压制）。研究显示，长期用表达抑制会增加生理唤醒、损害记忆与人际联结。",
      "对 INTJ：你把「有情绪」等同于「不专业」，习惯性压下波动。它让你看起来冷静，代价却由身体和关系默默承担。",
    ],
    relatedStages: [2],
    related: ["alexithymia", "emotional-granularity"],
    refs: [{ who: "Gross (1998, 2002)", note: "情绪调节过程模型，证实表达抑制代价更高。" }],
  },
  {
    slug: "emotional-granularity",
    name: "情绪粒度",
    en: "Emotional Granularity",
    tagline: "能区分多细，就能控制多准",
    summary:
      "区分与命名细微情绪的能力。粒度越高，情绪调节越强，心理病理风险越低。",
    body: [
      "Barrett 的情绪建构论指出，能区分「难受」到底是失落、委屈、疲惫还是焦虑的人，更不容易被情绪淹没——因为命名本身就在降低其模糊的威胁感。",
      "提升粒度的方法很具体：给自己一份情绪词汇表，每天练习更精确地命名。这是述情障碍最直接的训练方向。",
    ],
    relatedStages: [2],
    related: ["alexithymia", "expressive-suppression"],
    refs: [{ who: "Barrett", note: "情绪建构论，高粒度与更强调节、更低风险相关。" }],
  },
  {
    slug: "embodied-cognition",
    name: "具身认知",
    en: "Embodied Cognition",
    tagline: "思维扎根于身体，而非悬浮其上",
    summary:
      "认知并非悬浮于身体之上的纯符号运算，而是深植于身体与感觉运动经验。",
    body: [
      "Barsalou 等的大量研究论证了这一点。当你把身体当成「载着大脑的交通工具」，其实切断了认知与情绪的一个重要来源。",
      "对飘在抽象层的 INTJ，具身活动（运动、烹饪、手工、园艺）——任何需要身体在场、无法纯靠思考完成的事——能让长期缺席的 Se 有真实的用武之地。",
    ],
    relatedStages: [3],
    related: ["interoception", "rumination", "mindfulness"],
    refs: [{ who: "Barsalou", note: "论证认知根植于身体与感觉运动经验。" }],
  },
  {
    slug: "interoception",
    name: "内感受",
    en: "Interoception",
    tagline: "读身体的能力，也是读直觉的能力",
    summary:
      "感知身体内部状态（心跳、饥饿、紧张、疲惫）的能力，是情绪意识与决策直觉的神经基础。",
    body: [
      "Craig（2009）系统阐述了内感受的神经基础，将它和情绪体验、决策直觉紧密联系。",
      "长期活在头脑里的人，内感受信号被调低——于是「读不到」身体，也读不到身体携带的情绪与直觉。身体扫描等训练能逐步重建这条通道。",
    ],
    relatedStages: [3],
    related: ["embodied-cognition", "mindfulness"],
    refs: [{ who: "Craig (2009)", note: "系统阐述内感受的神经基础。" }],
  },
  {
    slug: "rumination",
    name: "反刍",
    en: "Rumination",
    tagline: "停不下来的推演，却没有新信息",
    summary:
      "重复性、被动地咀嚼负性思绪，同一问题被反复咀嚼却没有新信息进入。是 INTJ 常见的内耗来源。",
    body: [
      "它与大脑的默认模式网络（DMN）过度活跃相关。INTJ 强大的内在推演能力，在这里反而变成消耗——想得越多，越陷越深。",
      "反刍难以靠意志直接停止，但可以被结构限制：每天固定「担忧时间」集中处理，其余时间一旦反刍就记下、留到那个时段。这种刺激控制能显著减少反刍总量。",
    ],
    relatedStages: [3],
    related: ["embodied-cognition", "mindfulness"],
    refs: [{ who: "Nolen-Hoeksema", note: "确立反刍与抑郁、情绪内耗的稳定关联。" }],
  },
  {
    slug: "mindfulness",
    name: "正念",
    en: "Mindfulness",
    tagline: "把注意力从概念层拉回感官层",
    summary:
      "一种可训练的注意力技能：把注意力从概念、推演层拉回当下的感官层。对 INTJ 不是「放空」，而是重新接线 Se。",
    body: [
      "Kabat-Zinn 创立的正念减压（MBSR）已有大量实证：规律练习能降低反刍、改善情绪调节、增强注意。",
      "身体扫描、呼吸觉察这类练习，本质是在训练内感受与当下锚定——恰好对治「通透但悬浮」的状态。",
    ],
    relatedStages: [3],
    related: ["embodied-cognition", "interoception", "rumination"],
    refs: [{ who: "Kabat-Zinn", note: "创立 MBSR，奠定正念作为可实证干预的地位。" }],
  },
  {
    slug: "avoidant-attachment",
    name: "回避型依恋",
    en: "Avoidant Attachment",
    tagline: "靠自己最安全的代价",
    summary:
      "成年亲密关系中过度偏向自主、压抑对亲密需求的依恋风格。INTJ 的高独立常与之重叠。",
    body: [
      "依恋理论（Bowlby、Ainsworth）指出，早年与照料者的互动塑造了我们成年后亲密关系的模板。回避型的人学会了「靠自己最安全」，用降低需求来避免失望。",
      "破局不是逼自己热情，而是先识别模式：当想推开别人时，停下来问「我在保护什么」，再逐步练习暴露与接受。",
    ],
    relatedStages: [4],
    related: ["earned-security", "vulnerability"],
    refs: [{ who: "Bowlby & Ainsworth", note: "奠定依恋理论，界定回避 / 安全等风格。" }],
  },
  {
    slug: "earned-security",
    name: "习得性安全依恋",
    en: "Earned Security",
    tagline: "依恋风格不是终身判决",
    summary:
      "通过稳定的关系经验与反思，从非安全依恋发展出的安全感。它证明依恋是可以被重新学习的。",
    body: [
      "研究（Main 等）提出：即便早期是回避或焦虑依恋，成人后仍可发展出「习得性安全依恋」——靠的是反思自身模式、积累「暴露却被接住」的经验。",
      "第一步永远是识别：当想撤、想推开时，先看见那个模式，而不是顺从它。",
    ],
    relatedStages: [4],
    related: ["avoidant-attachment", "vulnerability"],
    refs: [{ who: "Main et al.", note: "提出 earned security（习得性安全依恋）概念。" }],
  },
  {
    slug: "vulnerability",
    name: "脆弱性",
    en: "Vulnerability",
    tagline: "深度联结的入口，不是弱点",
    summary:
      "暴露真实需要与不确定性的意愿。它被回避型人格当成弱点封死，却恰恰是信任、归属与联结的前提。",
    body: [
      "Brown 的研究论证：脆弱不是软弱，而是一切深度联结、信任与归属的入口。回避型恰恰把这个入口焊死了——不暴露需要，也就挡住了被真正看见的可能。",
      "对 INTJ 可操作的方式是渐进式自我暴露：从低风险的真实感受开始，观察世界并没有塌，每一次「暴露却被接住」都在重写旧模板。",
    ],
    relatedStages: [4],
    related: ["avoidant-attachment", "earned-security"],
    refs: [{ who: "Brené Brown", note: "论证脆弱是联结、信任与归属的前提。" }],
  },
  {
    slug: "individuation",
    name: "个体化",
    en: "Individuation",
    tagline: "把被排斥的自己重新整合进来",
    summary:
      "荣格描述的自我整合历程：把意识与无意识、理性与情感、光明面与阴影统合成一个完整的自我。",
    body: [
      "高阶 INTJ 的成熟，正是从「只认同强大理性的自己」，走向接纳并整合曾被排斥的部分——情感、脆弱、身体、依赖。",
      "阴影不会因被压抑而消失，只会在暗处操纵你。定期反思与真诚的关系反馈，是让阴影可见、从而不被它支配的方式。",
    ],
    relatedStages: [5],
    related: ["self-actualization", "generativity"],
    refs: [{ who: "Carl Jung", note: "分析心理学，提出个体化作为人格整合历程。" }],
  },
  {
    slug: "self-actualization",
    name: "自我实现",
    en: "Self-Actualization",
    tagline: "成为你所能成为的人",
    summary:
      "马斯洛描述的成熟状态：自主、真实、使命导向、能欣赏平常、拥有深度而非广泛的关系。",
    body: [
      "这套特征几乎是为成熟 INTJ 量身描述的画像——既坚持判断，也真诚向他人学习。",
      "它不是一个通关后的终点，而是一种需要持续维护的自洽状态：在不确定中仍能行动，不再需要「想清楚一切」才敢开始。",
    ],
    relatedStages: [5],
    related: ["individuation", "generativity"],
    refs: [{ who: "Maslow", note: "人本心理学，描述自我实现者的特征。" }],
  },
  {
    slug: "generativity",
    name: "生成性",
    en: "Generativity",
    tagline: "从优化自己，到建造超出自己的东西",
    summary:
      "Erikson 理论中成年成熟期的核心任务「生成性 vs 停滞」：把关注从自我转向培育下一代、贡献社会。",
    body: [
      "高阶 INTJ 的能量，从「优化自己」外溢为「建造对他人有用的东西」——带教、开源、写作、建立机制。这正是「建筑师」隐喻的落点。",
      "研究显示，生成性与更高的幸福感、意义感和晚年满意度稳定相关。它不是牺牲，而是成熟自我的自然外溢。",
    ],
    relatedStages: [5],
    related: ["individuation", "self-actualization"],
    refs: [{ who: "Erikson", note: "发展心理学，提出生成性 vs 停滞。" }],
  },
  {
    slug: "big-five",
    name: "大五人格",
    en: "Big Five / OCEAN",
    tagline: "本站的测量底盘",
    summary:
      "人格的五个广维：开放性（O）、尽责性（C）、外向性（E）、宜人性（A）、神经质（N）。学术界主流人格模型，重测信度与结构效度优于 MBTI。",
    body: [
      "INTJ 的典型画像是高开放性、低外向性、低宜人性、高尽责性。但同一类型内部，低阶与高阶的差异主要体现在：尽责性（尤其自律面）上升、宜人性回升、神经质下降。",
      "正因为如此，本站用大五而非 MBTI 来测量「成长」——它把 INTJ 的成长从玄学变成可被量表捕捉的维度变化。阶段自测即基于此。",
    ],
    relatedStages: [1, 2, 3, 4, 5],
    related: ["executive-function", "avoidant-attachment"],
    refs: [{ who: "Costa & McCrae", note: "大五人格的标准化（NEO-PI-R）。" }],
  },
];

export function getConcept(slug: string): Concept | undefined {
  return concepts.find((c) => c.slug === slug);
}
