# Midjourney for Activepieces

<img src="https://raw.githubusercontent.com/AceDataCloud/MidjourneyDify/99e1849c4fb0a9028d1f9662914035e371cdcc72/_assets/icon.png" alt="Midjourney" width="72">

[简体中文](README.zh-CN.md)

Generate images with Midjourney Imagine, then retrieve the original task. The first release creates new images in Fast mode and defaults to model version 8.2. It requires an Ace Data Cloud application with existing Midjourney API access. [API documentation](https://platform.acedata.cloud/documents/midjourney-imagine)

## Install

In a self-hosted Activepieces 0.94.0 or later instance, open **Platform Admin → Catalogue → Pieces → Install Piece**. Use **Upload Archive** with a local package built from this repository. Run `npm ci`, `npm test` and `npm pack` to produce the archive. Once the package is published, select **NPM Registry** and enter `@acedatacloud/piece-midjourney` and version `0.1.1`.

## Connect your application

Open your application with Midjourney access and copy its **API KEY**, or create a dedicated key under **Manage Keys → Create**. If your key uses **Allowed APIs**, allow `/midjourney/imagine` and `/midjourney/tasks`. Enter the key in the Activepieces connection without a Bearer prefix. Check your application balance and current API pricing before running the flow. [Applications](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen) · [API pricing](https://platform.acedata.cloud/models?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)

## Run the quickstart

Import [the example flow](examples/midjourney-quickstart.json) and select your connection on both steps. The creation step submits one billable request and returns `task_id`. Keep **Retry on Failure** off for creation. The lookup step retrieves that same ID. When it returns `pending`, repeat only the lookup step later. Use `media_urls` when `status` is `succeeded`.

Ace Data Cloud independently maintains this integration.
