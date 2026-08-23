# Vesta Jewelry 公开站审计

审计日期：2026-08-23。业务分类：`继续运营`。本次仅做公开 GET/HEAD 与本地生产快照审计；未提交表单、未发送邮件、未创建 Cloudflare 资源、未部署生产。

## 结论

网站内容规模和 SEO 基础已经成形，但核心询盘链路没有可验证的后端，且品牌联系方式仍串用 SeaJoy Sourcing。现阶段应先修转化、源码和品牌身份，不应先花时间扩写 SEO。共记录 8 个问题：P0 1 个、P1 6 个、P2 1 个。

| 编号 | 等级 | 问题 | 证据 | 风险 | 安全下一步 |
|---|---|---|---|---|---|
| VJ-01 | P0 | 全站 RFQ、目录和订阅表单缺少可验证后端 | 78 个页面共有 223 个 `action="/api/rfq"`；公开 GET `/api/rfq` 返回首页 HTML 200；Pages 项目无 Git、变量、Secret、KV 或数据库绑定 | 访客可能以为提交成功，但询盘不落库、不通知，形成全站转化事故 | 先找回源码；在独立 preview 接入专用 KV/R2，使用虚拟数据验证落库、附件、防垃圾、通知和失败路径后再申请生产发布 |
| VJ-02 | P1 | Vesta 全站结构化联系身份串用 SeaJoy Sourcing | 78/78 页面 Organization JSON-LD 都填写 SeaJoy Sourcing 邮箱；Vesta 域名企业邮箱已存在，但公开角色尚未确认 | 搜索引擎、AI 和客户看到跨品牌身份，询盘归属与信任混乱 | 用户确认 Vesta 对外销售邮箱/别名后，在源码统一 header、footer、schema、表单通知和 Reply-To |
| VJ-03 | P1 | 原始 Astro 源码和可回滚发布链未找到 | 本机只有 78 页公开 HTML、50 个静态资源和单独 RFQ Function 候选；Cloudflare Pages 为 No Git | 不能可靠维护模板、批量修复 78 页或复现部署 | 找回原工程或基于公开快照重建为完整 Astro 项目，迁入私有 Git，并建立 preview/production 双门禁 |
| VJ-04 | P1 | 未知路径和 API 路径软回退首页 | 随机不存在 URL、`/api/rfq` 与 `/llms.txt` 都返回首页标题、首页 H1 和状态 200 | 搜索引擎收录软 404；API 错误被伪装为成功页面，监控也难以发现故障 | 添加真实 404；Functions 对非 POST 返回 405，对未配置存储返回 503；自动测试状态、类型和正文 |
| VJ-05 | P1 | GEO 文件 `/llms.txt` 无效 | `/llms.txt` 返回 `text/html` 首页，而非纯文本网站说明 | AI 爬虫获得错误资源，GEO 完成度被高估 | 从源工程发布真实 `text/plain` llms.txt，列出品牌、能力、主要页面、联系原则和更新时间 |
| VJ-06 | P1 | 未发现转化追踪 | 公开快照与最新隔离候选的 78 页均未检出 GA4、GTM、Clarity、Plausible、Fathom 或 dataLayer | 无法知道流量、CTA、表单开始、错误和成功情况 | 先确认分析平台、资源归属和隐私口径；再在 preview 加入默认拒绝的同意方案，事件不得包含姓名、邮箱、文件名或询盘正文 |
| VJ-07 | P1 | 产能、团队、认证和保密承诺缺少证据台账 | 公开站声明月产 20,000–30,000 件、双线生产、50 名工匠、10 人设计团队、IGI/GIA/GRA、NDA 和 24–48 小时报价 | 无证据或信息变化会损害 B2B 信任，也会污染 schema 与 AI 答案 | 建立声明台账：照片/合同/证书/报告/负责人/复核日期；不能证明的数字和绝对承诺先降级措辞 |
| VJ-08 | P2 | 浏览器安全响应头不完整 | 当前有 X-Content-Type-Options 与 Referrer-Policy，但未见 HSTS、CSP 或 Permissions-Policy | 浏览器侧防护不完整 | preview 中逐项加头，验证 Google Fonts、Cloudflare 邮箱保护、上传和表单后再发布 |

## 已通过项目

- sitemap 有 78 个 URL；78 页各有唯一 title、canonical 和 JSON-LD。
- robots.txt 有效，并明确允许 GPTBot、OAI-SearchBot、ClaudeBot 和 PerplexityBot。
- 内容覆盖完整产品树、能力、服务、学习、FAQ、政策、RFQ 和 3 篇文章。
- 公开恢复基线共 131 个文件，引用的 50 个 `/images/` 与 `/_astro/` 资源无缺失。
- 隔离候选的 78/78 页面现通过逐页输出门：78 个唯一 title/canonical、description、单一 H1、Open Graph、261 个可解析 JSON-LD、78 个 sitemap URL、223 个表单和全部站内页面/资源引用均为 0 问题。Open Graph 只复用现有页面标题、描述、canonical 与现有站内图片，没有新增商业声明。
- 隔离 RFQ Function 候选已按当前 Cloudflare 安全规范升级：KV 与 Queue 均为必需绑定，只有落库且仅含 ID 的通知消息入队后才返回成功；另含 R2 附件、同源校验、隐私同意、12 MB 请求门、10 MB 文件门、类型白名单、蜜罐、10 分钟去重、KV/R2 清理和队列失败重排。完整候选 22/22 本地测试通过；未连接任何 Cloudflare 资源或通知目标，生产变更为 0。

## 证据与修复位置

- 生产公开快照：`recovered/vestajewelry-production-2026-08-23/`
- 隔离 RFQ 候选：`repairs/vestajewelry-rfq-preview/`
- 安全推进手册：`recovered/p0-runbooks/vestajewelry.md`
