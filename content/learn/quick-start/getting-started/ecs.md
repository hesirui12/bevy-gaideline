+++
title = "ECS"
insert_anchor_links = "right"
aliases = ["learn/book/getting-started/ecs"]
[extra]
weight = 3
+++

All app logic in Bevy uses the Entity Component System paradigm, which is often shortened to ECS. ECS is a software pattern that involves breaking your program up into **Entities**, **Components**, and **Systems**. **Entities** are unique "things" that are assigned groups of **Components**, which are then processed using **Systems**.

Bevy 中的所有应用逻辑都使用 ECS（Entity Component System，实体组件系统）范式。ECS 是一种软件模式，它把程序拆分为**实体**、**组件**和**系统**。实体是唯一的“对象”，它们被赋予一组组件，再由系统处理。

For example, one entity might have a `Position` and `Velocity` component, whereas another entity might have a `Position` and `UI` component. Systems are logic that runs on a specific set of component types. You might have a `movement` system that runs on all entities with a `Position` and `Velocity` component.

例如，一个实体可能拥有 `Position` 和 `Velocity` 组件，另一个实体可能拥有 `Position` 和 `UI` 组件。系统是对特定组件组合运行的逻辑。你可以编写一个 `movement` 系统，让所有同时拥有 `Position` 和 `Velocity` 的实体运行它。

The ECS pattern encourages clean, decoupled designs by forcing you to break up your app data and logic into its core components. It also helps make your code faster by optimizing memory access patterns and making parallelism easier.

ECS 模式要求你把应用数据和逻辑拆成核心组件，从而鼓励更干净、更解耦的设计。它还能通过优化内存访问模式和简化并行来提升代码性能。

## Bevy ECS / Bevy 的 ECS 实现

Bevy ECS is Bevy's implementation of the ECS pattern. Unlike other Rust ECS implementations, which often require complex lifetimes, traits, builder patterns, or macros, Bevy ECS uses normal Rust datatypes for all of these concepts:

Bevy ECS 是 Bevy 对 ECS 模式的实现。其他 Rust ECS 库常常需要复杂的生命周期、trait、构建器模式或宏；Bevy ECS 则用普通 Rust 数据类型来表达这些概念：

* **Components 组件**: Rust structs that implement the [`Component`](https://docs.rs/bevy/latest/bevy/ecs/component/trait.Component.html) trait / 实现 `Component` trait 的 Rust 结构体

{{ file_code_block(file="quick-start/position_ecs.rs", anchor="position_component") }}

* **Systems 系统**: normal Rust functions / 普通 Rust 函数

{{ file_code_block(file="quick-start/position_ecs.rs", anchor="position_system") }}

* **Entities 实体**: a simple type containing a unique integer / 包含唯一整数 ID 的简单类型

{{ file_code_block(file="quick-start/mock_entity.rs", anchor="entity_struct") }}

Now let's see how this works in practice!

现在我们看看实际如何运行！

## Your First System / 你的第一个系统

Paste the following function into your `main.rs` file:

把下面的函数粘贴到 `main.rs`：

{{ file_code_block(file="quick-start/getting_started_v2.rs", anchor="hello_world") }}

This will be our first system. The only remaining step is to add it to our [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html)!

这就是我们的第一个系统。剩下的唯一一步是把它添加到 [`App`](https://docs.rs/bevy/latest/bevy/app/struct.App.html) 中！

{{ file_code_block(file="quick-start/getting_started_v2.rs", anchor="app_main") }}

The [`add_systems`](https://docs.rs/bevy_app/latest/bevy_app/struct.App.html#method.add_systems) function adds the system to your App's [`Update`](https://docs.rs/bevy/latest/bevy/app/struct.Update.html) [`Schedule`](https://docs.rs/bevy_ecs/latest/bevy_ecs/schedule/struct.Schedule.html), but we'll cover that more later.

[`add_systems`](https://docs.rs/bevy_app/latest/bevy_app/struct.App.html#method.add_systems) 会把系统添加到 App 的 [`Update`](https://docs.rs/bevy/latest/bevy/app/struct.Update.html) [`Schedule`](https://docs.rs/bevy_ecs/latest/bevy_ecs/schedule/struct.Schedule.html) 中，我们稍后会详细介绍。

Now run your app again using `cargo run`. You should see `hello world!` printed once in your terminal.

现在再次运行 `cargo run`，你应该会在终端看到 `hello world!` 被打印一次。

## Your First Components / 你的第一批组件

Greeting the whole world is great, but what if we want to greet specific people? In ECS, you would generally model people as entities with a set of components that define them. Let's start simple with a `Person` component.

向全世界问好很好，但如果我们想问候特定的人呢？在 ECS 中，通常会把“人”建模为带有一组组件的实体。我们先从简单的 `Person` 组件开始。

Add this struct to your `main.rs` file:

把这个结构体添加到 `main.rs`：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="person_component") }}

But what if we want our people to have a name? In a more traditional design, we might just tack on a `name: String` field to `Person`. But other entities might have names too! For example, dogs should probably also have a name. It often makes sense to break up datatypes into small pieces to encourage code reuse. So let's make `Name` its own component:

如果我们希望人物有名字呢？传统设计可能会在 `Person` 上加一个 `name: String` 字段，但其他实体也可能有名字，比如狗也应该有名字。把数据类型拆成小块通常更利于代码复用，所以让我们把 `Name` 做成独立组件：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="name_component") }}

We can then add people to our [`World`](https://docs.rs/bevy/latest/bevy/ecs/world/struct.World.html) using a "startup system". Startup systems are just like normal systems, but they run exactly once, before all other systems, right when our app starts. Let's use [`Commands`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Commands.html) to spawn some entities into our `World`:

然后我们可以用“启动系统”把人添加到 [`World`](https://docs.rs/bevy/latest/bevy/ecs/world/struct.World.html) 中。启动系统与普通系统类似，但它只在应用启动时、在其他系统之前运行一次。我们用 [`Commands`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Commands.html) 在 `World` 中生成实体：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="add_people_system") }}

Now register the startup system like this:

然后像这样注册启动系统：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="app_main") }}

## Your First Query / 你的第一个查询

We could run this now and the `add_people` system would run first, followed by `hello_world`. But our new people don't have anything to do yet! Let's make a system that properly greets the new citizens of our World:

现在运行的话，`add_people` 会先执行，然后是 `hello_world`。但我们新创建的人还没有事情可做！让我们写一个系统，问候世界的新居民：

{{ file_code_block(file="quick-start/getting_started_v4.rs", anchor="greet_people_system") }}

The parameters we pass into a "system function" define what data the system runs on. In this case, `greet_people` will run on all entities with the `Person` and `Name` component.

我们传给“系统函数”的参数决定了系统处理哪些数据。这里 `greet_people` 会运行在所有拥有 `Person` 和 `Name` 组件的实体上。

You can interpret the [`Query`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Query.html) above as: "iterate over every `Name` component for entities that also have a `Person` component".

你可以把上面的 [`Query`](https://docs.rs/bevy/latest/bevy/ecs/system/struct.Query.html) 理解为：“遍历所有同时拥有 `Person` 组件的实体上的 `Name` 组件”。

Now we just register the system in our `App`. Note that you can pass more than one system into an `add_systems` call by using a tuple!

现在我们只要在 `App` 中注册系统。注意，`add_systems` 可以用元组传入多个系统！

{{ file_code_block(file="quick-start/getting_started_v4.rs", anchor="app_main") }}

Running our app will result in the following output:

运行应用会得到以下输出：

**Quick Note 快速说明**: "hello world!" might show up in a different order than it does below. This is because systems run in parallel by default whenever possible. / “hello world!” 可能不会按下面的顺序出现，因为系统默认会尽可能并行运行。

```txt
hello world!
hello Elaina Proctor!
hello Renzo Hume!
hello Zayna Nieves!
```

Marvelous!

太棒了！

### Your First Mutable Query / 你的第一个可变查询

If we want to change the names of some people (perhaps they got married!), for example, we can do this using a mutable query:

如果我们想修改一些人的名字（比如他们结婚了！），可以使用可变查询：

{{ file_code_block(file="quick-start/getting_started_v5.rs", anchor="update_people_system") }}

We need to make `query` mutable, and use a mutable reference (`&mut`) to the components we want to change.

我们需要把 `query` 声明为可变，并使用可变引用 `&mut` 指向要修改的组件。

Don't forget to add the system to the [`Update`](https://docs.rs/bevy/latest/bevy/app/struct.Update.html) schedule:

别忘了把系统添加到 [`Update`](https://docs.rs/bevy/latest/bevy/app/struct.Update.html) 调度中：

{{ file_code_block(file="quick-start/getting_started_v5.rs", anchor="app_main") }}

Note that we have used `.chain()` on the two systems. This is because we want both of them to run in exactly the order they're listed in the code: with `update_people` occurring before `greet_people`. If they weren't, the name might change after we greet the people.

注意我们对这两个系统使用了 `.chain()`。这是因为我们想让它们严格按代码顺序运行：`update_people` 在 `greet_people` 之前执行。否则名字可能在问候之后才被修改。

But we don't add the `hello_world` system to the chain, because it doesn't matter when it runs. This way, Bevy can run `hello_world` in parallel while the other systems are running.

我们没有把 `hello_world` 加入链中，因为它什么时候运行都无所谓。这样 Bevy 就可以让 `hello_world` 与其他系统并行运行。

{{ quiz(id="ecs") }}
