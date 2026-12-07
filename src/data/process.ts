export interface ProcessStage {
  stage: string;
  title: string;
  description: string;
}

export const processStages: ProcessStage[] = [
  {
    stage: "STAGE 01",
    title: "Brief & Footage",
    description: "Share your vision, references, and raw clips.",
  },
  {
    stage: "STAGE 02",
    title: "Story & Edit",
    description: "Narrative assembly, rhythm, and retention pacing.",
  },
  {
    stage: "STAGE 03",
    title: "Sound & Color",
    description: "Clean dialogue mix and cohesive visual grade.",
  },
  {
    stage: "STAGE 04",
    title: "Review & Delivery",
    description: "Collaborative tweaks and ready-to-publish masters.",
  },
];
