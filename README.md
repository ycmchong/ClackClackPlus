# Clack Clack 0.2.44 浏览器预览

双击 Clack-Clack.html，用 Chrome 或 Edge 打开。网页可单独复制，无需服务器。只接收页面内的键鼠输入。Party Time 使用模拟的 120 BPM 节拍，无背景音乐，不读取系统音频。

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
4. 在 preview 目录运行 `node build.cjs`，刷新或重新打开 Clack-Clack.html。构建只用 Node.js 内置模块。
5. 在下拉框和设置页确认新名称。关闭换班动画可快速预览，重新开启后查看进场、对峙、退场、落座约 10.6 秒的完整过程。再测试键鼠、摸头和 Party Time。

## 绘制路径

| 文件 | 作用 |
| --- | --- |
| src/breeds.js | 名称、绿幕眼色、外观参数及品种列表 |
| src/index.js | SceneRenderer.draw 合成阴影、猫身、操作台、前爪、胸口和头部，处理页面事件 |
| src/cat.js | drawTail、drawBody、drawPaw、drawChest、drawHead 等部件，部分由换班复用 |
| src/patterns.js | 品种专属纹理、渐变、轮廓和布偶毛领 |
| src/motion.js | PoseController、DjController、DeskTransition 和键鼠、打碟台绘制 |
| src/handover.js | handoverTimes、handoverFrame、drawWalkingCat 与落座过渡 |
| src/event.js、src/settings-panel.js | 多语言、品种选择、改名、浏览器输入和自动换班 |
| template.html、build.cjs | 离线页面、模拟节拍和资源打包 |

original/ 原样保存从用户提供的安装包提取的 15 个文件。构建只从这里读取音效。src/ 基于编译产物格式化并整理，仍保留部分压缩变量名，无原始工程或源码映射。仅供本地个人预览，原作及素材归原作者所有。
可选回归检查：在装有 Playwright 和 Chrome 的环境中，构建后执行 `node smoke.cjs`。脚本依次选择各品种，核对设置菜单顺序，驱动换班、键鼠、摸头和打碟，检查页面异常和动画帧变化。

## Windows 个人版

V6.7.3 睡觉时尾根藏在后腰后，尾巴从身体外侧绕回，尾尖与前爪分开。三花、虎斑等沿用坐姿尾纹，布偶保留蓬松的渐变尾巴。构建页面后运行 `node tail-smoke.cjs` 检查各品种睡姿、三花尾纹和尾尖轮廓，可追加 PNG 路径保存对照图。

V6.7.2 调整鼠标跟随时的抬头和转头幅度，限制瞳孔斜向位移，减轻看向左上、右上时的大小眼和脸部倾斜。`node build.cjs` 后运行 `node gaze-smoke.cjs` 检查镜像双猫和单猫的跟随效果；可追加 PNG 路径保存右上视画面。需要 Chrome 和 Playwright。

V6.7.1 睡着后背部和头部随呼吸轻轻起伏，大小 z 字交替上浮淡出。睡眠时沿用原有绘制循环，每秒约 10 帧，减少动态效果时保持静态。

V6.7.0 包含性能优化、双猫互动和 Party Time 节拍效果。双猫办公模式可在「设置 → 通用 → 双猫互动」关闭互动。空闲约 4 秒时可能对视，随后随机蹭头、舔毛、击掌、甩尾或伸爪轻碰。忙碌时另一只猫偶尔会偷看。长时间空闲会先后打哈欠，有机会靠在一起睡。开始操作会优先响应键鼠。减少动态效果、暂停和单猫模式不触发双猫互动。

Party Time 的鼠标猫耳机灯随播放强度和节拍变化，两只猫一起点头，交替摇摆，强低音时额外抬爪。桌面版使用系统播放信号，静音后动作淡出，浏览器预览使用模拟节拍。

运行 node compare-original.cjs original Clack-Clack.html 对比原版和新版单猫前端，node social-smoke.cjs 检查双猫动作与开关，node soak.cjs 12 循环切换场景并记录回收后的 JS 堆、节点和监听器数量。依赖本机 Chrome 和 Playwright。

待机时降低重绘频率，键盘按相同高亮状态复用，静止鼠标按实际分辨率缓存。按键和鼠标点击优先更新，调整睡醒时的姿态过渡。德文更新了耳形、卷毛和眼睛，美短腿纹沿肢体弯曲。用 node perf-smoke.cjs 旧版.html Clack-Clack.html 分场景比较 Chromium 主线程耗时、帧率、回收后 JS 堆和输入到开始绘制的时间。该测试使用 Playwright 和 Chrome，不包括系统输入和显示器延时。

双击 `dist/` 中的个人版 EXE；使用 `-StageOnly` 构建时，新版位于 `desktop/bin/publish/ClackClack-Personal-v6.7.3.exe`。建议先从托盘菜单退出旧版，保留原安装便于切回。个人版使用单独的数据目录 %LOCALAPPDATA%\ClackClackPersonal，不继承原软件设置，也不走原版自动更新。运行环境为 Windows 10 2004 以上或 Windows 11 x64、.NET 8 Desktop Runtime x64 和 WebView2 Runtime。

左键拖动，右键或通过托盘菜单换猫、切换 Party Time、置顶、打开设置或退出。桌面版按设备类型区分输入。鼠标按键、移动和滚轮驱动鼠标动作。V6.7.1 默认启用按键飘字。桌宠显示时，其他应用内按下的键名也可能在屏幕上短暂可见，输入密码或共享屏幕前请在托盘开启隐私模式。隐私模式下键盘和鼠标点击飘出随机双符号，不显示实际键名与键位。输入节奏仍然可见。程序不将按键写入文件。可在设置的键鼠同步页关闭飘字。完全穿透后从托盘菜单恢复。桌宠使用相对窗口的指针坐标。桌面版仅在 Party Time 开启且未暂停时通过 WASAPI 分析默认播放设备，不使用麦克风，不保存音频。连续声音可触发表演，包括视频或人声。无声约 0.34 秒后开始回落到待机。浏览器预览仍用模拟节拍。为规避本机输入法退出时的异常，桌宠界面禁用了输入法，改中文名时可粘贴文字。

V6.7.1 默认单猫。右键或托盘的「桌宠模式」可在单猫和双猫之间切换。双猫默认由黑色德文负责键盘、美短银虎斑负责鼠标。通过「键盘猫」「鼠标猫」分别选择 13 个品种，或点「交换分工」。单猫品种和双猫组合分别记忆。程序和系统托盘使用黑德文图标。双猫办公模式下可单独换班，移动鼠标不会打断鼠标猫的换班动画，自动换班仅轮换键盘猫。Party Time 中键盘猫打碟，鼠标猫自动戴上耳机，随音乐点头、摇摆和挥爪。交换分工后耳机跟着鼠标猫，切回办公模式会摘掉。双猫共用窗口，高于 100% 的尺寸会适当缩放，避免数字键盘或打碟台超出窗口。

双猫同时空闲约 4 秒后会对视、轮流眨眼，约 8 秒后碰爪。单猫和双猫均会歪头、抖耳朵、甩尾巴、舔爪洗脸、伸懒腰、打哈欠和趴睡。两只猫分别按键盘和鼠标活动计时，持续空闲约 25 至 28 秒后睡着。对应设备重新有输入时即可唤醒。开启「减少动态效果」会跳过新增的待机互动。用 `node handover-smoke.cjs` 检查单猫和双猫换班各阶段头部与躯干的像素连通性。用 `node life-smoke.cjs` 验证动作和唤醒过程。`node expression-smoke.cjs` 会生成 13 个品种的睁眼、哈欠、睡眠和耳机对照图。闭眼颜色由 `src/breeds.js` 中各品种的 `coat.lid` 单独配置。

在「设置 → 通用」提供全屏自动隐藏。首次默认关闭，开启后空列表适用于所有应用。可从正在运行的窗口中选择应用或浏览 EXE，按完整路径匹配。每隔 400 毫秒检查前台窗口的客户区是否覆盖桌宠所在屏幕。退出全屏后恢复，手动隐藏的桌宠保持隐藏。无边框铺满屏幕的应用也会触发。

「设置 → 隐私与权限 → 开机自启」可登记当前用户的 Windows 登录启动项 ClackClackPersonal，默认不登记。移动文件或更换版本后请在新位置重新开启。删除程序前可在此关闭。测试模式仅模拟自启动开关，不改动 Windows 启动项。

V6.7.1 与之前的个人版共用配置和单实例锁，测试前先退出其他版本。已有设置继续生效。拖动结束、重置位置或正常退出后，桌宠位置保存在 %LOCALAPPDATA%\ClackClackPersonal\placement-v5.json。启动时按显示器工作区恢复位置，找不到原显示器时回到主屏右下角。托盘菜单可重置位置。隐藏桌宠或打开设置时停止宠物动画和音乐分析，恢复显示后重新启用。

可以用 `node perf.cjs Clack-Clack.html` 在本机 Chrome 中模拟输入。该测试使用 Playwright，统计前端收到模拟事件到对应飘字开始绘制的时间，不包含系统输入、WebView 通信和最终显示延迟。桌面版的 --test-save 和 --test-restore 可依次验证设置与窗口位置，--test 检查菜单、动画和音乐分析。这些测试使用独立数据目录。

在 preview 目录执行 .\publish.ps1 重新构建。需要 Node.js、.NET 8 SDK 和首次还原 NuGet 依赖的网络连接。发布前先退出个人版。发布脚本核对新版 EXE 后清理本工程旧版个人 EXE。可先执行 `.\publish.ps1 -StageOnly`，将新版本写到 desktop/bin/publish 进行隔离测试，通过后执行 `.\publish.ps1 -Promote` 正式发布。用 `node duo-smoke.cjs` 检查双猫组合和输入分工，用 `node perf.cjs --duo Clack-Clack.html` 测量双猫模式。生成的 EXE 未签名，仅供个人本地使用。


