# GrandCoatings 线上自定义代码取证副本

来源：SiteGround `grandcoatings.com` 当前生产目录；抓取日期 2026-08-23。

范围仅限：

- `wp-content/mu-plugins/gc-*` 当前、禁用和备份文件；
- `wp-content/plugins/gc-*` 三个自定义插件目录。

不包含 `wp-config.php`、数据库、上传媒体、通用第三方插件、凭据或主机配置。该目录只用于离线审计和恢复证据，不能直接部署。

原始 `mu-plugins/` 与 `plugins/` 目录包含停用插件中的固定管理员查询口令，现已设为本机隔离证据并由 Git 忽略；只提交不暴露内容的 SHA-256 清单。公开首页快照中的 WordPress/Bricks 短期 nonce 同样不得进入版本库。详见 `../grandcoatings-quarantine-policy-2026-08-23.md`。

线上仍处于生产冻结。任何代码修改必须先取得完整文件+数据库备份，在 staging 验证并准备回滚，经用户确认后才可发布。
