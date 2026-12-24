<script setup lang="ts">
import { RouteLink } from "vuepress/client";

const workflowSteps = [
  {
    step: "01",
    label: "资源发现",
    desc: "剧迷精准找片 · HDHive 聚合 · TG 频道监听与缺集扫描",
    tag: "多源联动",
    accent: "blue",
  },
  {
    step: "02",
    label: "自动转存",
    desc: "115 / 阿里 / 百度自动转存 · 失败自动重试队列",
    tag: "多盘协同",
    accent: "cyan",
  },
  {
    step: "03",
    label: "302 直链播放",
    desc: "STRM 自动识别 · 多号均衡 · 预缓存与原生兜底",
    tag: "秒开低延迟",
    accent: "indigo",
  },
  {
    step: "04",
    label: "开服与安全",
    desc: "Emby / Nova 双支持 · Bot 自助 · IP 黑白名单",
    tag: "全链路防护",
    accent: "emerald",
  },
];

const onboardingSteps = [
  {
    num: "01",
    title: "先看使用须知",
    desc: "搞清楚三个 Bot、MTProto Session 和几种网盘播放模式的区别，少走弯路。",
    link: "/guide/prerequisites/",
    cta: "阅读须知",
  },
  {
    num: "02",
    title: "五分钟 Docker 部署",
    desc: "复制 docker-compose.yml 一键启动，完成首次登录、改密与新手推荐配置。",
    link: "/guide/quick-start/",
    cta: "开始部署",
  },
  {
    num: "03",
    title: "接入网盘与 Emby",
    desc: "绑定 115 / 阿里 / 百度与 Emby 或 Nova 实例，跑通你的第一条自动化链路。",
    link: "/features/pan115/",
    cta: "配置网盘",
  },
];

const featureModules = [
  {
    group: "概览",
    title: "仪表盘、日志、AI / MCP 与缓存",
    desc: "实时看主机负载、自动切割系统日志、AI / MCP 中文管家与 Symedia (SA) 智能整理、302 缓存。",
    link: "/features/overview/",
    tags: ["仪表盘", "AI / MCP", "Symedia (SA)", "缓存管理"],
    color: "#3b82f6",
  },
  {
    group: "播放核心",
    title: "Emby 助手（302 直链）",
    desc: "自动识别路径、Pickcode、分享、自备与原生媒体，附 RT-V01 ~ V07 报错速查。",
    link: "/features/emby302/",
    tags: ["302 直链", "多号均衡", "报错排查"],
    color: "#6366f1",
  },
  {
    group: "插件库",
    title: "115 助手与多网盘插件",
    desc: "内置 115 扫码、健康检查、签到、回收站清理、云下载，以及 CD2、阿里和百度助手。",
    link: "/features/pan115/",
    tags: ["115 助手", "CD2", "阿里 / 百度"],
    color: "#0ea5e9",
  },
  {
    group: "开服",
    title: "用户、实例、线路与求片",
    desc: "兼容 Emby 与 Nova，覆盖权限模板、邀请码、公告、签到积分、求片与用户自助面板。",
    link: "/features/emby-user-mgmt/",
    tags: ["Emby 用户", "实例配置", "用户面板"],
    color: "#8b5cf6",
  },
  {
    group: "安全",
    title: "活跃设备、拦截与安全策略",
    desc: "客户端占比圆环仪表盘、统一拦截审计、IP 黑白名单、反代真实 IP 识别与自动拉黑。",
    link: "/features/emby-security/",
    tags: ["活跃设备", "拦截记录", "IP 黑白名单"],
    color: "#10b981",
  },
  {
    group: "监控",
    title: "频道监控转发与自动转存",
    desc: "通过 MTProto Session 实时监听 TG 频道，支持脱敏转发、自动转存与失败重试队列。",
    link: "/features/channel-monitors/",
    tags: ["监控转发", "监控转存", "转存重试"],
    color: "#f59e0b",
  },
  {
    group: "剧迷 & 补漏",
    title: "剧迷找片、缺集扫描与补漏",
    desc: "接入剧迷会员查看全季覆盖并一键转存，支持剧迷 / HDHive / TG 三渠道自动接力补齐缺集。",
    link: "/features/gimy/",
    tags: ["剧迷搜索", "剧迷助手", "缺集补漏", "最近入库"],
    color: "#ec4899",
  },
  {
    group: "HDHive & 系统",
    title: "HDHive 搜索、系统与监控大屏",
    desc: "HDHive 搜片解锁与自动签到、多管理员权限、自动备份还原、品牌定制与公开大屏。",
    link: "/features/hdhive/",
    tags: ["HDHive", "系统配置", "监控大屏"],
    color: "#14b8a6",
  },
];

const scenarios = [
  {
    badge: "个人 / 家庭自用",
    title: "只想省心找片、自动转存、流畅看片",
    desc: "不需要复杂的开服配置，只要配好 115、HDHive / Telegram 和 Emby 助手就能爽看。",
    links: [
      { text: "1. Docker 快速部署", to: "/guide/quick-start/" },
      { text: "2. 绑定 115 助手", to: "/features/pan115/" },
      { text: "3. 配置 Emby 302 直链", to: "/features/emby302/" },
      { text: "4. 频道自动转存 / HDHive 搜片", to: "/features/channel-monitors/" },
    ],
  },
  {
    badge: "Emby / Nova 服主",
    title: "多人共享、Bot 自助运营、防止被刷被爆破",
    desc: "用统一面板管好多个 Emby / Nova 实例、用户权限、积分求片和全链路安全防护。",
    links: [
      { text: "1. 实例配置与 Emby Bot", to: "/features/emby-instances/" },
      { text: "2. Emby 用户与权限模板", to: "/features/emby-user-mgmt/" },
      { text: "3. 用户面板与求片管理", to: "/features/user-panel/" },
      { text: "4. 活跃设备、拦截记录与安全策略", to: "/features/emby-security/" },
    ],
  },
];
</script>

<template>
  <div class="rt-home">
    <!-- Hero Section -->
    <section class="rt-hero">
      <div class="rt-hero-glow" aria-hidden="true" />
      <div class="rt-hero-grid" aria-hidden="true" />

      <div class="rt-container rt-hero-inner">
        <div class="rt-hero-copy">
          <div class="rt-badge">
            <span class="rt-badge-dot" />
            <span>v3.6.1 官方文档 · 剧迷接入、302 极速播放与全站 AI / MCP</span>
          </div>

          <h1 class="rt-hero-title">
            ResourceTool
            <span class="rt-hero-subtitle">一站式影视资源自动化管理平台</span>
          </h1>

          <p class="rt-hero-desc">
            把找片、频道监控转存、Emby / Nova 302 直链播放、开服运营与安全防护装进同一个面板。文档全部用大白话写清楚，对照界面菜单一步步配就能跑起来。
          </p>

          <div class="rt-hero-actions">
            <RouteLink to="/guide/quick-start/" class="rt-btn rt-btn-primary">
              <span>5 分钟快速部署</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10h11m0 0-4.2-4.2M15.5 10l-4.2 4.2"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </RouteLink>
            <RouteLink to="/guide/prerequisites/" class="rt-btn rt-btn-secondary">
              先看使用须知
            </RouteLink>
            <RouteLink to="/faq/" class="rt-btn rt-btn-ghost">
              常见问题 FAQ
            </RouteLink>
          </div>

          <div class="rt-hero-highlights">
            <div class="rt-highlight-item">
              <span class="rt-highlight-check">✓</span> Docker Compose 一键部署
            </div>
            <div class="rt-highlight-item">
              <span class="rt-highlight-check">✓</span> Emby &amp; Nova 双内核支持
            </div>
            <div class="rt-highlight-item">
              <span class="rt-highlight-check">✓</span> 115 / 阿里 / 百度多网盘
            </div>
            <div class="rt-highlight-item">
              <span class="rt-highlight-check">✓</span> IP 黑白名单与风控防护
            </div>
          </div>
        </div>

        <!-- Visual Workflow Console Preview -->
        <div class="rt-hero-visual">
          <div class="rt-console">
            <div class="rt-console-bar">
              <div class="rt-console-dots">
                <span /><span /><span />
              </div>
              <div class="rt-console-title">
                <img src="/logo-light.png" alt="ResourceTool" class="rt-console-logo light-only" />
                <img src="/logo.png" alt="ResourceTool" class="rt-console-logo dark-only" />
                <span>ResourceTool 自动化链路</span>
              </div>
              <span class="rt-console-pill">v3.6.1</span>
            </div>

            <div class="rt-console-body">
              <div
                v-for="item in workflowSteps"
                :key="item.step"
                class="rt-flow-row"
                :data-accent="item.accent"
              >
                <div class="rt-flow-step">{{ item.step }}</div>
                <div class="rt-flow-content">
                  <div class="rt-flow-head">
                    <span class="rt-flow-label">{{ item.label }}</span>
                    <span class="rt-flow-tag">{{ item.tag }}</span>
                  </div>
                  <p class="rt-flow-desc">{{ item.desc }}</p>
                </div>
              </div>
            </div>

            <div class="rt-console-foot">
              <span class="rt-status-live">
                <span class="rt-live-dot" />
                全流程自动化运行
              </span>
              <RouteLink to="/features/overview/" class="rt-console-link">
                查看页面总览 →
              </RouteLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3-Step Onboarding -->
    <section class="rt-section">
      <div class="rt-container">
        <div class="rt-section-head">
          <span class="rt-eyebrow">新手上路</span>
          <h2 class="rt-section-title">三步跑通你的 ResourceTool</h2>
          <p class="rt-section-desc">
            第一次接触也不用慌，按下面 1 → 2 → 3 的顺序看，半小时内就能把服务搭好。
          </p>
        </div>

        <div class="rt-steps-grid">
          <RouteLink
            v-for="item in onboardingSteps"
            :key="item.num"
            :to="item.link"
            class="rt-step-card"
          >
            <div class="rt-step-top">
              <span class="rt-step-num">{{ item.num }}</span>
              <span class="rt-step-arrow" aria-hidden="true">→</span>
            </div>
            <h3 class="rt-step-title">{{ item.title }}</h3>
            <p class="rt-step-desc">{{ item.desc }}</p>
            <span class="rt-step-cta">{{ item.cta }}</span>
          </RouteLink>
        </div>
      </div>
    </section>

    <!-- Feature Map aligned to RT v3.6.1 Navigation -->
    <section class="rt-section rt-section-tinted">
      <div class="rt-container">
        <div class="rt-section-head">
          <span class="rt-eyebrow">功能地图</span>
          <h2 class="rt-section-title">对照左侧菜单，想查哪个点哪个</h2>
          <p class="rt-section-desc">
            文档结构已与 ResourceTool v3.6.1 的界面分组完全对齐，每个页面都能找到对应的白话说明。
          </p>
        </div>

        <div class="rt-bento-grid">
          <RouteLink
            v-for="mod in featureModules"
            :key="mod.link"
            :to="mod.link"
            class="rt-bento-card"
            :style="{ '--card-accent': mod.color }"
          >
            <div class="rt-bento-head">
              <span class="rt-bento-group">{{ mod.group }}</span>
              <span class="rt-bento-arrow" aria-hidden="true">↗</span>
            </div>
            <h3 class="rt-bento-title">{{ mod.title }}</h3>
            <p class="rt-bento-desc">{{ mod.desc }}</p>
            <div class="rt-bento-tags">
              <span v-for="tag in mod.tags" :key="tag" class="rt-bento-tag">
                {{ tag }}
              </span>
            </div>
          </RouteLink>
        </div>
      </div>
    </section>

    <!-- Scenarios Guide -->
    <section class="rt-section">
      <div class="rt-container">
        <div class="rt-section-head">
          <span class="rt-eyebrow">按场景阅读</span>
          <h2 class="rt-section-title">不同用法，挑你需要的看就行</h2>
          <p class="rt-section-desc">
            不用把整本 Wiki 从头背到尾，根据你的实际使用场景直接跳到对应章节。
          </p>
        </div>

        <div class="rt-scenario-grid">
          <div v-for="sc in scenarios" :key="sc.badge" class="rt-scenario-card">
            <span class="rt-scenario-badge">{{ sc.badge }}</span>
            <h3 class="rt-scenario-title">{{ sc.title }}</h3>
            <p class="rt-scenario-desc">{{ sc.desc }}</p>
            <ul class="rt-scenario-links">
              <li v-for="l in sc.links" :key="l.to">
                <RouteLink :to="l.to" class="rt-scenario-link">
                  <span>{{ l.text }}</span>
                  <span aria-hidden="true">→</span>
                </RouteLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.rt-home {
  --rt-surface: var(--vp-c-bg);
  --rt-surface-soft: var(--vp-c-bg-soft);
  --rt-surface-elv: var(--vp-c-bg-elv);
  --rt-border: var(--vp-c-divider);
  --rt-text: var(--vp-c-text-1);
  --rt-muted: var(--vp-c-text-2);
  --rt-brand: var(--vp-c-brand-1);
  --rt-brand-2: var(--vp-c-brand-2);
  --rt-brand-soft: var(--vp-c-brand-soft);
  color: var(--rt-text);
  overflow-x: clip;
}

.rt-container {
  max-width: 1180px;
  margin-inline: auto;
  padding-inline: 24px;
}

/* ===== Hero ===== */
.rt-hero {
  position: relative;
  padding: 72px 0 68px;
  border-bottom: 1px solid var(--rt-border);
}

.rt-hero-glow {
  position: absolute;
  inset: -120px 0 auto;
  height: 520px;
  pointer-events: none;
  background:
    radial-gradient(48% 58% at 22% 28%, rgb(37 99 235 / 0.14), transparent 72%),
    radial-gradient(42% 54% at 80% 35%, rgb(99 102 241 / 0.12), transparent 72%);
}

[data-theme="dark"] .rt-hero-glow {
  background:
    radial-gradient(48% 58% at 22% 28%, rgb(59 130 246 / 0.2), transparent 72%),
    radial-gradient(42% 54% at 80% 35%, rgb(129 140 248 / 0.16), transparent 72%);
}

.rt-hero-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgb(148 163 184 / 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(148 163 184 / 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(75% 75% at 50% 35%, #000 35%, transparent 100%);
}

.rt-hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 44px;
  align-items: center;
}

.rt-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgb(37 99 235 / 0.22);
  background: var(--rt-brand-soft);
  color: var(--rt-brand);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 20px;
}

.rt-badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rt-brand);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 0.22);
}

.rt-hero-title {
  margin: 0 0 18px;
  font-size: clamp(36px, 4.4vw, 52px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: var(--rt-text);
  border: 0;
  padding: 0;
}

.rt-hero-subtitle {
  display: block;
  margin-top: 8px;
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 700;
  letter-spacing: -0.015em;
  background: linear-gradient(110deg, #2563eb 0%, #4f46e5 55%, #0ea5e9 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

[data-theme="dark"] .rt-hero-subtitle {
  background: linear-gradient(110deg, #60a5fa 0%, #818cf8 55%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
}

.rt-hero-desc {
  margin: 0 0 28px;
  max-width: 560px;
  font-size: 16px;
  line-height: 1.75;
  color: var(--rt-muted);
}

.rt-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
}

.rt-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none !important;
  transition: transform 0.18s ease, box-shadow 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.rt-btn svg {
  width: 17px;
  height: 17px;
}

.rt-btn-primary {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #ffffff !important;
  box-shadow: 0 8px 20px -6px rgb(37 99 235 / 0.55);
}

.rt-btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px -6px rgb(37 99 235 / 0.65);
}

.rt-btn-secondary {
  border: 1px solid var(--rt-border);
  background: var(--rt-surface-elv);
  color: var(--rt-text) !important;
}

.rt-btn-secondary:hover {
  border-color: var(--rt-brand);
  color: var(--rt-brand) !important;
  transform: translateY(-1px);
}

.rt-btn-ghost {
  color: var(--rt-muted) !important;
  padding: 0 12px;
}

.rt-btn-ghost:hover {
  color: var(--rt-brand) !important;
}

.rt-hero-highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  gap: 10px 24px;
}

.rt-highlight-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13.5px;
  color: var(--rt-muted);
}

.rt-highlight-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgb(16 185 129 / 0.14);
  color: #10b981;
  font-size: 11px;
  font-weight: 700;
}

/* ===== Console Preview Card ===== */
.rt-console {
  border-radius: 16px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface-elv);
  box-shadow:
    0 20px 50px -24px rgb(15 23 42 / 0.22),
    0 2px 8px -2px rgb(15 23 42 / 0.06);
  overflow: hidden;
}

[data-theme="dark"] .rt-console {
  box-shadow:
    0 24px 60px -24px rgb(0 0 0 / 0.65),
    inset 0 1px 0 rgb(255 255 255 / 0.05);
}

.rt-console-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid var(--rt-border);
  background: var(--rt-surface-soft);
}

.rt-console-dots {
  display: flex;
  gap: 6px;
}

.rt-console-dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--rt-border);
}

.rt-console-dots span:nth-child(1) { background: #f87171; }
.rt-console-dots span:nth-child(2) { background: #fbbf24; }
.rt-console-dots span:nth-child(3) { background: #34d399; }

.rt-console-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--rt-text);
}

.rt-console-logo {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  object-fit: contain;
}

.dark-only { display: none; }
[data-theme="dark"] .light-only { display: none; }
[data-theme="dark"] .dark-only { display: inline-block; }

.rt-console-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--rt-brand-soft);
  color: var(--rt-brand);
  font-size: 11.5px;
  font-weight: 600;
}

.rt-console-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rt-flow-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 11px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface);
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.rt-flow-row:hover {
  transform: translateX(3px);
  border-color: rgb(37 99 235 / 0.35);
}

.rt-flow-step {
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--rt-brand-soft);
  color: var(--rt-brand);
}

.rt-flow-row[data-accent="cyan"] .rt-flow-step {
  background: rgb(14 165 233 / 0.14);
  color: #0284c7;
}
[data-theme="dark"] .rt-flow-row[data-accent="cyan"] .rt-flow-step {
  color: #38bdf8;
}

.rt-flow-row[data-accent="indigo"] .rt-flow-step {
  background: rgb(99 102 241 / 0.14);
  color: #4f46e5;
}
[data-theme="dark"] .rt-flow-row[data-accent="indigo"] .rt-flow-step {
  color: #818cf8;
}

.rt-flow-row[data-accent="emerald"] .rt-flow-step {
  background: rgb(16 185 129 / 0.14);
  color: #059669;
}
[data-theme="dark"] .rt-flow-row[data-accent="emerald"] .rt-flow-step {
  color: #34d399;
}

.rt-flow-content {
  flex: 1;
  min-width: 0;
}

.rt-flow-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 3px;
}

.rt-flow-label {
  font-size: 14px;
  font-weight: 650;
  color: var(--rt-text);
}

.rt-flow-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--rt-surface-soft);
  color: var(--rt-muted);
}

.rt-flow-desc {
  margin: 0 !important;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--rt-muted);
}

.rt-console-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid var(--rt-border);
  background: var(--rt-surface-soft);
  font-size: 12.5px;
}

.rt-status-live {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--rt-muted);
  font-weight: 500;
}

.rt-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgb(16 185 129 / 0.22);
}

.rt-console-link {
  color: var(--rt-brand) !important;
  font-weight: 600;
  text-decoration: none !important;
}

/* ===== Sections ===== */
.rt-section {
  padding: 68px 0;
}

.rt-section-tinted {
  background: var(--rt-surface-soft);
  border-top: 1px solid var(--rt-border);
  border-bottom: 1px solid var(--rt-border);
}

.rt-section-head {
  text-align: center;
  max-width: 660px;
  margin: 0 auto 40px;
}

.rt-eyebrow {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--rt-brand);
  margin-bottom: 8px;
}

.rt-section-title {
  margin: 0 0 12px !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: clamp(24px, 2.8vw, 32px) !important;
  font-weight: 750;
  line-height: 1.25;
  color: var(--rt-text);
}

.rt-section-desc {
  margin: 0 !important;
  font-size: 15px;
  line-height: 1.7;
  color: var(--rt-muted);
}

/* ===== 3-Step Grid ===== */
.rt-steps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.rt-step-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 14px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface-elv);
  text-decoration: none !important;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.rt-step-card:hover {
  transform: translateY(-3px);
  border-color: rgb(37 99 235 / 0.45);
  box-shadow: 0 14px 30px -18px rgb(37 99 235 / 0.35);
}

.rt-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.rt-step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--rt-brand-soft);
  color: var(--rt-brand);
  font-size: 14px;
  font-weight: 800;
}

.rt-step-arrow {
  color: var(--rt-muted);
  font-size: 16px;
  transition: transform 0.2s ease, color 0.2s ease;
}

.rt-step-card:hover .rt-step-arrow {
  transform: translateX(3px);
  color: var(--rt-brand);
}

.rt-step-title {
  margin: 0 0 8px !important;
  font-size: 17px !important;
  font-weight: 700;
  color: var(--rt-text);
}

.rt-step-desc {
  margin: 0 0 18px !important;
  font-size: 14px;
  line-height: 1.65;
  color: var(--rt-muted);
  flex: 1;
}

.rt-step-cta {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--rt-brand);
}

/* ===== Bento Grid ===== */
.rt-bento-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.rt-bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 14px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface);
  text-decoration: none !important;
  overflow: hidden;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.rt-bento-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--card-accent, var(--rt-brand));
  opacity: 0.75;
  transition: opacity 0.2s ease;
}

.rt-bento-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--card-accent, #2563eb) 50%, var(--rt-border));
  box-shadow: 0 14px 28px -18px rgb(15 23 42 / 0.28);
}

.rt-bento-card:hover::before {
  opacity: 1;
}

.rt-bento-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.rt-bento-group {
  display: inline-block;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--card-accent, var(--rt-brand));
  background: color-mix(in srgb, var(--card-accent, #2563eb) 13%, transparent);
}

.rt-bento-arrow {
  font-size: 14px;
  color: var(--rt-muted);
  transition: transform 0.18s ease, color 0.18s ease;
}

.rt-bento-card:hover .rt-bento-arrow {
  transform: translate(2px, -2px);
  color: var(--card-accent, var(--rt-brand));
}

.rt-bento-title {
  margin: 0 0 8px !important;
  font-size: 15.5px !important;
  font-weight: 700;
  line-height: 1.35;
  color: var(--rt-text);
}

.rt-bento-desc {
  margin: 0 0 14px !important;
  font-size: 13px;
  line-height: 1.6;
  color: var(--rt-muted);
  flex: 1;
}

.rt-bento-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.rt-bento-tag {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--rt-surface-soft);
  color: var(--rt-muted);
  border: 1px solid var(--rt-border);
}

/* ===== Scenarios ===== */
.rt-scenario-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.rt-scenario-card {
  padding: 28px;
  border-radius: 16px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface-elv);
}

.rt-scenario-badge {
  display: inline-block;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--rt-brand-soft);
  color: var(--rt-brand);
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 12px;
}

.rt-scenario-title {
  margin: 0 0 8px !important;
  font-size: 19px !important;
  font-weight: 700;
  color: var(--rt-text);
}

.rt-scenario-desc {
  margin: 0 0 18px !important;
  font-size: 14px;
  line-height: 1.65;
  color: var(--rt-muted);
}

.rt-scenario-links {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rt-scenario-links li {
  margin: 0 !important;
}

.rt-scenario-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface);
  color: var(--rt-text) !important;
  font-size: 13.5px;
  font-weight: 550;
  text-decoration: none !important;
  transition: border-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
}

.rt-scenario-link:hover {
  border-color: var(--rt-brand);
  color: var(--rt-brand) !important;
  transform: translateX(3px);
}

/* ===== Responsive ===== */
@media (max-width: 1080px) {
  .rt-bento-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .rt-hero {
    padding: 48px 0 52px;
  }

  .rt-hero-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .rt-steps-grid {
    grid-template-columns: 1fr;
  }

  .rt-scenario-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .rt-container {
    padding-inline: 16px;
  }

  .rt-hero-highlights {
    grid-template-columns: 1fr;
  }

  .rt-bento-grid {
    grid-template-columns: 1fr;
  }

  .rt-section {
    padding: 48px 0;
  }

  .rt-scenario-card {
    padding: 20px;
  }
}
</style>
