---
title: 升级与回退指南
createTime: 2026/04/18 17:42:46
permalink: /guide/upgrade/
---

# 升级与回退指南

ResourceTool 使用 Docker 容器运行，数据库结构会在新版本启动时通过 Goose 自动升级。平时更新只需要 **先备份 → 拉镜像 → 重建容器 → 强刷浏览器**。

::: caution 升级前务必先备份
先到面板 **系统 → 备份还原** 点一次「立即备份」，确认成功后再拉镜像。**切勿在容器运行时直接复制 SQLite 文件**，避免拿到损坏的数据库副本。
:::

---

## 一、标准升级流程

::::: tabs

@tab:active 分步执行（推荐）

:::: steps

1. **拉取最新镜像**

   ```bash
   docker pull shutu736/resource-tool:latest
   ```

2. **重建并启动容器**

   ```bash
   cd /opt/resource-tool
   docker compose up -d
   ```

   ::: tip 优雅停机保护
   新版 `docker-compose.yml` 与 `docker-compose_max.yml` 均配置了 `stop_grace_period: 45s`，重启时旧容器会安全保存直链缓存并完成数据库检查点后再退出，避免下次冷启动变慢。
   :::

3. **观察启动日志**

   ```bash
   docker logs -f --tail 80 resource-tool
   ```

4. **强制刷新浏览器缓存**

   回到面板按 `Ctrl + Shift + R`（macOS 为 `Cmd + Shift + R`）强刷一次，确保加载最新前端资源。

::::

@tab 一键升级命令

```bash title="upgrade.sh"
cd /opt/resource-tool && \
docker pull shutu736/resource-tool:latest && \
docker compose up -d && \
docker logs -f --tail 50 resource-tool
```

:::::

---

## 二、老版本升到 v3.3.x 的重要变化

:::: card-grid cols="2"
::: card title="菜单入口重新分组" icon="material-symbols:menu"
新增独立的 **安全** 分组（活跃设备、拦截记录、安全策略）；品牌与 Logo 移至 **系统配置 → 品牌与 Logo**；注册准入与定时同步移至 **开服 → 实例配置**。有子管理员的请去「用户管理」核对新菜单勾选。
:::
::: card title="IP 黑白名单默认开启" icon="material-symbols:shield"
默认以「黑名单模式」开启（空规则不拦截）。切白名单模式前务必先点 **一键加入白名单**；万一误锁自己，设 `RESOURCE_IP_ACCESS_BYPASS=true` 重启即可临时绕过。
:::
::: card title="115 单账号并发上限" icon="material-symbols:speed"
全局「115 单账号在线播放上限」默认以 `5` 路生效，可在 **系统配置 → 播放与流控** 热更新调整为 `5`~`10` 路，无需重启。
:::
::: card title="日志自动切割归档" icon="material-symbols:description"
单份日志满 `2 MB` 自动切割归档并输出日常 `INFO` 记录，默认保留 `7` 天。可通过 `RESOURCE_LOG_MAX_SIZE_MB` 和 `RESOURCE_LOG_RETENTION_DAYS` 调节。
:::
::::

---

## 三、锁定指定版本与降级回退

::: danger 回退前先还原备份
新版本可能包含新的数据库结构变更，直接改回旧镜像可能无法启动。降级前务必先恢复升级前的备份数据。
:::

::: collapse accordion
- 如何锁定到指定版本（不跟随 `latest`）？

  修改 `docker-compose.yml` 中的 `image` 为具体版本标签：
  ```yaml title="docker-compose.yml" {3}
  services:
    resource-tool:
      image: shutu736/resource-tool:v.3.5.9.2
  ```

- 没配 115 自动备份时，如何手动冷备份整个 `/data`？

  先停容器再拷贝，保证 SQLite WAL 文件一致：
  ```bash
  docker compose stop resource-tool
  cp -r ./data ./data_backup_$(date +%Y%m%d_%H%M%S)
  docker compose start resource-tool
  ```

- 降级回退完整步骤

  1. 停止容器：`docker compose stop resource-tool`
  2. 还原升级前备份的 `/data` 目录
  3. 修改 `docker-compose.yml` 为目标旧版本标签
  4. 启动容器：`docker compose up -d`
:::
