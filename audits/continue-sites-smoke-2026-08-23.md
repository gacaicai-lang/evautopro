# 继续运营网站统一只读巡检

巡检时间：2026-08-23 17:54（Asia/Shanghai）。范围严格取自网站驾驶舱的 10 个 `继续运营` 网站。仅执行公开 `GET`；未登录后台、未提交表单、未发送通知、未修改 DNS、托管或生产网站。

## 汇总结论

- 9/10 首页通过 HTTPS 返回 200；GrandCoatings 首页当前返回 500，是本轮最高优先级生产故障。
- 3/10 首页响应为 noindex：GrandCoatings 的 500 错误页、SeaJoy Candle、SeaJoy Sourcing。
- 8/10 有可解析 robots；AuroQuartz、VerdaScapes 的 robots 路径仍回退 HTML。
- 6/10 至少有一个有效 XML sitemap；AuroQuartz、CaiMind Pro、SeaJoy Candle、VerdaScapes 仍未通过。
- 1/10 有有效纯文本 llms.txt：仅 CaiMind；其余 9 个缺失或回退 HTML。
- 5/10 随机不存在路径返回真实 404；AuroQuartz、CaiMind、EV Auto Pro、VerdaScapes、Vesta Jewelry 仍为 soft 404。
- 1/10 严格检出 GA4：EV Auto Pro；其余 9 个首页未检出 GA4/GTM/Clarity/Plausible/Matomo/Umami。
- 1/10 同时返回 6 项浏览器安全头：EV Auto Pro；其余网站仍不完整。

## 逐站公开信号

| 网站 | 首页 | noindex | robots | sitemap | llms.txt | 随机路径 | 首页 form | 追踪 | 安全头 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|
| auroquartz.com | 200 | 否 | 失败 | 失败 | 失败 | soft 404 | 0 | 未检出 | 2/6 |
| caimind.com | 200 | 否 | 通过 | 通过 | 通过 | soft 404 | 0 | 未检出 | 2/6 |
| caimind.pro | 200 | 否 | 通过 | 失败 | 失败 | 404 | 0 | 未检出 | 0/6 |
| evautopro.com | 200 | 否 | 通过 | 通过 | 失败 | soft 404 | 1 | GA4 | 6/6 |
| giplastic.com | 200 | 否 | 通过 | 通过 | 失败 | 404 | 2 | 未检出 | 1/6 |
| grandcoatings.com | 500 | 是 | 通过 | 通过 | 失败 | 404 | 0 | 未检出 | 0/6 |
| seajoycandle.com | 200 | 是 | 通过 | 失败 | 失败 | 404 | 5 | 未检出 | 0/6 |
| seajoysourcing.com | 200 | 是 | 通过 | 通过 | 失败 | 404 | 0 | 未检出 | 1/6 |
| verdascapes.com | 200 | 否 | 失败 | 失败 | 失败 | soft 404 | 0 | 未检出 | 2/6 |
| vestajewelry.com | 200 | 否 | 通过 | 通过 | 失败 | soft 404 | 3 | 未检出 | 2/6 |

首页 form 数只代表首页 DOM，不代表联系页或全站表单总数，也不能证明表单能够落库或通知。追踪检出只证明公开 HTML 存在严格匹配的加载代码，不证明事件、同意模式或数据质量已经验收。

## 安全解释

这次巡检没有解决生产问题，只确认公开状态没有被本地候选误报为已上线。本地候选修复与生产现状必须继续分开记录：EV Auto Pro 本地已有真实 llms.txt 与 404，但生产仍回退首页；CaiMind Pro 的 sitemap 加固只在隔离候选中；SeaJoy 两站本地有发布闸，但生产仍保持索引冻结。GrandCoatings 的 500 只记录为生产故障证据，未在没有托管备份和 staging 的情况下直接修改生产。

可复跑命令：`node scripts/smoke-continue-sites.mjs`。脚本会从驾驶舱重新读取执行队列，并在队列不是 10 个或任一网站被标记生产授权时拒绝把本次只读巡检当成发布证据。
