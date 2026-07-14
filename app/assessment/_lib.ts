// 自测共享逻辑：维度元信息、两套题目（15 题速测 + IPIP-NEO-60 完整版）、计分与阶段匹配
// IPIP-NEO-60 条目来自 International Personality Item Pool（ipip.ori.org），公有领域，可自由使用。
// 计分键依据 Maples-Keller et al. (2019) 的 IPIP-NEO-60 量表（每维度 12 题）。

export type DimKey = "O" | "C" | "E" | "A" | "N";

export const dimMeta: Record<
  DimKey,
  { name: string; en: string; tone: "intj" | "sci" }
> = {
  O: { name: "开放性", en: "Openness", tone: "intj" },
  C: { name: "尽责性", en: "Conscientiousness", tone: "sci" },
  E: { name: "外向性", en: "Extraversion", tone: "intj" },
  A: { name: "宜人性", en: "Agreeableness", tone: "intj" },
  N: { name: "神经质", en: "Neuroticism", tone: "sci" },
};

export const order = ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"];
export const dimGroups: DimKey[] = ["O", "C", "E", "A", "N"];

// ───────── 15 题速测（每维度 3 题，含反向题）─────────
export type Q = { id: number; dim: DimKey; text: string; reverse: boolean };

export const quickQuestions: Q[] = [
  // 开放性
  { id: 1, dim: "O", text: "我喜欢思考抽象、理论性的问题，即使暂时用不上。", reverse: false },
  { id: 2, dim: "O", text: "我对新想法、新可能性充满好奇，常主动探索未知领域。", reverse: false },
  { id: 3, dim: "O", text: "我更偏好熟悉、可预测的事物，而不喜欢新奇体验。", reverse: true },
  // 尽责性
  { id: 4, dim: "C", text: "我做事有条理，习惯提前做计划再行动。", reverse: false },
  { id: 5, dim: "C", text: "我容易拖延，常常拖到最后一刻才动手。", reverse: true },
  { id: 6, dim: "C", text: "一旦定下目标，我通常能坚持把它完成。", reverse: false },
  // 外向性
  { id: 7, dim: "E", text: "在社交场合里我通常精力充沛、乐于表达。", reverse: false },
  { id: 8, dim: "E", text: "我更享受独处，社交活动容易让我疲惫。", reverse: true },
  { id: 9, dim: "E", text: "我会主动发起对话、组织或推动一件事。", reverse: false },
  // 宜人性
  { id: 10, dim: "A", text: "我很容易察觉并照顾到别人的感受。", reverse: false },
  { id: 11, dim: "A", text: "我习惯直接指出问题，哪怕会让对方不舒服。", reverse: true },
  { id: 12, dim: "A", text: "我倾向于信任他人，愿意合作而非对抗。", reverse: false },
  // 神经质
  { id: 13, dim: "N", text: "面对压力时我容易焦虑，情绪波动比较大。", reverse: false },
  { id: 14, dim: "N", text: "我通常能保持情绪平稳，不容易被外界扰动。", reverse: true },
  { id: 15, dim: "N", text: "批评或挫折会让我长时间陷入低落。", reverse: false },
];

export const scale = [
  { v: 1, label: "非常不同意" },
  { v: 2, label: "不太同意" },
  { v: 3, label: "中立" },
  { v: 4, label: "比较同意" },
  { v: 5, label: "非常同意" },
];

// ───────── IPIP-NEO-60 完整版（公有领域，每维度 12 题）─────────
// reverse: true 表示该题反向计分（作答值取 6 - v）
export const ipipItems: Q[] = [
  // 神经质 N
  { id: 1, dim: "N", text: "我常常为各种事情担忧。", reverse: false },
  { id: 2, dim: "N", text: "我很容易就感到压力。", reverse: false },
  { id: 3, dim: "N", text: "我很容易发怒。", reverse: false },
  { id: 4, dim: "N", text: "我会大发脾气。", reverse: false },
  { id: 5, dim: "N", text: "我经常感到情绪低落。", reverse: false },
  { id: 6, dim: "N", text: "我不太喜欢自己。", reverse: false },
  { id: 7, dim: "N", text: "我发现很难主动去接近别人。", reverse: false },
  { id: 8, dim: "N", text: "我很容易被别人吓住。", reverse: false },
  { id: 9, dim: "N", text: "我很少过度放纵自己。", reverse: true },
  { id: 10, dim: "N", text: "我能控制自己的欲望。", reverse: true },
  { id: 11, dim: "N", text: "在压力下我依然保持冷静。", reverse: true },
  { id: 12, dim: "N", text: "即使在紧张的局面里我也很镇定。", reverse: true },
  // 外向性 E
  { id: 13, dim: "E", text: "我很容易交到朋友。", reverse: false },
  { id: 14, dim: "E", text: "我和别人相处时表现得很自在。", reverse: false },
  { id: 15, dim: "E", text: "我喜欢大型聚会。", reverse: false },
  { id: 16, dim: "E", text: "我尽量避开人群。", reverse: true },
  { id: 17, dim: "E", text: "我乐于带头、指挥别人。", reverse: false },
  { id: 18, dim: "E", text: "我努力去领导他人。", reverse: false },
  { id: 19, dim: "E", text: "我总是忙个不停。", reverse: false },
  { id: 20, dim: "E", text: "我总是闲不下来。", reverse: false },
  { id: 21, dim: "E", text: "我喜欢刺激。", reverse: false },
  { id: 22, dim: "E", text: "我追求冒险。", reverse: false },
  { id: 23, dim: "E", text: "我过得很开心。", reverse: false },
  { id: 24, dim: "E", text: "我热爱生活。", reverse: false },
  // 开放性 O
  { id: 25, dim: "O", text: "我有生动的想象力。", reverse: false },
  { id: 26, dim: "O", text: "我喜欢做白日梦。", reverse: false },
  { id: 27, dim: "O", text: "我相信艺术的重要性。", reverse: false },
  { id: 28, dim: "O", text: "我不喜欢艺术。", reverse: true },
  { id: 29, dim: "O", text: "我的情绪体验很强烈。", reverse: false },
  { id: 30, dim: "O", text: "我不容易被自己的情绪左右。", reverse: true },
  { id: 31, dim: "O", text: "我更愿意守着我熟悉的东西。", reverse: true },
  { id: 32, dim: "O", text: "我不喜欢改变的想法。", reverse: true },
  { id: 33, dim: "O", text: "我回避哲学讨论。", reverse: true },
  { id: 34, dim: "O", text: "我对理论探讨不感兴趣。", reverse: true },
  { id: 35, dim: "O", text: "我倾向于把票投给自由派候选人。", reverse: false },
  { id: 36, dim: "O", text: "我相信世上只有一个真正的宗教。", reverse: true },
  // 宜人性 A
  { id: 37, dim: "A", text: "我信任别人。", reverse: false },
  { id: 38, dim: "A", text: "我相信别人怀有善意。", reverse: false },
  { id: 39, dim: "A", text: "为了占便宜我会欺骗。", reverse: true },
  { id: 40, dim: "A", text: "我会利用别人。", reverse: true },
  { id: 41, dim: "A", text: "我喜欢帮助别人。", reverse: false },
  { id: 42, dim: "A", text: "我很关心别人。", reverse: false },
  { id: 43, dim: "A", text: "我会辱骂别人。", reverse: true },
  { id: 44, dim: "A", text: "我会报复别人。", reverse: true },
  { id: 45, dim: "A", text: "我觉得自己比别人强。", reverse: true },
  { id: 46, dim: "A", text: "我对自己评价很高。", reverse: true },
  { id: 47, dim: "A", text: "我对无家可归者抱有同情。", reverse: false },
  { id: 48, dim: "A", text: "我对处境不如我的人感到同情。", reverse: false },
  // 尽责性 C
  { id: 49, dim: "C", text: "我能从容地处理各项任务。", reverse: false },
  { id: 50, dim: "C", text: "我知道如何把事情做成。", reverse: false },
  { id: 51, dim: "C", text: "我喜欢整洁有序。", reverse: false },
  { id: 52, dim: "C", text: "我的房间常常乱糟糟的。", reverse: true },
  { id: 53, dim: "C", text: "我说实话。", reverse: false },
  { id: 54, dim: "C", text: "我会违背自己的承诺。", reverse: true },
  { id: 55, dim: "C", text: "我工作很努力。", reverse: false },
  { id: 56, dim: "C", text: "我对自己和他人都设定高标。", reverse: false },
  { id: 57, dim: "C", text: "我能贯彻自己的计划。", reverse: false },
  { id: 58, dim: "C", text: "我很难开始做一件事。", reverse: true },
  { id: 59, dim: "C", text: "我常做出草率的决定。", reverse: true },
  { id: 60, dim: "C", text: "我做事不加思索。", reverse: true },
];

export function computeScores(
  answers: Record<number, number>,
  questions: Q[]
): Record<string, number> {
  const sums: Record<DimKey, number> = { O: 0, C: 0, E: 0, A: 0, N: 0 };
  const cnt: Record<DimKey, number> = { O: 0, C: 0, E: 0, A: 0, N: 0 };
  questions.forEach((q) => {
    const a = answers[q.id];
    if (!a) return;
    const val = q.reverse ? 6 - a : a;
    sums[q.dim] += val;
    cnt[q.dim] += 1;
  });
  const scores: Record<string, number> = {};
  (Object.keys(sums) as DimKey[]).forEach((k) => {
    scores[dimMeta[k].en] = cnt[k] ? Math.round((sums[k] / cnt[k] / 5) * 100) : 50;
  });
  return scores;
}

import { stages, type Stage } from "../stage/stageData";

export function locateStage(scores: Record<string, number>): Stage {
  let best = stages[0];
  let bestD = Infinity;
  for (const s of stages) {
    const lv: Record<string, number> = {};
    s.bigFive.forEach((b) => (lv[b.en] = b.level));
    const d = Math.sqrt(
      order.reduce((acc, en) => acc + Math.pow((scores[en] ?? 50) - lv[en], 2), 0)
    );
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}
