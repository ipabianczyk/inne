import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

const require = createRequire(import.meta.url);
const regularFontFile = await readFile(
  require.resolve(
    "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff"
  )
);
const boldFontFile = await readFile(
  require.resolve(
    "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff"
  )
);

const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    {
      name: "IBM Plex Mono",
      data: regularFontFile.buffer.slice(
        regularFontFile.byteOffset,
        regularFontFile.byteOffset + regularFontFile.byteLength
      ),
      weight: 400,
      style: "normal",
    },
    {
      name: "IBM Plex Mono",
      data: boldFontFile.buffer.slice(
        boldFontFile.byteOffset,
        boldFontFile.byteOffset + boldFontFile.byteLength
      ),
      weight: 600,
      style: "normal",
    },
  ],
};

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await satori(postOgImage(post), options);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await satori(siteOgImage(), options);
  return svgBufferToPngBuffer(svg);
}
