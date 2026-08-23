# GI Plastic 生产托管断层与旧栈风险

日期：2026-08-23。全程只读；未登录 Hostinger，未修改 DNS、WordPress、表单或插件。

## 真实生产源

- 公网 apex 返回多个 Hostinger 网络地址，`www` 使用 Hostinger CDN CNAME。
- HTTP 头明确包含 `platform: hostinger`、`panel: hpanel`、`server: hcdn`。
- 公网 WordPress REST 站名为 `Grand / Shine Industrial Plastic Sheet`，含 11 页面、8 产品和 3 文章。
- 公网运行 PHP 7.4.33、WordPress 5.9.16、WooCommerce 6.5.1，均为需要在 staging 谨慎升级的历史栈。

## SiteGround 容器不是生产

- 当前 SiteGround 容器内 WordPress 7.0.3，但只有 Twenty Twenty-One 活动主题、Sample Page，首页设置为最新文章。
- 插件只有 SG AI Studio（活动）、Akismet（未启用）与 Hello（未启用）。
- SiteGround `siteurl`/`home` 为 `http://giplastic.com`，但这只是残留配置，不能用来证明它是当前 origin。
- 结论：禁止将 DNS 指向 SiteGround 容器，也不得把它当作生产备份。

## 当前转化/追踪状态

- `/contact/` 当前返回 200，因此早先的 404 判断已被新证据纠正。
- 同一联系页同时渲染 3 套 Elementor 表单，字段和必填规则不一致；不应在生产直接删除，先在 staging 核对落库和通知。
- 公开 HTML 中未发现 GA4、GTM 或 Clarity 标记。
- 首页仍缺少清晰 H1；此项与旧栈升级、表单合并应分开发布。

## 可重复 staging 基线

- `repairs/giplastic-staging-readiness/` 已固化纯 GET 验收合同：11 页面、8 产品、3 文章、3 个渲染后 Elementor 表单和 7 个关键 200 响应。
- 静态测试 5/5 通过，已验证产品数从 8 降为 7 时对比器必须抦截。任何核心、WooCommerce、Elementor、主题或 PHP 阶段变更后都重跑同一合同。
- 官方升级资料要求升级前同时备份数据库和全部文件并验证可用。候选梯子为 WordPress 5.9 → 6.2 检查点 → 6.8 检查点 → 独立测试 PHP 8.1/8.2 → 再评估 7.x；真实顺序还必须根据 Hostinger 插件/主题清单调整。

## 安全推进顺序

1. 找回 Hostinger hPanel/WordPress 凭据的安全引用，确认 2FA 和负责人；不在聊天/报告中记录密码。
2. 导出 Hostinger 完整文件+数据库+媒体备份，记录 DNS、PHP、WordPress、主题和插件基线。
3. 建立受保护 staging，屏蔽索引和真实邮件/webhook；在任何升级前先跑通 `repairs/giplastic-staging-readiness/` 合同。
4. 先评估 PHP 7.4 → 受支持版本、WordPress/WooCommerce/主题/插件兼容性；每次只升级一层并保留回滚点。
5. 只保留一套询盘表单，验证落库、反垃圾和自有测试邮箱通知；再单独补 H1 和单一追踪方案。
6. 完成视觉、产品、表单、SEO、追踪、性能和回滚验收后，再请求生产发布确认。
