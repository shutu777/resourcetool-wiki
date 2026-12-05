---
title: 活跃设备
createTime: 2026/05/02
permalink: /features/emby-sessions/
---

# 活跃设备

<Badge type="tip" text="开服版 · 5 秒自动刷新" />
**菜单位置**：`安全 → 活跃设备`

实时查看所有实例最近 **3 天** 的登录与播放设备，原生兼容 **Emby** 与 **Nova**（合并展示 Nova 网页端与未播放客户端会话），每 5 秒自动静默刷新，支持按用户名、设备名、IP、客户端、Device ID、UA 秒搜。

---

## 一、交互式「客户端占比」仪表盘

:::: card-grid cols="2"
::: card title="渐变圆环 + 全景分段条" icon="material-symbols:donut-large"
统计前 10 类客户端占比（Infuse / VidHub / SenPlayer / Yamby / Emby Web 等，其余合并为「其他」，第一名带 `主力` 徽章），鼠标悬停圆环或卡片时中心实时切换显示占比与设备台数。
:::
::: card title="点击一键筛选设备" icon="material-symbols:filter-alt"
点击任意非「其他」客户端卡片或圆环段，下方所有实例列表立刻只显示该客户端设备；再次点击或点「清除筛选」还原。
:::
::::

---

## 二、按实例分组查看与停播 / 踢下线

每个实例下分为 **播放中**（默认展开，展示封面、4K/编码/音轨规格标签、平滑推进进度条、用户真实头像、客户端型号、真实 IP 与 Device ID）、**在线**（5 分钟内有活动，默认展开）与 **离线**（3 天内非在线，默认折叠）。

:::: card-grid cols="2"
::: card title="停止（仅播放中卡片）" icon="material-symbols:stop-circle"
向播放器发送远程停播指令，中断当前视频播放但保留登录态；若客户端不支持远程停播，会自动回退踢下线并给出明确提示。
:::
::: card title="踢下线（所有带 Device ID 卡片）" icon="material-symbols:logout"
直接注销该设备在 Emby / Nova 的登录态（统一走标准设备注销接口）。未播放设备踢后立刻消失；正在播放的设备标为「已踢下线」，下次请求收到 `401` 引导重新登录。
:::
::::
