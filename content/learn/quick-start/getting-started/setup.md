+++
title = "Setup"
insert_anchor_links = "right"
aliases = ["learn/book/getting-started/setup"]
[extra]
weight = 1
+++

We know you're itching to start making games, but Bevy requires us to do a _small_ amount of setup first.

我们知道你已经迫不及待想开始做游戏，但使用 Bevy 前需要先做一点环境准备。

## Setting Up Your Development Environment / 搭建开发环境

While all Bevy app and engine code is written in Rust, there are still a number of additional tools we need to configure before we can begin developing.

虽然 Bevy 的应用和引擎代码都用 Rust 编写，但在开始开发前，还需要配置一些额外工具。

### Ensuring Rust Is Up To Date / 确保 Rust 保持最新

Bevy relies heavily on improvements in the Rust language and compiler. As a result, the Minimum Supported Rust Version (MSRV) is "the latest stable release" of Rust.

Bevy 高度依赖 Rust 语言和编译器的新改进，因此最低支持版本（MSRV）是“最新稳定版 Rust”。

If you haven't done so already, make sure to install Rust by following the [Rust Getting Started Guide](https://www.rust-lang.org/learn/get-started). Once this is done, you should have the `rustc` compiler and the `cargo` build system installed in your path.

如果还没安装 Rust，请按照 [Rust Getting Started Guide](https://www.rust-lang.org/learn/get-started) 安装。安装完成后，`rustc` 编译器和 `cargo` 构建系统应该已经加入 `PATH`。

#### Rust Learning Resources / Rust 学习资源

The goal of this guide is to get started learning Bevy quickly, so it won't serve as a full Rust education. If you would like to learn more about the Rust language, check out the following resources:

本指南的目标是快速开始学习 Bevy，不会完整教授 Rust。想深入学习 Rust，可以查看以下资源：

- [**The Rust Book**]: The best place to learn Rust from scratch. / 从零学习 Rust 的最佳资料。
- [**Rust by Example**]: Learn Rust by exploring interactive Rust snippets. / 通过交互式 Rust 代码片段学习。
- [**Rustlings**]: Learn Rust through a series of fun and interactive exercises. / 通过一系列有趣的交互练习学习 Rust。

[**The Rust Book**]: https://doc.rust-lang.org/book/
[**Rust by Example**]: https://doc.rust-lang.org/rust-by-example/
[**Rustlings**]: https://rustlings.rust-lang.org/

### Installing OS Dependencies / 安装操作系统依赖

<details>
  <summary>

#### Linux

  </summary>

  Follow the instructions at [Linux Dependencies](https://github.com/bevyengine/bevy/blob/latest/docs/linux_dependencies.md).

  请按照 [Linux Dependencies](https://github.com/bevyengine/bevy/blob/latest/docs/linux_dependencies.md) 中的说明安装。
</details>

<details>
  <summary>

#### Windows

  </summary>

  - Run the [Visual Studio C++ Build Tools installer](https://visualstudio.microsoft.com/visual-cpp-build-tools/). / 运行 [Visual Studio C++ Build Tools 安装程序](https://visualstudio.microsoft.com/visual-cpp-build-tools/)。
  - For easy setup, select the `Desktop development with C++` workload in the installer. / 简单安装时，在安装器中勾选 `Desktop development with C++` 工作负载。
  - For a minimal setup, follow these steps: / 最小安装步骤如下：
      1. In the installer, navigate to `Individual components` / 在安装器中进入 `Individual components`
      2. Select the latest `MSVC` for your architecture and version of Windows / 选择适用于你的 Windows 架构和版本的最新 `MSVC`
      3. Select the latest `Windows SDK` for your version of Windows / 选择适用于你的 Windows 版本的最新 `Windows SDK`
      4. Select the `C++ CMake tools` for Windows component / 选择 `C++ CMake tools` for Windows 组件
      5. Install the components / 安装组件

</details>

<details>
  <summary>

#### MacOS

  </summary>

  Install the Xcode command line tools with `xcode-select --install` or the [Xcode app](https://apps.apple.com/en/app/xcode/id497799835).

  使用 `xcode-select --install` 安装 Xcode 命令行工具，或安装 [Xcode app](https://apps.apple.com/en/app/xcode/id497799835)。
</details>

### Code Editor / IDE / 代码编辑器

You can use any code editor you want, but we highly recommend one that supports Language Server Protocol in order to use [rust-analyzer](https://github.com/rust-lang/rust-analyzer). [Visual Studio Code](https://code.visualstudio.com/) has an officially supported [rust-analyzer extension](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer).

你可以使用任何代码编辑器，但我们强烈建议使用支持 Language Server Protocol 的编辑器，以便使用 [rust-analyzer](https://github.com/rust-lang/rust-analyzer)。[Visual Studio Code](https://code.visualstudio.com/) 提供官方支持的 [rust-analyzer 扩展](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)。

## Create A New Bevy Project / 创建新的 Bevy 项目

Now we are ready to set up a Bevy project! Bevy is just a normal Rust dependency. You can either add it to an existing Rust project or create a new one. For completeness we will assume you are starting from scratch.

现在我们准备好创建 Bevy 项目！Bevy 只是一个普通 Rust 依赖。你可以把它添加到现有 Rust 项目中，也可以创建新项目。这里我们假设从零开始。

### Create a new Rust executable project / 创建新的 Rust 可执行项目

First, navigate to a folder where you want to create your new project. Then, run the following command to create a new folder containing our rust executable project:

先进入你想创建项目的目录，然后运行下面的命令创建包含 Rust 可执行项目的文件夹：

```sh
cargo new my_bevy_game
cd my_bevy_game
```

Now run `cargo run` to build and run your project. You should see `Hello, world!` printed to your terminal. Open the `my_bevy_game` folder in your code editor of choice and take some time to look through the files.

现在运行 `cargo run` 构建并运行项目，终端应打印 `Hello, world!`。用你喜欢的编辑器打开 `my_bevy_game` 文件夹，花点时间看看文件。

`main.rs` is the entry point of your program:

`main.rs` 是程序的入口：

```rs
fn main() {
    println!("Hello, world!");
}
```

`Cargo.toml` is your "project file". It contains metadata about your project such as its name, dependencies, and build configuration.

`Cargo.toml` 是“项目文件”，包含项目名称、依赖和构建配置等元数据。

```toml
[package]
name = "my_bevy_game"
version = "0.1.0"
edition = "2024"

[dependencies]
```

### Add Bevy as a dependency / 把 Bevy 添加为依赖

Bevy is [available as a library on crates.io](https://crates.io/crates/bevy), the official Rust package repository.

Bevy 作为库发布在 [crates.io](https://crates.io/crates/bevy) 这个 Rust 官方包仓库上。

The easiest way to add it to your project is to use `cargo add`:

最简单的方式是使用 `cargo add`：

```sh
cargo add bevy
```

<details>
  <summary>Alternate - Manually Add Bevy to Cargo.toml / 备选：手动添加 Bevy 到 Cargo.toml</summary>
  You can also manually add it to your project's Cargo.toml like this:

  你也可以手动把它添加到项目的 `Cargo.toml`：

  ```toml
  [package]
  name = "my_bevy_game"
  version = "0.1.0"
  edition = "2024"

  [dependencies]
  bevy = "0.19" # make sure this is the latest version
  ```

</details>

Make sure to use the latest `bevy` crate version ([![Crates.io](https://img.shields.io/crates/v/bevy.svg)](https://crates.io/crates/bevy)).

请确保使用最新的 `bevy` crate 版本。

### Compile with Performance Optimizations / 使用性能优化编译

While it may not be an issue for simple projects, debug builds in Rust can be _very slow_ - especially when you start using Bevy to make real games. It's not uncommon for debug builds using the default configuration to take multiple minutes to load large 3D models, or for the framerate for simple scenes to drop to near-unplayable levels.

虽然简单项目可能没有影响，但 Rust 的调试构建可能非常慢，尤其是开始用 Bevy 制作真实游戏时。使用默认配置的调试构建加载大型 3D 模型可能需要数分钟，简单场景的帧率也可能降到几乎无法游玩。

Fortunately, there is a simple fix, and we don't have to give up our fast iterative compiles! Add the following to your `Cargo.toml`:

幸运的是，有一个简单修复，而且不必放弃快速的增量编译。把下面的内容添加到 `Cargo.toml`：

```toml
# Enable a small amount of optimization in the dev profile.
[profile.dev]
opt-level = 1

# Enable a large amount of optimization in the dev profile for dependencies.
[profile.dev.package."*"]
opt-level = 3
```

You might think to simply develop in release mode instead, but we recommend against this as it can worsen the development experience by slowing down recompiles and disabling helpful debug symbols and assertions.

你可能会想直接用 release 模式开发，但我们不建议这样做，因为 release 模式会拖慢重新编译，并关闭有用的调试符号和断言。

<details>
  <summary>Release Mode Optimizations (Optional) / Release 模式优化（可选）</summary>

  In fact, you may want to trade even more compile time for performance in release mode by adding the following to your `Cargo.toml`:

  实际上，你可能想用更多编译时间换取 release 模式的性能，可以添加以下内容：

  ```toml
  # Enable more optimization in the release profile at the cost of compile time.
  [profile.release]
  codegen-units = 1
  lto = "thin"

  [profile.wasm-release]
  inherits = "release"
  opt-level = "s"
  strip = "debuginfo"
  ```

  When releasing for web, you can pass `--profile wasm-release` to `cargo` instead of `--release`.

  发布 Web 版本时，可以向 `cargo` 传入 `--profile wasm-release` 而不是 `--release`。
</details>

<details>
  <summary>Advanced Wasm optimizations (Optional) / 高级 Wasm 优化（可选）</summary>

  [Binaryen](https://github.com/WebAssembly/binaryen) is a Wasm compiler toolchain that provides a `wasm-opt` CLI tool for making `.wasm` files smaller and faster:

  [Binaryen](https://github.com/WebAssembly/binaryen) 是一个 Wasm 编译工具链，提供 `wasm-opt` CLI，可以让 `.wasm` 文件更小、更快：

  ```sh
  wasm-opt -Os --output output.wasm input.wasm
  ```

  Note that `wasm-opt` runs very slowly, but it can make a _big_ difference, especially in combination with the optimizations from the previous section.

  注意 `wasm-opt` 运行很慢，但与上一节的优化配合时效果可能非常明显。

  See the following for more information on optimizing Wasm:

  更多 Wasm 优化信息请参考：

  - <https://rustwasm.github.io/book/reference/code-size.html>
  - <https://rustwasm.github.io/docs/wasm-bindgen/reference/optimize-size.html>
  - <https://rustwasm.github.io/book/game-of-life/code-size.html>
</details>

### Enable Fast Compiles (Optional) / 启用快速编译（可选）

Bevy can be built just fine using default configuration on stable Rust. Unfortunately, the compile times are rather long. This section explains how to speed up iterative compiles: the amount of time it takes to rebuild your project after changing a single file.

Bevy 可以在稳定版 Rust 上使用默认配置正常构建，但编译时间较长。本节介绍如何加速增量编译，也就是修改单个文件后重建项目所需的时间。

<details>
  <summary>

#### Dynamic Linking / 动态链接

  </summary>

  This is the most impactful compilation time decrease! You can compile `bevy` as dynamic library, preventing it from having to be statically linked each time you rebuild your project. You can enable this with the `dynamic_linking` feature flag.

  这是最有效的编译时间优化！你可以把 `bevy` 编译为动态库，避免每次重建项目时都进行静态链接。通过 `dynamic_linking` feature 启用。

  ```sh
  cargo run --features bevy/dynamic_linking
  ```

  If you don't want to add the `--features bevy/dynamic_linking` to each run, this flag can permanently be set with this command (edits `Cargo.toml` for you):

  如果不想每次运行都添加该参数，可以用以下命令永久设置（会自动修改 `Cargo.toml`）：

  ```sh
  cargo add bevy -F dynamic_linking
  ```

  {% callout(type="warning") %}
  On Windows you must also enable the [performance optimizations](#compile-with-performance-optimizations) or you will get a ["too many exported symbols"](https://github.com/bevyengine/bevy/issues/1110#issuecomment-1312926923) error. In order to run `cargo test --doc`, you must also add the path returned by `rustc --print target-libdir` to your `PATH` environment variable.

  在 Windows 上，你还需要启用[性能优化](#compile-with-performance-optimizations)，否则会出现 ["too many exported symbols"](https://github.com/bevyengine/bevy/issues/1110#issuecomment-1312926923) 错误。要运行 `cargo test --doc`，还需要把 `rustc --print target-libdir` 返回的路径加入 `PATH` 环境变量。
  {% end %}

  {% callout(type="note") %}
  Shipping your game with dynamic linking enabled is not recommended because it requires you to include `libbevy_dylib` alongside your game, it prevents certain optimizations, and can increase the size of your game. If you remove the `dynamic_linking` feature, your game executable can run standalone.

  不建议在发布游戏时启用动态链接，因为需要随游戏附带 `libbevy_dylib`，会阻止某些优化并增加游戏体积。移除 `dynamic_linking` feature 后，游戏可执行文件可以独立运行。
  {% end %}
</details>

<details>
  <summary>

#### Alternative Linkers / 替代链接器

  </summary>

  The Rust compiler spends a lot of time in the final "link" step, especially with a massive library like Bevy. `lld` is _much faster_ at linking than the default Rust linker. To install LLD, find your OS below and run the given command.

  Rust 编译器在最后的“链接”阶段会花很多时间，尤其是像 Bevy 这样的大型库。`lld` 的链接速度比默认 Rust 链接器快得多。根据你的操作系统安装 LLD：

  <details>
    <summary>LLD Installation / 安装 LLD</summary>

  * **Ubuntu**: `sudo apt-get install lld clang`
  * **Fedora**: `sudo dnf install lld clang`
  * **Arch**: `sudo pacman -S lld clang`
  * **Windows**: Ensure you have the latest [cargo-binutils](https://github.com/rust-embedded/cargo-binutils).

    ```sh
    cargo install -f cargo-binutils
    rustup component add llvm-tools-preview
    ```

  * **MacOS**: On MacOS, the default system linker `ld-prime` is faster than LLD. / macOS 默认系统链接器 `ld-prime` 比 LLD 更快。

  </details>

  Then, add one of the following to your Cargo config at `/path/to/project/.cargo/config.toml` depending on your OS:

  然后根据你的操作系统，把下面内容添加到 `/path/to/project/.cargo/config.toml`：

  ```toml
  # for Linux
  [target.x86_64-unknown-linux-gnu]
  linker = "clang"
  rustflags = ["-C", "link-arg=-fuse-ld=lld"]

  # for Windows
  [target.x86_64-pc-windows-msvc]
  linker = "rust-lld.exe"
  ```

  <details>
    <summary>Alternative - Mold / 备选：Mold</summary>

  Mold is _up to 5× faster_ than LLD, but with a few caveats like limited platform support and occasional stability issues. To install mold:

  Mold 比 LLD 快最多 5 倍，但平台支持有限，偶尔有稳定性问题。安装方式：

  * **Ubuntu**: `sudo apt-get install mold clang`
  * **Fedora**: `sudo dnf install mold clang`
  * **Arch**: `sudo pacman -S mold clang`
  * **Windows**: Support not planned; [See this tracking issue](https://github.com/rui314/mold/issues/1069#issuecomment-1653436823). / 暂无计划支持。
  * **MacOS**: Available as [sold](https://github.com/bluewhalesystems/sold), but this is unnecessary since the default linker is just as fast. / 可用 [sold](https://github.com/bluewhalesystems/sold)，但默认链接器已经够快，通常不必使用。

  You will also need to add the following to your Cargo config:

  你还需要把以下内容添加到 Cargo 配置：

  ```toml
  [target.x86_64-unknown-linux-gnu]
  linker = "clang"
  rustflags = ["-C", "link-arg=-fuse-ld=/usr/bin/mold"]
  ```

  {% callout(type="note") %}
  Disabling `bevy/dynamic_linking` may improve Mold's performance.

  关闭 `bevy/dynamic_linking` 可能会提升 Mold 的性能。
  {% end %}

  </details>
</details>

<details>
  <summary>

<h4 id="nightly-rust-compiler">Nightly Rust Compiler / Nightly Rust 编译器</h4>

  </summary>

  This gives access to the latest performance improvements and "unstable" optimizations, including [generic sharing](#generic-sharing) below.

  这可以访问最新的性能改进和“不稳定”优化，包括下面的 [generic sharing](#generic-sharing)。

  Create a `rust-toolchain.toml` file in the root of your project, next to `Cargo.toml`.

  在项目根目录、`Cargo.toml` 旁边创建 `rust-toolchain.toml`。

  ```toml
  [toolchain]
  channel = "nightly"
  ```

  For more information, see [The rustup book: Overrides](https://rust-lang.github.io/rustup/overrides.html#the-toolchain-file).

  更多信息见 [The rustup book: Overrides](https://rust-lang.github.io/rustup/overrides.html#the-toolchain-file)。
</details>

<details>
  <summary>

#### Cranelift

  </summary>

  This uses a new nightly-only codegen that is about 30% faster at compiling than LLVM. It currently works best on Linux.

  这使用仅 nightly 可用的新代码生成后端，编译速度比 LLVM 快约 30%，目前在 Linux 上效果最好。

  To install cranelift, run the following:

  安装 cranelift：

  ```
  rustup component add rustc-codegen-cranelift-preview --toolchain nightly
  ```

  To activate it for your project, add the following to your `.cargo/config.toml`.

  为项目启用它，把以下内容添加到 `.cargo/config.toml`：

  ```toml
  [unstable]
  codegen-backend = true

  [profile.dev]
  codegen-backend = "cranelift"

  [profile.dev.package."*"]
  codegen-backend = "llvm"
  ```

  This enables faster compiles for your binary, but builds Bevy and other dependencies with the more-optimized LLVM backend. See the [cranelift setup guide](https://github.com/rust-lang/rustc_codegen_cranelift#download-using-rustup) for details. MacOS builds can currently crash on Bevy applications, so you should still wait a bit before using cranelift on that system.

  这会加快二进制的编译，但 Bevy 和其他依赖仍使用更优化的 LLVM 后端。更多信息见 [cranelift 设置指南](https://github.com/rust-lang/rustc_codegen_cranelift#download-using-rustup)。macOS 上的 Bevy 应用目前可能崩溃，因此建议暂缓使用。

  While cranelift is very fast to compile, the generated binaries are not optimized for speed to the same extent. Additionally, it is generally still immature, so you may run into issues with it. Notably, Wasm builds do not work yet.

  虽然 cranelift 编译很快，但生成的二进制在速度优化上不如 LLVM。它目前仍不够成熟，可能会遇到问题，Wasm 构建也还不能使用。

  When shipping your game, you should still compile it with LLVM.

  发布游戏时，仍应使用 LLVM 编译。

</details>

<details>
  <summary>

<h4 id="generic-sharing">Generic Sharing / 泛型共享</h4>

  </summary>

  Allows crates to share monomorphized generic code instead of duplicating it. In some cases this allows us to "precompile" generic code so it doesn't affect iterative compiles. This is currently only available on nightly Rust ([see above](#nightly-rust-compiler)).

  允许 crate 共享单态化泛型代码，而不是重复复制。某些情况下可以“预编译”泛型代码，避免影响增量编译。目前仅 nightly Rust 可用（[见上文](#nightly-rust-compiler)）。

##### Generic sharing setup / 泛型共享配置

  See [this file](https://github.com/bevyengine/bevy/blob/latest/.cargo/config_fast_builds.toml) for a more comprehensive, cross-platform example.

  更完整的跨平台示例见[这个文件](https://github.com/bevyengine/bevy/blob/latest/.cargo/config_fast_builds.toml)。

  ```toml
  # /path/to/project/.cargo/config.toml
  [target.x86_64-unknown-linux-gnu]
  rustflags = [
    "-Zshare-generics=y",
  ]
  ```

</details>

<details>
  <summary>

### Improve Runtime Performance (Optional) / 提升运行时性能（可选）

  </summary>

  Bevy's dependencies do a lot of trace logging that is not relevant for an end user. To improve your runtime performance, you can add the following to the `[dependencies]` section of your Cargo.toml. It will disable detailed log levels on compile time so that they do not need to be filtered out while your app is running.

  Bevy 的依赖会输出大量与最终用户无关的 trace 日志。把以下内容添加到 `Cargo.toml` 的 `[dependencies]` 段，可以在编译时禁用详细日志级别，避免应用运行时再过滤。

  ```toml
  log = { version = "*", features = ["max_level_debug", "release_max_level_warn"] }
  ```

</details>

### Build Bevy / 构建 Bevy

Now run `cargo run` again. The Bevy dependencies should start building. This will take some time as you are essentially building an engine from scratch. You will only need to do a full rebuild once. Every build after this one will be fast!

现在再次运行 `cargo run`。Bevy 依赖会开始构建。由于这本质上是从零构建一个引擎，需要一些时间；完整重建只需要一次，之后每次构建都会很快！

Now that we have our Bevy project set up, we're ready to start making our first Bevy app!

现在 Bevy 项目已经配置完成，我们可以开始制作第一个 Bevy 应用了！

{% callout(type="note") %}
If something went wrong, check out our [troubleshooting section](/learn/quick-start/troubleshooting/) or [ask for help on our Discord](https://discord.gg/bevy).

如果出现问题，可以查看[故障排查章节](/learn/quick-start/troubleshooting/)或到 [Discord](https://discord.gg/bevy) 寻求帮助。
{% end %}

{{ quiz(id="setup") }}
