+++
title = "Introduction"
insert_anchor_links = "right"
aliases = ["learn/book/introduction"]
[extra]
weight = 1
+++

If you came here because you wanted to learn how to make 2D / 3D games, visualizations, user interfaces, or other graphical applications with Bevy... you came to the right place! If not, stick around anyway. I promise it will be fun.

如果你来这里是想用 Bevy 制作 2D / 3D 游戏、可视化、用户界面或其他图形应用，那你来对地方了！就算不是，也请留下看看，我保证会很有趣。

<h2>
    <img src="../../../assets/whats_a_bevy.svg" class="docs-whats-a-bevy" alt="What's a BEVY?"/>
</h2>

A bevy is a group of birds!

“Bevy”原意是一群鸟！

But Bevy is also a refreshingly simple data-driven game engine built in Rust. It is [free and open-source](https://github.com/bevyengine/bevy) forever under your choice of the MIT or Apache 2.0 licenses.

同时，Bevy 也是一个用 Rust 构建的简单数据驱动游戏引擎。它在 MIT 或 Apache 2.0 许可证中任选其一，永久免费开源。

Bevy has the following design goals:

Bevy 有以下设计目标：

* **Capable 功能完备**: Offer a complete 2D and 3D feature set / 提供完整的 2D 和 3D 功能。
* **Simple 简单**: Easy for newbies to pick up, but infinitely flexible for power users / 新手容易上手，又对高级用户足够灵活。
* **Data Focused 数据驱动**: Data-oriented architecture using the Entity Component System paradigm / 采用 ECS 实体组件系统范式的数据导向架构。
* **Modular 模块化**: Use only what you need. Replace what you don't like / 只使用你需要的部分，替换你不喜欢的部分。
* **Fast 快速**: App logic should run quickly, and when possible, in parallel / 应用逻辑应运行迅速，并尽可能并行执行。
* **Productive 高效**: Changes should compile quickly... waiting isn't fun / 改动应快速编译，等待并不有趣。

Bevy is [built in the open by volunteers](https://bevy.org/learn/contribute/introduction) using the [Rust programming language](https://www.rust-lang.org/). The code is free and open-source because we believe developers should fully own their tools.

Bevy 由志愿者使用 [Rust 编程语言](https://www.rust-lang.org/) 公开协作开发。代码免费开源，因为我们相信开发者应当完全拥有自己的工具。

For a more in-depth introduction, check out the [Introducing Bevy](https://bevy.org/news/introducing-bevy/) blog post.

想进一步了解 Bevy，可以阅读 [Introducing Bevy](https://bevy.org/news/introducing-bevy/) 这篇博客文章。

{% callout(type="warning") %}

## Stability Warning / 稳定性警告

Bevy is still in development. Important features are missing, and documentation can be sparse. A new version containing breaking changes is released approximately every 3 months. We provide migration guides, but we can't guarantee that migrations will always be easy. Use only if you are willing to work in this environment.

Bevy 仍在积极开发中，一些重要功能尚未完成，文档也可能不够完整。大约每 3 个月会发布一次包含破坏性变更的新版本。我们会提供迁移指南，但无法保证迁移过程总是轻松。只有你愿意在这种环境下工作，才建议使用。

If you are currently trying to pick an engine for your _Next Big Project™_, we recommend that you check out [Godot Engine](https://godotengine.org). It is currently much more feature-complete and stable, free, open-source, and scriptable with Rust.

如果你正在为“下一个大型项目”选择引擎，我们建议先看看 [Godot Engine](https://godotengine.org)。它目前功能更完整、更稳定，同样免费开源，并可以用 Rust 编写脚本。
{% end %}

Phew! If you haven't been scared away yet, let's move on to learning some Bevy!

呼！如果还没被吓跑，那我们就开始学习 Bevy 吧！

{{ quiz(id="introduction") }}
