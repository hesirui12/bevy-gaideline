+++
title = "Troubleshooting"
insert_anchor_links = "right"
aliases = ["learn/book/troubleshooting"]
[extra]
weight = 5
+++

Is something in Bevy not working as expected? Maybe one of these will resolve your problem:

Bevy 运行不符合预期？下面这些问题和解决方法也许能帮到你：

## Unable to find a GPU / 找不到 GPU

```txt
thread 'main' panicked at 'Unable to find a GPU! Make sure you have installed required drivers!'
```

This error message means that bevy is unable to draw to your screen. Causes include:

这个错误表示 Bevy 无法在你的屏幕上绘图。常见原因包括：

1. Vulkan-compatible drivers not installed. To fix this, install/update the drivers. On Linux this may be `vulkan-intel` or `vulkan-radeon`. / 没有安装 Vulkan 兼容驱动。解决方法是安装或更新驱动；在 Linux 上可能是 `vulkan-intel` 或 `vulkan-radeon`。
2. Trying to run an example on a headless machine. To fix this, install a GPU! / 在无显示设备的机器上运行示例。解决方法是安装 GPU！

## Unable to debug dynamically linked Bevy application in VSCode on Windows / Windows 下无法在 VSCode 调试动态链接 Bevy 应用

```txt
The program '[10184] my-game.exe' has exited with code -1073741515 (0xc0000135).
```

Whilst `cargo run` may load the application successfully, running via the debugging UI in VSCode may yield the above error. This error means that the required libraries were not loaded correctly (likely due to a pathing quirk with VSCode debug extensions on Windows).

虽然 `cargo run` 可能可以正常加载应用，但在 VSCode 的调试界面中运行可能报出上面的错误。这个错误表示所需库没有被正确加载，通常与 VSCode 调试扩展在 Windows 上的路径处理问题有关。

Edit your launch configurations in `.vscode/launch.json` so that the rust libraries are found correctly.

请修改 `.vscode/launch.json` 中的启动配置，让调试器能正确找到 Rust 库。

For `cppvsdbg`:

对于 `cppvsdbg`：

```json
"environment": [
    {"name":"PATH", "value":"%USERPROFILE%/.rustup/toolchains/nightly-x86_64-pc-windows-msvc/bin;${workspaceFolder}/target/debug/deps;%PATH%"}
    // Switch `nightly` to `stable` if you're using Rust stable
],
```

Or for `codelldb`:

或者使用 `codelldb`：

```json
"env": {
    "PATH": "${env:USERPROFILE}/.rustup/toolchains/nightly-x86_64-pc-windows-msvc/bin;${workspaceFolder}/target/debug/deps;${env:PATH}",
    // Switch `nightly` to `stable` if you're using Rust stable
},
```

## Unable to compile `getrandom` when building for web / 为 Web 构建时无法编译 getrandom

```txt
   Compiling getrandom v0.3.4
   Compiling getrandom v0.4.2
error: The wasm32-unknown-unknown targets are not supported by default; you may need to enable the "wasm_js" crate feature.
```

If you have only one tree dependency on `getrandom`, then adding `getrandom = { version = "*", features = ["wasm_js"] }` might solve the issue.

如果项目中只有一处依赖 `getrandom`，那么添加 `getrandom = { version = "*", features = ["wasm_js"] }` 可能就能解决问题。

However, if your crate depends on multiple versions of `getrandom`, then this will not be enough: The wildcard version pattern still ends up reflecting only a single version of the crate you want to add a feature for.

但如果 crate 依赖多个版本的 `getrandom`，这样做就不够了：通配符版本仍只会反映你想要启用 feature 的单个版本。

Since you cannot specify two dependencies with the same name, and since cargo does not know that you want the feature to apply to every instance of the crate (what if a cargo feature only exists for some versions of the dependency?), you might have to use this workaround sometimes referred to as 'renaming' the dependency:

由于不能声明两个同名依赖，而且 Cargo 不知道你想让该 feature 作用于每个版本的 crate（某个 feature 可能只存在于部分版本），你可能需要使用“重命名”依赖的变通方法：

```toml
# under the [dependencies] section of `Cargo.toml`
getrandom_a = { package = "getrandom", version = "0.3.4", features = ["wasm_js"] }
getrandom_b = { package = "getrandom", version = "0.4.2", features = ["wasm_js"] }
```

{{ quiz(id="troubleshooting") }}
