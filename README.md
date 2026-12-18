# ClackClackPlus · V7.0.1

基于 Clack Clack 0.2.44 安装包前端整理的个人桌宠。提供 13 个品种、单猫和双猫模式、键鼠动画、空闲互动和 Party Time。原作及素材归原作者所有，本仓库用于个人本地维护。前端来自格式化的编译产物，部分变量仍是短名。

## 运行

- Windows 10 2004 或更高版本、Windows 11 x64，使用 Rust + Tauri 2，需要 WebView2 Runtime，无需 .NET。双击 `dist/ClackClack-Personal-v7.0.1.exe`。程序未签名。旧版和新版共用单实例锁，切换版本前先从托盘退出。
- 浏览器可直接打开 `Clack-Clack.html`。网页只响应页内输入，Party Time 使用 120 BPM 模拟节拍。桌面版分析系统播放声音，视频和人声也可能触发动作。不会使用麦克风或保存音频。
- 左键拖动，右键或托盘菜单切换模式、换猫或进入设置。双猫默认由黑德文负责键盘、美短负责鼠标，可分别换班或交换分工。空闲约 25 到 28 秒后会趴睡。通用设置可以关闭双猫互动、减少动态效果或启用全屏隐藏。
- 键名飘字默认开启，输入密码或共享屏幕前请开启隐私模式，或在键鼠同步页关闭飘字。隐私模式显示随机符号，仍可看到操作节奏。开启完全穿透后可从托盘恢复。
- 个人设置保存在 `%LOCALAPPDATA%\ClackClackPersonal`，窗口位置保存在其中的 `placement-v5.json`。程序不会继承原版设置。

## 构建和发布

在仓库根目录使用 PowerShell。前端构建只依赖 Node.js 内置模块。桌面构建需要 Rust stable x86_64-pc-windows-msvc、Visual Studio C++ Build Tools 和 Windows SDK。首次构建需要访问 crates.io，版本由 native/Cargo.lock 固定。

若使用本机首次构建时保留的项目内工具链，先在当前 PowerShell 执行以下命令。已有全局 Rust 环境时可跳过。

```powershell
$env:CARGO_HOME = "$PWD\artifacts\cargo"
$env:RUSTUP_HOME = "$PWD\artifacts\rustup"
$env:PATH = "$env:CARGO_HOME\bin;$env:PATH"
```

```powershell
node build.cjs
.\publish.ps1 -StageOnly
.\tests\startup.ps1
.\tests\desktop.ps1
cargo test --manifest-path native/Cargo.toml --release --locked
```

临时构建位于 `native/target/release/clack-pet.exe`。测试通过后退出旧版，再运行 `.\publish.ps1 -Promote`。脚本校验文件哈希后清理本工程旧个人版 EXE。直接运行 `.\publish.ps1` 可连续构建和发布。日常使用请从 `dist/` 启动，避免占用构建目录。

自启动默认关闭。发布时仅当当前用户的 `ClackClackPersonal` 登录项精确指向本次清理的旧程序时，才会把路径更新到新版。手动迁移到其他目录后，可从「设置 → 隐私与权限」重新开启。切勿将测试目录作为正式启动位置。

## 验证

浏览器测试需要 Chrome 和 npm 开发依赖。运行 `npm install` 后执行 `npm test`，共 12 组。测试截图和睡眠 GIF 在 `artifacts/` 下。额外检查可用以下命令。

```powershell
node tests/perf.cjs --duo Clack-Clack.html
node tests/soak.cjs 12
node tests/gaze-smoke.cjs artifacts/gaze.png
node tests/tail-smoke.cjs artifacts/tails.png
```

性能测试统计模拟输入到前端开始绘制的时间，不包括操作系统、WebView 通信和显示器延迟。可选的 `tests/compare-original.cjs` 需要自行提供原版网页及资源到 `original/`，日常构建无需这些文件。

桌面测试使用独立的 ClackClackPersonalTestV7 配置，模拟启动项写入，报告在 artifacts/v7tests/。通信测试统计 JS → Rust → WebView2 的模拟事件往返耗时，无法代表真实键鼠端到端延迟。发布前再手动检查跨屏拖动、全屏隐藏、托盘、音频输出设备切换和游戏中键鼠跟随。

## 版本维护

版本号同步更新 native/Cargo.toml、native/tauri.conf.json 和 Cargo.lock。V7 沿用 V6 的 placement-v5.json，前端偏好单独保存在 WebView7 中。桌面程序不需要 .NET。旧宿主保留用于迁移和回溯。

从 V6 升级时，若开发机保留 V6 的 WebView2 NuGet 缓存，可在关闭桌宠后用 Windows PowerShell 运行 powershell.exe -NoProfile -STA -File native/export-v6.ps1。工具只导出桌宠本地偏好，V7 下次启动时补齐尚未设置的项目，导入后移除临时 JSON。仅复制 EXE 到另一台电脑时使用该电脑的设置。

## 目录

- `src/`、`assets/`、`template.html` 和 `build.cjs` 生成离线页面。
- `native/` 是 V7 桌面端。src/main.rs 负责窗口、消息和托盘，input.rs 处理 Raw Input，audio.rs 处理 WASAPI，win.rs 管理全屏、位置与启动项，menu.rs 绘制原生菜单。prepare.cjs 嵌入离线前端及共享消息逻辑。
- `desktop/` 中的 desktop.js 和 Pet.ico 仍由 V7 复用，C# 文件仅用于回看旧版。图标源文件为 `desktop/icon.svg`，执行 `node build-icon.cjs` 生成 `desktop/Pet.ico`。
- `tests/` 存放浏览器测试、性能工具和启动项迁移测试。生成的页面、EXE、缓存、截图与旧版对比材料不纳入 Git。


## 添加新品种

编辑 src/breeds.js，在 breeds 对象末尾添加一个条目。下面是纯色短毛猫示例，未加入正式列表。

```js
cream: {
  names: { zh: "奶油猫", en: "Cream" },
  greenIris: "#d79736",
  coat: {
    fur: "#efd3a2",
    edge: "#987353",
    iris: "#75aa81",
    whisker: "#765842",
    innerEar: "#eaa69e",
    nose: "#b76a68",
    muzzle: { fill: "#fff4df", stroke: "#ab805a" },
    light: true,
  },
},
```

1. 使用唯一且稳定的英文标识，避免更改已保存的品种 ID。names.zh 是缺少翻译时的回退名称。注册顺序决定菜单和自动换班顺序。
2. 可选 irisRight 用于异瞳，greenIris 是绿幕模式下的眼色，farFur 控制远侧毛色，point 是重点色。纯色猫可参考 black 或 blue。
3. 复用花纹时参考 tabby、tuxedo、ragdoll、bengal、lihua、calico 或 bluewhite。建议一次只启用一种。部分纹理和毛领有专用色与轮廓，单改 fur 无法替换所有细节。新花纹要同时检查身体、脸、爪、尾巴和换班侧面。
4. 在仓库根目录运行 `node build.cjs`，刷新或重新打开 Clack-Clack.html。构建只用 Node.js 内置模块。
5. 在下拉框和设置页确认新名称。关闭换班动画可快速预览，重新开启后查看进场、对峙、退场、落座约 10.6 秒的完整过程。再测试键鼠、摸头和 Party Time。

## 绘制路径

| 文件 | 作用 |
| --- | --- |
| src/breeds.js | 名称、绿幕眼色、外观参数及品种列表 |
| src/index.js | SceneRenderer.draw 合成阴影、猫身、操作台、前爪、胸口和头部，处理页面事件 |
| src/cat.js | drawTail、drawBody、drawPaw、drawChest、drawHead 等部件，部分由换班复用 |
| src/life.js、src/duo.js | 睡眠、互动、换班和双猫输入分工 |
| src/devon.js、src/silver.js、src/details.js | 德文卷毛、美短虎斑、耳机及表情 |
| src/patterns.js | 品种专属纹理、渐变、轮廓和布偶毛领 |
| src/motion.js | PoseController、DjController、DeskTransition 和键鼠、打碟台绘制 |
| src/handover.js | handoverTimes、handoverFrame、drawWalkingCat 与落座过渡 |
| src/event.js、src/settings-panel.js | 多语言、品种选择、改名、浏览器输入和自动换班 |
| template.html、build.cjs | 离线页面、模拟节拍和资源打包 |
