import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStage, stageSlugs } from "../stageData";
import StageView from "../_components/StageView";

export function generateStaticParams() {
  return stageSlugs.map((lv) => ({ lv }));
}

export function generateMetadata({ params }: { params: { lv: string } }): Metadata {
  const stage = getStage(params.lv);
  if (!stage) return {};
  return {
    title: `Lv.${stage.lv} ${stage.name} · INTJ 成长地图`,
    description: stage.heroDesc,
  };
}

export default function StagePage({ params }: { params: { lv: string } }) {
  const stage = getStage(params.lv);
  if (!stage) notFound();
  return <StageView stage={stage} />;
}
