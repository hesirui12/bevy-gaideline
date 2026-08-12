+++
title = "随堂练习"
template = "docs.html"
insert_anchor_links = "right"
[extra]
weight = 6
header_message = "随堂练习"
+++

本页是基于官方 Quick Start 内容整理的随堂练习，包含 3 道紧贴 App、World、ECS 和 Plugin 内容的选择题。

## 创建项目

先创建一个 Rust 项目，并把 Bevy 添加到依赖里：

```sh
cargo new bevy_tutorial
cd bevy_tutorial
cargo add bevy
```

也可以直接在 `Cargo.toml` 中写入：

```toml
[dependencies]
bevy = "0.19"
```

第一次编译会下载并构建 Bevy 的依赖，通常需要一些时间。之后的增量编译会快很多。

## 最小的 App

把下面的代码写入 `src/main.rs`：

{{ file_code_block(file="quick-start/getting_started_v1.rs", anchor="basic_app") }}

`use bevy::prelude::*` 会引入写 Bevy 程序时最常用的类型和 trait。`App::new()` 创建了一个空的 Bevy 应用，`.run()` 启动它。

现在运行 `cargo run`，程序不会打印任何内容。这不代表程序出错了，而是因为 `App` 只是外壳，里面还没有系统、实体或组件。

## World 与数据

Bevy 的数据存放在 `World` 中。`App` 负责启动流程和运行循环，`World` 负责保存游戏中的数据。我们在 `World` 里创建三类东西：

1. **实体**：一个独立的 id，代表场景中的某个对象。
2. **组件**：附加在实体上的数据，例如位置、生命值或名字。
3. **资源**：全局只存在一份的数据，例如窗口设置或计分。

{% callout(type="info") %}
把组件想象成“数据字段”，把实体想象成“一行数据”。系统则负责读取或修改这些数据。这种组织方式就是 Bevy 的 ECS。
{% end %}

## 定义组件

Bevy 使用 Rust struct 定义组件。给结构体加上 `#[derive(Component)]`，它就成为一个可放进 `World` 的组件：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="person_component") }}

组件本身只是普通数据。上面的 `Person` 用来标记“这是一个人物”，`Name` 用来保存人物名字。要让它们出现在世界里，需要用 `Commands` 生成实体：

{{ file_code_block(file="quick-start/getting_started_v3.rs", anchor="add_people_system") }}

这里的 `Commands` 是 Bevy 系统参数。系统函数在运行时会自动获得它，之后 `commands.spawn(...)` 会创建实体并附加组件。

## 用 System 更新数据

系统是带 `SystemParam` 参数的普通 Rust 函数。它会被 Bevy 反复调度。下面这个系统读取所有带 `Name` 和 `Person` 的实体：

```rs
fn greet_people(query: Query<&Name, With<Person>>) {
    for name in &query {
        println!("hello {}!", name.0);
    }
}
```

`Query<&Name, With<Person>>` 的意思是：遍历所有同时拥有 `Name` 和 `Person` 的实体，并只读取其中的 `Name`。Bevy 会尽可能并行执行互不冲突的系统。

## 用 Plugin 组织功能

当多个系统、组件和资源要组合成一个功能模块时，可以把它放进 `Plugin`：

{{ file_code_block(file="quick-start/getting_started_v7.rs", anchor="hello_plugin") }}

`Plugin` trait 的核心是 `build(&self, app: &mut App)`。你在这里调用 `app.add_systems(...)`、`app.insert_resource(...)` 等方法。

最终，把系统加入 `App` 并运行：

{{ file_code_block(file="quick-start/getting_started_v7.rs", anchor="app_main") }}

`add_plugins(DefaultPlugins)` 会加入 Bevy 的默认功能，例如窗口、输入、渲染和音频。`Startup` 表示只在启动时运行一次，`Update` 表示每一帧运行。

## 运行教程项目

在项目目录执行：

```sh
cargo run
```

如果代码没有错误，窗口会正常创建，终端会打印 `hello world!` 和每个人物的问候语。到这里，你已经完成了一个包含 `App`、`World`、组件、系统和 `Plugin` 的完整 Bevy 入门项目。

## 随堂选择题

<div class="quiz" data-quiz>
  <ol class="quiz__questions">
    <li class="quiz__question" data-question>
      <p class="quiz__prompt">1. 在 <code>App::new().run()</code> 中，Bevy 用来保存实体、组件和资源的结构是哪一个？</p>
      <label class="quiz__option" data-correct="true">
        <input type="radio" name="bevy-quiz-1" value="world">
        <span>A. World</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-1" value="schedule">
        <span>B. Schedule</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-1" value="plugin">
        <span>C. Plugin</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-1" value="component">
        <span>D. Component</span>
      </label>
      <div class="quiz__actions">
        <button class="button button--blue quiz__check" type="button" data-check>检查</button>
      </div>
      <p class="quiz__feedback" data-feedback role="status"></p>
    </li>
    <li class="quiz__question" data-question>
      <p class="quiz__prompt">2. <code>#[derive(Component)] struct Person;</code> 在 ECS 中定义的是什么？</p>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-2" value="entity">
        <span>A. Entity</span>
      </label>
      <label class="quiz__option" data-correct="true">
        <input type="radio" name="bevy-quiz-2" value="component">
        <span>B. Component</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-2" value="system">
        <span>C. System</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-2" value="resource">
        <span>D. Resource</span>
      </label>
      <div class="quiz__actions">
        <button class="button button--blue quiz__check" type="button" data-check>检查</button>
      </div>
      <p class="quiz__feedback" data-feedback role="status"></p>
    </li>
    <li class="quiz__question" data-question>
      <p class="quiz__prompt">3. 要把 <code>HelloPlugin</code> 安装到 Bevy 应用中，正确的调用是哪一个？</p>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-3" value="insert">
        <span>A. app.insert_resource(HelloPlugin)</span>
      </label>
      <label class="quiz__option" data-correct="true">
        <input type="radio" name="bevy-quiz-3" value="plugins">
        <span>B. app.add_plugins(HelloPlugin)</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-3" value="system">
        <span>C. app.add_systems(HelloPlugin)</span>
      </label>
      <label class="quiz__option">
        <input type="radio" name="bevy-quiz-3" value="spawn">
        <span>D. app.spawn(HelloPlugin)</span>
      </label>
      <div class="quiz__actions">
        <button class="button button--blue quiz__check" type="button" data-check>检查</button>
      </div>
      <p class="quiz__feedback" data-feedback role="status"></p>
    </li>
  </ol>
  <div class="quiz__actions">
    <button class="button quiz__reset" type="button" data-reset>重新作答</button>
  </div>
</div>
