+++
title = "Getting Started"
template = "docs.html"
insert_anchor_links = "right"
[extra]
weight = 2
+++

Welcome to Bevy!

欢迎来到 Bevy！

This page will help you get started on your journey as quickly as possible. You can start by either immediately creating a Bevy project, or examine some [examples] that showcase a number of features and capabilities that Bevy provides.

这个页面会帮你尽快开始 Bevy 之旅。你可以立即创建一个 Bevy 项目，也可以先查看一些展示 Bevy 功能和能力的 [示例](https://github.com/bevyengine/bevy/tree/latest/examples#examples)。

After this, the rest of this section will focus on helping you setup your development environment and begin writing your own Bevy applications.

接下来的章节会帮助你搭建开发环境，并开始编写自己的 Bevy 应用。

## Installing Bevy / 安装 Bevy

{% callout(type="info") %}
Bevy is built in pure Rust, which gives us the benefit of only needing a working Rust installation to get start with the engine itself. However, additional operating system specific dependencies are needed when we want to interact with different parts of our system, like creating application windows, playing audio, or reading input from peripherals. For these additional dependencies, please see the [Installing OS Dependencies](/learn/quick-start/getting-started/setup/#installing-os-dependencies) section on the Setup page.

Bevy 使用纯 Rust 编写，因此只需要一个可用的 Rust 环境就能开始使用引擎本身。不过，当我们要创建窗口、播放音频或读取外设输入时，还需要安装一些操作系统级依赖。具体依赖请查看 Setup 页面中的 [Installing OS Dependencies](/learn/quick-start/getting-started/setup/#installing-os-dependencies) 部分。
{% end %}

Bevy is [available as a library on crates.io](https://crates.io/crates/bevy).

Bevy 作为 Rust 库发布在 [crates.io](https://crates.io/crates/bevy) 上。

After making a new Rust project with `cargo init` or `cargo new my_project`, the easiest way to add it to your project is to use `cargo add`:

使用 `cargo init` 或 `cargo new my_project` 创建 Rust 项目后，最简单的方式是用 `cargo add` 添加 Bevy：

```sh
cargo add bevy
```

Alternatively, you can manually add it to your project's Cargo.toml like this:

也可以像这样手动写入 `Cargo.toml`：

```toml
[dependencies]
bevy = "0.19"
```

Make sure to use the latest `bevy` crate version ([![Crates.io](https://img.shields.io/crates/v/bevy.svg)](https://crates.io/crates/bevy)).

请确保使用最新的 `bevy` crate 版本。

## In-Engine Examples / 引擎内置示例

If you would like to see Bevy in action before starting a new project, you can clone the [Bevy Engine repo](https://github.com/bevyengine/bevy) and run a number of examples:

如果你想在创建新项目前看看 Bevy 的实际效果，可以克隆 [Bevy Engine 仓库](https://github.com/bevyengine/bevy) 并运行示例：

1. Clone the [Bevy repo](https://github.com/bevyengine/bevy) / 克隆 Bevy 仓库：

    ```sh
    git clone https://github.com/bevyengine/bevy
    ```

2. Navigate to the new "bevy" folder / 进入新的 `bevy` 文件夹：

    ```sh
    cd bevy
    ```

3. Switch to the correct Bevy version (as the default is the git main development branch) / 切换到正确的 Bevy 版本（默认是 git 主开发分支）：

    ```sh
    # use the latest Bevy release
    git checkout latest
    # or a specific version
    git checkout v0.19.0
    ```

4. Try the examples in the [examples folder](https://github.com/bevyengine/bevy/tree/latest/examples#examples) / 尝试运行 [examples 文件夹](https://github.com/bevyengine/bevy/tree/latest/examples#examples) 中的示例：

    ```sh
    cargo run --example breakout
    ```

{{ quiz(id="getting-started") }}
