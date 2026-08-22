# GrandCoatings 当前生产隔离快照

日期：2026-08-23（Asia/Shanghai）。来源：SiteGround `grandcoatings.com` 当前生产站。采集方式仅为 SSH/rsync/WP-CLI 只读读取；未修改生产文件、数据库、插件、主题、DNS、缓存或表单。

## 快照内容

- `wp-content/`：31,101 个文件，本地占用约 930 MB；rsync 报告的生产数据总大小为 894,233,580 字节。
- `live-db.sql.gz`：7,621,214 字节；解压后 76,046,393 字节；`gzip -t` 通过。
- `DATA-SHA256SUMS`：31,102 条校验记录（31,101 个 wp-content 文件 + 数据库压缩包）；清单 SHA-256 为 `f2491eb344fc5c6865f51c83478217fece5f1bbc27f761553d23f2dd3659aade`；全量 `shasum -c --status` 返回 0。
- 第二次同参数 rsync dry-run 输出为空，证明首次传输结束后 `wp-content` 没有检测到差异。

为避免复制非恢复数据与已证明错误的历史包，排除了：`cache/`、`wflogs/`、`upgrade/`、`uploads/cache/`、`ai1wm-backups/`。

## 恢复元数据

- WordPress：7.0.3
- PHP：8.2.33
- 索引状态：`blog_public=1`
- 活动主题：`bricks-child` 1.1；父主题 Bricks 1.12.4
- 活跃插件代码已包含在快照中；只读版本清单显示 ACF、All-in-One WP Migration、Automatic.css、Fluent Forms/Pro、Meta Box、SG Optimizer 等存在可用更新，但本次未更新。

## 安全与限制

- 快照目录、数据库和哈希清单已收紧为仅当前本机账户可访问；数据库可能包含用户、表单提交和其他敏感记录，不得提交 Git、上传普通云盘或粘贴到聊天。
- 本快照包含当前数据库、媒体、插件、主题与 must-use 代码，但不包含 `wp-config.php`、WordPress core、SiteGround 账户配置或 Cloudflare 设置。
- 文件和数据库是先后只读导出，不是暂停网站后的原子时点；恢复时必须先进入隔离 staging，不能直接覆盖生产。
- SiteGround SSH 账户中只发现生产目录，没有 staging 或可见备份目录；SiteGround 托管快照仍需登录客户后台核实。
- 数据库含 50 个 Code Snippets（27 个启用）以及 4 个已发布 Fluent Forms；6 个启用 snippet 注册管理员专用临时/修复 REST 路由。恢复到 staging 后必须先阻断邮件、关闭真实通知，并限制访问与索引，然后才允许页面测试。
- 一个固定口令迁移 Helper 留在数据库但当前停用；不得重新启用。审计工具只输出状态和风险标志，不输出代码中的口令或表单隐私数据。

## 结论

GrandCoatings 已从“只有公开基线和局部自定义代码”推进到“有可校验的当前 wp-content + 数据库本地恢复基线”。下一步可以在隔离环境恢复并做 WordPress/Bricks/must-use 注入器三方差异审计；在 staging 验收和用户明确确认前，生产继续冻结。
