# SeaJoyCandle 公开站与上线门槛审计

审计日期：2026-08-23。业务分类：`继续运营`。生产状态：`索引冻结`。

本次使用公开 GET、公开 REST 基线和当前生产隔离快照；未修改生产站、未解除 noindex、未提交表单、未发送通知。报告不展示表单联系人、收件地址、提交内容、IP 或凭据。

## 结论

正确的蜡烛业务站和完整恢复链均已找到，但全站尚不满足可收录/可投流门槛。共确认 9 个问题：P0 1 个、P1 6 个、P2 2 个。

| 编号 | 等级 | 问题 | 证据 | 风险 | 安全下一步 |
|---|---|---|---|---|---|
| SJC-01 | P0 | 全站禁止索引且没有有效 sitemap | 首页、联系页和 404 均有 `noindex, nofollow`；`blog_public=0`；sitemap 重定向后 404 | 继续运营的网站无法获得自然搜索和 AI 检索流量 | 保持冻结直至 staging 全部通过；发布当天再一次性开启索引、生成 sitemap 并提交 GSC |
| SJC-02 | P1 | WordPress 站点地址和内容仍混用 HTTP | `siteurl` 为 HTTP；公开 REST/HTML 基线检出 67 个 `http://seajoycandle.com` 内部引用 | 可能产生混合内容、重复 URL、缓存和 canonical 漂移 | staging 统一 siteurl/home 为 HTTPS，做序列化安全替换，并验证媒体、canonical、重定向和缓存 |
| SJC-03 | P1 | 多套询盘表单重叠，通知副作用未隔离 | 首页 5 个 form（1 Fluent + 4 Bricks），联系页 6 个（2 Fluent + 4 Bricks）；数据库 4 个 published Fluent Forms 的通知均启用且有收件目标，历史提交 3 条 | 访客不知道主表单；重复通知、漏单、垃圾和统计重复均无法判断 | staging 第一动作阻断邮件/webhook；只保留一套主 RFQ，使用虚拟数据验证落库、通知、失败和反垃圾 |
| SJC-04 | P1 | 公开 HTML 含占位内容 | 首页和联系页各有 2 处 `Lorem Ipsum`，来自仍输出到页面的弹窗模板 | 被客户、搜索引擎和 AI 读取，降低可信度 | 删除不用的 popup 或完成真实文案；同时清理隐藏但仍输出的表单与模板 |
| SJC-05 | P1 | 已发布文章出现错误品牌 | 一篇公开文章中有 4 处 `Seedy Candle` | 品牌污染，搜索和 AI 会把错误名称与业务关联 | staging 修文后全库扫描 SeaJoy/Seajoy/Seedy 及其他站品牌，再发布文章更新 |
| SJC-06 | P1 | 没有数据追踪 | 首页未检出 GA4、GTM 或 Clarity | 无法判断流量、表单开始/成功和询盘来源 | 选定单一追踪方案，在 staging 验证 page_view、CTA、form_start、form_error、form_success，避免 PII |
| SJC-07 | P1 | GEO/结构化数据缺失 | `/llms.txt` 返回 404；首页未发现 JSON-LD | AI 可见性和实体信息不完整 | 发布真实 llms.txt、Organization、WebSite、Product/Breadcrumb/FAQ schema，并做结构化数据验证 |
| SJC-08 | P2 | 主页和联系页均有两个 H1 | 两页公开 HTML 都统计到 2 个 H1；页脚“Contact our specialist”使用 H1 | 页面主题层级不清，影响可访问性和 SEO | 将页脚公共标题降为 H2/H3；每个页面保留一个描述页面主题的 H1 |
| SJC-09 | P2 | 缺少常见浏览器安全响应头 | 首页响应未见 HSTS、CSP、X-Content-Type-Options、Referrer-Policy 或 Permissions-Policy | 浏览器侧安全基线不完整 | staging 逐项加头并验证 Bricks、Fluent Forms、reCAPTCHA、字体和媒体，避免直接启用严格 CSP |

## 已通过项目

- DNS 公网输出与 SiteGround 内部首页哈希一致，正确生产源已定位。
- 当前生产 WordPress 7.0.3；10 个页面、31 个产品、7 篇文章和 1 条导航，共 49 条公开内容。
- 当前隔离快照包含 28,757 个 `wp-content` 文件约 797 MB 和约 12 MB 数据库 gzip；完整性通过，二次 rsync dry-run 零差异。
- 2025-11-12 `.wpress` 的本地/服务器哈希一致，含 124 MB SQL、47 表和 1,709 个 uploads，可作为历史回滚候选。
- 随机不存在路径正确返回 404；robots.txt 可访问。
- 4 个 Fluent Forms 通知配置均为有效 JSON，是否投递到正确业务收件人仍需在隔离环境验证。

## 已准备的发布闸（未部署）

- `repairs/seajoycandle-release-gate/` 已将 9 个审计问题拆成 24 个可执行阻断条件：18 个候选站自动检查，6 个 staging/邮件捕获/虚拟表单/恢复/隐私/授权人工证明。
- 2026-08-23 纯 GET 基线再次确认 10 页面、31 产品、7 文章、1 导航，首页 5 个表单、联系页 6 个表单，且生产当前必须失败。探针未提交表单。
- 本地 5/5 通过：当前基线+全 false 证明失败，完整隔离候选+全部证据通过，产品从 31 减到 30 时仍失败。
- 闸要求候选 origin 必须与生产不同，因此不能用生产自测结果冒充 staging 验收。生产已解决问题仍为 0。

## 证据位置

- 公开基线：`recovered/seajoycandle-public-baseline-2026-08-23/`
- 当前生产快照：`recovered/seajoycandle-live-snapshot-2026-08-23/RECOVERY-NOTES.md`
- 历史恢复候选：`recovered/seajoycandle-backup-candidate-2026-08-23/RECOVERY-NOTES.md`
- 上线运行手册：`recovered/p0-runbooks/seajoycandle.md`
- 脱敏表单复核：`recovered/tools/audit-fluentforms-dump.mjs`
