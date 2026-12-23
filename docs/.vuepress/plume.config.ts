import { defineThemeConfig } from "vuepress-theme-plume";
import navbar from "./navbar.js";

export default defineThemeConfig({
  logo: "/logo-light.png",
  logoDark: "/logo.png",
  appearance: true,

  profile: {
    name: "ResourceTool",
    description: "一站式影视资源自动化管理平台",
  },

  navbar,

  social: [
    {
      icon: "github",
      link: "https://github.com/shutu777/ResourceTool-Wiki",
    },
    {
      icon: "docker",
      link: "https://hub.docker.com/r/shutu736/resource-tool",
    },
  ],

  navbarSocialInclude: ["github", "docker"],

  transition: {
    page: true,
    postList: true,
    appearance: "circle-clip",
  },

  outline: [2, 3],

  collections: [
    {
      type: "doc",
      dir: "guide",
      linkPrefix: "/guide/",
      title: "快速开始",
      sidebar: [
        { text: "快速部署与上手", link: "quick-start" },
        { text: "使用须知与核心概念", link: "prerequisites" },
        { text: "升级与回退指南", link: "upgrade" },
      ],
    },
    {
      type: "doc",
      dir: "features",
      linkPrefix: "/features/",
      title: "功能详解",
      sidebar: [
        {
          text: "概览与插件库",
          collapsed: false,
          items: [
            { text: "仪表盘、日志与缓存管理", link: "overview" },
            { text: "AI / MCP 智能接入", link: "mcp" },
            { text: "Emby 助手（302 直链）", link: "emby302" },
            { text: "播放报错排查手册", link: "playback-errors" },
            { text: "115 助手与多网盘插件", link: "pan115" },
            { text: "Telegram 助手与签到", link: "telegram" },
          ],
        },
        {
          text: "开服与用户面板",
          collapsed: false,
          items: [
            { text: "Emby 用户管理", link: "emby-user-mgmt" },
            { text: "实例配置、权限模板与 Bot", link: "emby-instances" },
            { text: "访问线路", link: "emby-lines" },
            { text: "邀请码与公告管理", link: "emby-codes" },
            { text: "签到与积分体系", link: "checkin-points" },
            { text: "求片管理", link: "media-requests" },
            { text: "用户面板指南", link: "user-panel" },
          ],
        },
        {
          text: "安全防护",
          collapsed: false,
          items: [
            { text: "活跃设备", link: "emby-sessions" },
            { text: "拦截记录", link: "emby-block-logs" },
            { text: "安全策略与 IP 黑白名单", link: "emby-security" },
          ],
        },
        {
          text: "剧迷、监控与补漏",
          collapsed: false,
          items: [
            { text: "剧迷搜索与剧迷助手", link: "gimy" },
            { text: "监控转发、转存与重试", link: "channel-monitors" },
            { text: "TG 搜索、缺集补漏与最近入库", link: "missing-fill" },
          ],
        },
        {
          text: "HDHive 与系统",
          collapsed: false,
          items: [
            { text: "HDHive 搜索、助手与签到", link: "hdhive" },
            { text: "用户权限、备份与系统配置", link: "system" },
            { text: "公开监控大屏", link: "monitor" },
          ],
        },
      ],
    },
    {
      type: "doc",
      dir: "faq",
      linkPrefix: "/faq/",
      title: "常见问题",
      sidebar: "auto",
    },
  ],

  footer: {
    message:
      'ResourceTool v3.6.0 官方文档 | <a href="https://github.com/shutu777/ResourceTool-Wiki" target="_blank">GitHub</a>',
    copyright: "Copyright © 2024-2026 ResourceTool",
  },
});
