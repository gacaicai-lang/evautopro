# GrandCoatings 公开站与生产恢复审计

审计日期：2026-08-23。业务分类：`继续运营`。生产状态：`冻结直改`。

本次只读取公开页面、公开 REST 响应和已建立的本地隔离快照；未修改生产文件、数据库、插件、DNS 或 Cloudflare，未提交真实表单，未发送邮件。数据库中的联系人、收件人、提交内容、IP 和凭据均不在本报告中展示。

## 结论

公开站当前是正确的工业涂料网站，首页、robots、sitemap、产品和内容均可访问；但恢复链、临时代码、表单通知和证据性声明仍不满足安全发布门槛。共记录 10 个问题：P0 1 个、P1 7 个、P2 2 个。

| 编号 | 等级 | 问题 | 证据 | 风险 | 安全下一步 |
|---|---|---|---|---|---|
| GC-01 | P0 | 有 AI 误改生产站历史，仍缺可验证的托管后台回滚点 | 当前生产正确，但 SiteGround SSH 只看到生产目录；本地快照不是停站原子快照，也不含 `wp-config.php`、Core 或托管设置 | 再次直改可能重演整站串站，且难以一键恢复 | 保持生产冻结；先在 SiteGround 后台确认托管快照和恢复入口，再建隔离 staging |
| GC-02 | P1 | 6 个临时/修复类 Code Snippets 仍启用并公开注册自定义 REST 路由 | 本地数据库脱敏审计显示 50 个 snippet、27 个启用；6 个启用项注册 `gcdiag/v1`、`gcfix/v1`、`grandcoatings/v1` 路由 | 扩大管理员会话被盗后的写入和文件诊断攻击面，也增加维护漂移 | 路由当前均有 `manage_options` 权限检查；在 staging 逐一证明不再依赖后停用/删除，生产不得盲停 |
| GC-03 | P1 | 数据库保留一个停用的临时整站迁移助手，含固定查询口令和文件上传/导入能力 | snippet `Helper` 当前 `active=false`；代码可写入、移动并触发 `.wpress` 导入 | 误启用会形成高危写入口；固定口令不应留在生产代码库 | 保持停用；在 staging 验证无依赖后删除，并轮换可能关联的迁移密钥 |
| GC-04 | P1 | 当前页面输出不是单一可版本化源码 | Bricks 数据库、27 个启用 Code Snippets、多个 `gc-*` must-use 注入器共同生成页面 | 单独恢复数据库、主题或页面都可能丢内容或改变路由 | 在 staging 做 WordPress/Bricks/snippet/MU 注入器四方清单与差异审计，迁入私有版本库 |
| GC-05 | P1 | 公开联系页使用仍名为 Demo 的表单 | 公开 `/contact/` 使用 Fluent Forms `form_id=1`；数据库标题为 `Contact Form Demo` | 后台识别和交接容易误操作，无法据名称判断哪个是生产表单 | staging 中克隆为明确的生产表单名，验证页面引用后再决定是否替换；不直接改生产 |
| GC-06 | P1 | 4 个已发布表单全部开启真实通知 | 4 个 notification 配置均为有效 JSON、`enabled=true` 且存在收件目标；历史库有 4 条提交，最早 2024-09-09、最新 2026-07-13 | staging 恢复后测试可能向真实收件人发邮件；历史提交也含敏感数据 | staging 恢复后第一步断开外发邮件、关闭通知或接入邮件捕获器；测试仅用虚拟数据 |
| GC-07 | P1 | 未发现网站数据追踪 | 首页未检出 GA4、GTM 或 Microsoft Clarity 标记 | 无法可靠衡量流量、询盘来源和表单转化 | 先确定统一分析账户和同意策略，在 staging 验证 page_view、CTA、form_start、form_success |
| GC-08 | P1 | 8 个活动插件存在可用更新，但未经过兼容性验证 | ACF、迁移插件、Automatic.css、Fluent Forms/Pro、Meta Box、SG Optimizer 等显示更新可用 | 批量升级可能破坏 Bricks、表单、字段或缓存 | 仅在 staging 单个升级、逐项回归；每次保留前后截图、日志和回滚点 |
| GC-09 | P2 | 公开性能、标准和认证声明需要证据/有效期复核 | 首页声明 ISO 12944、NACE、API、IMO、NORSOK、UL、NSF、FDA 等；结构化数据中 CE 项描述明确写着待从原件确认 | 证据不足或过期会带来信任、询盘和合规风险 | 建认证证据台账：原件、主体、产品范围、编号、签发/到期日；未证实项先从公开 schema 移除 |
| GC-10 | P2 | 首页缺少常见浏览器安全响应头 | 2026-08-23 首页响应未见 HSTS、CSP、X-Content-Type-Options、Referrer-Policy、Permissions-Policy | 降低浏览器侧防护和安全基线完整性 | 在 staging/Cloudflare 逐项加头并验证 Bricks、表单、字体和第三方资源，避免直接套严格 CSP |

## 已准备的隔离安全闸（未安装）

- 在 `repairs/grandcoatings-staging-safety/` 准备了 must-use 插件候选；只有 `WP_ENVIRONMENT_TYPE=staging` 与 `GC_STAGING_SAFETY_ENABLED=true` 同时存在才启用，误拷到生产时默认惰性。
- 启用后预阻断 `wp_mail()`、WordPress HTTP API 外发、WP-Cron、自动更新与后台文件改动，并从 `blog_public`、meta robots、virtual robots.txt 与 `X-Robots-Tag` 四层强制禁止索引。
- 本地静态合同测试 5/5 通过，候选中不包含收件人、凭据或外发端点。当前电脑没有 PHP 运行时，因此真实 staging 的 `php -l`、WordPress 加载和行为测试仍是强制门槛。
- 该闸只覆盖经 WordPress 标准接口的邮件和 HTTP；原生 cURL、PHP `mail()`、主机 Cron 和 Web 服务器层仍需独立核对。生产已解决问题数仍为 0。

## 已通过项目

- 首页返回 200，标题和单 H1 均为工业防护涂料；未发现珠宝、婚礼或活动装饰串站关键词。
- robots.txt、sitemap.xml 和 WordPress REST 可访问；公开基线包含 81 个页面、167 个产品、8 篇文章和 14 条认证记录。
- 当前生产 `wp-content` 与数据库已建立本地隔离快照；31,102 条数据哈希全量校验通过，第二次 rsync dry-run 无差异。
- 公开联系页有真实 Fluent Form，字段包含姓名、邮箱和需求描述；本次未提交。
- 自定义 REST 路由的静态审计均发现管理员权限检查；没有证据表明停用的固定口令迁移助手正在执行。

## 证据位置

- 公开基线：`recovered/grandcoatings-public-baseline-2026-08-23/`
- 隔离快照说明：`recovered/grandcoatings-live-snapshot-2026-08-23/RECOVERY-NOTES.md`
- 自定义代码与恢复证据：`recovered/grandcoatings-live-custom-code-2026-08-23/AUDIT.md`
- staging 验收清单：`recovered/p0-runbooks/grandcoatings-staging-checklist-2026-08-23.md`
- 脱敏复核工具：`recovered/tools/audit-wp-code-snippets.mjs`、`recovered/tools/audit-fluentforms-dump.mjs`
