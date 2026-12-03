# Midjourney for Activepieces

<img src="https://raw.githubusercontent.com/AceDataCloud/MidjourneyDify/99e1849c4fb0a9028d1f9662914035e371cdcc72/_assets/icon.png" alt="Midjourney" width="72">

[English](README.md)

通过 Midjourney Imagine 生成图片，再按原始任务 ID 查询结果。首版使用 Fast 模式生成新图，默认模型版本为 8.2。使用前需要已有 Midjourney API 访问权限的 Ace Data Cloud 应用。 [API 文档](https://platform.acedata.cloud/documents/midjourney-imagine)

## 安装

在自托管 Activepieces 0.94.0 或更新版本中，打开 **Platform Admin → Catalogue → Pieces → Install Piece**。运行 `npm ci`、`npm test` 和 `npm pack` 生成安装包，通过 **Upload Archive** 上传。npm 包发布后，可通过 **NPM Registry** 输入 `@acedatacloud/piece-midjourney` 和版本 `0.1.1` 安装。

## 连接应用

打开已有 Midjourney 访问权限的应用，复制 **API KEY**，或通过 **Manage Keys → Create** 创建单独的密钥。如果启用了 **Allowed APIs**，请允许 `/midjourney/imagine` 和 `/midjourney/tasks`。将密钥填入 Activepieces 连接，无需添加 Bearer 前缀。运行前核对余额和当前 API 价格。 [应用](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen) · [API 价格](https://platform.acedata.cloud/models?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)

## 运行示例

导入[示例流程](examples/midjourney-quickstart.json)，给两个步骤选择连接。创建步骤发起一次计费请求，返回 `task_id`。请保持创建步骤的 **Retry on Failure** 关闭。查询步骤沿用同一 ID。如果返回 `pending`，稍后仅重查该任务。任务状态为 `succeeded` 时，可从 `media_urls` 获取结果。

此集成由 Ace Data Cloud 独立维护。
