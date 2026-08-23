# SeaJoySourcing 上线前索引与询盘运行手册

状态：网站在线但全站 `noindex, nofollow`，宣传“Free RFQ Form”的页面实际没有 HTML 表单。

## 已确认事实

- 首页、联系页与 Get a Quote 页均为 `noindex, nofollow`。
- Yoast sitemap 可访问，但 robots 与 sitemap 内仍使用 `http://` URL。
- `/contact/get-a-quote/` 标题宣传 RFQ Form，但公开 HTML 中没有 `<form>` 或输入字段，仅有邮件入口。
- 未发现 GA4、GTM 或 Clarity 公共标记。
- 已固化 31 页面与 1 条导航，共 32 条公开 WordPress 内容。
- 已从 SiteGround 只读固化 2025-11-12 的 `.wpress`（268,291,334 字节），本地与服务器端 SHA-256 一致；但离线解析证明包内只是基础骨架：153,686 字节 SQL、14 个基础表、没有站点媒体，不是完整恢复源。
- 公开 DNS A 记录直指当前 SiteGround 主机；公开首页与主机内通过 `127.0.0.1` 访问的首页 SHA-256 完全一致，不存在已发现的源站分裂。
- 当前生产 WordPress 7.0.3，31 个已发布页面，数据库约 131.7 MB，uploads 约 370 MB；这些数量证明正确站点就在当前 SiteGround，应对当前站点新做完整快照，而不是导入旧 `.wpress`。
- `blog_public=0`，确认全站索引关闭来自 WordPress 读取设置；WPForms Lite 处于活跃状态，但数据库中没有 `wpforms` 表单对象，与报价页没有真实表单的公开证据一致。
- 数据库仍保留 4 个 published Fluent Forms、4 个启用通知和 3 条历史提交；脱敏报告与 SeaJoyCandle 完全一致，但公网未使用。它们应视为疑似模板克隆遗留，不能当作现成 RFQ，staging 中不得启用通知。
- 首页、联系页和报价页均有 2 个近似 H1；llms.txt 404、未发现追踪，robots/sitemap index 和 8 个内链仍有 HTTP。
- 三个 SNS Platform 内部应用页面进入公开 sitemap；全站解除 noindex 前必须迁移或显式排除。
- 公开声明包含 15 年、500+ 工厂、EAC、24 小时回复及多个案例降本/缺陷率/订单量数字，必须先建立证据台账。
- `repairs/seajoysourcing-release-gate/` 已固化 32 项失败闭锁发布条件（20 自动+12 人工），可允许 3 个 SNS 页迁出导致总页数降低，但不允许 28 个业务页减少。当前生产基线预期失败。

## staging 验收门槛

1. 对当前 SiteGround 的文件+数据库+媒体创建新的完整快照，并验证可读性；不导入已证明不完整的 2025-11-12 骨架包。
2. staging 恢复后的第一动作阻断邮件/webhook，并隔离 4 个旧 Fluent 表单和 3 条历史提交；不要启用疑似模板克隆的 Demo 表单。
3. 增加新的真实 RFQ 表单：姓名、企业、邮箱/WhatsApp、国家、品类、数量、规格、附件与隐私同意；含反垃圾、限流和失败闭锁。
4. 验证服务器持久化与自有测试邮箱通知，不向外部地址发信、不录入真实客户数据。
5. 将 canonical、robots、sitemap 全部统一为 HTTPS，检查 31 页唯一 H1、schema 和站内链接。
6. 对强业务声明和 5 个案例建立证据台账；4 个 coming-soon 资源不进入发布主导航。
7. 将三个 SNS Platform 页面迁出业务站，或显式 noindex 并排除 sitemap。
8. 发布真实 llms.txt，安装单一追踪方案并验证表单漏斗事件。
9. 全站质量验收通过、回滚就绪并取得发布确认后，才解除生产 `noindex`。
10. 在隔离候选站运行 `probe.mjs`，再用独立证据表执行 `release-gate.mjs`；32 项全通过才能进入生产授权。
