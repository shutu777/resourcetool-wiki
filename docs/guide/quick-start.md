---
title: 快速部署与上手
createTime: 2026/05/02
permalink: /guide/quick-start/
---

# 快速部署与上手

<Badge type="tip" text="v3.6.0" />
## ResourceTool 是做什么的？

**ResourceTool** 是一套把「找片 → 自动转存 → 302 直链看片 → 开服运营与安全防护」装进同一个面板的自动化管理平台，原生支持 **Emby / Nova** 双内核，以及 **115 / 阿里云盘 / 百度网盘 / CloudDrive2**。

:::: card-grid cols="3"
::: card title="省心找片与转存" icon="material-symbols:cloud-download"
对接 HDHive 与 Telegram 频道，自动识别 115 分享、磁力、电驴与阿里/百度链接并转存，失败自动重试。
:::
::: card title="不占宽带 302 看片" icon="material-symbols:play-circle"
通过 302 直链网关让播放器直接从网盘拉流，自动适配路径 / Pickcode / 分享 / 自备 / 原生全场景。
:::
::: card title="轻松开服与防爆破" icon="material-symbols:shield"
一站管好 Emby / Nova 多实例、用户权限、Bot 自助、求片签到，配合 IP 黑白名单与防爆破守住站点。
:::
::::

::: important 使用声明
ResourceTool 只是自动化管理工具，**本身不提供任何影视资源**。
:::

### 授权版本对比

<CardGrid :cols="{ sm: 1, md: 3, lg: 3 }">
  <Card title="基础版 · ¥129" icon="material-symbols:person">

<Badge type="info" text="个人 / 家庭自用" />

包含 **HDHive 搜索与助手**、**Telegram 监控与转存**、**115 / 阿里 / 百度 / CD2 插件**、**Emby 302 播放网关** 与 **系统管理/备份**。

  </Card>
  <Card title="开服版 · ¥299" icon="material-symbols:groups">

<Badge type="tip" text="多人共享 / 服主推荐" />

包含基础版全部功能 + **开服分组**（Emby 用户、实例配置、权限模板、Emby Bot、线路、邀请码、求片、公告、用户面板）+ **安全分组**（活跃设备、拦截记录、IP 黑白名单与防爆破）。

  </Card>
  <Card title="专业版 · ¥399" icon="material-symbols:auto-awesome">

<Badge type="warning" text="大库全自动维护" />

包含开服版全部功能 + **剧迷分组**（剧迷搜索、剧迷助手）+ **Telegram 实时搜索** + **缺集分组**（缺集补漏、最近入库）。

  </Card>
</CardGrid>

::: tip 授权小贴士
授权码与设备绑定，更换服务器或重装系统时可联系管理员换绑。
:::

---

## 5 分钟 Docker 部署

::: important 准备条件
- 一台 Linux 服务器（推荐 Ubuntu 20.04+ / Debian 11+）或支持 Docker 的 NAS
- 已安装 [Docker](https://docs.docker.com/engine/install/) 与 Docker Compose（未安装可执行 `curl -fsSL https://get.docker.com | sh`）
- 已经拿到可用的 ResourceTool 授权码
:::

::::: tabs

@tab:active Docker Compose（推荐）

:::: steps

1. **创建数据目录**

   ```bash
   mkdir -p /opt/resource-tool && cd /opt/resource-tool
   ```

2. **创建配置文件 `docker-compose.yml`**

   把第 `15` 行的 `RESOURCE_LICENSE` 替换成你自己的授权码：

   ```yaml title="docker-compose.yml" {15}
   services:
     resource-tool:
       image: shutu736/resource-tool:latest
       container_name: resource-tool
       restart: always
       stop_grace_period: 45s
       cap_drop:
         - SYS_PTRACE
       security_opt:
         - no-new-privileges:true
       network_mode: host
       volumes:
         - ./data:/data
       environment:
         - TZ=Asia/Shanghai
         - RESOURCE_LICENSE=你的授权码
         - GOMEMLIMIT=256MiB
         - GOGC=50
   ```

   ::: caution 务必持久化 `/data` 目录
   数据库、配置、日志、上传的 Logo 与缓存全部保存在 `/data`。不挂载的话，重建容器数据就会丢失。
   :::

3. **启动容器并观察日志**

   ```bash
   docker compose up -d && docker logs -f --tail 50 resource-tool
   ```

4. **打开面板**

   浏览器访问 `http://你的服务器IP:29999`。首次启动时页面会展示带进度条的启动页，核心就绪后**会自动进入登录页**，无需手动刷新。

::::

@tab Docker CLI（单条命令）

```bash title="docker-run.sh" {10}
docker run -d \
  --name resource-tool \
  --restart always \
  --stop-grace-period 45s \
  --cap-drop SYS_PTRACE \
  --security-opt no-new-privileges:true \
  --network host \
  -v /opt/resource-tool/data:/data \
  -e TZ=Asia/Shanghai \
  -e RESOURCE_LICENSE=你的授权码 \
  -e GOMEMLIMIT=256MiB \
  -e GOGC=50 \
  shutu736/resource-tool:latest
```

:::::

::: info 网络模式与端口说明
默认推荐 `network_mode: host`，这样主面板 `29999` 以及你在「Emby 助手」里自定义的任意 302 监听端口都会直接生效。如改用 bridge 模式，需自行映射面板端口与每个 302 端口。
:::

---

## 环境变量参考

大多数用户只需要配置 `RESOURCE_LICENSE`、`TZ`、`GOMEMLIMIT`、`GOGC` 即可；其余高级项按需添加：

:::: field-group

::: field RESOURCE_LICENSE
@type `string`
@required

ResourceTool 授权码，缺失或无效时容器无法启动。
:::

::: field TZ
@type `string`
@default `Asia/Shanghai`

容器时区，影响定时任务、系统日志与观影榜单的日历切分时间。
:::

::: field GOMEMLIMIT / GOGC
@type `string / number`
@default `256MiB / 50`

Go 运行时软内存上限与垃圾回收阈值；容器已默认内置启用（并为内置网页反代进程单独分配轻量内存预算，避免双进程内存叠加），小内存机器保持默认即可。
:::

::: field RESOURCE_WEB_PORT / RESOURCE_PORT
@type `number`
@default `29999 / 29998`

网页管理面板端口（Caddy）与内部后端 API 监听端口。
:::

::: field RESOURCE_SQLITE_CACHE_KB
@type `number`
@default `8000`
@unit `KiB`

SQLite 内存缓存大小（允许范围 `1024` ~ `262144`），大站点可适当调高提升查询吞吐。
:::

::: field RESOURCE_LOG_MAX_SIZE_MB / RESOURCE_LOG_RETENTION_DAYS
@type `number`
@default `2 MB / 7 天`

单份日志自动切割体积上限与过期日志自动保留天数。
:::

::: field RESOURCE_TRUSTED_PROXIES
@type `string`
@default `本机回环 + 私有内网段`

额外可信反代 / CDN 回源网段（逗号分隔，自动保留默认本机与内网段）；更推荐直接在后台「安全策略 → IP 黑白名单」中热更新配置。
:::

::: field RESOURCE_IP_ACCESS_BYPASS
@type `boolean`
@default `false`

紧急救命开关：设为 `true` 重启容器后临时绕过 IP 黑白名单，误锁自己时使用。
:::

::::

---

## 首次登录与新手起步顺序

浏览器打开 `http://你的服务器IP:29999`，默认管理员账号为 **`admin`** / 密码 **`admin`**。

::: caution 第一件事：立刻改密码
登录后点击右上角头像 → **个人资料**，第一时间修改默认密码。
:::

::: timeline card
- 配置代理（可选）
  time=第 1 步 · 需要访问 TG / TMDB 时 type=info

  前往 **系统 → 系统配置 → 基础参数** 填好 HTTP/SOCKS5 代理（115 流量默认直连，不受代理影响）。

- 先绑 1 个 115 账号
  time=第 2 步 · 最稳妥起步 type=tip

  前往 **概览 → 115 助手** 扫码绑定一个主号，确认 VIP 与容量读取正常。

- 跑通 Emby 302 播放
  time=第 3 步 · 核心体验 type=success

  前往 **概览 → Emby 助手** 填好 Emby / Nova 地址、API Key 和反代端口，用播放器连反代端口试播。

- 开启每日自动备份
  time=第 4 步 · 数据兜底 type=warning

  前往 **系统 → 备份还原**，设置每天 `03:30` 自动备份到 115 的 `/rt_backup`，保留 7 天。
:::

---

## 常见部署排错

::: collapse accordion
- 面板打不开怎么办？

  1. 检查容器状态：`docker ps | grep resource-tool`
  2. 查看报错日志：`docker logs --tail 100 resource-tool`
  3. 确认服务器防火墙 / 云厂商安全组已放行 `29999` 端口
  4. 检查 `RESOURCE_LICENSE` 是否有多余空格或拼写错误

- 29999 端口被占用怎么办？

  先运行 `ss -tlnp | grep 29999` 查看占用进程；如确实冲突，在 `docker-compose.yml` 添加 `- RESOURCE_WEB_PORT=你的新端口` 后重建容器即可。
:::

## 下一步推荐阅读

<CardGrid :cols="{ sm: 1, md: 2, lg: 2 }">
  <LinkCard title="使用须知与核心概念" href="/guide/prerequisites/" description="一图看懂三个 Bot、Session 与 302 播放模式" icon="material-symbols:menu-book" />
  <LinkCard title="115 助手与多网盘插件" href="/features/pan115/" description="扫码绑定 115，配好 CD2、阿里与百度助手" icon="material-symbols:cloud" />
</CardGrid>
