+++
title = "Building Bevy's Ecosystem"
aliases = ["learn/book/plugin-development"]
[extra]
weight = 4
+++

Bevy has a plug-and-play architecture, where you can easily add plugins for new features or use your own plugins instead of the built-in ones. You can also create third-party plugins that others may use in their applications.

Bevy 采用即插即用的架构，可以轻松添加新功能插件，或用自己的插件替代内置插件。你也可以创建第三方插件，供其他开发者在自己的应用中使用。

With that in mind, this page provides some basic info that can be useful when authoring third-party plugins.

因此，这个页面会介绍编写第三方插件时可能有用的一些基本信息。

## Naming / 命名

You are free to use a `bevy_xxx` name for your plugin, but please be reasonable. If you are about to claim a generic name like `bevy_animation`, `bevy_color`, or `bevy_editor`, please ask first. The rationale is explained [here](https://github.com/bevyengine/bevy/discussions/1202#discussioncomment-258907).

你可以自由使用 `bevy_xxx` 作为插件名，但请保持合理。如果打算使用 `bevy_animation`、`bevy_color` 或 `bevy_editor` 这类通用名称，请先询问社区。原因见[这个讨论](https://github.com/bevyengine/bevy/discussions/1202#discussioncomment-258907)。

## Licensing / 许可证

Bevy is dual licensed under [MIT or Apache 2.0](https://www.rust-lang.org/policies/licenses), at your option. Most other Rust projects (including Rust itself) also use this dual-license approach. MIT-only is very popular, and you might be tempted to just use that, but there are [very good reasons](https://github.com/bevyengine/bevy/issues/2373) to include both licenses. We highly recommend using the dual MIT / Apache 2.0 license for your Bevy Plugins and crates:

Bevy 采用 [MIT 或 Apache 2.0](https://www.rust-lang.org/policies/licenses) 双许可证。大多数 Rust 项目也采用双许可证。仅 MIT 很流行，你可能也想只用 MIT，但[有很充分的理由](https://github.com/bevyengine/bevy/issues/2373)同时提供两种许可证。我们强烈建议 Bevy 插件和 crate 使用 MIT / Apache 2.0 双许可证：

- Including the Apache 2.0 license option significantly reduces the difficulty and boilerplate of proper license compliance in published games because you only need to include one copy of the Apache 2.0 license. / 包含 Apache 2.0 选项可以显著降低发布游戏时的许可证合规难度和样板工作，因为你只需要包含一份 Apache 2.0 许可证。
- Provides maximum compatibility with Bevy and Rust, making it easier to upstream your changes. / 与 Bevy 和 Rust 保持最大兼容性，也更容易把改动回馈上游。

## Rust API and Cargo SemVer Guidelines / Rust API 与 Cargo SemVer 指南

While they are only guidelines, it can be useful for you to look at and consider the [Rust API guidelines](https://rust-lang.github.io/api-guidelines/) and [Cargo SemVer compatibility conventions](https://doc.rust-lang.org/cargo/reference/semver.html) for recommendations on how to write your API and what to consider a breaking or compatible change.

这些只是指南，但阅读并考虑 [Rust API 指南](https://rust-lang.github.io/api-guidelines/) 和 [Cargo SemVer 兼容性约定](https://doc.rust-lang.org/cargo/reference/semver.html) 会很有帮助，可以了解如何设计 API，以及什么算破坏性变更。

## Generic Plugin Types / 泛型插件类型

When developing a plugin, you might want to allow your users to supply your plugin with generic types. It can enable a user to write custom logic for the components they want to use. For example, a user could give your plugin a marker component to specify an entity that the plugin should perform some logic on. The user could also add events that your plugin should listen for, or add a resource your plugin should use.

开发插件时，你可能希望允许用户向插件传入泛型类型。这样用户可以针对自己想使用的组件编写自定义逻辑。例如，用户可以为插件提供一个标记组件，指定插件应对哪个实体执行逻辑；也可以添加插件要监听的事件，或添加插件要使用的资源。

You can define a generic plugin like so:

可以像这样定义泛型插件：

{{file_code_block(file="quick-start/generic_plugin.rs", anchor="generic_plugin")}}

A prime example of generic plugins in use is the [Bevy Cellular Automaton Plugin](https://github.com/ManevilleF/bevy_life).

泛型插件的典型示例是 [Bevy Cellular Automaton Plugin](https://github.com/ManevilleF/bevy_life)。

## Small Crate Size / 保持 crate 体积较小

To avoid long build times in your plugin (and in projects using it), you should aim for a small crate size: Only include the Bevy features you absolutely need.

为了避免插件和使用它的项目编译时间过长，应尽量保持 crate 较小：只包含你真正需要的 Bevy 功能。

Features are additive: Bevy features enabled in your plugin cannot be disabled by someone using your plugin. You should add `default-features = false` to the Bevy dependency in your `Cargo.toml` and manually specify the features you need. You can find a [list of Bevy's features here](https://github.com/bevyengine/bevy/blob/latest/docs/cargo_features.md).

Bevy feature 是叠加的：你的插件启用的 feature 无法被使用者关闭。你应在 `Cargo.toml` 的 Bevy 依赖上添加 `default-features = false`，并手动指定需要的 feature。完整的 feature 列表见[这里](https://github.com/bevyengine/bevy/blob/latest/docs/cargo_features.md)。

- Avoid large new dependencies. / 避免引入大型新依赖。
- Make sure your dependencies are not duplicated, using [`cargo tree`](https://doc.rust-lang.org/cargo/commands/cargo-tree.html) or [`cargo-deny`](https://github.com/EmbarkStudios/cargo-deny). / 使用 [`cargo tree`](https://doc.rust-lang.org/cargo/commands/cargo-tree.html) 或 [`cargo-deny`](https://github.com/EmbarkStudios/cargo-deny) 确认依赖没有重复。
- Put optional functionality and dependencies behind a [cargo feature](https://doc.rust-lang.org/cargo/reference/features.html). / 把可选功能和依赖放到 [cargo feature](https://doc.rust-lang.org/cargo/reference/features.html) 后面。

## `no_std` Compatibility / `no_std` 兼容性

Since the release of Bevy 0.16, it is now possible to use Bevy in a [`no_std`](https://doc.rust-lang.org/stable/reference/names/preludes.html#the-no_std-attribute) context. If you don't want to or can't support `no_std` in your plugin, you'll likely want to enable the `std` feature in Bevy to regain some functionality that was previously included by default.

从 Bevy 0.16 开始，可以在 [`no_std`](https://doc.rust-lang.org/stable/reference/names/preludes.html#the-no_std-attribute) 环境中使用 Bevy。如果你的插件不想或不能支持 `no_std`，通常需要启用 Bevy 的 `std` feature，恢复默认包含的一些功能。

```toml
bevy = { version = "0.19", default-features = false, features = ["std"] }
```

If you _do_ want to pursue `no_std` support, please refer to the `no_std` example in `examples/no_std/library`. This example includes recommended feature flags and some helpful tips for working with `no_std` Bevy.

如果你确实想支持 `no_std`，请参考 `examples/no_std/library` 中的 `no_std` 示例。该示例包含推荐的 feature 配置和使用 `no_std` Bevy 的一些技巧。

## Tests and CI / 测试与 CI

Tests are always good! For CI, you can check out [this example](https://github.com/actions-rs/meta/blob/master/recipes/quickstart.md) for a quick start using GitHub Actions. As Bevy has additional Linux dependencies, you should install them before building your project ([here is how Bevy is doing it](https://github.com/bevyengine/bevy/blob/9788b386c7846c99978ab5c1a33698ec5a471d84/.github/workflows/ci.yml#L40)). Even if you don't have many (or any) tests, setting up CI will compile check your plugin and ensure a basic level of quality.

测试总是好的！关于 CI，可以参考[这个 GitHub Actions 快速上手示例](https://github.com/actions-rs/meta/blob/master/recipes/quickstart.md)。由于 Bevy 有额外的 Linux 依赖，构建项目前需要安装它们（[Bevy 就是这么做的](https://github.com/bevyengine/bevy/blob/9788b386c7846c99978ab5c1a33698ec5a471d84/.github/workflows/ci.yml#L40)）。即使测试不多，CI 也能编译检查插件并保证基本质量。

## Indicate Compatible Versions / 标明兼容版本

Indicating which version of your plugin works with which version of Bevy can be helpful for your users. Some of your users may be using an older version of Bevy for any number of reasons. You can help them find which version of your plugin they should use. This can be shown as a simple table in your README with each version of Bevy and the corresponding compatible version of your plugin.

标明插件兼容的 Bevy 版本对用户很有帮助。有些用户可能因为各种原因使用旧版 Bevy。你可以在 README 中用简单表格展示 Bevy 版本与插件版本的对应关系。

```markdown
| bevy  | bevy_awesome_plugin |
|-------|---------------------|
| 0.13  | 0.3                 |
| 0.12  | 0.1                 |
```

## Main Branch Tracking / 跟踪主分支

Bevy is evolving very fast. There are often new features on the main branch but have not yet been released. Your plugin might depend on Bevy Main or the latest release. You can also do both on different branches (e.g., have a `bevy_main` branch).

Bevy 发展很快，主分支上经常有尚未发布的新功能。你的插件可以依赖 Bevy Main，也可以依赖最新发布版，甚至可以在不同分支上分别支持两者（例如保留 `bevy_main` 分支）。

If you intend to track Bevy's main branch, you can specify the latest commit you support in your `Cargo.toml` file:

如果打算跟踪 Bevy 主分支，可以在 `Cargo.toml` 中指定你支持的提交：

```toml
bevy = { version = "0.5", git = "https://github.com/bevyengine/bevy", rev = "9788b386c7846c99978ab5c1a33698ec5a471d84", default-features = false }
```

You can specify the dependency [both as a version and with git](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#multiple-locations). The version will be used if the dependency is pulled from [crates.io](https://crates.io/). Otherwise, the git dependency will be used.

你可以[同时指定版本和 git 地址](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#multiple-locations)。从 [crates.io](https://crates.io/) 拉取时使用版本，否则使用 git 依赖。

You can use one of these badges to communicate to your users how closely you intend to track Bevy's main branch.

你可以用这些徽章告诉用户你打算多紧密地跟踪 Bevy 主分支。

[![Following released Bevy versions](https://img.shields.io/badge/Bevy%20tracking-released%20version-lightblue)](https://bevy.org/learn/quick-start/plugin-development/#main-branch-tracking)

```markdown
[![Following released Bevy versions](https://img.shields.io/badge/Bevy%20tracking-released%20version-lightblue)](https://bevy.org/learn/quick-start/plugin-development/#main-branch-tracking)
```

[![Following Bevy's main branch](https://img.shields.io/badge/Bevy%20tracking-main-lightblue)](https://bevy.org/learn/quick-start/plugin-development/#main-branch-tracking)

```markdown
[![Following Bevy's main branch](https://img.shields.io/badge/Bevy%20tracking-main-lightblue)](https://bevy.org/learn/quick-start/plugin-development/#main-branch-tracking)
```

## Documentation and Examples / 文档与示例

Documentation and examples are very useful for a crate. In the case of a Bevy plugin, a few screenshots or movies / animated GIFs from your examples can really help to understand what your plugin is capable of.

文档和示例对 crate 非常有用。对于 Bevy 插件，来自示例的截图或视频 / 动图能帮助用户理解插件能力。

Additionally, it can be helpful to list:

此外，列出以下内容会很有帮助：

- SystemSets available from your plugin, and their execution order if that's important. / 插件提供的 SystemSet，以及如果重要的话，它们的执行顺序。
- Components available from your plugin. / 插件提供的组件。

## Publishing Your Plugin / 发布插件

There are some [extra fields](https://doc.rust-lang.org/cargo/reference/manifest.html) that you can add to your `Cargo.toml` manifest in the `[package]` section:

你可以在 `Cargo.toml` 的 `[package]` 段添加一些[额外字段](https://doc.rust-lang.org/cargo/reference/manifest.html)：

- [`description`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-description-field) — A description of the plugin / 插件描述
- [`repository`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-repository-field) — URL of the plugin source repository / 插件源码仓库 URL
- [`license`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-license-and-license-file-fields) — The plugin license / 插件许可证
- [`keywords`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-keywords-field) — Keywords for the plugin. `"bevy"` at least is a good idea here / 插件关键词，至少包含 `"bevy"` 会比较好
- [`categories`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-categories-field) — Categories of the plugin. See [the full list on crates.io](https://crates.io/categories). / 插件分类，见 [crates.io 完整列表](https://crates.io/categories)。
- [`exclude`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-exclude-and-include-fields) — Files to exclude from the released package. Excluding the `assets` folder that you may have is a good idea, as well as any large files that are not needed by the plugin. / 发布包中排除的文件。建议排除 `assets` 文件夹和插件不需要的大文件。

Once a crate is published to [crates.io](https://crates.io), there are two badges that you can add to your `README.md` for easy links:

crate 发布到 [crates.io](https://crates.io) 后，可以在 `README.md` 中添加两个徽章方便跳转：

[![crates.io](https://img.shields.io/crates/v/bevy)](https://crates.io/crates/bevy)

```markdown
[![crates.io](https://img.shields.io/crates/v/bevy_awesome_plugin)](https://crates.io/crates/bevy_awesome_plugin)
```

[![docs.rs](https://docs.rs/bevy/badge.svg)](https://docs.rs/bevy)

```markdown
[![docs.rs](https://docs.rs/bevy_awesome_plugin/badge.svg)](https://docs.rs/bevy_awesome_plugin)
```

## Promotion / 推广插件

You can promote your plugin in Bevy's [communities](https://bevy.org/community):

你可以在 Bevy 的[社区](https://bevy.org/community)中推广插件：

- Add it as an [Asset on the official website](https://github.com/bevyengine/bevy-assets). / 把它作为 [Asset 添加到官方网站](https://github.com/bevyengine/bevy-assets)。
- Announce it on [Discord](https://discord.gg/bevy), in the `#crates` channel. / 在 [Discord](https://discord.gg/bevy) 的 `#crates` 频道发布。
- Announce it on [Reddit](https://reddit.com/r/bevy). / 在 [Reddit](https://reddit.com/r/bevy) 发布。

{{ quiz(id="plugin-development") }}
