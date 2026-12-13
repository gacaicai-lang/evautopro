# evautopro.com 信任页素材 · 给 codex 的任务单（双向）

项目：evautopro.com（中国汽车出口站）要做一个「信任页」，让海外买家相信我们真的在出口车。
你的活：在这台电脑上**找出已有的真实照片和文件**，整理成候选清单。不是生成图片。

## 绝对禁止
- 不生成、不合成、不 AI 绘制任何照片或证件（伪造发货照/资质会误导买家）。
- 不修改、不删除、不移动原文件，只**复制**到 staging/。
- 不上传、不发布、不改网站源码（src/、dist/ 不碰）。
- 不读取或复制任何密码、密钥、Cookie、凭证文件。

## 要找的 7 类（每类目标数量）
1. shipping：装柜/装船实拍（集装箱内绑扎、滚装船、港口吊装）— 3–5 张
2. yard：车辆在港口/仓库/堆场待发 — 3–5 张
3. inspection：验车（VIN、外观、里程表、检测报告页）— 3 张
4. office：办公室/团队/展厅 — 2–3 张
5. license：营业执照、出口资质、品牌授权书（扫描件或照片）— 有几份算几份
6. shipping-docs：提单/装箱单/报关单（可含客户信息，后面我们打码）— 2 张
7. customer：客户收车照片、客户聊天好评截图 — 有就要

## 去哪找（按顺序，只读）
~/Sites/evautopro.com/04-素材、~/Documents/ChatGPT/建站自动化/public/images（已在站上的不算新素材，但记下有哪些）、
~/Desktop、~/Downloads、~/Pictures、~/Documents（排除 node_modules、.git、Library）。
看文件名、文件夹名、EXIF 时间；图片可以打开看内容判断。汽车相关关键词：car, vehicle, export, container, roro, port, jetour, changan, geely, chery, 装柜, 发货, 汽车, 车, 提单, 营业执照, 授权。

## 交付（写在本目录）
- staging/<类别>/<序号>_<简述>.<原扩展名> —— 复制的候选文件
- manifest.json —— 数组，每项：
  {"category","staged_path","source_path","shows":"一句话描述画面","quality":"好/一般/差","has_private_info":true/false,"private_info":"客户名/电话/VIN/车牌等","notes":""}
- STATUS.md —— 第一行写状态（进行中/已完成/卡住），然后每类找到几张、缺几张。**每处理完一类就更新一次**，Claude 会随时读。
- QUESTIONS.md —— 拿不准的事写在这里（比如「这张是不是我们的车？」），一条一行，带文件路径。不要停下等，写完继续做别的类。
- 开工前先读 ANSWERS.md（Claude 会把对你问题的答复写在那里），每类开始前再读一次。

## 完成标准
7 类都搜过；manifest.json 是合法 JSON 且每个 staged_path 文件真实存在；STATUS.md 第一行写「已完成」。
找不到就如实写「0 张」，不要凑数。
