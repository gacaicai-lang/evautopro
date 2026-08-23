# GrandCoatings 原始证据隔离策略

日期：2026-08-23（Asia/Shanghai）

## 目的

GrandCoatings 属于“继续运营”且发生过生产事故的网站。当前阶段只建立可核验、可回滚的恢复证据，不修改生产环境，不把含口令、nonce、个人数据或可直接执行的原始材料扩散到版本库。

## 本机隔离材料

- `grandcoatings-live-custom-code-2026-08-23/mu-plugins/` 与 `plugins/`：16 个从生产站只读取得的自定义 PHP 文件。其中 3 个停用插件仍含固定管理员查询口令；原件只留在本机隔离目录，不能提交、分享或直接部署。
- `grandcoatings-public-baseline-2026-08-23/public/home.html`：公开首页快照含 WordPress/Bricks 生成的短期 nonce。nonce 不是长期账号密码，但仍不应进入版本库或聊天记录。
- `grandcoatings-live-snapshot-2026-08-23/wp-content/`、数据库与全量数据哈希：可能含用户、表单提交、邮件目标和其他私密数据，继续按恢复快照规则隔离。

## 允许提交的安全证据

- 不含代码内容和口令的 `RAW-CODE-SHA256SUMS`；
- 风险审计、恢复说明、操作清单和隔离策略；
- 不含用户数据、凭据、nonce 或固定查询口令的测试结果与摘要。

## 进入 staging 前的门禁

1. 先确认 SiteGround 托管备份和独立 staging，禁止覆盖生产。
2. 在隔离副本中删除或轮换固定查询口令，为所有写操作增加 WordPress nonce 与权限检查。
3. 先阻断 SMTP、webhook、Cron 和真实表单通知，再导入数据库或打开页面。
4. 完成 PHP 语法、权限、CSRF、表单、副作用、索引和回滚测试后，才可生成不含口令的清洁代码候选。
5. 任何生产发布仍需用户明确确认，并且只能发布有独立差异、验收结果和回滚点的单项修复。

## 当前结论

原始证据已在本机隔离，16 个文件可由 SHA-256 清单核验，但未完成 PHP/staging 行为验证。生产环境继续冻结。
