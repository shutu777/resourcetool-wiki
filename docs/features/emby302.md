---
title: Emby 助手（302 直链）
createTime: 2026/04/18 17:42:46
permalink: /features/emby302/
---

# Emby 助手（302 直链）

<Badge type="tip" text="核心播放引擎" />
**菜单位置**：`概览 → Emby 助手`

它的核心原理很简单：**在 Emby / Nova 和播放器之间架一层反代网关**。浏览海报、搜媒体库照常走 Emby / Nova；一点播放，网关把请求拦下来，直接向 115 拿到高速直链并 `302` 重定向给播放器——视频流量直接从 115 到你的设备，**不占服务器宽带**！

::: important 使用前提
所有 Emby / Nova 客户端（Infuse、VidHub、SenPlayer、Yamby、官方客户端等）**必须填写 RT 的反代端口或反代公网域名**，不能直连 Emby 原始端口。
:::

---

## 一、主从工作台与基本信息

桌面端顶部可「新增配置」并在多个 Emby / Nova 实例间自由切换，当前实例控制条支持**启用/停用**、内网/公网一键跳转和删除。左侧分为 **3 组 5 个配置区**（后 3 个区需先保存实例后解锁）。

:::: field-group

::: field 配置名称 & 媒体库类型
@required
@enum `Emby | Nova`

自定义实例名称，并选择后端内核类型（`Emby` 或 `Nova`）。它决定观影榜单品牌 Logo、插件指引及媒体库/会话接口适配。
:::

::: field Emby 内网地址 & API Key
@required

RT 容器能直连到的 Emby / Nova 地址（如 `http://127.0.0.1:8096`），以及在 Emby / Nova 后台新建的 API 密钥。
:::

::: field 反代端口 & 公网地址
@required

RT 监听的 302 反代端口（如 `8097`，不可与其他实例冲突）；公网地址用于展示与快捷跳转（如 `https://emby.example.com`）。
:::

::: field 默认 115 账号
@required

选择在「115 助手」中绑定好的源账号，作为默认出链账号。
:::

::::

---

## 二、工作模式（按你的 STRM 类型选择）

> 注：**路径替换模式** 与 **Pickcode 模式** 二选一（互斥）；**分享模式** 是独立开关，**可与前两种模式同时开启**，完美适配混合 STRM 库！

::::: tabs

@tab:active 路径替换模式

适合 `.strm` 里写本地路径、挂载路径或 CD2 cloud URL 的媒体库（例如 `/Symedia媒体库/电影.mkv`、`/mnt/115/...`、`http://cd2:29798/static/http/.../False//115open/...`）。

1. **推荐接入 CD2**：先在「插件库 → CloudDrive2 助手」配好实例，在这里选中并填好「CD2 本地挂载前缀」（如 `/CloudNAS/CloudDrive`），查文件极快；选「无」则走 115 Cookie 搜索。
2. **自动生成路径映射**：点击页面里的 **「自动生成路径映射」**，粘贴任意一条 STRM 内容或 Emby 路径，向导自动算好映射规则一键应用。
3. **进阶负载池**：在 115 Cookie 搜索规则里支持源号负载池写法 `路径前缀 => 源1,源2 => 目标池` 与 `#` 注释。

@tab Pickcode 模式

适合 `.strm` 里直接包含 115 `pickcode` 或 `fileId` 的媒体库，原生兼容：
- `pickcode:abc123`
- `http://host/任意路径?pickcode=abc123`（兼容 `pick_code`、`pickCode`、`fileId`、`file_id`）
- NanShare 格式：`?redirect115&abc123&电影.mkv` 或 `?redirect115=abc123`
- 路径型：`/d/abc123.mkv`、`/d/abc123?/电影.mkv`、`/play115/abc123/...`

**Pickcode 秒传映射**：留空表示直接源号出链；需要多号分流时可配置单目标 `源 => 目标` 或多目标负载池 `源 => 目标1, 目标2`（自动避开满载账号）。

@tab 分享模式（可混用）

独立开关，打开后自动识别带 115 分享信息的 STRM：
- `share:分享码:提取码:文件ID:文件名`
- 查询参数：`?share_code=...&receive_code=...&id=...`
- NanShare 路径型：`/api/share115/...`（无提取码可省略 `receive_code`）

可配置 **分享秒传映射**（支持单目标或负载池），留空则走分享直链直接播放。

@tab Emby 原生播放兜底

- **不开启任何 302 模式**：直接透传走 Emby 原生播放。
- **作为备用线路**：**仅**对「共享·自动均衡」和「共享·源号直出」在 115 取链失败时生效，自动回退原生。
- **以下情况绝不降级原生**（防消耗宽带或绕过隔离）：「共享·定向分流」、「自备网盘」、以及存在身份异常或被安全拦截的请求。

:::::

---

## 三、流控、缓存与大屏（保存实例后解锁）

:::: card-grid cols="3"
::: card title="UA 与会话保护" icon="material-symbols:security"
- **UA 规则**：支持黑名单 / 白名单、普通关键词与 `regex:` 正则（附 6 条常用模板），支持配置例外用户（管理员默认不受限）。
- **异常切换保护**（默认开启）：同一次播放中设备 ID 突变、播放器变浏览器或操作系统突变时立刻中断当前会话（不封号、不扣设备数）。
:::
::: card title="详情页预缓存" icon="material-symbols:bolt"
- 打开电影/剧集详情页时后台提前准备直链，做到点播秒开；可分电影/剧集限制多版本上限、指定生效用户。
- **缓存有效期滑块**：`5 分钟 ~ 2 小时`（默认 30 分钟）。同 115 账号内置**实时播放优先插队**调度，真人点播、秒传、自备与分享请求会自动优先于后台预缓存和临时文件清理执行。
:::
::: card title="公开监控大屏" icon="material-symbols:tv"
- 一键开启并生成 64 位随机访问 Token 与免登录链接 `/monitor/<token>`，支持随时重新生成使旧链接失效。
:::
::::

::: tip 内置 302 极速播放与容灾优化（v3.3.10 强化）
- **高速取链主通道与智能回退**：115 直链、Pickcode 直通与秒传校验默认走更快的桌面端取链通道并自动兼容特殊格式提取码；遇非业务异常自动回退备用通道，风控/Cookie 失效/文件不存在等明确错误不盲目重试，避免放大风控。
- **秒传与目录全链路减请求**：Pickcode 秒传前优先轻量查元信息（异常按序回退），首次建多级临时目录优先单次直建完整路径；同时复用播放器加载信息时的媒体源路径、短时在线会话与内置 115 配置快照，减少重复向 Emby / Nova 与 115 发请求。
:::

## 相关阅读

<CardGrid :cols="{ sm: 1, md: 2, lg: 2 }">
  <LinkCard title="播放报错排查手册" href="/features/playback-errors/" description="播放器弹出 RT-V01 ~ RT-V07 提示视频？点这里秒查原因" icon="material-symbols:error" />
  <LinkCard title="公开监控大屏" href="/features/monitor/" description="了解监控大屏展示指标与安全防护细节" icon="material-symbols:tv" />
</CardGrid>
