# SeaJoySourcing 2026-08-23 生产快照

本快照从当前正确的 SiteGround 生产站只读导出，用于隔离 staging 恢复和上线前回滚准备。未更改生产页面、插件、DNS、表单或邮件。

## 快照内容

- 数据库：`live-db-2026-08-23.sql.gz`，约 10 MB；gzip 完整性校验通过；SHA-256 `1c19ff3f1ae02654e322264ca7195eff4e4013c1be1225de772f259facd50f99`。
- `wp-content`：35,745 个文件，本地磁盘占用约 1.1 GB；其中 uploads 约 375 MB、themes 约 116 MB、plugins 约 638 MB。
- 全部 `wp-content` 文件的排序 SHA-256 集合摘要：`6ef564b33f3c960e79da75841c75a14a3e1057f7dc73b843ec200f9b8c4dee6a`。
- 已排除 cache、wflogs、upgrade、uploads/cache 和已证明不完整的 `ai1wm-backups` 旧包。
- rsync 二次只读 dry-run 没有发现内容或缺失文件差异；显示的差异仅为本地隔离副本被主动收紧后的权限位。

## 安全边界

- 数据库、用户、表单和主机配置可能含敏感信息；整个实体快照已进入 Git 忽略规则，目录权限仅当前用户可读写。
- 数据库和文件是先后只读导出，不是暂停站点后的原子时点备份；恢复时必须先进隔离 staging 校验。
- 禁止在生产或公开主机上直接导入；恢复时必须禁用对外邮件/通知，替换 URL 和密钥，并审计用户与插件。
- 数据库仍有 4 个 published Fluent Forms、4 个启用通知和 3 条历史提交；脱敏结构与 SeaJoyCandle 完全一致，但当前公开 Sourcing 页面没有表单。推断为模板克隆遗留，staging 中必须先断邮件、隔离旧记录，再创建新的业务 RFQ。
- 三个 SNS Platform 内部应用页面已进入业务站 sitemap；全站解除 noindex 前必须迁移或显式排除。

结论：当前正确生产站已有一份新的本地隔离快照，可以进入 staging 验证；2025-11-12 的 268 MB `.wpress` 仍禁止恢复。
