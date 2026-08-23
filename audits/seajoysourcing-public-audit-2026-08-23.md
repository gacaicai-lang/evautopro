# SeaJoySourcing 公开站与上线门槛审计

审计日期：2026-08-23。业务分类：`继续运营`。生产状态：`索引冻结`。

本次只读检查公开页面、sitemap、REST 基线和当前生产隔离快照；未修改生产、未解除 noindex、未提交表单、未发送邮件。数据库中的联系人、收件地址、提交内容、IP 和凭据均未在报告中展示。

## 第 0 步：业务去留分类

结论：`继续运营`。依据不是技术故障或历史投入，而是该站仍有独立的采购代理定位、31 个已发布业务页面、当前完整生产源、面向采购询盘的报价路径，以及与 Candle、Jewelry 等站不同的服务范围。它可以进入风险隔离、修复准备和增长 SOP；如果采购代理业务后续停止，本分类必须先改为 `保留待定` 或 `下线归档`，后续技术工作随即冻结。

## 结论

正确生产站和完整当前快照已经找到，但网站目前同时缺自然流量入口和真实询盘入口，不能直接解除 noindex。共确认 10 个问题：P0 2 个、P1 6 个、P2 2 个。

| 编号 | 等级 | 问题 | 证据 | 风险 | 安全下一步 |
|---|---|---|---|---|---|
| SJS-01 | P0 | 全站仍禁止索引 | 首页、联系页、报价页均为 `noindex, nofollow`，`blog_public=0` | 继续运营的网站无法获得自然搜索和 AI 检索流量 | 保持索引冻结，待 RFQ、内容、HTTPS、追踪和回滚验收完成后再统一开放 |
| SJS-02 | P0 | 报价页承诺 RFQ，实际没有表单 | `/contact/get-a-quote/` 标题写 “Free RFQ Form, 24-Hour Response”，公开 HTML 为 0 form、0 input；首页和联系页也为 0 form | 访客只能转去邮件/WhatsApp，页面核心转化承诺不成立 | staging 建真正 RFQ：服务器落库、附件、反垃圾、失败闭锁、隐私同意和通知；仅用虚拟数据测试 |
| SJS-03 | P1 | 生产库保留疑似跨站模板克隆的旧表单数据 | 数据库有 4 个 published Fluent Forms、4 个启用通知和 3 条历史提交；脱敏报告与 SeaJoyCandle 完全相同，但公网未使用这些表单 | 误启用会向错误收件链发送通知，也存在跨站隐私和迁移污染风险 | staging 第一动作阻断邮件/webhook；隔离并清理旧数据，不能把旧 Demo 表单当作 Sourcing RFQ |
| SJS-04 | P1 | robots/sitemap 与站内仍混用 HTTP | robots 的 Sitemap 和 sitemap index 的 child loc 为 HTTP；公开基线另有 8 个 HTTP 内部引用，页面 sitemap 内容才是 HTTPS | 增加重定向依赖、URL 规范化和缓存漂移 | staging 统一 SiteURL/HomeURL、robots、sitemap 与内链为 HTTPS，再复核 canonical 和 301 |
| SJS-05 | P1 | 强业务声明与案例数字缺少证据台账 | 全站大量宣称 15 年经验、500+ 工厂、EAC、24 小时回复；案例包含降本 18%–65%、缺陷率 0.5%、数万件季度量等具体结果 | 若无法出示脱敏证据，会损害 B2B 信任并污染搜索/AI答案 | 为每条声明建立来源、客户授权、计算口径、负责人和复核日期；无法证明的绝对数字降级措辞 |
| SJS-06 | P1 | 三个内部 SNS Platform 页面进入公开 sitemap | `/sns-platform/`、隐私和条款页均在 31 URL sitemap 中，内容描述内部社媒运营系统 | 全站开放索引后，内部工具说明会混入采购代理品牌和搜索结果 | 将内部应用迁到独立受控域名，或为三页显式 noindex 并排除 sitemap |
| SJS-07 | P1 | 没有数据追踪 | 首页未检出 GA4、GTM、Clarity、Plausible 或 dataLayer | 无法衡量市场页面、邮件/WhatsApp 点击和 RFQ 漏斗 | staging 加单一追踪方案，验证 page_view、CTA、form_start/error/success；事件禁止 PII |
| SJS-08 | P1 | GEO 文件缺失 | `/llms.txt` 返回真实 404；Yoast WebSite/Breadcrumb schema 存在，但缺业务实体与服务/案例证据层 | AI 对品牌、服务、市场和联系路径理解不完整 | 发布真实 llms.txt；在证据审核后补 Organization、Service、FAQ/CaseStudy 等 schema |
| SJS-09 | P2 | 关键页面各有两个近似 H1 | 首页、联系页和报价页均统计到 2 个 H1，且文案近似重复 | 页面层级和主要主题不清晰 | staging 保留一个页面主 H1，其余降为 H2 或普通标题；批量检查 31 页 |
| SJS-10 | P2 | 安全响应头不完整 | 首页仅见一项受限用途的 Permissions-Policy；未见 HSTS、CSP、X-Content-Type-Options 或 Referrer-Policy | 浏览器侧安全基线不完整 | staging 逐项加头并验证 WordPress、Yoast、reCAPTCHA、附件和第三方资源 |

## 已通过项目

- 公网首页与 SiteGround 内部首页哈希一致，未发现源站分裂。
- 当前生产 WordPress 7.0.3；31 个已发布页面和 1 条导航，共 32 条公开内容。
- 当前快照包含 35,745 个 `wp-content` 文件约 1.1 GB、约 10 MB 数据库 gzip；完整性通过，二次 rsync 无内容差异。
- 旧 2025-11-12 `.wpress` 已证明只有 154 KB SQL、14 个基础表且无业务媒体，已禁止恢复。
- sitemap index 与 31 URL 页面 sitemap 可访问；随机不存在路径正确返回 404。
- Yoast title、description、canonical、WebSite 和 Breadcrumb schema 已存在；15 年口径未发现 16 年冲突。

## 已准备的发布闸（未部署）

- `repairs/seajoysourcing-release-gate/` 已将 10 个审计问题拆成 32 个当前发布阻断：20 项候选站自动检查和 12 项人工证明。
- 2026-08-23 纯 GET 基线再次确认 28 个业务页、3 个内部 SNS 页与 1 条导航；首页/联系/报价页均为 0 表单，报价页 0 控件。探针未提交表单。
- 自动门槛要求：隔离 origin、业务页不少于 28、真实 RFQ 及附件/同意/反垃圾、唯一 H1、纯 HTTPS、正确索引/404/sitemap/llms、SNS 页排除、追踪、JSON-LD 和安全头。
- 人工证明包括隔离 staging、外发捕获、旧 Fluent 数据隔离、虚拟落库/通知、附件安全、反垃圾/限流、失败闭锁、声明证据、隐私、恢复和授权。本地 5/5 通过，生产解决仍为 0。

## 证据位置

- 公开基线：`recovered/seajoysourcing-public-baseline-2026-08-23/`
- 当前生产快照：`recovered/seajoysourcing-live-snapshot-2026-08-23/RECOVERY-NOTES.md`
- 不完整历史包：`recovered/seajoysourcing-backup-candidate-2026-08-23/RECOVERY-NOTES.md`
- 上线运行手册：`recovered/p0-runbooks/seajoysourcing.md`
- 脱敏表单复核：`recovered/tools/audit-fluentforms-dump.mjs`
