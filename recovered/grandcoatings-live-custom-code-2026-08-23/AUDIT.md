# GrandCoatings 生产恢复证据审计

审计日期：2026-08-23。全程只读，未修改 SiteGround 生产文件、数据库、插件状态或 DNS。

## 恢复能力结论

- WordPress 生产目录约 1.8 GB，数据库约 103 MB。
- SiteGround 自动升级归档约 147 MB，包含插件和主题，但不含 uploads 和 SQL，不是可独立恢复的整站备份。
- `wp-content/ai1wm-backups/grandcoatings-template.wpress` 与 SeaJoyCandle 2025-11-12 备份的文件大小及 SHA-256 完全相同。该文件实际不是 GrandCoatings 恢复源，禁止导入。
- SiteGround 上的 `tmp/gc-backups` 为空；SSH 账户中只发现生产目录，没有 staging 或可见备份目录。
- 2026-08-23 已从当前正确生产站新增本地隔离快照：31,101 个 `wp-content` 文件约 930 MB、数据库 gzip 7.6 MB（解压约 76 MB），gzip 通过，二次 rsync dry-run 无差异，31,102 条哈希清单已固化。见 `../grandcoatings-live-snapshot-2026-08-23/RECOVERY-NOTES.md`。
- 该快照提供当前文件+数据库+媒体的最低恢复基线，但不是停站原子快照，也不替代 SiteGround 托管备份和 staging。

## 线上自定义代码

- 已只读固化 16 个 `gc-*` 自定义代码文件，本地与服务器端哈希一致，PHP 语法检查通过。
- 生产输出由 WordPress/Bricks 数据与多个 must-use 插件共同生成；部分首页、页脚、路由和样式是在运行时注入的。
- 三个当前未启用的自定义插件包含管理员 AJAX 批量写入逻辑。虽有 `manage_options` 权限检查和固定令牌，但没有 WordPress nonce 验证；如被启用，存在 CSRF 和脆弱的大批量写入风险。继续保持未启用。
- 数据库 Code Snippets 脱敏静态审计：50 个记录、27 个启用。6 个启用的临时/修复项注册 `gcdiag/v1`、`gcfix/v1` 或 `grandcoatings/v1` 自定义 REST 路由；静态代码均使用 `current_user_can('manage_options')` 权限回调，但仍是不必要的高权限攻击面，应在 staging 证明无依赖后逐一退役。
- 一个名为 `Helper` 的临时迁移 snippet 含固定查询口令、文件写入/移动和 `.wpress` 导入能力；数据库字段确认它当前 `active=false`。它不是当前正在执行的漏洞，但误启用风险高，应在 staging 验证后删除且不得公开口令。

## 表单与外发副作用

- 公开 `/contact/` 当前加载 Fluent Forms `form_id=1`；数据库标题仍为 `Contact Form Demo`。
- 4 个表单均为 published；4 个 notification 配置均为有效 JSON、启用且有收件目标。历史提交共 4 条，时间跨度为 2024-09-09 至 2026-07-13；本审计未展示联系人、内容、IP 或收件地址。
- 恢复到 staging 后必须先阻断 SMTP/邮件发送并关闭真实通知，再打开或测试页面；禁止用真实联系人测试。

## 下一个安全步骤

1. 登录 SiteGround 客户后台确认托管备份日期与恢复入口；不要把 SSH 中不存在的目录误当作“没有托管备份”。
2. 创建不可索引、不发真实通知的 staging，优先以新固化的当前生产快照恢复。
3. 对 WordPress/Bricks 内容、Code Snippets、must-use 注入器与当前页面输出做四方差异审计。
4. 先在 staging 移除对固定令牌的依赖、加 nonce 并限制批量写入；未通过验收前不启用三个写入插件。
5. 只将有明确差异、回滚点和用户确认的单项修复发布到生产。
6. 按 `../p0-runbooks/grandcoatings-staging-checklist-2026-08-23.md` 先消除邮件外发和索引副作用，再做表单、追踪和插件升级回归。
