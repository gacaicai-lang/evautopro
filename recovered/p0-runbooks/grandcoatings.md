# GrandCoatings 生产冻结与恢复运行手册

状态：线上可访问，但有 AI 误改历史。继续冻结生产直改。

## 当前公开基线

- 首页 200，标题与单 H1 均为工业防护涂料业务；未发现珠宝、婚礼或其他站点品牌关键词。
- robots.txt 与 sitemap.xml 正常返回；WordPress、Bricks 与 AIOSEO 可见。
- 本机 `grandcoatings-test` 是未完成母版测试品，存在大量珠宝残留，禁止作为回滚源。
- 已通过 SiteGround SSH 只读核对生产目录、数据库大小、备份候选和自定义插件；证据见 `recovered/grandcoatings-live-custom-code-2026-08-23/AUDIT.md`。
- 现有自动升级归档不含媒体和 SQL；标记为 GrandCoatings 的 `.wpress` 实际与 SeaJoyCandle 备份哈希相同，禁止作为恢复源。
- 生产页面不只由 WordPress/Bricks 数据库生成，也依赖多个活跃 must-use 插件的运行时注入。
- 已从当前正确生产站制作本地隔离快照：31,101 个 `wp-content` 文件约 930 MB、数据库 gzip 7.6 MB（解压约 76 MB）；gzip 校验通过、二次 rsync dry-run 无差异、31,102 条哈希清单已建立。见 `recovered/grandcoatings-live-snapshot-2026-08-23/RECOVERY-NOTES.md`。
- SiteGround SSH 账户只发现生产目录，没有 staging 或可见备份目录；托管后台快照仍须在客户后台核实。
- 数据库脱敏审计发现 50 个 Code Snippets、27 个启用；其中 6 个启用的临时/修复项注册管理员专用 REST 路由。另有一个含固定查询口令和整站迁移写入能力的 Helper，但当前已停用。不得误报为正在执行，也不得重新启用。
- 公开联系页当前使用 Fluent Forms `form_id=1`，后台标题仍为 `Contact Form Demo`；4 个已发布表单均开启通知并配置收件目标。任何 staging 恢复后的第一步必须阻断外发邮件。
- 已在 `repairs/grandcoatings-staging-safety/` 准备隔离安全闸候选：双重 staging 开关、邮件/HTTP 失败闭锁、Cron/更新/文件修改冻结与四层 noindex，静态合同测试 5/5 通过。它尚未安装，真实 staging 仍必须补 `php -l` 与行为测试。
- 完整问题表见 `audits/grandcoatings-public-audit-2026-08-23.md`；隔离环境验收见 `recovered/p0-runbooks/grandcoatings-staging-checklist-2026-08-23.md`。

## 恢复门槛

1. 登录 SiteGround 客户后台确认托管快照、可回滚日期和恢复入口；当前本地隔离快照作为第二恢复路径。
2. 建立与生产隔离的 staging，先放入并验收隔离安全闸，再导入新固化的当前快照；不得让 staging 被索引或发送真实表单通知。
3. 固化当前首页、关键页面、WordPress REST 公开内容和 DNS/Cloudflare 配置证据。
4. staging 恢复后的第一步阻断外发邮件、关闭 4 个表单的真实通知，再做页面、菜单、表单、SEO、追踪、用户权限、插件/主题版本与恶意代码差异审计。
5. 只允许把有证据的单项修复提交生产；每项都必须有回滚点、验收清单和用户确认。
6. 三个当前未启用的 `gc-*` 批量写入插件继续保持未启用；先在 staging 补 nonce、移除固定令牌并做 CSRF/权限测试。
7. 逐一证明 6 个临时/修复 REST 路由不再被页面依赖后再停用；删除停用的固定口令迁移 Helper，并复验公开 REST 索引。

## 明确禁止

- 不得把 `grandcoatings-test` 部署到生产；
- 不得在生产直接升级 WordPress、插件、主题或批量替换页面；
- 不得使用 AI 自动覆盖 Bricks 模板、functions.php、数据库或 Cloudflare 规则。
