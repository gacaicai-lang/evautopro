# EV Auto Pro 公开站与本地修复审计

日期：2026-08-23（Asia/Shanghai）。业务分类：继续运营。范围：匿名只读 GET/HEAD/OPTIONS、公开 HTML/robots/sitemap/llms、Cloudflare 只读配置、本地源码/构建/产品测试。不提交真实表单、不发通知、不部署 preview 或生产。

## 已通过

- 主站 HTTPS 正常，公开响应含 HSTS、CSP、Permissions-Policy、X-Frame-Options、X-Content-Type-Options 与 Referrer-Policy。
- `robots.txt` 为真正文本文件并指向有效的 `sitemap-index.xml`。
- 首页具备 description、canonical、Open Graph、JSON-LD；GA4 `G-KNFGG3VVS3` 已安装，并实现默认拒绝的 Consent Mode 与同意横幅。
- 首页、联系、报价、车型、品牌与文章页面均有真实表单代码，统一提交到 `/api/inquiry`。
- Cloudflare Pages 已有独立生产 KV `evautopro-inquiries` 与预览 KV `evautopro-inquiries-preview`。
- 当前工作区包含完整 Astro 源码；安全构建生成 104 个页面（含 404）。

## 发现的 8 个问题

1. **P0｜询盘尚未做 preview E2E，且生产邮件量与落库证据矛盾**：没有在独立预览中证明表单能完成 KV 落库、稳定 Lead ID、重复提交去重、飞书/Base/邮件通知与失败闭锁；2026-08-26 用户报告已达到约 5 封询盘邮件/日，但 Cloudflare 生产 KV 在 8 月的 Reads/Writes/Lists/Deletes、存储和 Key count 全为 0。按规则禁止用生产表单试验，也不能把邮件数直接当成网站表单独立询盘数。
2. **P0｜生产通知配置证据不完整**：Pages 只确认到 `INQUIRIES` KV 和 1 个加密变量，尚未证明 `FEISHU_WEBHOOK`、Base 应用字段和 `RESEND_API_KEY` 的完整配置及权限。
3. **P1｜生产 GET `/api/inquiry` 错误回退**：匿名 GET 当前返回 200 首页 HTML和首页 canonical，而 OPTIONS 已证明 Function 路由存在。搜索/监控会把 API 地址当首页，错误方法也不会明确失败。
4. **P1｜生产缺少 `llms.txt`**：`/llms.txt` 当前返回 200 首页 HTML，不是机器可读文本。
5. **P1｜生产没有专用 404**：缺少 `404.html` 时 Cloudflare Pages 对未知静态路径回退首页，造成 soft 404。
6. **P1｜防垃圾仍弱**：Function 只有 honeypot、基础联系方式检查和邮箱 MX 检查；尚无 Turnstile、按 IP/时间窗限流或异常频率告警。
7. **P1｜Pages 未连接 Git**：完整源码虽已找回并有本地提交，但 Cloudflare 项目仍是 No Git；回滚依赖部署历史与当前电脑，交接风险仍在。
8. **P2｜商业事实需证据化**：站内公开使用“Authorized”“AEO”“5000+ vehicles”“60+ markets”等强声明；应把对应证书、统计口径和最近核验日期记录到资产库，避免 SEO/GEO 放大未经复核的主张。

## 已在本地完成、尚未部署的 6 组修复

- 非 POST 方法现在返回 JSON 405，不再落回首页；本地 Function 产品测试覆盖 9 个场景。
- 新增真正的 noindex `404.html`，避免未知静态路径回退首页。
- 新增机器可读 `llms.txt`，明确实体、主页面和动态商业信息的核验边界。
- 询盘链路按当前 Cloudflare 安全规范收紧：同源校验、64 KB 请求门、内容类型和邮箱检查、字段白名单；不再保存完整 IP、User-Agent、广告点击 ID、外部 referrer 查询串或未知字段。KV 必须先成功，才调用飞书/Base/邮件；全部通知失败时返回 `202` 和中性“已安全收到”文案，只有至少一个通知成功才承诺 24 小时回复。Resend 收发地址改为环境配置，不再硬编码。
- 新增 103 个内容页的本地输出门：逐页检查唯一 title/canonical、description、单一 H1、Open Graph、可解析 JSON-LD、无意外 noindex、站点地图覆盖、表单 API 接线和全部同源链接；当前 103/103 页、44 个表单、0 个问题。
- 修复 14 个真实死链：Qiyuan/Volkswagen/车型索引的 3 个错误路由，以及 11 个缺失车型 PDF；现有 19 个车型路由均有稳定命名的两页产品资料。19/19 PDF 均完成可解析性、页数、正文与元数据检查，并抽查首/中/尾及 NEVO 共 8 个渲染页，未发现裁切、重叠或乱码。

本地完整验证：104 页构建通过；EV Auto Pro 仓库 26/26 项测试通过，9 个继续运营站组合门禁累计 119/119 项通过。新增覆盖畸形邮箱、跨源、超限/错误类型、字段白名单、直接标识符清理、KV 先存、通知待处理 202、通知成功 200、preview 强制阻断外发、生产通知总开关、103 页输出审计与 19 份车型资料存在性；安全部署脚本仍默认只构建且不会修改 Cloudflare。

preview 隔离候选现要求 `DEPLOYMENT_ENV=preview`：即使误继承 `FEISHU_WEBHOOK`、Base 或 Resend 变量，也不会执行 MX 查询或任何飞书/Base/邮件外发，只允许写入专用预览 KV，并诚实返回通知待处理 `202`。另有 `DISABLE_EXTERNAL_NOTIFICATIONS=true` 作为生产通知紧急总开关。两项都只是本地候选，尚未写入 Cloudflare 环境或部署。

GA4 本地候选另增加统一分析隐私合同：默认 consent 为 denied；页面地址和 referrer 只保留 origin+path；`generate_lead` 不再发送 `lead_id`，所有事件参数必须命中非 PII 白名单，姓名、邮箱、电话、WhatsApp、询盘正文、提交 ID、广告点击 ID 和完整查询串均被合同禁止。2/2 静态合同通过，但仍需在隔离 preview 用浏览器网络面板和 DebugView 验证，不能把源码检查当成生产已生效。

## 下一步

1. 只读确认 preview 环境变量/绑定名称和通知渠道，不展示秘密值。
2. 获得 preview 部署确认后，把当前构建发到隔离分支；使用预览 KV 与自有测试数据做 E2E。
3. 验证 404、`llms.txt`、GET 405、表单落库、通知、GA4 事件、同意模式、重复提交、202/200 语义和失败回滚。
4. 将直连飞书/Resend 通知迁移到只含 Lead ID 的专用 Queue，补 Turnstile/限流、保留删除策略和告警；再把商业声明证据写入资产库。
5. 只有预览验收与生产部署确认齐备后才更新生产。

## 2026-08-26 只读复核

- Cloudflare 当前生产部署仍为 `617d3433-048e-44e9-a51d-bb60bb08e78b`，成功时间为 2026-07-23 23:35（Asia/Shanghai），共 466 个上传文件、1 个加密变量；8 月 22–26 日的本地修复没有部署到生产。
- 生产设置确认 `INQUIRIES` 正确指向 `evautopro-inquiries`，并有 `RESEND_API_KEY` Secret；没有展开 Secret 值。
- 生产 KV 页面显示 0 条记录；8 月汇总为 Reads 0、Writes 0、Lists 0、Deletes 0、Storage 0 B、Key count 0。
- 因此用户报告的“约 5 封/日”应先分成两类：直接发到公开邮箱的真实客户邮件，或主题以 `🚗 新询盘` 开头的表单通知。前者不应出现在 KV；后者若存在而 KV 仍为 0，则说明生产表单存在静默落库故障。
- 7 月生产部署历史中，最可能贡献增长的已上线内容包括：Li Auto 与 5 个新增品牌页、6 个品牌的 PAA 问答、UAE 低难度关键词指南、23 篇文章的专家提示、文章↔产品双向内链、10 篇补产品链接的文章，以及统一报价 CTA。它们与当前增长时间窗口一致，但没有来源页/渠道汇总前只能视为归因假设。
