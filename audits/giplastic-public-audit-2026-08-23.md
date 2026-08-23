# GI Plastic 公开只读审计

日期：2026-08-23
范围：公开网页、技术风险、SEO、GEO、索引入口、询盘路径和数据追踪。未登录后台、未提交表单、未修改生产环境。

## 业务去留

- 分类：继续运营。
- 依据：公开站当前在线，塑料板业务、8 个产品 URL、公司介绍、联系方式和文章内容均存在。

## 核查结果

| 编号 | 优先级 | 问题 | 公开证据 | 影响 | 建议修复 |
|---|---|---|---|---|---|
| GI-01 | P0 | 运行 PHP 7.4.33 | 首页响应头公开 `x-powered-by: PHP/7.4.33` | PHP 7.4 已结束安全支持，且公开暴露版本 | 先做完整文件+数据库快照和 staging；确认主题/插件兼容后升级到受支持 PHP，并隐藏版本头 |
| GI-02 | P0 | WordPress/WooCommerce 栈明显老旧 | 首页公开 generator 为 WordPress 5.9.16、WooCommerce 6.5.1 | 安全、兼容性和维护风险高；不能直接跨大版本更新生产站 | 在 staging 按核心、主题、插件、PHP 分批升级，每步做回归和回滚点 |
| GI-03 | P1 | 联系页重复出现 3 个 Elementor 表单 | 公开源码存在三个 `<form class="elementor-form">`，名称分别含两个 `New Form` 和一个 `新表单` | 访客混乱、重复维护、可能重复通知或字段映射不一致 | 盘点后台表单 ID、通知地址和用途，只保留一个主询盘表单；在 staging 测试成功/失败/垃圾邮件路径 |
| GI-04 | P1 | 询盘是否真正送达尚无证据 | 页面有 Elementor 表单及 reCAPTCHA，但本轮按规则未提交真实表单 | 在线不等于能收信，可能发生静默丢单 | 使用专用测试地址在 staging/授权测试窗口提交，核对前台成功、后台记录、通知、回复邮箱和垃圾箱 |
| GI-05 | P1 | 未发现数据追踪代码 | 首页和联系页未发现 GA4、GTM、Clarity、Plausible、Matomo、Umami 标识 | 无法判断渠道、询盘漏斗和内容效果 | 定义 page_view、CTA、form_start、form_submit、form_error 事件后再部署分析方案 |
| GI-06 | P1 | 首页 SEO 元数据不完整 | 有 canonical，但未发现 meta description、Open Graph、Twitter Card；首页也未发现 JSON-LD | 搜索摘要、分享卡片和实体理解薄弱 | 补唯一描述、OG/Twitter、Organization/WebSite；产品页使用真实 Product/Breadcrumb 数据 |
| GI-07 | P1 | 安全响应头不足且公开技术信息 | 仅见 `content-security-policy: upgrade-insecure-requests`；未见 HSTS、X-Content-Type-Options、Referrer-Policy、Permissions-Policy、frame 限制 | 浏览器侧防护不足，且技术指纹过多 | 在 staging 验证后逐项加安全头；不要用未经测试的严格 CSP 直接影响表单或 Elementor |
| GI-08 | P2 | 作者站点地图与作者归档公开 | `wp-sitemap-users-1.xml` 包含一个作者 URL | 暴露登录名线索/低价值归档，并增加薄内容索引 | 若无作者品牌需求，禁用用户 sitemap、noindex 作者归档，并确认不影响编辑权限 |
| GI-09 | P2 | 缺少隐私、条款和 Cookie 政策页面 | 常见政策路径均返回 404，联系表单会收集姓名、邮箱和需求 | 数据收集缺少公开说明，接入分析后风险更高 | 补真实适用的隐私/条款/Cookie 页面和表单同意说明，不复制不适用模板 |
| GI-10 | P2 | `/llms.txt` 返回 404 | 公开检查为 HTTP 404 | GEO 入口缺失，但优先级低于安全、表单和 SEO | 在基础信息可信且可维护后再生成 llms.txt；不要把它当作 GEO 的唯一措施 |
| GI-11 | P2 | 英文文案存在大量拼写和语法问题 | 首页公开内容含 `Infomation`、`Avaliable`、`Courrgated` 等 | 降低 B2B 信任与搜索内容质量 | 先按产品事实校对，再统一英文术语、单位、品牌名和 CTA；避免 AI 擅自改业务参数 |

## 已通过项

- 首页、联系页、robots.txt 和 WordPress sitemap 可访问。
- robots.txt 正确限制 `/wp-admin/`，并声明 `wp-sitemap.xml`。
- sitemap 当前包含 44 个公开 URL：3 篇文章、11 个页面、8 个产品及分类/标签/作者归档。
- 联系表单存在 reCAPTCHA 标识；是否配置正确仍需授权测试。
- 首页存在 canonical。

## 已准备的 staging 防丢合同（未部署）

- `repairs/giplastic-staging-readiness/` 现在可对公开站或受保护 staging 执行纯 GET 探针，未提交任何表单，也不保存联系人或凭据。
- 2026-08-23 新基线确认 11 页面、8 产品、3 文章、3 个渲染后 Elementor 联系表单，以及 WordPress 5.9.16、WooCommerce 6.5.1、PHP 7.4.33 和 Hostinger 响应指纹。
- 对比器要求上述数量不变且七个关键 GET 全部 200；本地 5/5 测试通过，并已证明少一个产品会失败。
- 它只防“升级后静默丢内容/表单”，不代替 Hostinger 完整文件+数据库+媒体备份、可视对比、后台/邮件验收和 PHP/插件兼容测试。生产已解决仍为 0 项。

## 安全执行顺序

1. 先确认业务继续，并取得当前文件、数据库、插件清单和可验证回滚点。
2. 克隆到 staging，先验证三张表单、通知地址、后台落库、SMTP 和 reCAPTCHA。
3. 在 staging 分阶段升级 WordPress、插件、主题与 PHP；每一步测试首页、产品、表单、登录、媒体和缓存。
4. 安全稳定后补 SEO 元数据、政策页和数据追踪，最后才处理 llms.txt 与内容扩展。

## 当前结论

发现 11 个问题；本轮解决 0 个生产问题，完成了风险定位、索引基线与升级顺序。生产环境保持不变。
