# Bevy 入门教程网站

这个目录是一个基于 Zola 的 Bevy 入门教程网站。它复用了官方 Bevy 网站（`bevyengine/bevy-website`）的模板、Sass 样式、字体/图标资源、语法高亮主题和 GitHub Actions 工作流，并还原了官方 Quick Start 的完整左侧菜单页面。所有实际教程页面都已改为段落中英对照，并在页面底部加入 3 道交互式选择题。

## 构建

需要 Zola `0.22.1` 或兼容版本：

```sh
zola build
```

构建结果会生成在 `public/` 目录。

当前 `config.toml` 使用 `base_url = "/"`，适合部署在域名根路径。如果部署到 GitHub Pages 的项目子路径，例如 `https://user.github.io/repo/`，请把 `base_url` 改成对应的绝对路径。

本地预览：

```sh
zola serve
```

## 目录说明

- `content/learn/quick-start/`：官方 Quick Start 左侧菜单页面，包括 Introduction、Getting Started 子页、Next Steps、Building Bevy's Ecosystem 和 Troubleshooting 等。
- `content/learn/quick-start/getting-started/bevy-ecs-tutorial.md`：随堂练习页和 3 道选择题。
- `data/quizzes/`：每个教程页面的 3 道选择题数据。
- `templates/shortcodes/quiz.html`：选择题统一渲染组件。
- `sass/`、`templates/`、`themes/`、`grammars/`、`static/assets/`：来自官方 Bevy 网站的样式与静态资源。
- `.github/workflows/ci.yml`：PR/主分支构建检查。
- `.github/workflows/deploy.yml`：推送到 `main` 后通过 Zola 构建并部署到 GitHub Pages。

官方原始配置、全部原始工作流和全部文本内容保存在 `official-source/`，来源与提取说明见 `OFFICIAL_SOURCE.md`。
