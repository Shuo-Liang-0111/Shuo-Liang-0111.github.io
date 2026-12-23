# Shuo-Liang-0111.github.io

个人学术主页和中英文研究博客。GitHub Pages 直接托管静态页面，无需构建。

## 结构

```
index.html                          # 个人主页及主要导航
blogs/index.html                    # 博客目录
blogs/blog.css                      # 博客排版、深色模式与移动端布局
blogs/blog.js                       # 语言切换、阅读进度和目录导航
blogs/real2sim-validation/           # 第一篇研究随笔和抽屉示意图
blogs/feed.xml                      # Atom 订阅源
robots.txt                          # 搜索引擎抓取规则
sitemap.xml                         # 站点地图
*.woff2                             # Shippori Mincho 与 Figtree 本地字体子集
*-OFL.txt                           # 字体许可证
images/avatar.webp                  # 压缩优化后的 320×320 头像（保留 avatar.png 兜底）
images/evening-coast*.webp          # 桌面与移动端暮色海岸插画
images/coast-whale-mask.svg         # 鲸鱼微动效遮罩
images/arc-agi-3d.webp              # ARC-AGI-3D 视频封面
media/arc-agi-3d.mp4                # 2 分 30 秒的项目视频，点击后加载
media/arc-agi-3d.*.vtt              # 英文和简体中文字幕
images/paper-aaaworld.webp          # AAAWorld 论文图 1，保留原比例
images/paper-ra-bench-teaser.webp   # RA-Bench Figure 1 裁切主图
images/paper-dfpr-result.webp       # DFPR 核心结果图
images/experience-*                 # Experience 区域的机构与学校标识
files/Shuo_Liang_CV.pdf             # 英文简历，页眉 CV 按钮指向这里
.nojekyll                           # 禁用 GitHub Pages 默认 Jekyll 构建
```

## 部署

仓库名为 `Shuo-Liang-0111.github.io`，在 Settings → Pages → Source 选择 `main` 分支根目录即可自动发布至 <https://shuo-liang-0111.github.io/>。

## 维护说明

### 发布研究随笔

每篇文章使用独立的 `blogs/<slug>/index.html`。中文和英文共用章节锚点，分别用 `.zh` 和 `.en` 标记，语言链接使用 `?lang=zh` 或 `?lang=en`。页面直接包含 MathML 公式、HTML 表格和流程图，无需浏览器端的公式库。为表格的每个数据单元格设置与列标题对应的 `data-label`，以便手机竖排显示。

新增文章时在 `blogs/index.html` 顶部增加文章预览，更新主页的 `#blog` 区域、`blogs/feed.xml` 和 `sitemap.xml`。保留旧文链接。按章节顺序同步维护目录和正文，检查语言切换前后的定位。

### 更新主页

直接编辑 `index.html` 中对应的语义区块即可：

- **新增论文** — 在 `#papers` 复制一条 `<article class="paper" id="…">`，设置唯一锚点，并更新页面顶部 JSON-LD 的 `ScholarlyArticle`。复制引用时，按钮的 `data-bib` 按 `alternateName` 查找完整题名和作者列表。论文按简历中的研究经历排序，首屏的 `.featured` 可单独指定重点论文。
- **新增经历** — 复制 `<article class="xp">`，时间轴连线会自动按首尾机构图标中心对齐
- **更新简历** — 覆盖 `files/Shuo_Liang_CV.pdf` 并同步更新 `sitemap.xml` 中的日期
- **更新动态** — 在 `#news` 中按时间倒序记录主要录用和重大奖学金，发布时同步更新页脚和 `sitemap.xml` 的首页日期。

## 设计与工程约定

- **视觉母题**：保留「日落前 / 日落后」双主题 WebGL 暮色流云与海岸鲸鱼微视差；正文采用暖羊皮纸 / 暖深咖质感，暗色模式下配图与机构标识使用柔和暖米白衬底。
- **排版与文案**：标题使用 `Shippori Mincho`，正文使用 `Figtree`；文案按学术审稿标准去冗余，拆分 `Papers`（科学问题、规模、核心发现与指标）与 `Experience`（角色分工、工程实现与合作关系）的职责。
- **交互细节**：顶部导航和阅读进度、手机目录、`BibTeX` 与邮箱复制、外链新标签页。点击论文配图打开原生 `dialog`，再次点击可按原尺寸查看，按 Esc 关闭。支持 `prefers-reduced-motion`。
- **检索与性能**：内嵌 `JSON-LD`（`Person` + `ScholarlyArticle`）及 Open Graph / Twitter Card 元数据；头像以 `avatar.webp`（约 11 KB）替代近 2 MB 原图，首屏更轻快。
- **署名与联络** — 对外邮箱统一使用 Gmail（`liangshuo0111@gmail.com`），发表署名统一使用 `Shuo Liang`。
- **论文引用** — [RA-Bench](https://openreview.net/forum?id=xVGFiavuXo) 使用 ICLR 2027 会议题名和公开论文页。引用年份优先使用会议年份，页码和 DOI 仅在已有记录时导出。

## ARC-AGI-3D

项目视频与封面均由作者提供。点击封面或使用键盘激活后才加载视频，关闭弹窗时停止播放。播放器可切换原片的中英文字幕。更换视频时同步检查两条字幕、时长、封面与无脚本链接。简历中的视频链接指向 `#arc-agi-3d`，请保留此锚点。

## AAAWorld

- [arXiv:2611.38800](https://arxiv.org/abs/2611.38800) 于 2026 年 11 月 28 日提交，主页和英文简历使用公开题名。
- [论文第 6 节](https://arxiv.org/html/2611.38800v1#S6) 标明前四位作者同等贡献。主页和简历中的 Second author 按贡献分组，引用数据保留全部 51 位作者的公开顺序。
- 预览图来自 Zhou 等人的 [AAAWorld 图 1](https://arxiv.org/html/2611.38800v1/AAAWorld_Fig1_wall_layout_1114_HQ.png)，依据 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，由 PNG 转码为 WebP。
