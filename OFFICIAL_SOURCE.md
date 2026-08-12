# 官方来源说明

本仓库从以下官方仓库完整提取了建站所需的 CI/CD、模板、样式和静态资源：

- 官方仓库：`https://github.com/bevyengine/bevy-website`
- 默认分支：`main`
- 提取时提交：`9c4cda5c8b8503ee2abe0ab688ccf0b2697c35c8`

## 提取内容

- `.github/workflows/`：官方 `deploy.yml`、`ci.yml`、`build-wasm-examples.yml`、`update-screenshots.yml`。本仓库的 `deploy.yml` 和 `ci.yml` 已简化为只负责 Zola 构建与 GitHub Pages 部署。
- `config.toml`：Zola 站点配置，保留 `compile_sass = true`、`minify_html = true`、`build_search_index = true` 等官方设置。
- `sass/`：完整官方 Sass 样式源，包含组件、元素、页面和字体样式。
- `templates/`：完整官方 Zola/Tera 模板，包含 `layouts/base.html`、`docs.html`、菜单宏、短代码和站点模板。
- `themes/bevy-syntax-theme.json`：官方代码高亮主题。
- `grammars/ron.json`：官方 RON 语法定义。
- `static/assets/`：官方字体、图标、Logo 和样式相关的静态资源。
- `learning-code-examples/`：官方 Quick Start 使用的 Rust 示例，教程通过 `file_code_block` 引用。

## 本地修改

- 将 `base.html` 的导航、页脚和跟踪脚本改为本站专用。
- 将 `index.html` 改为教程首页。
- 将官方 Quick Start 左侧菜单中的全部页面恢复到 `content/learn/quick-start/`。
- 新增 `sass/components/_quiz.scss`、`static/quiz.js`，用于渲染 3 道交互式选择题。
- 将教程正文写入 `content/learn/quick-start/getting-started/bevy-ecs-tutorial.md`。
- 将官方 Quick Start 的 10 个实际教程页面改写为段落中英对照，并在每页底部加入 3 道内容相关选择题。

## 原样备份

`official-source/` 目录保存了官方仓库根目录配置、全部原始 GitHub Actions 工作流、全部 Markdown/TOML/SVG/Rust/Shell 文本内容，以及 `generate-*` 等生成工具源码，作为未修改的提取备份。新闻/截图等大体积二进制媒体未放入备份，避免让教程仓库携带无关素材。
