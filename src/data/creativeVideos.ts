/**
 * CREATIVE STUDIO — VIDEO EDITING, PHOTOGRAPHY & VISUAL DIRECTION DATA
 * -----------------------------------------------------------------------------
 * Per Nourredine Hamed's CV: Video editing (CapCut, Adobe Premiere Pro) and
 * photography / photo editing (Adobe Lightroom, image processing & color
 * correction) across personal and paid projects.
 *
 * Intentionally contains zero fabricated portfolio video samples until
 * real reels/cuts are ready to publish in `creativeVideos`.
 */

export type VideoFormat = "16:9" | "9:16";

export type CreativeCategory =
  | "Showreel"
  | "Short-Form Editing"
  | "Podcast & Talking-Head"
  | "Storytelling & Pacing"
  | "Color Grading"
  | "Sound Design"
  | "Before & After";

export const CREATIVE_CATEGORIES: ReadonlyArray<CreativeCategory> = [
  "Showreel",
  "Short-Form Editing",
  "Podcast & Talking-Head",
  "Storytelling & Pacing",
  "Color Grading",
  "Sound Design",
  "Before & After",
];

export interface CreativeVideoEntry {
  id: string;
  code: string;
  title: string;
  format: VideoFormat;
  category: CreativeCategory;
  year: string;
  duration: string;
  role: string;
  summary: string;
  tools: string[];
  thumbnailSrc: string | null;
  videoSrc: string | null;
  breakdownNotes?: string[];
  comparison?: {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
  };
}

/**
 * Intentionally empty until real video portfolio samples are added.
 */
export const creativeVideos: CreativeVideoEntry[] = [];

export interface CreativeDisciplineSlot {
  code: string;
  title: string;
  format: VideoFormat;
  category: CreativeCategory;
  statusLabel: string;
  aspectNote: string;
  description: string;
}

/**
 * Editorial gallery structure showing every video discipline supported by
 * the Creative Studio, clearly labelled "Coming soon" until real cuts are added.
 */
export const creativeDisciplineSlots: CreativeDisciplineSlot[] = [
  {
    code: "REEL // 00",
    title: "Signature Editing Showreel",
    format: "16:9",
    category: "Showreel",
    statusLabel: "Coming soon",
    aspectNote: "16:9 WIDESCREEN · 24 FPS",
    description:
      "Dedicated centerpiece reel showcasing rhythm, visual cohesion, transitions, and narrative edits.",
  },
  {
    code: "CUT // 01",
    title: "Short-Form Vertical Cuts",
    format: "9:16",
    category: "Short-Form Editing",
    statusLabel: "Coming soon",
    aspectNote: "9:16 VERTICAL · CAPCUT / PREMIERE PRO",
    description:
      "High-retention vertical storytelling driven by kinetic pacing, tight audio cues, and clean typography.",
  },
  {
    code: "VOICE // 02",
    title: "Podcast & Talking-Head Editing",
    format: "16:9",
    category: "Podcast & Talking-Head",
    statusLabel: "Coming soon",
    aspectNote: "16:9 MULTI-CAM · DIALOGUE",
    description:
      "Structured multi-angle dialogue cuts, clarity-first pacing, visual callouts, and conversational flow.",
  },
  {
    code: "PACE // 03",
    title: "Storytelling & Pacing Studies",
    format: "16:9",
    category: "Storytelling & Pacing",
    statusLabel: "Coming soon",
    aspectNote: "16:9 NARRATIVE · TIMELINE",
    description:
      "Intentional scene structure, tension-and-release rhythm, and visual continuity across sequences.",
  },
  {
    code: "GRADE // 04",
    title: "Color Grading & Photo Correction",
    format: "16:9",
    category: "Color Grading",
    statusLabel: "Coming soon",
    aspectNote: "PREMIERE PRO · ADOBE LIGHTROOM",
    description:
      "Balanced exposure, skin-tone fidelity, and atmospheric color correction across video and photography.",
  },
  {
    code: "AUDIO // 05",
    title: "Sound Design & Mix Architecture",
    format: "16:9",
    category: "Sound Design",
    statusLabel: "Coming soon",
    aspectNote: "STEMS · FOLEY · AMBIENCE",
    description:
      "Layered foley, risers, dialogue cleanup, and dynamic mix pacing that anchor the cut.",
  },
  {
    code: "SPLIT // 06",
    title: "Before & After Timeline Comparisons",
    format: "16:9",
    category: "Before & After",
    statusLabel: "Coming soon",
    aspectNote: "INTERACTIVE A/B SLIDER",
    description:
      "Interactive raw-vs-graded and rough-cut-vs-final breakdowns powered by a built-in split comparator.",
  },
];
