# [Rememorio Blog](https://rememorio.github.io/blog/)

从源码和实验看 Go 怎样处理 HTTP 请求，AI Agent 怎样调用工具、更新记忆、从故障中恢复。
[浏览和搜索全部中文文章](https://rememorio.github.io/blog/zh/?view=all#posts)

Trace HTTP requests through Go and follow AI agents as they run tools,
update memory, and recover from failures.
[Browse and search all articles in English](https://rememorio.github.io/blog/en/?view=all#posts)

| 中文系列目录 | Series indexes in English |
| --- | --- |
| [Skydive](https://rememorio.github.io/blog/skydive/zh/) · 断线后该再点一次“导出”吗？ | [Skydive](https://rememorio.github.io/blog/skydive/en/) · Should you retry an export after a disconnect? |
| [模型内部](https://rememorio.github.io/blog/model-internals/zh/) · 激活值能揭示哪些推理过程？ | [Model Internals](https://rememorio.github.io/blog/model-internals/en/) · What can activations reveal about reasoning? |
| [Go Runtime](https://rememorio.github.io/blog/go-runtime/zh/) · 请求取消后，goroutine 何时退出？ | [Go Runtime](https://rememorio.github.io/blog/go-runtime/en/) · When do goroutines exit after cancellation? |
| [AI 工程](https://rememorio.github.io/blog/ai-engineering/zh/) · 怎样验证 Agent 修好了测试？ | [AI Engineering](https://rememorio.github.io/blog/ai-engineering/en/) · How do you verify an agent’s fix for a failing test? |
| [Agent 框架](https://rememorio.github.io/blog/agent-framework/zh/) · 谁调度工具，谁保存状态？ | [Agent Framework](https://rememorio.github.io/blog/agent-framework/en/) · Who schedules tools and saves state? |
| [Pi Agent](https://rememorio.github.io/blog/pi-agent/zh/) · 模型能看到测试日志的哪些部分？ | [Pi Agent](https://rememorio.github.io/blog/pi-agent/en/) · How much of a test log reaches the model? |
| [Claude Code](https://rememorio.github.io/blog/claude-code/zh/) · 重启后从哪一步继续？ | [Claude Code](https://rememorio.github.io/blog/claude-code/en/) · Where does a session resume after a restart? |
| [Codex](https://rememorio.github.io/blog/codex/zh/) · 已批准的命令为什么仍然写不了文件？ | [Codex](https://rememorio.github.io/blog/codex/en/) · Why can the sandbox block an approved command? |
| [OpenClaw](https://rememorio.github.io/blog/openclaw/zh/) · 新消息如何找到对应的会话？ | [OpenClaw](https://rememorio.github.io/blog/openclaw/en/) · How does a message reach the right session? |
| [DeepSeek Harness](https://rememorio.github.io/blog/deepseek-harness/zh/) · 崩溃后重试会写两次吗？ | [DeepSeek Harness](https://rememorio.github.io/blog/deepseek-harness/en/) · Can a retry after a crash duplicate a write? |
| [Hermes Agent](https://rememorio.github.io/blog/hermes-agent/zh/) · 如何把修复经验写成技能？ | [Hermes Agent](https://rememorio.github.io/blog/hermes-agent/en/) · How does a bug fix become a skill? |
| [AI 视频生产](https://rememorio.github.io/blog/ai-video-production/zh/) · 进程退出后，任务如何继续？ | [AI Video Production](https://rememorio.github.io/blog/ai-video-production/en/) · How can a job survive a process failure? |
| [Agent 记忆](https://rememorio.github.io/blog/agent-memory/zh/) · 事实变了，如何更新长期记忆？ | [Agent Memory](https://rememorio.github.io/blog/agent-memory/en/) · How do you update memory when facts change? |
| [Agent 自进化](https://rememorio.github.io/blog/self-evolution/zh/) · SkillOpt 如何给新版技能打分？ | [Agent Self-Evolution](https://rememorio.github.io/blog/self-evolution/en/) · How does SkillOpt score a revised skill? |

**Botmux** · [为什么 1012 字节的消息会卡在 Codex 输入框？](https://rememorio.github.io/blog/botmux/zh/) · [Why Did a 1,012-Byte Message Get Stuck in Codex?](https://rememorio.github.io/blog/botmux/en/)

**Jev** · [上下文压缩时，哪些内容值得保留？](https://rememorio.github.io/blog/jev-compaction/zh/) · [What should survive context compaction?](https://rememorio.github.io/blog/jev-compaction/en/)

Claude Code 源码快照 · [Rememorio/claude-code, March 31, 2026](https://github.com/Rememorio/claude-code/tree/5a774a2b62d7949c1d94e0b726281554d7893cfd).

## Go 实验 · Go experiments

- [fetchd](./go-runtime/examples/fetchd/) · [一个 URL 写错了，其他请求还会发出吗？](https://rememorio.github.io/blog/go-runtime/zh/overview/) ·
  [Will the server fetch any URLs if one is invalid?](https://rememorio.github.io/blog/go-runtime/en/overview/)
- [versionlab](./go-runtime/examples/versionlab/) · [`range` 用 `:=` 和 `=` 时，闭包读到的值有什么区别？](https://rememorio.github.io/blog/go-runtime/zh/version-evolution/#loops) ·
  [How do `:=` and `=` affect closures in a `range` loop?](https://rememorio.github.io/blog/go-runtime/en/version-evolution/#loops)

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
