---
title: 仪表盘、日志与缓存管理
createTime: 2026/05/02
permalink: /features/overview/
---

# 仪表盘、日志与缓存管理

左侧菜单顶部的 **概览** 分组是你每天打开 ResourceTool 最常看的地方，包含「仪表盘」「系统日志」「插件库」「Emby 助手」「115 助手」「AI / MCP」「缓存管理」七个入口。

---

## 一、仪表盘 <Badge type="info" text="概览 → 仪表盘" />

仪表盘帮你一眼看清「服务器健不健康」「监控规则在不在跑」「这周转存了多少片」：

:::: card-grid cols="3"
::: card title="顶部 4 张硬件监控卡" icon="material-symbols:monitoring"
独立 5 秒轮询（切到后台自动暂停）：**CPU**（260° 仪表盘 + 型号 + 负载预警）、**内存**、**磁盘**、**网络**（实时上下行波形图 + 累计收发总量）。
:::
::: card title="中间 2 张运行状态卡" icon="material-symbols:cell-tower"
集中展示 **监控转发** 与 **监控转存** 的运行规则数、来源频道、HDHive 解锁标识、绑定 115 账号以及运行/停用状态。
:::
::: card title="底部 2 张近 7 日趋势图" icon="material-symbols:show-chart"
面积折线图汇总 **每周转发统计**（总计/普通/HDHive）与 **每周转存统计**（成功/已转存/失败），附单日峰值，带缓存秒开。
:::
::::

---

## 二、系统日志 <Badge type="info" text="概览 → 系统日志" />

排查播放失败、转存报错、Bot 没反应、防爆破拦截等问题，第一站就是 **系统日志**（顶栏也有实时日志快捷入口）。

:::: tabs

@tab:active 实时筛选与阅读

- **3 秒自动增量刷新**：顶部显示 `LIVE` / `PAUSED` 徽标，可随时暂停/恢复；单次拉取最多 500 条，页内按每次 120 条渐进加载，超大日志翻看也不卡顿。
- **11 个模块分类**：`全部`、`日常`、`302`、`Emby`、`115`、`Telegram`、`HDHive`、`缺集`、`授权`、`流控`、`Emby反代`。
- **5 个日志级别**：`ALL`、`INFO`、`DEBUG`、`WARN`、`ERROR`。
- **阅读小工具**：关键词搜索、自动换行切换、悬停单行复制、长文本与 JSON 自动折叠展开。

::: tip 查播放问题优先看哪两个分类？
看 **`302`**（取链、网盘模式、错误码 `RT-V01`~`RT-V07`）和 **`Emby反代`**（独立记录反代访问与真实客户端 IP，保留完整非敏感播放参数、以固定短摘要关联设备与播放会话，并在行末标注各项身份传入位置、放行依据与拒绝原因）。
:::

@tab 自动切割与维护工具

- **自动切割归档**：单份日志文件满 **`20 MB`** 自动切割归档（单前缀每天最多保留 20 份），默认保留 **`7 天`** 自动清理；可用环境变量 `RESOURCE_LOG_MAX_SIZE_MB` 和 `RESOURCE_LOG_RETENTION_DAYS` 调整。达到上限 75% 时底部体积标黄提醒。
- **手动切割归档**（剪刀图标）：立即把活跃日志打包归档并开启新空文件，可选「仅当前日志」或「全部今日日志」。
- **清零当日日志**（垃圾桶图标）：清空今日活跃日志（不可恢复），可选顺带删除今日已切割分片。
- **纯文本导出**（外链图标）：新标签按当前筛选导出当日最新一段日志（最多读末尾 16 MB / 10,000 条，仅限具备「系统日志」权限的管理账号）。

::::

---

## 三、缓存管理 <Badge type="info" text="概览 → 缓存管理" />

用户触发 302 播放或详情页预缓存后，拿到的 115 直链会暂存在这里复用，减少重复请求 115 接口（页面每 **10 秒** 自动静默刷新）。

:::: card-grid cols="2"
::: card title="状态高亮与画质解析" icon="material-symbols:hd"
- 卡片按 **`播放中`**（绿点呼吸灯）、**`已暂停`**（琥珀色）、**`未播放`**、**`状态未知`** 区分边框高亮。
- 自动从文件名解析 `4K UHD`、`1080P`、`Dolby Vision`、`HDR10+`、`HEVC`、`AV1`、`MKV` 等规格标签。
:::
::: card title="按 115 账号分组与快捷清理" icon="material-symbols:cleaning-services"
- 按 115 账号分组统计直链数、同播数、在线与播放人数，展示 `115 直链` / `秒传缓存` / `自备网盘` / `分享转存` / `同播副本` / `预缓存` 等来源标签。
- 倒计时剩 5 分钟内自动变黄；点击直链条或 Pickcode 一键复制；支持**删除选中**、**清空本账号**与**清空全部缓存**。
:::
::::

---

## 四、插件库 <Badge type="info" text="概览 → 插件库" />

插件库将常用网盘、签到与自动化工具做成卡片入口，点击直达对应文档：

<CardGrid :cols="{ sm: 1, md: 2, lg: 3 }">
  <LinkCard title="AI / MCP 智能接入" href="/features/mcp/" description="全站智能分级托管、三大 Bot 控制与 MediaTidy 智能识别整理" icon="material-symbols:smart-toy" />
  <LinkCard title="115 助手与运维插件" href="/features/pan115/" description="115 扫码、健康检查、签到、云下载" icon="material-symbols:cloud" />
  <LinkCard title="CloudDrive2 / 阿里 / 百度" href="/features/pan115/#三、clouddrive2-助手" description="CD2 gRPC 加速查询，阿里与百度扫码转存" icon="material-symbols:hard-drive" />
  <LinkCard title="Telegram 助手与签到" href="/features/telegram/" description="MTProto Session、主 Bot 与定时签到指令" icon="material-symbols:send" />
  <LinkCard title="HDHive 签到" href="/features/hdhive/#三、hdhive-签到" description="Open API 自动签到，支持普通与赌狗模式" icon="material-symbols:local-fire-department" />
</CardGrid>
