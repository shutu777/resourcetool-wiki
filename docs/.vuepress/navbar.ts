import { defineNavbarConfig } from "vuepress-theme-plume";

export default defineNavbarConfig([
  { text: "首页", link: "/", icon: "material-symbols:home" },
  {
    text: "快速开始",
    icon: "material-symbols:rocket-launch",
    items: [
      { text: "快速部署与上手", link: "/guide/quick-start/", icon: "material-symbols:rocket-launch" },
      { text: "使用须知与核心概念", link: "/guide/prerequisites/", icon: "material-symbols:menu-book" },
      { text: "升级与回退指南", link: "/guide/upgrade/", icon: "material-symbols:upgrade" },
    ],
  },
  {
    text: "功能详解",
    icon: "material-symbols:extension",
    items: [
      {
        text: "概览与插件库",
        items: [
          { text: "仪表盘、日志与缓存", link: "/features/overview/", icon: "material-symbols:dashboard" },
          { text: "AI / MCP 智能接入", link: "/features/mcp/", icon: "material-symbols:smart-toy" },
          { text: "Emby 助手（302 直链）", link: "/features/emby302/", icon: "material-symbols:play-circle" },
          { text: "播放报错排查手册", link: "/features/playback-errors/", icon: "material-symbols:error" },
          { text: "115 助手与多网盘插件", link: "/features/pan115/", icon: "material-symbols:cloud" },
          { text: "Telegram 助手与签到", link: "/features/telegram/", icon: "material-symbols:send" },
        ],
      },
      {
        text: "开服与安全",
        items: [
          { text: "Emby 用户管理", link: "/features/emby-user-mgmt/", icon: "material-symbols:manage-accounts" },
          { text: "实例配置与 Emby Bot", link: "/features/emby-instances/", icon: "material-symbols:dns" },
          { text: "用户面板指南", link: "/features/user-panel/", icon: "material-symbols:person" },
          { text: "活跃设备", link: "/features/emby-sessions/", icon: "material-symbols:devices" },
          { text: "拦截记录", link: "/features/emby-block-logs/", icon: "material-symbols:gpp-maybe" },
          { text: "安全策略与 IP 黑白名单", link: "/features/emby-security/", icon: "material-symbols:shield" },
        ],
      },
      {
        text: "剧迷、监控、补漏与系统",
        items: [
          { text: "剧迷搜索与剧迷助手", link: "/features/gimy/", icon: "material-symbols:movie" },
          { text: "监控转发与自动转存", link: "/features/channel-monitors/", icon: "material-symbols:cell-tower" },
          { text: "TG 搜索与缺集补漏", link: "/features/missing-fill/", icon: "material-symbols:playlist-add-check" },
          { text: "HDHive 搜索与助手", link: "/features/hdhive/", icon: "material-symbols:local-fire-department" },
          { text: "用户、备份与系统配置", link: "/features/system/", icon: "material-symbols:tune" },
          { text: "公开监控大屏", link: "/features/monitor/", icon: "material-symbols:tv" },
        ],
      },
    ],
  },
  { text: "FAQ", link: "/faq/", icon: "material-symbols:help" },
]);
