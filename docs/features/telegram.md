---
title: Telegram 助手与签到
createTime: 2026/04/18 17:42:46
permalink: /features/telegram/
---

# Telegram 助手与签到

**菜单位置**：`概览 → 插件库 → Telegram 助手 / Telegram 签到`

Telegram 是 ResourceTool 频道监控、消息转发、搜片通知和自动签到的核心通道。

::: tip 如果服务器无法直连 Telegram
请先到 **系统 → 系统配置 → 基础参数** 配置好 HTTP 或 SOCKS5 代理并保存，再回来登录 Session 或启动 Bot。
:::

---

## 一、Telegram 助手（MTProto Session 与主 Bot）

::::: tabs

@tab:active 1. MTProto Session 登录（频道监控必备）

想要使用 **监控转发**、**监控转存** 或 **Telegram 签到**，必须先登录个人账号 Session（建议用小号）：

:::: steps

1. **获取 API ID 与 API Hash**

   打开 [my.telegram.org](https://my.telegram.org) → 登录 → 进入 **API development tools** 创建一个应用，复制 `App api_id` 和 `App api_hash` 填入面板。

2. **二选一完成登录**

   - **扫码登录（推荐）**：点生成二维码 → 手机 Telegram 进入 `设置 → 设备 → 连接桌面设备` 扫码确认。
   - **验证码登录**：填带国际区号的手机号（如 `+8613800138000`）→ 发送验证码 → 输入验证码。

3. **两步验证（如已开启）**

   账号开了 2FA 时页面会自动弹出密码框，输入云密码即可。登录成功后状态卡每 3 秒刷新显示在线；换号可点「重置并重新登录」。

::::

@tab 2. 主 Bot 配置（搜片、解锁与转发）

1. 在 Telegram 找 [@BotFather](https://t.me/BotFather) 发送 `/newbot` 创建机器人，复制 **Bot Token**。
2. 填入 **Telegram 助手 → 主 Bot 配置**：
   - **Bot Token**：刚才申请的 Token。
   - **白名单**：添加允许使用的 **个人用户 ID**（全功能）或 **群组 ID**（群友可搜片及解锁明文 HDHive 链接）。
   - **转发目标 Chat ID（可选）**：主 Bot 解锁结果自动转发到的频道/群组。
3. 保存后点击 **「启动 Bot」**，下方状态卡会显示运行状态与 `@bot_username`。

::: caution 一定要填白名单
白名单**留空会拒绝所有人访问**，至少把你自己的 Telegram User ID 加进去！
:::

::: collapse
- 主 Bot 常用命令一览

  | 命令 | 说明 |
  |------|------|
  | `/start` | 打开交互主菜单 |
  | `/search 关键词` | 搜索 TMDB + HDHive 影视资源 |
  | `/show_hdhive_users_info` | 查看所有 HDHive 账号额度、积分与状态 |
  | `/logs` | 查看最近系统日志 |
  | `/version` | 查看当前 RT 版本与运行时间 |
:::

:::::

---

## 二、Telegram 签到 <Badge type="info" text="插件库 → Telegram 签到" />

页内标题为 **Telegram Bot 指令任务**。只要登好了 MTProto Session，就能让 RT 每天定时替你给其他 Emby 服 Bot 或福利 Bot 发签到指令，再也不怕忘签到掉号！

:::: card-grid cols="2"
::: card title="灵活调度与防风控" icon="material-symbols:schedule"
- 填写目标 `@bot_username` 与发送指令（默认 `签到`，可改 `/checkin` 等）。
- 支持 **Cron 固定时间** 或 **随机时间段**（推荐，例如 `06:00 ~ 12:00` 每天随机抽一个时刻发送，更像真人）。
- 支持配置超时秒数（默认 60s）、失败重试次数与间隔。
:::
::: card title="一键测试与完整执行记录" icon="material-symbols:history"
- 任务列表直接显示 **下次执行时间**，支持开关启停和手动点 **「执行」** 立刻测试。
- 下方 **执行记录** 完整留存每次指令、成功/失败状态、对方 Bot 回复原文、耗时（ms）与时间，支持单条删除或清空。
:::
::::
