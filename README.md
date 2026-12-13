# Curiosity Museum · 好奇心博物馆

[中文](#中文) | [English](#english)

<a id="中文"></a>

## 下载后直接用

[下载 ZIP](https://github.com/floatingbb/curiosity-museum/archive/refs/heads/main.zip) → 全部解压 → 用 Chrome 或 Edge 打开根目录的 **`offline.html`**。无需安装 EXE、Node.js 或配置密钥。私有仓库需要先登录有访问权的 GitHub 账号。

离线版可阅读 6 件展品、搜索、收藏和查看来源。互动实验及 AI 生成功能请用完整版。安装 Node.js 22.13 或更高版本后，Windows 双击 `Start.cmd`，macOS / Linux 运行 `sh start.sh`。

把一个问题，变成一件可以阅读、预测、收藏的科学展品。暖白靛蓝界面，适配窄屏，默认附带 **6 件完整示例**。

一个可自行运行和扩展的科学探索项目。内置完整展品、互动实验、收藏与学习记录，并支持使用自己的 AI API 密钥生成新展品。

## 本轮更新

在首页展开「根据收藏与最近阅读继续探索」。推荐使用本机收藏和最近八条阅读记录，跳过已学和已收藏内容。打开一件展品可查看关联路径与资料来源。六件内置展品提供直观、本科、推导三层解读，扩展展品显示模型边界。带滑杆的实验可记录 A、B 参数并恢复 A。

生成服务可通过环境变量 MUSEUM_DAILY_BUDGET、MUSEUM_MONTHLY_BUDGET 设置每日和每月预算，MUSEUM_ESTIMATE_PER_CALL 为每次预留量，默认 1。未设上限时不限制。例：设置 5、60、1 表示每天最多 5 次、每月最多 60 次。按 UTC 交界结算，发送模型请求前记账，失败仍计入。仅适用于单进程服务，预留量不能代替服务商账单。相同标题或主题会在生成前提示，入库时也会检查同名展品。

## 移动端与功能更新

手机端支持横向滑动筛选项，增大关闭和备份按钮的触控区域，优化弹窗滚动与输入框字号。

## 性能优化

今日推荐未变化时保留原封面节点，切换标签页或更新学习记录时减少重复绘制。


## 动手实验

默认展厅保留 **6 件完整示例及原有实验**。首页“实验目录”另提供 **94 项预设交互实验**，不需要 AI 密钥即可打开、调节参数、重复随机试验、重置并记录最多 5 组本次对照。实验目录独立于展品库，不会自动添加展品或改变学习状态。

生成新展品时，模型可用 `labId` 关联目录中直接匹配的预设实验；有实验的展品把选择题收进补充自测区，没有合适实验时明确保留为预测自测。模型只能选择经过校验的实验编号，不能生成或执行新的 JavaScript。已有展品不会自动重新生成或自动补上实验。

每项实验注明操作目标与模型边界。生物结构、资源配对等使用过程示意；数学、编码与部分物理模型运行简化计算。它们不代表真实测量或专业仿真。实验配置与来源见 `content/lab-catalog.json`，受控实现见 `public/museum-labs.js`。

## 启动完整版

1. 安装 [Node.js](https://nodejs.org/) 22.13 或更高版本。
2. 在仓库页面选择 **Code → Download ZIP**，解压到固定文件夹。
3. Windows 双击 `Start.cmd`；macOS/Linux 在该文件夹运行 `sh start.sh`。也可运行 `node --env-file-if-exists=.env server.mjs`。
4. 在浏览器打开终端显示的地址，默认是 `http://127.0.0.1:8787`。

**没有第三方运行依赖，不需要 npm install。** 没有配置 AI 时，不会调用收费服务，也不会自动联网补充内容。已有六件示例与图片在本地展示。

## 用自己的 AI 生成内容

打开右上角的“生成设置”，填写：

- **基础地址**：服务商提供的兼容 Chat Completions 接口基础地址，通常以 `/v1` 结尾，而不是聊天网站地址。
- **模型名称**：服务商提供的模型标识。
- **API 密钥**：属于你自己的 API 密钥。不是 GitHub token，也不是聊天网站的登录 cookie。

表单中的设置只保存在本机服务进程内，重启后失效；网页不会把密钥存到 localStorage、展品或备份中。长期使用可把 `.env.example` 复制为 `.env`，在自己的电脑填写后重启。`.env` 已被 Git 忽略，**不要上传或截图分享真实密钥**。

点击“生成展品”，输入主题，流程是：

1. 检索公开资料：默认使用 Wikipedia；也可填写受支持的科研机构 HTTPS 页面。
2. 向你选择的 AI 服务提交主题、检索文字和展品模板。
3. 检查结构：完整解释、至少三段深入探索、三选一自测、答案说明、适用边界与相关展品；若匹配现有实验，再关联一个合法的实验编号。
4. 尝试查找 Commons 上的开放图片并保留署名；未找到时使用明确标注的占位图，不让 AI 编造实物照片。
5. 展示完整草稿，由你决定是否加入自己的展厅。

只发送本次主题、资料和不含个人记录的展品格式。**不向模型发送收藏、笔记、浏览足迹或学习进度。** 调用费用取决于你的服务商和账号；项目不提供共享密钥，也不承诺免费调用。不同兼容服务的 JSON 模式支持情况可能不同。

新展品始终标注 **AI 整理 · 待人工核验**。网页链接有效、JSON 合法或字数足够，均不等于事实已核实。应核对原文、适用条件及图片是否准确对应主题。默认百科来源不是原始科研证据。

## 换成你自己的示例模板

- `templates/exhibit-template.json`：可编辑的写作要求。
- `templates/example-exhibit.json`：一件完整的格式示例。
- `content/seed-exhibits.json`：六件初始展品，供后端关联选择使用。
- `lib/exhibit.mjs`：结构与长度检查规则。更改格式时需要同时调整这里及前端展示。
- `content/lab-catalog.json`：94 项实验的编号、目标、参数与边界。更改时需与 `public/museum-labs.js` 同步。

初始示例目前也内嵌在 `public/app.js`；如果替换初始种子，需要同步修改前端对应的种子区。修改模板后重启服务即可用于下一次生成。服务器会自行补充真实检索来源、图片授权和草稿编号，模型不能随意指定这些内容。

## 数据保存与备份

| 数据 | 保存位置 |
|---|---|
| 初始展品、写作模板与程序 | 项目文件夹中的 `content/`、`templates/`、`public/`、`lib/` |
| AI 服务配置与密钥 | 当前服务进程内存；如需重启后保留，可在本机 `.env` 中配置 |
| 新增展品与生成草稿 | 本机 `data/exhibits.json`、`data/drafts/` |
| 收藏、笔记、足迹与学习状态 | 当前浏览器的本地存储 |
| 导出的备份 | 导出时选择的下载位置 |

清除浏览器数据会移除本地学习记录，建议定期导出备份。不同浏览器和设备之间不会自动同步。

新增展品可以在核对科学内容、来源与图片授权后自行分享；API 密钥和个人学习记录请保存在自己的设备上。

点开、阅读和答题不会自动标成已学习；每日推荐跳过你确认已学习的内容。原六件示例保留互动实验，新生成展品提供预测自测。不同页面对不同展品的操作分别保存；新增展品暂时加载失败时，相关笔记与学习记录也会保留。

点击“导出全部备份”，一个 JSON 文件会包含学习记录、新增展品与已保存的生成草稿。新电脑启动程序后，点击“导入备份”即可直接恢复；已有展品不会被覆盖，重复导入不会产生重复展品。旧版仅含学习记录的备份仍可导入。设置面板也保留单独导出新增展品库的入口。

完整备份不包含 API 密钥或 `.env`，恢复后需自行重新配置 AI 服务。备份文件可能包含个人笔记，请妥善保存。展品库读取失败时会提示错误，不会导出看似完整、实际缺少内容的文件。

## 运行方式

项目在本机启动服务，展品库保存在本机，收藏、笔记和学习状态保存在当前浏览器。界面适配桌面和手机屏幕；当前版本的账号登录与跨设备云同步需要另行实现。

## 测试与隐私检查

```sh
node --test
node scripts/audit-privacy.mjs
```

测试使用模拟 AI 和检索接口，不调用真实收费模型。包括本机访问限制、Cookie/Origin/CSRF、密钥不进入页面/错误/资料请求、完整草稿检查、预览后保存、幂等入馆、数据隔离与隐私扫描。

完整性测试不能代替科学审校；浏览器视觉仍应在实际设备上确认。

## 使用与贡献

欢迎下载、Fork 并按自己的兴趣扩展展厅。问题反馈和功能建议可通过 Issues 提交，代码与展品改进可通过 Pull Request 贡献。

请勿在 Issue 或 Pull Request 中附带真实 API 密钥、个人笔记或学习备份。

## 授权

项目代码采用 MIT，见 `LICENSE`。第三方图片仍各自按原授权使用，**不因代码采用 MIT 就变成 MIT**；署名与完整来源见 `content/image-credits.json` 及各展品来源页。Wikipedia 检索文字及衍生内容应遵守原页面许可，机构资料也以各自授权为准。

接口格式参考：[Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)、[API production practices](https://developers.openai.com/api/docs/guides/production-best-practices)。

---

## English

Extract the [ZIP](https://github.com/floatingbb/curiosity-museum/archive/refs/heads/main.zip) and open `offline.html` in a desktop browser. Offline reading includes six exhibits. Start the server for experiments and AI tools.

### Curiosity Museum

Turn a question into a science exhibit you can read, explore, and save. This project includes **6 complete example exhibits and 94 preset interactive experiments**, with a responsive interface for desktop and narrow screens.

### Features

- Read exhibits, make predictions, take self-check quizzes, and keep favorites, notes, reading history, and learning progress.
- Adjust experiment parameters, repeat randomized trials, reset experiments, and retain up to five comparison runs for the current session.
- Generate new exhibit drafts with your own compatible AI API, review them, and decide whether to add them to your collection.
- Retrieve reference material from Wikipedia or supported research-institution HTTPS pages, and look for openly licensed Commons images with attribution.
- Associate generated exhibits with validated preset experiment IDs. The model cannot generate or execute new experiment JavaScript.

Experiments are educational illustrations or simplified calculations, **not measurements or professional simulations**. Generated material is marked as AI-organized and awaiting human verification; structural validation does not establish scientific accuracy.

### Quick start

Requires **Node.js 22.13 or later**. Download and extract the repository, then double-click `Start.cmd` on Windows or run `sh start.sh` on macOS/Linux. Alternatively:

```sh
node --env-file-if-exists=.env server.mjs
```

Open the address printed by the server, normally `http://127.0.0.1:8787`. There are no third-party runtime dependencies and no `npm install` step. The bundled examples and experiments work without an AI key.

### Optional AI generation

Open “生成设置” (Generation settings) and enter your provider's Chat Completions-compatible base URL, model name, and API key. These settings remain in the local server process and disappear when it restarts. For persistent configuration, copy `.env.example` to a private `.env` and restart.

Generation sends the current topic, retrieved references, and exhibit format to your chosen provider, not personal notes, favorites, history, or learning progress. Provider charges may apply. Review source text, scientific conditions, and image attribution before accepting a draft.

### Storage and backup

| Data | Location |
| --- | --- |
| Added exhibits and saved drafts | Local `data/exhibits.json` and `data/drafts/` |
| Notes, favorites, history, and learning state | Current browser's local storage |
| API settings | Server process memory, or your private `.env` |
| Full JSON backup | Your chosen download location |

Use “导出全部备份” (Export full backup) to include learning records, added exhibits, and saved drafts; import it after starting the application on another computer. Keys and `.env` are excluded. **There is no account system or automatic cross-device synchronization.** Clearing browser data can remove learning records.

Customize writing requirements in `templates/exhibit-template.json`; update validation and rendering when changing the format. Initial exhibits also appear in `public/app.js`, so seed changes must be kept in sync.

### Checks and licensing

```sh
node --test
node scripts/audit-privacy.mjs
```

Tests use mocked AI and retrieval services. They do not replace scientific review or device testing. Code is MIT-licensed; images and retrieved material retain their own licenses. See [LICENSE](LICENSE) and [image credits](content/image-credits.json). The detailed Chinese guide above contains additional usage and contribution notes.
