import homepageData from "@/data/homepage.json";

export const copy = homepageData;
export const { global: globalCopy, sections } = copy;

export type TextSegment = { text: string; emphasis?: boolean };
