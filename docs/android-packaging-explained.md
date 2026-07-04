# JS 项目为什么能打包成 Android 应用

## 一句话结论

不是 JavaScript 这门语言“自己支持打包成 APK”，而是打包工具把你的 HTML/CSS/JS 和一个 Android 原生外壳一起打进 APK。手机安装后，原生外壳启动内置浏览器内核 WebView，再在 WebView 里运行你的页面。

对 OxyWords 来说，它本质上是一个可离线运行的网页应用：

- `index.html` 是入口页面。
- `styles.css` 负责界面样式。
- `app.js` 负责交互逻辑。
- `data/*.json` 是词表、词典详情、记忆数据等静态数据。
- `manifest.json` 告诉 HBuilderX / DCloud 怎么把这些资源包装成 Android App。

所以它不是“JS 直接变成 Java/Kotlin 原生应用”，而是“网页应用 + Android WebView 容器 = 可安装的 APK”。

## 本项目用的是什么路线

OxyWords 当前走的是 HBuilderX / DCloud 5+ App 打包路线。

仓库里的关键证据：

- `manifest.json` 里有 `plus` 配置，说明这是 HBuilderX 5+ App 的配置格式。
- `manifest.json` 的 `launch_path` 是 `index.html`，说明 App 启动后加载的是这个网页入口。
- `manifest.json` 的 `plus.distribute.android.packagename` 是 `com.oxywords.app`，这是 Android 包名。
- `unpackage/release/apk/H51F19CC2__20260703033620.apk` 已经是一次生成出来的 APK。
- `unpackage/cache/wgt/H51F19CC2/` 是打包时整理出的网页资源包缓存。

实际链路大致是：

```text
index.html + styles.css + app.js + data/*.json + assets/*
        |
        v
HBuilderX 读取 manifest.json
        |
        v
生成 5+ App 资源包 / WGT 缓存
        |
        v
DCloud 云打包或本地打包
        |
        v
Android 原生壳 + WebView + 你的前端资源
        |
        v
APK
```

## 手机上运行时发生了什么

用户点开 OxyWords App 后，Android 先启动一个原生 Activity。这个 Activity 里有 WebView，WebView 加载 `index.html`，然后浏览器内核继续加载 `styles.css`、`app.js` 和 `data/*.json`。

也就是说，`app.js` 在手机里依然是 JavaScript，只是它不是跑在桌面 Chrome 里，而是跑在 Android App 内置的 WebView 里。

这类应用通常叫：

- Hybrid App，混合应用。
- WebView App，网页壳应用。
- H5 App，国内工具链里常这么叫。

## 那它和普通网页有什么不同

普通网页需要你打开浏览器访问一个网址。打包成 APK 后：

- 用户从桌面图标打开，不需要先打开浏览器。
- 页面资源可以被放进 APK，很多内容可以离线加载。
- 可以设置 App 名称、图标、包名、版本号、权限。
- 可以通过 HBuilderX 的 `plus` 能力访问部分原生能力，比如本机存储。
- 可以上传应用市场或直接发 APK 安装。

但是它的界面和大部分逻辑仍然是 Web 技术，不会因为打包就自动变成真正的 Kotlin/Java 原生 UI。

## OxyWords 里的运行差异

本地浏览器预览时，建议运行：

```bash
node server.mjs
```

然后打开：

```text
http://127.0.0.1:5173/
```

这时 `server.mjs` 主要提供两个本地能力：

- `/api/progress`：把学习进度保存到 `data/progress.json`。
- `/api/audio`：代理在线发音音频。

打包成 Android App 后，`server.mjs` 不会跟着变成手机里的后台服务。APK 里主要装的是前端资源和原生壳。

所以 `app.js` 做了兼容：

- 在 HBuilderX App 环境里，优先用 `window.plus.storage` 保存学习进度。
- 在普通浏览器里，用 `localStorage` 或本地 Node 服务保存进度。
- 在线发音在 App 中会直接访问词典音频地址，因此手机需要联网。

这也是为什么 README 里写了：安卓包内的学习进度使用 App 本机存储保存，不依赖 `server.mjs`。

## `manifest.json` 的作用

`manifest.json` 可以理解成 App 的打包说明书。它不是业务代码，但它告诉打包器：

- App 叫什么：`name: "OxyWords"`。
- App 从哪里启动：`launch_path: "index.html"`。
- Android 包名是什么：`com.oxywords.app`。
- 版本号是什么：`version.name` 和 `version.code`。
- 需要哪些 Android 权限：比如网络权限。
- App 图标在哪里：`assets/icons/*.png`。
- HBuilderX 5+ 容器怎么配置：`plus` 字段。

没有这个文件，HBuilderX 就不知道该如何把你的网页项目当成 App 来打包。

## 发布前要明白的边界

这种打包方式很适合 OxyWords 这类学习工具，因为主要逻辑是页面、数据、筛选、记忆状态和音频播放。

它的优点：

- 开发速度快。
- 一套 HTML/CSS/JS 可以同时在浏览器和 App 容器中跑。
- 适合内容型、工具型、学习型应用。
- 不需要从零学 Android 原生开发。

它的限制：

- 性能和系统能力一般不如纯原生应用。
- 很复杂的后台任务、系统级服务、深度硬件能力需要额外原生插件。
- `server.mjs` 这种 Node 后台不会自动进入 APK。
- 应用市场上架仍然要处理签名证书、包名、版本号、隐私政策、权限说明等发布材料。

## 你可以怎么理解它

可以把 OxyWords 想成：

```text
你写的 JS 代码 = 应用的大脑和交互逻辑
HTML/CSS = 应用的界面骨架和外观
JSON 数据 = 应用自带的内容库
HBuilderX / DCloud = 打包工厂
Android WebView = 手机上运行网页代码的引擎
APK = 把以上东西封装后交给用户安装的盒子
```

所以问题的答案是：你一开始写的确实是 JS 代码，它之所以能发布成 Android 应用，是因为 HBuilderX 提供了 Android 原生壳和 WebView 运行环境，把你的网页项目封装成了可安装的 APK。

