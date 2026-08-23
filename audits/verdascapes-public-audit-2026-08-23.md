# VerdaScapes 公开站与上线门槛审计

审计日期：2026-08-23。业务分类：`继续运营（仿真景观主站）`。生产状态：`在线但询盘失效，源码与回滚链不完整`。

本次只做匿名公开 GET、现有本地资产和 Cloudflare 只读证据核对；未提交表单、未修改 Pages、DNS 或生产文件。

## 第 0 步：业务去留分类

结论：`verdascapes.com` 作为仿真景观主站继续运营。依据是网站已有完整的独立品牌、53 个可访问内容页面、9 个产品类别、项目型采购路径和当前在线流量入口。`fauxlandscape.com` 没有独立网站、源码或部署证据，与 VerdaScapes 品类和获客意图高度重叠，因此单独建站改为 `去留待定`；当前建议只保留域名并在用户确认后做可回滚跳转，不投入第二套网站建设。

## 结论

公开内容规模已经形成，但询盘入口只是视觉组件，且当前电脑没有完整生产源码，不能直接部署修复。共确认 10 个问题：P0 2 个、P1 6 个、P2 2 个。

| 编号 | 等级 | 问题 | 证据 | 风险 | 安全下一步 |
|---|---|---|---|---|---|
| VS-01 | P0 | 完整生产源码与回滚链缺失 | 当前公开爬取发现 53 个 200 页面；本地 `verdascapes/` 仅 12 个 HTML，旧电脑完整工程尚未取回，现有公开快照也只覆盖 6 个页面与 50 个图片资源 | 从残缺目录部署会覆盖或丢失大量线上页面，重演生产事故 | 取得旧电脑 `landscape-export` 或完整 Pages 部署导出，逐页/逐资源比对后迁入私有 Git；未完成前禁止部署 |
| VS-02 | P0 | 全站询盘入口失效 | 53 个 200 页面均为 0 个 `<form>`；联系页虽显示 7 个输入控件和 Send Inquiry 按钮，但没有 form、action、提交脚本或后端 | 访客填写后无法产生询盘，且网站反复承诺 24 小时回复 | 在隔离 preview 建失败闭锁的 RFQ 后端、持久化、通知、反垃圾、隐私同意和虚拟数据 E2E；生产不测试真实询盘 |
| VS-03 | P1 | 联系方式包含占位号码 | 联系页公开显示 `+86 138 0000 0000`，WhatsApp/WeChat 也没有可操作链接；页脚只有文字提示 | 访客可能联系无效号码，损害信任并丢失询盘 | 用户确认唯一销售号码/WhatsApp 角色后再替换，并验证 click-to-chat；不要猜测或复用其他品牌号码 |
| VS-04 | P1 | robots、sitemap、llms 与 404 全部软回退首页 | 四个路径均返回 `200 text/html`，内容大小均约 42.9 KB；随机不存在路径同样 200 | 搜索引擎无法可靠识别抓取规则、URL 清单、GEO 文件和不存在页面 | preview 增加真实文本 robots、XML sitemap、llms.txt 和 noindex 404；逐项验证状态、MIME 与正文 |
| VS-05 | P1 | 50 个 canonical 指向会重定向的 `.html` URL | Pages 将 `.html` 请求 308 到无扩展路径，但 50 个页面 canonical 仍写 `.html` | 规范 URL 依赖额外重定向，搜索信号和站内链接不一致 | 统一选定无扩展 URL，更新 canonical 与所有内链；保留单向 308 并禁止重定向链 |
| VS-06 | P1 | 项目、客户与认证声明缺少证据台账 | 首页公开使用 16 年、15,000m²、60+ 国家、ISO 9001、SGS、NFPA 701、$3,000–$200,000 项目范围，展示具名客户评价和三个具体城市项目 | 无法证明的声明、头像或案例会造成信任、广告和 AI 答案风险 | 为每条声明记录证书/报告、客户授权、原图、负责人和复核日期；不能证明的具名评价或数字改为可验证措辞 |
| VS-07 | P1 | 没有数据追踪 | 53 个公开页面未检出 GA4、GTM、Clarity 或 Plausible | 无法判断内容、CTA、表单与渠道效果 | preview 接入单一方案，验证 page_view、CTA、form_start/error/success，事件禁止 PII |
| VS-08 | P1 | 53 个公开页面均无 JSON-LD | 全站未检出 `application/ld+json`；llms.txt 又为首页回退 | 搜索与 AI 难以建立品牌、产品、服务和证据关系 | 事实核验后补 Organization、Product/Service、Breadcrumb 和真实 FAQ/案例 schema |
| VS-09 | P2 | 联系页缺 description 与 canonical | `/contact.html` 最终到 `/contact`，但页面没有 meta description 和 canonical | 关键转化页元数据不完整 | 与统一 URL 策略一起补齐并验证搜索片段 |
| VS-10 | P2 | 安全响应头不完整 | 已有 `nosniff` 与严格来源 Referrer-Policy；未见 HSTS、CSP、frame protection 或 Permissions-Policy | 浏览器侧安全基线不完整 | 在 preview 逐项增加并验证图片、Cloudflare email protection、RFQ 和第三方脚本 |

## 已通过项目

- 主域 HTTPS 正常，首页和 53 个内容页面可访问；54 条已发现路径中仅 Cloudflare email-protection 内部路径为 404。
- 53 个内容页面均只有 1 个 H1；除联系页外，已检查页面有 description；首页 canonical 正确。
- 当前首页已有 `X-Content-Type-Options: nosniff` 和 `Referrer-Policy: strict-origin-when-cross-origin`。
- 旧电脑完整工程位置、历史母版、当前 Pages 项目和六页公开恢复证据均已记录；没有把残缺本地目录误当成生产源。
- 已在 `repairs/verdascapes-rfq-preview/` 建立完全隔离的 Pages Function 候选，未连接任何 Cloudflare 项目或真实通知目标；16/16 本地产品测试通过。覆盖缺失绑定、非 POST、正常落库、仅 ID 入队、蜜罐、字段/同意、跨源、请求大小、R2 缺失/类型/写入失败、KV 失败清理、十分钟去重、队列失败诚实返回、失败重排和去重锁恢复。独立恢复点：`69d1b80`。

## 证据位置

- 脱敏公开审计摘要：`recovered/verdascapes-public-baseline-2026-08-23/audit.json`
- 六页公开恢复证据：`recovered/verdascapes-production-2026-08-22/RECOVERY-NOTES.md`
- 只读静态站审计器：`recovered/tools/audit-static-site-public.mjs`
- 上线运行手册：`recovered/p0-runbooks/verdascapes.md`
- FauxLandscape 用途门禁：`recovered/p0-runbooks/fauxlandscape.md`
- 隔离 RFQ 候选：`repairs/verdascapes-rfq-preview/README.md`
