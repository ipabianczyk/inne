import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";
import type { EbookChapterData } from "../content/config";

export type EbookChapter = Omit<
  CollectionEntry<"blog">,
  "collection" | "data"
> & {
  collection: "ebook";
  data: EbookChapterData;
};

export async function getEbookChapters(): Promise<EbookChapter[]> {
  // Astro 4 infers an empty collection as unknown until it contains an entry.
  return ((await getCollection("ebook")) ?? []) as EbookChapter[];
}
