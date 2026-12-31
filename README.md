# [Rememorio Blog](https://rememorio.github.io/blog/)

从源码和实验看 Go 怎样处理 HTTP 请求，AI Agent 怎样调用工具、更新记忆、从故障中恢复。
[浏览和搜索全部中文文章](https://rememorio.github.io/blog/zh/?view=all#posts)

Trace HTTP requests through Go and follow AI agents as they run tools,
update memory, and recover from failures.
[Browse and search all articles in English](https://rememorio.github.io/blog/en/?view=all#posts)

| 中文系列目录 | Series indexes in English |
| --- | --- |
| [Skydive](https://rememorio.github.io/blog/skydive/zh/) · 重连后核对 PDF 导出结果 | [Skydive](https://rememorio.github.io/blog/skydive/en/) · Checking the PDF export after reconnecting |
| [模型内部](https://rememorio.github.io/blog/model-internals/zh/) · 从激活值寻找推理线索 | [Model Internals](https://rememorio.github.io/blog/model-internals/en/) · Clues to model reasoning in activations |
| [Go Runtime](https://rememorio.github.io/blog/go-runtime/zh/) · 请求取消与 goroutine 退出 | [Go Runtime](https://rememorio.github.io/blog/go-runtime/en/) · Request cancellation and goroutine exit |
| [AI 工程](https://rememorio.github.io/blog/ai-engineering/zh/) · 用测试结果验证 Agent 的修复 | [AI Engineering](https://rememorio.github.io/blog/ai-engineering/en/) · Verifying an agent’s fix with test results |
| [Agent 框架](https://rememorio.github.io/blog/agent-framework/zh/) · 工具调度与状态管理 | [Agent Framework](https://rememorio.github.io/blog/agent-framework/en/) · Tool scheduling and state management |
| [Pi Agent](https://rememorio.github.io/blog/pi-agent/zh/) · 筛选发给模型的测试日志 | [Pi Agent](https://rememorio.github.io/blog/pi-agent/en/) · Filtering test logs for the model |
| [Claude Code](https://rememorio.github.io/blog/claude-code/zh/) · 重启后的会话恢复 | [Claude Code](https://rememorio.github.io/blog/claude-code/en/) · Restoring a session after a restart |
| [Codex](https://rememorio.github.io/blog/codex/zh/) · 命令获批后的沙箱写入限制 | [Codex](https://rememorio.github.io/blog/codex/en/) · Sandbox restrictions on file writes after command approval |
| [OpenClaw](https://rememorio.github.io/blog/openclaw/zh/) · 新消息的会话路由 | [OpenClaw](https://rememorio.github.io/blog/openclaw/en/) · Routing incoming messages to sessions |
| [DeepSeek Harness](https://rememorio.github.io/blog/deepseek-harness/zh/) · 崩溃恢复与重复写入风险 | [DeepSeek Harness](https://rememorio.github.io/blog/deepseek-harness/en/) · Crash recovery and the risk of duplicate writes |
| [Hermes Agent](https://rememorio.github.io/blog/hermes-agent/zh/) · 把修复经验写成技能 | [Hermes Agent](https://rememorio.github.io/blog/hermes-agent/en/) · Turning a bug fix into a reusable skill |
| [AI 视频生产](https://rememorio.github.io/blog/ai-video-production/zh/) · 进程退出后的任务恢复 | [AI Video Production](https://rememorio.github.io/blog/ai-video-production/en/) · Resuming a job after a process exits |
| [Agent 记忆](https://rememorio.github.io/blog/agent-memory/zh/) · 事实变化后的长期记忆更新 | [Agent Memory](https://rememorio.github.io/blog/agent-memory/en/) · Updating long-term memory as facts change |
| [Agent 自进化](https://rememorio.github.io/blog/self-evolution/zh/) · 用 SkillOpt 比较技能版本 | [Agent Self-Evolution](https://rememorio.github.io/blog/self-evolution/en/) · Comparing skill revisions with SkillOpt |

**Botmux** · [Codex 输入框里卡住的那条 1012 字节消息](https://rememorio.github.io/blog/botmux/zh/) · [The 1,012-Byte Message Stuck in the Codex Input Box](https://rememorio.github.io/blog/botmux/en/)

**Jev** · [用 Jev 返回的两个概率裁剪工具调用记录](https://rememorio.github.io/blog/jev-compaction/zh/) · [Pruning Tool History with Two Probabilities from Jev](https://rememorio.github.io/blog/jev-compaction/en/)

Claude Code 源码快照 · [Rememorio/claude-code, March 31, 2026](https://github.com/Rememorio/claude-code/tree/5a774a2b62d7949c1d94e0b726281554d7893cfd).

## Go 实验 · Go experiments

- [fetchd](./go-runtime/examples/fetchd/) · [并发抓取前先校验整批 URL](https://rememorio.github.io/blog/go-runtime/zh/overview/) ·
  [Validating the entire URL batch before concurrent fetches](https://rememorio.github.io/blog/go-runtime/en/overview/)
- [versionlab](./go-runtime/examples/versionlab/) · [`range` 循环中的 `:=`、`=` 与闭包捕获](https://rememorio.github.io/blog/go-runtime/zh/version-evolution/#loops) ·
  [Closure capture with `:=` and `=` in a `range` loop](https://rememorio.github.io/blog/go-runtime/en/version-evolution/#loops)

## Preview locally

For a quick preview of the source HTML and original PNGs, run this command
from the repository root and open [the local site](http://127.0.0.1:4173/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

To preview the published site, use Node.js 24 and stage new source files
so Git lists them. The build reads working copies of tracked files.

```sh
npm ci --ignore-scripts
npm run build
npm test
python3 -m http.server 4174 --directory dist --bind 127.0.0.1
```

Open [the Pages preview](http://127.0.0.1:4174/blog/). Keep PNG originals
and their HTML references in Git. The build writes full-size WebP images,
720px card thumbnails and a small favicon to `dist/blog/`. Existing PNG
links serve previews up to 1200px wide. The original character reference
remains available at `Eyjafjalla.png`.

The [Pages workflow](.github/workflows/pages.yml) builds and tests each
push to `main` before deploying. It reuses encoded images by source content
and encoding settings. The build warns at 750 MB and stops at 900 MB.

## Edit an article

Follow the existing series layout. For example, the Codex tools chapter
lives in [codex/zh/tools/index.html](./codex/zh/tools/index.html) and
[codex/en/tools/index.html](./codex/en/tools/index.html). Preview the Chinese edition at
[/codex/zh/tools/](http://127.0.0.1:4173/codex/zh/tools/).

When you rename a chapter or change its scope, search for the old title
and the chapter path in both languages. Check the page metadata, navigation
tabs, previous and next links, and both article cards.

- The home page card appears in search results ([中文](./zh/index.html) · [English](./en/index.html)).
- The series card puts the chapter in reading order ([中文](./codex/zh/index.html) · [English](./codex/en/index.html)).

Preview both editions on desktop and mobile. Test the language switch
and chapter links. Update this README only when a link or description
here changes.

The [writing guide](./.codex/skills/article/SKILL.md)
covers sources, metadata, and navigation. The [figure guide](./.codex/skills/image/SKILL.md)
covers diagrams and localized labels.

## Credits and license

[WineChord/books](https://github.com/WineChord/books) inspired the layout
and approach to reading source code. This repository uses the [MIT License](./LICENSE).
