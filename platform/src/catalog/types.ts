export type Academy = "junior" | "advanced";
export type EntryKind = "lesson" | "alphabet";
export type ReviewStatus = "original-review-pending" | "reviewed";
export interface CatalogEntry { id: string; legacyId: string; academy: Academy; kind: EntryKind; title: string; domain: string; stage: string; summary: string; reviewStatus: ReviewStatus; legacyHref: string; }
export interface PracticeGuide { goal:string; steps:string[]; transfer:string; criteria:string; hint:string; }
export interface LessonStory {scene:string;prompt:string;reveal:string;}
export interface LessonContent extends CatalogEntry { body: string; example: string; task: string; question: string; options: string[]; answer: number; explanation: string; objective?: string; misconception?: string; reference?: string; discoveryPrompt?: string; soundExample?: string; guide?: PracticeGuide; story?: LessonStory; }
export interface ChunkRef { id: string; academy: Academy; count: number; index: string; content: string; sha256: string; contentSha256: string; }
export interface CatalogManifest { schemaVersion: 1; revision: string; total: number; counts: Record<Academy, number>; kinds: Record<EntryKind, number>; chunks: ChunkRef[]; }
