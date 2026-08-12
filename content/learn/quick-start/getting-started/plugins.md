+++
title = "Plugins"
insert_anchor_links = "right"
aliases = ["learn/book/getting-started/plugins"]
[extra]
weight = 4
+++

One of Bevy's core principles is modularity. All Bevy engine features are implemented as plugins---collections of code that modify an [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html). This includes internal features like the renderer, but games themselves are also implemented as plugins! This empowers developers to pick and choose which features they want. Don't need a UI? Don't register the [`UiPlugin`](https://docs.rs/bevy/latest/bevy/ui/struct.UiPlugin.html). Want to build a headless server? Don't register the [`RenderPlugin`](https://docs.rs/bevy/latest/bevy/render/struct.RenderPlugin.html).

模块化是 Bevy 的核心原则之一。Bevy 的所有引擎功能都以插件形式实现，也就是修改 [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html) 的代码集合。渲染器等内部功能是插件，游戏本身也可以是插件！这让开发者可以自由选择功能：不需要 UI，就不注册 [`UiPlugin`](https://docs.rs/bevy/latest/bevy/ui/struct.UiPlugin.html)；想做无头服务器，就不注册 [`RenderPlugin`](https://docs.rs/bevy/latest/bevy/render/struct.RenderPlugin.html)。

This also means you are free to replace any components you don't like. If you feel the need, you are welcome to build your own [`UiPlugin`](https://docs.rs/bevy/latest/bevy/ui/struct.UiPlugin.html), but consider [contributing it back to Bevy](https://github.com/bevyengine/bevy/blob/main/CONTRIBUTING.md) if you think it would be useful!

这也意味着你可以自由替换不喜欢的组件。如果你愿意，完全可以构建自己的 `UiPlugin`；如果你觉得它有用，也欢迎[回馈给 Bevy](https://github.com/bevyengine/bevy/blob/main/CONTRIBUTING.md)。

Those not contributed back into Bevy and instead released separately are third-party plugins. These are useful and easy to use additions created by fellow developers that can help you avoid re-inventing the wheel. To use them all you have to do is:

没有回馈到 Bevy、而是单独发布的插件称为第三方插件。它们由社区开发者创建，方便易用，能帮你避免重复造轮子。使用第三方插件只需要：

1. Find a third party Bevy plugin (like those at the [Assets page](https://bevy.org/assets/)). / 找到第三方 Bevy 插件，例如 [Assets 页面](https://bevy.org/assets/) 中的插件。
2. Add it to your `Cargo.toml` as a crate under `[dependencies]`. / 把它作为 crate 添加到 `Cargo.toml` 的 `[dependencies]` 下。
3. Import the code definitions (like `use third_party::prelude::*;`) from the crate to add the items to your workspace. / 从 crate 引入代码定义，例如 `use third_party::prelude::*;`。
4. Add the plugin to your app (like `app.add_plugins(third_party_plugin)`). / 把插件加入应用，例如 `app.add_plugins(third_party_plugin)`。

However, most developers don't need a custom experience and just want the "full engine" experience with no hassle. For this, Bevy provides a set of [`DefaultPlugins`](https://docs.rs/bevy/latest/bevy/struct.DefaultPlugins.html).

不过，大多数开发者并不需要完全自定义，而是希望无负担地获得“完整引擎”体验。为此，Bevy 提供了 [`DefaultPlugins`](https://docs.rs/bevy/latest/bevy/struct.DefaultPlugins.html)。

## Bevy's Default Plugins / Bevy 的默认插件

Let's make our app more interesting by adding Bevy's [`DefaultPlugins`](https://docs.rs/bevy/latest/bevy/struct.DefaultPlugins.html) which are a [`PluginGroup`](https://docs.rs/bevy/latest/bevy/app/trait.PluginGroup.html) containing core engine features. (For those needing minimal features, [`MinimalPlugins`](https://docs.rs/bevy/latest/bevy/struct.MinimalPlugins.html) exists). `add_plugins(DefaultPlugins)` adds the features most people expect from an engine, such as a 2D / 3D renderer, asset loading, a UI system, windows, and input.

让我们通过添加 Bevy 的 [`DefaultPlugins`](https://docs.rs/bevy/latest/bevy/struct.DefaultPlugins.html) 让应用更有意思。它是一个包含核心引擎功能的 [`PluginGroup`](https://docs.rs/bevy/latest/bevy/app/trait.PluginGroup.html)。如果你只需要最小功能，可以使用 [`MinimalPlugins`](https://docs.rs/bevy/latest/bevy/struct.MinimalPlugins.html)。`add_plugins(DefaultPlugins)` 会加入大多数人期望的引擎功能，例如 2D/3D 渲染器、资源加载、UI 系统、窗口和输入。

{{ file_code_block(file="quick-start/getting_started_v6.rs", anchor="app_main") }}

Once again run `cargo run`.

再次运行 `cargo run`。

You should hopefully notice two things:

你应该会注意到两件事：

- **A window should pop up** / **窗口应该会弹出**。
  - This is because we now have [`WindowPlugin`](https://docs.rs/bevy/latest/bevy/window/struct.WindowPlugin.html), which defines the window interface (but doesn't actually know how to make windows), and [`WinitPlugin`](https://docs.rs/bevy/latest/bevy/winit/struct.WinitPlugin.html) which uses the [winit library](https://github.com/rust-windowing/winit) to create a window using your OS's native window API. / 这是因为我们加入了 [`WindowPlugin`](https://docs.rs/bevy/latest/bevy/window/struct.WindowPlugin.html)，它定义窗口接口（但不知道如何真正创建窗口），以及 [`WinitPlugin`](https://docs.rs/bevy/latest/bevy/winit/struct.WinitPlugin.html)，它使用 [winit 库](https://github.com/rust-windowing/winit) 调用操作系统的原生窗口 API。
- **Your console is now full of "hello" messages** / **终端现在会不断打印 "hello"**。
  - This is because [`DefaultPlugins`](https://docs.rs/bevy/latest/bevy/struct.DefaultPlugins.html) adds an "event loop" to our application. Our App's ECS Schedule now runs in a loop once per "frame". We will resolve the console spam in a moment. / 因为 `DefaultPlugins` 给应用添加了“事件循环”，App 的 ECS Schedule 会按“帧”循环运行。我们稍后会解决控制台刷屏的问题。

## Creating Your First Plugin / 创建你的第一个插件

For better organization, let's move all of our "hello" logic to a plugin. To create a plugin we just need to implement the [`Plugin`](https://docs.rs/bevy/latest/bevy/app/trait.Plugin.html) interface. Add the following code to your `main.rs` file:

为了让结构更清晰，我们把所有 "hello" 逻辑移动到一个插件中。创建插件只需要实现 [`Plugin`](https://docs.rs/bevy/latest/bevy/app/trait.Plugin.html) 接口。把下面的代码添加到 `main.rs`：

{{ file_code_block(file="quick-start/getting_started_v7.rs", anchor="hello_plugin") }}

Then register the plugin in your App like this:

然后像这样在 App 中注册插件：

{{ file_code_block(file="quick-start/getting_started_v7.rs", anchor="app_main") }}

Note `add_plugins` can add any number of plugins (or plugin groups like `DefaultPlugins`) by passing in a tuple of them. Now all that's left is to move our systems into `HelloPlugin`, which is just a matter of cut and paste. The `app` variable in our plugin's `build()` function is the same builder type we use in our `main()` function:

注意，`add_plugins` 可以传入元组来添加任意数量的插件或插件组。接下来只要把系统剪切粘贴到 `HelloPlugin` 中即可。插件 `build()` 函数里的 `app` 变量和 `main()` 中使用的构建器类型相同：

{{ file_code_block(file="quick-start/getting_started_v8.rs", anchor="hello_plugin_implementation") }}

Try running the app again. It should do exactly what it did before. In the next section, we'll fix the "hello" spam using Resources.

再次运行应用，它应该和之前表现完全一致。下一节我们会用 Resources 修复 "hello" 刷屏问题。

{{ quiz(id="plugins") }}
