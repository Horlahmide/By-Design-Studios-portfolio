export interface EngagementModel {
  id: string;
  modelNumber: string;
  badge: string;
  title: string;
  description: string;
  isPopular?: boolean;
}

export const engagementModels: EngagementModel[] = [
  {
    id: "model-01",
    modelNumber: "MODEL 01",
    badge: "[FLEXIBLE]",
    title: "One-Time Project",
    description:
      "Dedicated editing or packaging for a single flagship video or launch.",
    isPopular: false,
  },
  {
    id: "model-02",
    modelNumber: "MODEL 02",
    badge: "[MOST POPULAR]",
    title: "Monthly Collaboration",
    description:
      "Consistent weekly or bi-weekly edits aligned to your upload schedule.",
    isPopular: true,
  },
  {
    id: "model-03",
    modelNumber: "MODEL 03",
    badge: "[PARTNER]",
    title: "Long-Term Partnership",
    description:
      "Ongoing creative direction, full-channel editing, and thumbnail packaging.",
    isPopular: false,
  },
];
