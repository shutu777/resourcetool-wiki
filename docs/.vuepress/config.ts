import { createRequire } from "node:module";
import path from "node:path";
import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import { plumeTheme } from "vuepress-theme-plume";

const require = createRequire(import.meta.url);
const plumeRequire = createRequire(require.resolve("vuepress-theme-plume/package.json"));
const mdPowerDir = path.dirname(plumeRequire.resolve("vuepress-plugin-md-power/package.json"));

export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title: "ResourceTool Wiki",
  description: "ResourceTool 官方文档 — 一站式影视资源自动化管理平台",

  head: [
    ["link", { rel: "icon", href: "/logo.png" }],
    ["meta", { name: "theme-color", content: "#3b82f6" }],
  ],

  theme: plumeTheme({
    // Hot-reloadable config is in plume.config.ts
    hostname: "https://wiki.resourcetool.pro/",
    docsRepo: "shutu777/ResourceTool-Wiki",
    docsDir: "docs",
    docsBranch: "main",
    editLink: false,
    markdown: {
      collapse: true,
      field: true,
      timeline: true,
      table: true,
      mermaid: true,
    },
  }),

  bundler: viteBundler({
    viteOptions: {
      resolve: {
        alias: {
          "vuepress-plugin-md-power/components": path.join(mdPowerDir, "dist/client/components"),
        },
      },
    },
  }),
});
