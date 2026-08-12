+++
title = "Apps"
insert_anchor_links = "right"
aliases = ["learn/book/getting-started/apps"]
[extra]
weight = 2
+++

Every Bevy program can be referred to as an [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html). The simplest Bevy app looks like this:

每个 Bevy 程序都可以称为一个 [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html)。最简单的 Bevy 应用如下：

{{ file_code_block(file="quick-start/getting_started_v1.rs", anchor="basic_app") }}

The `use bevy::prelude::*` statement brings in the essential things from Bevy. For brevity, this guide may omit it in later steps.

`use bevy::prelude::*` 会引入 Bevy 中最常用的内容。为了简洁，后面的教程可能会省略这行代码。

Nice and simple right? Copy the code above into your `main.rs` file, then run `cargo run` in the command line while in your project folder.

很简单对吧？把上面的代码复制到 `main.rs`，然后在项目目录运行 `cargo run`。

You will notice that... nothing happens. This is because we haven't told our app to do anything yet! Apps are just empty shells capable of running our application logic.

你会注意到……程序什么也没有发生。这是因为我们还没有告诉应用要做任何事！`App` 只是一个能够承载应用逻辑的空壳。

## What Makes An App? / App 由什么组成？

So, what sort of data does our [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html) _actually_ store? An `App` contains our `World`, and our `World` contains our game's data. An `App` also contains the logic for controlling the outer loop of our game, allowing us to orchestrate the data in our `World` into the gameplay we want to create.

`App` 实际存储了什么？`App` 包含 `World`，而 `World` 保存游戏数据。`App` 还负责控制游戏外层循环，让我们能把 `World` 中的数据组织成想要的游戏玩法。

Generally, you'll be building your game at a more granular level than this. `App` is typically only used to setup the structure of your game, which is done by chaining its methods with the [builder pattern](https://doc.rust-lang.org/1.0.0/style/ownership/builders.html). Using these `App` methods, you'll be able to add systems, insert unique resources, and create the entities and components needed for your gameplay.

通常你会在更细的粒度上构建游戏。`App` 一般只用来搭建游戏结构，也就是用[构建器模式](https://doc.rust-lang.org/1.0.0/style/ownership/builders.html)链式调用方法。通过这些方法，你可以添加系统、插入唯一的资源，并创建玩法所需的实体和组件。

[`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html) provides us with tools for:

[`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html) 为我们提供以下工具：

  1. Initializing resources in the [`World`](https://docs.rs/bevy/latest/bevy/ecs/world/struct.World.html) to store globally available data that we only need a single copy of. / 在 [`World`](https://docs.rs/bevy/latest/bevy/ecs/world/struct.World.html) 中初始化只保存一份的全局数据资源。
  2. Adding systems to our [`Schedule`](https://docs.rs/bevy/latest/bevy/ecs/schedule/struct.Schedule.html), which can read and modify resources and our entities' components, according to our game logic. / 向 [`Schedule`](https://docs.rs/bevy/latest/bevy/ecs/schedule/struct.Schedule.html) 添加系统，让它们按游戏逻辑读取和修改资源与组件。
  3. Importing other blocks of [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html)-modifying code using [`Plugins`](https://docs.rs/bevy/latest/bevy/app/trait.Plugin.html). / 使用 [`Plugins`](https://docs.rs/bevy/latest/bevy/app/trait.Plugin.html) 引入其他修改 `App` 的代码块。

We will cover these a bit more in the next pages. Speaking of which, let's finally add some logic to our App using Bevy ECS!

我们会在后面的页面进一步讲解这些内容。接下来，就让我们用 Bevy ECS 给 App 添加一些逻辑吧！

{{ quiz(id="apps") }}
