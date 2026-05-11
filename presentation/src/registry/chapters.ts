import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import ThreePhases from "../chapters/02-three-phases/ThreePhases";
import { narrations as threePhasesNarrations } from "../chapters/02-three-phases/narrations";
import Preop from "../chapters/03-preop/Preop";
import { narrations as preopNarrations } from "../chapters/03-preop/narrations";
import Intraop from "../chapters/04-intraop/Intraop";
import { narrations as intraopNarrations } from "../chapters/04-intraop/narrations";
import Postop from "../chapters/05-postop/Postop";
import { narrations as postopNarrations } from "../chapters/05-postop/narrations";
import TechStack from "../chapters/06-tech-stack/TechStack";
import { narrations as techStackNarrations } from "../chapters/06-tech-stack/narrations";
import Bottleneck from "../chapters/07-bottleneck/Bottleneck";
import { narrations as bottleneckNarrations } from "../chapters/07-bottleneck/narrations";
import NeurosurgFuture from "../chapters/08-neurosurg-future/NeurosurgFuture";
import { narrations as nfNarrations } from "../chapters/08-neurosurg-future/narrations";
import Takeaway from "../chapters/09-takeaway/Takeaway";
import { narrations as takeawayNarrations } from "../chapters/09-takeaway/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "週一會診的入場",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "three-phases",
    title: "AI 在三個 phase 的角色",
    narrations: threePhasesNarrations,
    Component: ThreePhases,
  },
  {
    id: "preop",
    title: "術前規劃深挖",
    narrations: preopNarrations,
    Component: Preop,
  },
  {
    id: "intraop",
    title: "術中即時輔助",
    narrations: intraopNarrations,
    Component: Intraop,
  },
  {
    id: "postop",
    title: "術後預測與報告",
    narrations: postopNarrations,
    Component: Postop,
  },
  {
    id: "tech-stack",
    title: "三個技術骨架",
    narrations: techStackNarrations,
    Component: TechStack,
  },
  {
    id: "bottleneck",
    title: "四道高牆",
    narrations: bottleneckNarrations,
    Component: Bottleneck,
  },
  {
    id: "neurosurg-future",
    title: "神經外科尖端",
    narrations: nfNarrations,
    Component: NeurosurgFuture,
  },
  {
    id: "takeaway",
    title: "住院醫師的功課 + 結語",
    narrations: takeawayNarrations,
    Component: Takeaway,
  },
];
