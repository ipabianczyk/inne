import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config";

interface MarkdownNode {
  type: string;
  url?: string;
  children?: MarkdownNode[];
}

function rewriteBasePaths() {
  const basePath = new URL(SITE.website).pathname.replace(/\/+$/, "");

  return (tree: MarkdownNode) => {
    const visit = (node: MarkdownNode) => {
      if (
        (node.type === "link" || node.type === "image") &&
        node.url?.startsWith("/") &&
        !node.url.startsWith("//") &&
        node.url !== basePath &&
        !node.url.startsWith(`${basePath}/`)
      ) {
        node.url = `${basePath}${node.url}`;
      }

      node.children?.forEach(visit);
    };

    visit(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  base: "/inne",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    react(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [
      remarkToc,
      [
        remarkCollapse,
        {
          test: "Table of contents",
        },
      ],
      rewriteBasePaths,
    ],
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
});
