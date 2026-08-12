+++
title = "Resources"
insert_anchor_links = "right"
aliases = ["learn/book/getting-started/resources"]
[extra]
weight = 5
+++

The [`Entity`](https://docs.rs/bevy/latest/bevy/ecs/entity/struct.Entity.html) and [`Component`](https://docs.rs/bevy/latest/bevy/ecs/component/trait.Component.html) data types are great for representing complex, query-able groups of data. But most Apps will also require "globally unique" data of some kind. In Bevy ECS, we represent globally unique data using the [`Resource`](https://docs.rs/bevy/latest/bevy/ecs/resource/trait.Resource.html) trait.

[`Entity`](https://docs.rs/bevy/latest/bevy/ecs/entity/struct.Entity.html) 和 [`Component`](https://docs.rs/bevy/latest/bevy/ecs/component/trait.Component.html) 很适合表示复杂、可查询的数据组。但大多数 App 还需要某种“全局唯一”的数据。在 Bevy ECS 中，我们使用 [`Resource`](https://docs.rs/bevy/latest/bevy/ecs/resource/trait.Resource.html) trait 表示全局唯一数据。

Here are some examples of data that could be encoded as a Resource:

下面是一些可以用 Resource 表示的数据示例：

* Elapsed Time / 已运行时间
* Asset Collections (sounds, textures, meshes) / 资源集合（声音、贴图、网格）
* Renderers / 渲染器

## Tracking Time with Resources / 用 Resource 跟踪时间

Let's solve our App's "hello spam" problem by only printing "hello" once every two seconds. We'll do this by using the [`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) resource, which is automatically added to our App via `add_plugins(DefaultPlugins)`.

让我们解决 App 的 "hello" 刷屏问题，让程序每两秒只打印一次 "hello"。我们会使用 [`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) 资源，它会在 `add_plugins(DefaultPlugins)` 时自动加入 App。

For simplicity, remove the `hello_world` system from your App. This way we only need to adapt the `greet_people` system.

为简单起见，先从 App 中移除 `hello_world` 系统，这样我们只需要修改 `greet_people` 系统。

Resources are accessed in much the same way that we access components. You can access the [`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) resource in your system like this:

资源的访问方式与组件非常相似。你可以在系统中像这样访问 [`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) 资源：

{{ file_code_block(file="quick-start/getting_started_v9.rs", anchor="greet_people_system") }}

[`Res`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Res.html) and [`ResMut`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.ResMut.html) pointers provide read and write access (respectively) to resources.

[`Res`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Res.html) 和 [`ResMut`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.ResMut.html) 分别提供对资源的只读和可变访问。

The `delta` field on [`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) gives us the time that has passed since the last update. But in order to run our system once every two seconds, we must track the amount of time that has passed over a series of updates. To make this easier, Bevy provides the [`Timer`](https://docs.rs/bevy/latest/bevy/time/struct.Timer.html) type. Let's create a new Resource to track elapsed time with a Timer:

[`Time`](https://docs.rs/bevy_time/latest/bevy_time/struct.Time.html) 的 `delta` 字段给出距离上次更新经过的时间。为了每两秒运行一次系统，我们需要在一系列更新中累计时间。为此，Bevy 提供了 [`Timer`](https://docs.rs/bevy/latest/bevy/time/struct.Timer.html) 类型。让我们创建一个新的 Resource，用 Timer 跟踪已运行时间：

{{ file_code_block(file="quick-start/getting_started_v10.rs", anchor="greet_timer_resource") }}

And use it in our system:

然后在系统中使用它：

{{ file_code_block(file="quick-start/getting_started_v10.rs", anchor="greet_people_system") }}

Now all that's left is adding a `GreetTimer` Resource to our `HelloPlugin`. Use [`TimerMode::Repeating`](https://docs.rs/bevy/latest/bevy/time/enum.TimerMode.html#variant.Repeating) to make the timer repeat.

现在只需把 `GreetTimer` Resource 加入 `HelloPlugin`。使用 [`TimerMode::Repeating`](https://docs.rs/bevy/latest/bevy/time/enum.TimerMode.html#variant.Repeating) 让计时器循环重复。

{{ file_code_block(file="quick-start/getting_started_v10.rs", anchor="hello_plugin_implementation") }}

Now `cargo run` the App. It should now greet people at a reasonable rate.

现在运行 `cargo run`。它应该会以合理频率向人物问好。

{{ quiz(id="resources") }}
