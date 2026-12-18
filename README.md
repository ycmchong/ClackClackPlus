# ClackClackPlus

一款会跟着键鼠动作的 Windows 桌宠。可以从 13 种猫咪中挑一只陪你工作，也可以让两只猫分别负责键盘和鼠标。空闲时它们会互动、洗脸、伸懒腰和打盹。

**[下载 V7.0.4 · Windows x64 便携版（4.15 MiB）](https://github.com/ycmchong/ClackClackPlus/releases/download/v7.0.4/ClackClack-Personal-v7.0.4.exe)** · [最新版本与校验信息](https://github.com/ycmchong/ClackClackPlus/releases/latest) · [历史版本](https://github.com/ycmchong/ClackClackPlus/releases)

## 运行演示

| 单猫模式 | 双猫模式 | Party Time |
| :---: | :---: | :---: |
| ![暹罗猫敲键盘并点击鼠标，按键名称随动作飘起](docs/solo.gif) | ![黑德文敲键盘，银虎斑美短跟随鼠标](docs/duo.gif) | ![橘猫打碟，蓝白猫戴着耳机跟随节拍摇摆](docs/party.gif) |
| 暹罗猫包办键盘和鼠标 | 黑德文敲键盘，美短管鼠标 | 橘猫打碟，蓝白猫戴耳机伴舞 |

动图录自 V7.0.4 浏览器预览版。Party Time 演示使用 120 BPM 模拟节拍，桌面版跟随系统播放的声音律动。

## 快速开始

1. 使用 Windows 10 2004 或更高版本、Windows 11（x64）。需要 WebView2 Runtime，无需安装 .NET。
2. 下载上方 EXE，放到固定目录后双击运行。程序未签名，文件的 SHA-256 可在对应版本的发布页核对。
3. 左键拖动猫咪调整位置，右键点击猫咪或系统托盘图标打开菜单。升级时先从托盘退出旧版，再启动新版。如果启用了开机自启动，请在设置中检查启动路径。

> **隐私提醒**　默认会显示按键名称。输入密码或共享屏幕前，请在键鼠同步页关闭飘字，或开启隐私模式。隐私模式以随机符号替代键名，仍会显示操作节奏。

## 使用说明

- **双猫模式**默认由黑德文负责键盘、美短负责鼠标。可以分别换猫或交换分工。空闲约 25 到 28 秒后会趴睡。
- **Party Time** 根据系统播放的声音触发动作，视频和人声也可能触发。程序不会使用麦克风或保存音频。
- **窗口和动画**可在通用设置中开启全屏隐藏、减少动态效果或关闭双猫互动。开启完全穿透后可从托盘恢复。
- **设置保存**在 `%LOCALAPPDATA%\ClackClackPersonal`，窗口位置保存在其中的 `placement-v5.json`。个人版不会继承原版设置。

## 项目说明

本项目是基于 Clack Clack 0.2.44 安装包前端整理的个人修改版，原作及素材归原作者所有。桌面端使用 Rust 和 Tauri 2。前端来自格式化的编译产物，部分变量仍是短名。

在仓库根目录运行 `node build.cjs` 后，可直接打开生成的 `Clack-Clack.html` 预览。网页只响应页内输入，Party Time 使用 120 BPM 模拟节拍。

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

浏览器测试需要 Chrome 和 npm 开发依赖。运行 `npm install` 后执行 `npm test`，共 12 组。测试截图和睡眠 GIF 在 `artifacts/` 下。额外检查可用以下命令。换班性能测试以 60 Hz 为基准，覆盖单猫完整 10.58 秒动画、双猫换班、洗脸和伸懒腰。各场景绘制间隔中位数应低于 25 ms，P95 不超过 34 ms，最长不超过 67 ms。

```powershell
node tests/perf.cjs --duo Clack-Clack.html
node tests/transitions.cjs --check
node tests/soak.cjs 12
node tests/gaze-smoke.cjs artifacts/gaze.png
node tests/tail-smoke.cjs artifacts/tails.png
```

性能测试统计模拟输入到前端开始绘制的时间，不包括操作系统、WebView 通信和显示器延迟。

桌面测试使用独立的 ClackClackPersonalTestV7 配置，模拟启动项写入，报告在 artifacts/v7tests/。通信测试统计 JS → Rust → WebView2 的模拟事件往返耗时，无法代表真实键鼠端到端延迟。发布前再手动检查跨屏拖动、全屏隐藏、托盘、音频输出设备切换和游戏中键鼠跟随。

## 版本维护

版本号同步更新 native/Cargo.toml、native/tauri.conf.json 和 Cargo.lock。窗口位置存储在 placement-v5.json，前端偏好存储在 WebView7。

## 目录

- `src/`、`assets/`、`template.html` 和 `build.cjs` 生成离线页面。
- `native/` 是 V7 桌面端。src/main.rs 负责窗口、消息和托盘，input.rs 处理 Raw Input，audio.rs 处理 WASAPI，win.rs 管理全屏、位置与启动项，menu.rs 绘制原生菜单。prepare.cjs 嵌入离线前端及共享消息逻辑。
- `native/bridge.js` 和 `native/desktop.js` 连接 WebView2 与桌宠前端。图标在 `native/icons/`，执行 `node build-icon.cjs` 重新生成 ICO。
- `tests/` 存放浏览器测试、性能工具和启动项迁移测试。生成的页面、EXE、缓存与截图不纳入 Git。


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
