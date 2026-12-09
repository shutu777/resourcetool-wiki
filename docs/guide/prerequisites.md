---
title: 使用须知与核心概念
createTime: 2026/04/18 21:40:00
permalink: /guide/prerequisites/
---

# 使用须知与核心概念

很多新手刚上手时容易搞混：「为什么有三个 Telegram Bot？」「Session 又是什么？」「STRM 类型和网盘模式怎么选？」。这一页用流程图 + 大白话一次讲透。

---

## 一、三个 Telegram Bot 与 MTProto Session 怎么分工？

ResourceTool 里共有 **3 种不同职责的 Bot**，加上 **1 个个人账号 Session**。它们**不是必须全配**，用到哪个配哪个就行；Bot Token 均在 Telegram 找 [@BotFather](https://t.me/BotFather) 申请。

```mermaid
flowchart LR
  S["个人号 MTProto Session\n(24h 实时盯梢已加入的频道)"] -->|整理脱敏转发| MB["主 Bot\n(Telegram 助手)"]
  S -->|识别分享/磁力自动入库| PAN["115 / 阿里 / 百度网盘"]
  U1["管理员 / 群友"] -->|搜片 · 解锁 · 查日志| MB
  U2["指定 115 账号用户"] -->|发链接直转 · 搜片直转| SB["副 Bot\n(绑定在单个 115 账号)"]
  SB --> PAN
  U3["Emby / Nova 开服用户"] -->|注册 · 续期 · 求片 · 签到 · 榜单| EB["Emby Bot\n(绑定在单个实例)"]
```

::::: tabs

@tab:active 主 Bot（Telegram 助手）

![主 Bot 菜单示例](/images/prerequisites-20260523141233952.png)

- **在哪里配**：`概览 → 插件库 → Telegram 助手`
- **适合谁用**：管理员与白名单群友（全站 1 个）
- **能做什么**：搜 HDHive 片源、查看 HDHive 账号额度、快捷开关监控转发、查看日志和版本号；把主 Bot 拉进目标频道设管理员后，负责把 Session 监听到的消息整理发出去。

@tab 副 Bot（115 助手）

![副 Bot 搜索与转存示例](/images/prerequisites-20260523141339740.png)
![副 Bot 转存通知示例](/images/prerequisites-20260523141408561.png)

- **在哪里配**：`概览 → 115 助手 → 编辑内置账号 → Telegram 副 Bot`
- **适合谁用**：多 115 账号合租/分人使用（每个内置 115 账号可绑 1 个）
- **能做什么**：给它发 115 分享链接、磁力、电驴、HDHive 链接，甚至阿里/百度链接（配了对应助手时），都会**直接转存到绑定的这个 115 账号**，通知也只发给独立配置的 Chat ID，多人互不串线。

@tab Emby Bot（实例配置）

![Emby Bot 菜单示例](/images/prerequisites-20260523141502162.png)

- **在哪里配**：`开服 → 实例配置 → Bot 配置` <Badge type="tip" text="开服版" />
- **适合谁用**：Emby / Nova 终端用户与服主（每个实例独立 1 个）
- **能做什么**：用户自助注册、绑定、续期、改密、换自备 115 Cookie、签到积分、求片、看观影榜单与踢设备；管理员直接在群里用 `/rt_*` 管人并接收安全拦截实时告警。

@tab MTProto Session（个人号）

- **在哪里配**：`概览 → 插件库 → Telegram 助手`
- **为什么必须配**：Telegram 官方不允许 Bot 主动监听别人的频道，所以必须用个人账号（建议小号）登录 Session 负责监听频道，再交给系统执行「监控转发」「监控转存」或「Telegram 签到」。
- **登录方式**：手机扫码登录 或 手机号验证码（支持两步验证 2FA）。

:::::

---

## 二、Emby 与 Nova 双内核支持

ResourceTool v3.3 同时原生兼容 **Emby** 和 **Nova** 两种媒体服务器：

:::: card-grid cols="2"
::: card title="Emby 服务器" icon="material-symbols:movie"
在「Emby 助手」里选媒体库类型为 `Emby`。观影榜单安装原版 **Playback Reporting** 插件，海报底部展示 `Playback Data by Emby`。
:::
::: card title="Nova 服务器" icon="material-symbols:live-tv"
在「Emby 助手」里选媒体库类型为 `Nova`。对齐新版 Nova 媒体库权限与全服批量下发加速（兼容旧版自动回退），同时适配会话合并与统一踢下线；观影榜单安装配套 **`playback-reporting`** 插件，海报底部展示 `by Nova`。
:::
::::

---

## 三、一图看懂 Emby 302 直链播放

::: important 核心铁律
播放器（Infuse / VidHub / SenPlayer / Yamby / 官方客户端）**必须连接 RT 的反代端口或反代公网域名**，不能直连 Emby 原始端口。
:::

```mermaid
flowchart LR
  P["播放器点击播放"] --> GW["RT 302 网关"]
  GW --> T{"识别 STRM 类型"}
  T -->|路径 / Pickcode / 分享| M{"判断用户网盘模式"}
  T -->|本地真实文件| N["Emby 原生播放"]
  M -->|共享·自动均衡| L1["源号 / 目标号负载池"]
  M -->|共享·源号直出| L2["固定源号"]
  M -->|共享·定向分流| L3["管理员指定账号池"]
  M -->|自备网盘| L4["用户自己的 115 Cookie"]
  M -->|原生播放| N
  L1 & L2 & L3 & L4 --> R["302 重定向 115 高速直链"]
```

:::: tabs

@tab:active 第一步：你的片库是什么 STRM？

| STRM 类型 | `.strm` 文件内容特征 | 配置重点 |
|-----------|---------------------|---------|
| **路径类 STRM** | 本地/挂载路径，或 CD2 cloud URL（`/115/电影/xxx.mkv`） | 配「路径映射」，强烈建议接入 CloudDrive2 加速 |
| **Pickcode 类 STRM** | 链接里带 `pickcode` 或 `fileId` | 选 Pickcode 模式，按需配多号秒传映射 |
| **分享类 STRM** | 链接里带 `share_code` / `receive_code` | 打开独立的「分享模式」开关（可与前两种混用！） |
| **原生媒体** | Emby 硬盘上的真实视频文件 | 选择「原生播放」或开启「原生备用线路」 |

@tab 第二步：用户走哪种网盘模式？

| 网盘模式 | 用谁的 115 账号拿直链 | 适用场景 |
|---------|---------------------|---------|
| **共享·自动均衡** | Emby 助手的源号 + 目标号负载池自动分摊 | 最省心，单号满载自动切空闲号 |
| **共享·源号直出** | 固定走 Emby 助手的默认源账号 | 个人自用或单号小服 |
| **共享·定向分流** | 管理员单独指定的一组 115 目标号池 | 把 VIP 与普通用户隔离在不同账号池 |
| **自备网盘** | 用户自己绑定的个人 115 Cookie | 大规模开服首选，风控和并发完全隔离 |
| **原生播放** | 跳过 115，直接走 Emby 服务器 | 本地盘媒体，或临时绕过 302 |

::::

---

## 四、导航菜单与文档一一对应

<CardGrid :cols="{ sm: 1, md: 2, lg: 3 }">
  <LinkCard title="概览与插件库" href="/features/overview/" description="仪表盘、系统日志、缓存管理、Emby 助手、115 助手与插件" icon="material-symbols:dashboard" />
  <LinkCard title="开服与用户面板" href="/features/emby-user-mgmt/" description="Emby 用户、实例配置、线路、邀请码、求片、公告与用户面板" icon="material-symbols:manage-accounts" />
  <LinkCard title="安全防护" href="/features/emby-security/" description="活跃设备、拦截记录、安全策略与 IP 黑白名单" icon="material-symbols:shield" />
  <LinkCard title="监控与转存" href="/features/channel-monitors/" description="监控转发、监控转存、转存重试与公开投稿页" icon="material-symbols:cell-tower" />
  <LinkCard title="缺集补漏" href="/features/missing-fill/" description="Telegram 搜索、缺集补漏（看板/执行记录）与最近入库" icon="material-symbols:playlist-add-check" />
  <LinkCard title="HDHive 与系统" href="/features/hdhive/" description="HDHive 搜索/助手/签到、用户权限、备份与系统配置" icon="material-symbols:tune" />
</CardGrid>
