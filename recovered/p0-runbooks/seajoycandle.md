# SeaJoyCandle 上线前索引与转化运行手册

## 2026-08-23 当前生产核验

- 公开 DNS 与 SiteGround 内部首页哈希一致，确认正确站点在当前 SiteGround。
- WordPress 7.0.3，10 个已发布页面、31 个已发布产品，数据库约 133.1 MB，uploads 约 134 MB。
- `siteurl=http://seajoycandle.com`，`blog_public=0`。
- Fluent Forms 库中有 4 个已发布表单和 3 条历史提交；4 个通知配置均启用且有收件目标，禁止在 staging 启用对外通知。
- 新的当日生产快照见 `recovered/seajoycandle-live-snapshot-2026-08-23/RECOVERY-NOTES.md`。

状态：网站在线但全站 `noindex, nofollow`；只能在 staging 修复，不能直接解除生产索引阻断。

## 已确认事实

- 首页与联系页均返回 `noindex, nofollow`。
- robots.txt 允许普通抓取，但 sitemap.xml、wp-sitemap.xml、sitemap_index.xml 均 404。
- 联系页同时出现重复 Fluent Forms 和多套 Bricks 表单；公开 HTML 能证明表单存在，不能证明落库或通知送达。
- 未发现 GA4、GTM 或 Clarity 公共标记。
- 主页公开输出 5 个表单，联系页 6 个；两页均有 2 个 H1 和 2 处 Lorem Ipsum。已发布文章另有 4 处错误品牌 `Seedy Candle`，公开基线有 67 个 HTTP 内部引用。
- `/llms.txt` 404，首页未见 JSON-LD；首页缺常见浏览器安全响应头。
- 已固化 10 页面、31 产品、7 文章和 1 条导航，共 49 条公开 WordPress 内容。
- 已验证 2025-11-12 `.wpress` 本地/服务器哈希一致并完成离线解析：24,436 条、124 MB SQL、47 表、1,709 uploads，是完整恢复候选。
- 候选内 SiteURL/HomeURL 仍为 HTTP，含 WordPress 用户/口令哈希与 Fluent Forms 历史数据；只能在屏蔽索引和外部通知的隔离环境中恢复。
- `repairs/seajoycandle-release-gate/` 已固化 24 项发布阻断，包含内容不减、单一 RFQ、唯一 H1、HTTPS、索引/404、sitemap/llms、追踪、JSON-LD、安全头及 6 项人工证明。当前生产基线预期失败；不得修改基线或虚假勾选证明来绕过。

## staging 验收门槛

1. 在隔离 staging 优先导入 2026-08-23 当前生产快照；2025-11-12 候选只作历史对比/回滚，不覆盖较新的正确站。导入前屏蔽搜索引擎、邮件/短信/webhook 与公网访问，导入后重置管理员会话/密钥。
2. 恢复后的第一动作是阻断外发邮件/webhook、关闭 4 个 Fluent 通知；只保留一套明确主询盘表单，验证必填、反垃圾、落库、通知、重复提交和失败提示。
3. 统一 HTTPS SiteURL/HomeURL，序列化安全替换 67 个 HTTP 内链；生成有效 sitemap，修复唯一 H1、canonical 和 404。
4. 安装或确认单一追踪方案，测试页面浏览、表单开始、提交成功事件，避免重复计数。
5. 删除 Lorem Ipsum 和不用的 popup/隐藏表单，修复 `Seedy Candle` 错误品牌；抽查所有产品、政策、联系信息、移动端和速度。
6. 增加真实 llms.txt 与经验证的 Organization/WebSite/Product/Breadcrumb/FAQ schema；逐项验证安全响应头。
7. 完成以上项目并取得发布确认后，才在生产解除 `noindex` 并提交 GSC。
8. 在隔离候选站运行 `probe.mjs`，用独立证据表执行 `release-gate.mjs`；24 项全部通过才能进入生产授权。
