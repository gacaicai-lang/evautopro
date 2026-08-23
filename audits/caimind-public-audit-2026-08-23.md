# CaiMind 公开站审计

日期：2026-08-23（Asia/Shanghai）。范围：匿名只读 GET/HEAD、首页 DOM、`/solutions`、`/about#contact`、robots、sitemap、llms 与公开响应头。不提交表单、不修改 Cloudflare、不触发部署。

## 业务门禁

- 分类：继续运营。
- 依据：2026-07 仍有连续写作、构建、发布和分发记录；当前站点内容与 CaiMind 的外贸自动化定位一致。
- 限制：当前生产源码和回滚链未恢复，任何修复必须先进入独立 Git 与 preview。

## 已通过

- 首页、`/solutions`、`/about` 均可访问，品牌和核心定位一致。
- 首页具备 description、canonical、Open Graph、Twitter Card 和 JSON-LD。
- `robots.txt` 为真正的 `text/plain`，允许搜索及主流 AI 抓取，并正确指向 `sitemap-index.xml`。
- `sitemap-index.xml` 与 `sitemap-0.xml` 有效；本次新快照共列出 43 个 URL，较早先审计记录少 1 个，当前快照作为新基线。
- `llms.txt` 为真正的 `text/plain`；RSS 入口存在。
- HTTPS 正常，公开响应至少包含 `X-Content-Type-Options` 与 `Referrer-Policy`。
- 43 个 sitemap 页面都有唯一 title、canonical、非空 H1；源码逐页计数均恰好 1 个 H1。旧审计里“首页 15 个 H1”属于可访问性读取误判，已撤销，不能继续算作生产问题。

## 发现的 9 个问题

1. **P0｜当前生产源码不可恢复**：Cloudflare Pages 显示 No Git；当前电脑没有与生产对应的 Astro 工程。历史远端 `gacaicai-lang/caimind` 在未登录 GitHub 中为 404，HTTPS Git 访问要求认证，当前会话不能把它作为回滚源。
2. **P1｜询盘 CTA 是死路**：`/solutions` 的“聊聊我的情况”只跳到 `/about#contact`；该区域的邮箱、微信/LinkedIn 仍显示“待补”，没有表单、`mailto:` 或可验证的业务联系入口。
3. **P1｜没有数据追踪**：首页未发现 GA4、GTM 或 Clarity；无法验证内容阅读、CTA 点击和线索来源。
4. **P1｜全站存在 soft 404 行为**：不存在的 `/system/` 与错误的 `/sitemap.xml` 都返回 200 首页 HTML并使用首页 canonical。搜索引擎会把无效地址当成重复首页。
5. **P1｜`llms.txt` 含失效主页面**：主要页面列出 `/system/`，实际有效方案页为 `/solutions/`；该地址触发首页 soft 404。
6. **P1｜实体事实不一致**：首页主文案写 16 年外贸，页脚、JSON-LD Person 和 `llms.txt` 写 15 年。GEO/AI 引用会出现互相冲突的事实。
7. **P2｜核心内容类目为空**：首页明确展示“建站 0 篇”“海外社媒 0 篇”，与导航和定位承诺不匹配；属于运营内容缺口。
8. **P2｜缺少政策入口**：页脚没有隐私、条款或 Cookie/数据使用说明；一旦上线表单或追踪必须先补。
9. **P2｜安全响应头不完整**：2026-08-23 当前响应仍未发现 HSTS、CSP、Permissions-Policy 与防嵌入策略。静态内容站风险低于有登录/交易的网站，但上线表单前应补齐。

## 安全推进顺序

1. 找回旧电脑 `/Users/linlin/Sites/caimind.com`、授权当前 GitHub 账户，或取得 Cloudflare 当前部署产物；三方比对生产真值。
2. 在独立 Git 和 preview 中先修 soft 404、`llms.txt` 与 15/16 年事实；H1 已由逐页源码计数证明正常，不做无用修改。
3. 明确唯一联系渠道，增加可验证的询盘入口；只在 preview 做落库、通知与防垃圾测试。
4. 增加隐私/条款和最小化追踪，再验证事件与同意策略。
5. 只有在源码、预览、测试、回滚和用户确认齐备后才允许生产部署。

## 已准备但未上线

- 已用纯 GET 固化 `recovered/caimind-production-2026-08-23/`：43 个 sitemap 页面、38 个同源静态资源、robots、sitemap、llms 和 3 个 soft-404 诊断响应，共约 4.3 MB；没有提交表单。
- `repairs/caimind-preview/` 从上述快照重建本地候选，9/9 自动测试通过：逐文件验证公开快照哈希，加入真正 404 和显式重定向、修正 llms 的 `/system/`、把未确认的 15/16 年统一降级为“多年”、禁用预览中的联系与推广动作，并声明 Pages preview noindex 与安全头。
- 生产问题解决数仍为 0；公开快照和候选都不是完整源码、Cloudflare 配置或生产回滚源，尚未部署。
