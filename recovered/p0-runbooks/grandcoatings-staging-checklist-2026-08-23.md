# GrandCoatings 隔离 Staging 建立与验收清单

业务分类：`继续运营`。本清单只适用于隔离环境；未满足全部门槛前禁止覆盖生产。

## A. 建立前

- [ ] 在 SiteGround 客户后台确认至少一个可用托管快照、日期、保留期和恢复入口。
- [ ] 记录生产 DNS、Cloudflare、PHP、WordPress、主题、插件和当前页面哈希。
- [ ] 使用 2026-08-23 本地隔离快照；不得使用错误标记的 GrandCoatings `.wpress` 或 `grandcoatings-test`。
- [ ] staging 使用独立域名/子域、独立数据库和独立文件目录，不覆盖生产。
- [ ] 开启访问控制；同时设置 `noindex,nofollow`，阻止 sitemap 和搜索引擎抓取。
- [ ] 导入数据库前将 `repairs/grandcoatings-staging-safety/mu-plugins/gc-staging-safety.php` 放入 staging，只在 `WP_ENVIRONMENT_TYPE=staging` 且 `GC_STAGING_SAFETY_ENABLED=true` 时启用。
- [ ] 在真实 staging 跑 `php -l`，并验证门槛关闭时插件完全惰性；不得仅依赖本地 5/5 静态合同测试。

## B. 恢复前后的第一分钟

- [ ] 在导入数据库前证明安全闸能让 `wp_mail()` 返回失败、外部 `wp_remote_*` 返回 `gc_staging_http_blocked`、WP-Cron 禁用。
- [ ] 证明页面 meta、`X-Robots-Tag`、virtual robots.txt 和 `blog_public` 四层禁止索引；独立验证 Access/基础认证。
- [ ] 在任何页面测试前阻断所有外发邮件，接入邮件捕获器或 SMTP sink。
- [ ] 将 4 个 Fluent Forms 通知关闭或改为虚拟收件箱；不得保留真实收件目标。
- [ ] 禁用 Webhook、CRM、Slack、营销自动化、支付和定时任务等外部副作用。
- [ ] 搜索原生 cURL、socket 与 PHP `mail()` 调用；这些不受 WordPress 标准钩子保护，未排除前 staging 不得出网。
- [ ] 保留历史提交但限制访问；验收记录不得展示姓名、邮箱、IP 或正文。
- [ ] 确认 staging 的站点地址、上传路径和缓存不会回写生产。

## C. 安全与代码审计

- [ ] 复核 50 个 Code Snippets：27 个启用项分别标记“运行必需 / 可替换 / 可删除”。
- [ ] 优先处理 6 个仍启用的临时/诊断 REST 路由；验证页面不依赖后逐一停用并回归。
- [ ] 删除停用的固定口令迁移助手，确认 `.wpress` 上传/导入入口不再存在。
- [ ] 三个未启用的 `gc-*` 批量写入插件继续保持停用；补 nonce、权限、审计日志和幂等测试后再评估。
- [ ] 对 WordPress/Bricks、Code Snippets、MU 插件和子主题建立版本化清单与文件哈希。
- [ ] 检查管理员、应用密码、API Token、SMTP、迁移插件密钥和未知定时任务；发现异常先轮换，不在报告中写明文。

## D. 页面与数据

- [ ] 首页、产品、分类、解决方案、行业、关于、资源、联系、隐私和条款逐页截图对比生产。
- [ ] 验证 81 个页面、167 个产品、8 篇文章和 14 条认证记录的数量、状态和关键字段。
- [ ] 复核菜单、面包屑、canonical、robots、sitemap、404、重定向和结构化数据。
- [ ] 将公开的性能/标准/认证声明逐条绑定原件、主体、范围、编号和有效期；未证实项不发布。
- [ ] 检查移动端、键盘导航、表单标签、错误提示、图片 alt、LCP/CLS 和缓存。

## E. 表单与追踪

- [ ] 确认公开联系页当前引用 `form_id=1`；在 staging 使用清晰的生产名称，避免继续使用 Demo 命名。
- [ ] 仅用虚拟姓名、虚拟邮箱和虚拟需求测试必填、格式校验、反垃圾、成功页和失败路径。
- [ ] 邮件只能进入捕获器；验证主题、字段映射、Reply-To 和附件限制，不发送真实外部邮件。
- [ ] 确定统一 GA4/GTM/Clarity 方案和 Cookie/同意策略。
- [ ] 验证 page_view、CTA、form_start、form_error、form_success；不得把邮箱、姓名或正文作为事件参数。

## F. 更新与发布门槛

- [ ] 8 个待更新活动插件逐个升级；每次升级前建恢复点，升级后跑页面、表单、REST、缓存和后台回归。
- [ ] staging 连续验收通过后生成最小变更包，不以整站覆盖作为默认发布方式。
- [ ] 发布前再建生产托管快照，记录负责人、时间、差异、验收命令和回滚动作。
- [ ] 获得用户明确生产授权后才发布；单项发布、单项验证，失败立即回滚。
- [ ] 发布后只做无副作用 GET 检查；真实表单测试和外发邮件仍需单独确认。
