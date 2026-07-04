# OxyWords

OxyWords 是一个面向考研英语的图形化背词网站原型。

## 启动

### 本地浏览器预览

在项目目录运行：

```bash
node server.mjs
```

然后打开：

```text
http://127.0.0.1:5173/
```

也可以直接双击 `start.bat`。不要再用 `python -m http.server` 启动；发音代理和应用记忆接口需要 Node 服务。

### HBuilderX 安卓打包

本项目已经补齐 HBuilderX 5+ App 打包配置，可直接用 HBuilderX 打开项目根目录 `F:\Project\OxyWords`。

1. 打开 HBuilderX，选择 `文件` → `打开目录`，打开本项目根目录。
2. 双击检查 `manifest.json`，安卓包名默认为 `com.oxywords.app`。
3. 在 `manifest.json` 的 `应用标识(AppID)` 后面点击 `重新获取`，让 HBuilderX 写入 DCloud 分配的真实 AppID；不要手写普通项目名。
4. 在 `App常用其它设置` 中确认已勾选 `x86` 类型 CPU。
5. 选择 `发行` → `原生App-云打包`。
6. 平台选择 `Android`，证书可先用 DCloud 测试证书，正式发布再换自己的证书。
7. 云打包完成后下载安装生成的 `.apk`。

安卓包内的学习进度使用 App 本机存储保存，不依赖 `server.mjs`；在线发音会直连词典音频地址，需要手机联网。

## 已有功能

- 按 NETEMVocabulary 考研词频表加载 5530 个词。
- 支持按单词、中文释义、分类、频率范围筛选。
- 支持背词卡片、认识/模糊/不认识标记。
- 支持测验模式，从英文单词选择中文释义。
- 支持词表模式，查看排名、词频、分类和学习状态。
- 学习进度保存在本地应用记忆文件 `data/progress.json`，可在侧栏学习统计中重置。
- 背词卡片可显示音标、词性、英英释义、中文释义、英文例句、例句中文翻译。
- 背词卡片可显示 AI 生成的词源拆解、背景讲解和记忆钩子。
- 每个单词保留在线查词入口。
- 音标旁提供浏览器朗读和真人/在线音频播放按钮。

## 数据

词表数据来自：

```text
https://github.com/exam-data/NETEMVocabulary
```

本地数据文件：

```text
data/netem-vocabulary.json
```

词典详情文件：

```text
data/word-details.json
```

AI 词源记忆文件：

```text
data/AI词源.json
```

当前不使用 Oxford API，也不使用 Oxford 全量数据。全量详情由开放数据合成：

- 英英释义、音标：ECDICT
- 中文释义、英/美音标补充、中英例句：english-vocabulary
- 考研词表与词频排序：NETEMVocabulary
- 缺失音标、释义、例句兜底：AI 生成学习辅助内容
- 词源拆解、背景故事、记忆钩子：AI 生成学习辅助内容

每个单词的详情格式：

```json
{
  "word": "passage",
  "source": "ECDICT + english-vocabulary",
  "partOfSpeech": ["noun"],
  "phonetics": [
    {
      "dialect": "BrE",
      "text": "/ˈpæsɪdʒ/",
      "audio": ""
    }
  ],
  "audio": [
    {
      "dialect": "BrE",
      "url": "https://..."
    }
  ],
  "definitions": [
    {
      "text": "a short section from a book, speech or piece of music"
    }
  ],
  "translations": ["文章、演讲或音乐中的一段。"],
  "examples": [
    {
      "text": "Read the passage carefully before you answer the questions.",
      "translation": "答题前请仔细阅读这段文章。"
    }
  ]
}
```

重新生成词表：

```bash
node scripts/build-data.mjs path/to/netem_full_list.json data/netem-vocabulary.json
```

重新生成全量词典详情：

```bash
node scripts/build-open-details.mjs data/netem-vocabulary.json path/to/ecdict.csv path/to/tb_vocabulary.json path/to/tb_voc_examples.json data/word-details.json
```

补齐缺失字段并生成 AI 词源记忆：

```bash
node scripts/generate-ai-learning-data.mjs data/word-details.json data/netem-vocabulary.json data/AI词源.json
```

当前覆盖情况：

```text
考研原始词表：5530 条
唯一单词详情：5528 个
音标覆盖：5530
英英释义覆盖：5530
中文释义覆盖：5530
例句覆盖：5530
AI 词源记忆：5530 条，按 NETEM 词表逐条生成
```

注意：AI 词源记忆用于帮助理解和背诵，不等同于权威词源辞典。页面中保留了提示，后续可以继续人工精修高频词。

## 启动本地服务

```powershell
node server.mjs
```

然后打开：

```text
http://127.0.0.1:5173/
```
