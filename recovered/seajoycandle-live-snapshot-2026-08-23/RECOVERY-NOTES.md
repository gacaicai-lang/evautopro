# SeaJoyCandle 2026-08-23 生产快照

快照从已验证的 SiteGround 生产站只读导出，用于隔离 staging 恢复和回滚准备。未更改生产页面、插件、DNS、表单或邮件。

## 快照内容

- 数据库：`live-db-2026-08-23.sql.gz`，约 12 MB；gzip 完整性通过；SHA-256 `a0b54cc78be4e5099e8fbd2657a18b287c11087e8772ceb537ee48362e5608b4`。
- `wp-content`：28,757 个文件，本地磁盘占用约 797 MB；其中 uploads 约 135 MB、themes 约 92 MB、plugins 约 561 MB。
- 全部 `wp-content` 文件的排序 SHA-256 集合摘要：`3a9116e51accfa2869fcb02e4bebacf4afe792dfdbdccebfe08f2a62f826d7e8`。
- 已排除 cache、wflogs、upgrade、uploads/cache 和主机上三份旧 `ai1wm-backups` 包。
- rsync 二次只读 dry-run 返回零内容差异。

## 当前恢复风险

- 当前 WordPress 7.0.3，10 个已发布页面、31 个已发布产品，数据库约 133.1 MB。
- `siteurl` 仍为 HTTP，`blog_public=0`；不得在未完成 HTTPS/sitemap/索引验收前直接开启收录。
- Fluent Forms 有 4 个已发布表单，包含 Demo、Subscription、文件上传和 Simple Contact Form；库中有 3 条历史提交。快照可能含个人信息，已 Git 忽略并收紧为仅当前用户可读写。
- 4 个表单的 notification 配置均为有效 JSON、启用且存在收件目标；恢复到 staging 后必须先阻断外发邮件并关闭通知，才允许打开或测试页面。
- 当前公开首页有 5 个表单、联系页有 6 个；两页均有 2 个 H1 和 2 处 Lorem Ipsum。公开内容另有错误品牌 `Seedy Candle` 与 67 个 HTTP 内部引用，不能直接解除 noindex。
- staging 恢复时必须禁用对外邮件和 webhook，审计 4 个表单后只保留一套正式询盘流程。

结论：当前生产站已有一份当日隔离快照；2025-11-12 候选继续作为历史回滚点，但不应覆盖当前生产。
