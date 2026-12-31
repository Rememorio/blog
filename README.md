# Rememorio Blog

Source for [rememorio.github.io/blog](https://rememorio.github.io/blog/), a
static technical essay site about Go runtime internals, AI coding agents,
runtime design, context management, tool execution, permissions, long-term
memory, and prompt-cache behavior.

The repository is intentionally plain: hand-authored HTML, shared CSS, local
PNG figures, and a small set of writing rules. There is no application
framework, bundler, package manager, or build pipeline between the source files
and GitHub Pages.

## Published Site

| Area | Description | Entry points |
| --- | --- | --- |
| Blog home | Language gateway and bilingual home pages. | [Gateway](https://rememorio.github.io/blog/) / [中文](https://rememorio.github.io/blog/zh/) / [English](https://rememorio.github.io/blog/en/) |
| Skydive and Real-Time Agents | A bilingual four-part series following one slide edit through user takeover, response latency, recovery after a disconnect, and two-stage safety checks illustrated by a suspicious email request. | [Gateway](https://rememorio.github.io/blog/skydive/) / [中文](https://rememorio.github.io/blog/skydive/zh/) / [English](https://rememorio.github.io/blog/skydive/en/) |
| Go from Request to Production | Bilingual source-reading series that follows one HTTP request through Go language semantics, `net/http`, the runtime, the kernel, and production diagnostics. An HTTP/2 lab compares connection limits in Go 1.27.5 and 1.28rc1. | [Gateway](https://rememorio.github.io/blog/go-runtime/) / [中文](https://rememorio.github.io/blog/go-runtime/zh/) / [English](https://rememorio.github.io/blog/go-runtime/en/) |
| AI Engineering | Nine-part bilingual engineering route: Codex, Symphony, and Evals foundations; always-on personal agents uniting Anthropic’s five primitives with Muse/Dots documentation and nanoMuse/OpenDots (now in OpenBot) source; then bounded judgments, confidence, handoffs, and validation through Jev and TypeSafe’s public SDK. | [Gateway](https://rememorio.github.io/blog/ai-engineering/) / [中文](https://rememorio.github.io/blog/ai-engineering/zh/) / [English](https://rememorio.github.io/blog/ai-engineering/en/) |
| Jev and Context Compaction | Standalone bilingual article explaining Noul, Choice, Score, confidence, and the judging input, thresholds, reconstruction, and evaluation of fast-jev-compaction. | [Gateway](https://rememorio.github.io/blog/jev-compaction/) / [中文](https://rememorio.github.io/blog/jev-compaction/zh/) / [English](https://rememorio.github.io/blog/jev-compaction/en/) |
| Model Internals | Bilingual five-part series connecting activations, J-space, silent and latent reasoning, persona representations, activation steering, reflection training, and alignment auditing to agent action, memory, and self-evolution. | [Gateway](https://rememorio.github.io/blog/model-internals/) / [中文目录](https://rememorio.github.io/blog/model-internals/zh/) / [English index](https://rememorio.github.io/blog/model-internals/en/) / [Overview 中文](https://rememorio.github.io/blog/model-internals/overview/zh/) / [Overview English](https://rememorio.github.io/blog/model-internals/overview/en/) / [J-space](https://rememorio.github.io/blog/model-internals/j-space/) / [Reasoning Observability](https://rememorio.github.io/blog/model-internals/reasoning-observability/) / [Persona and Self-Model](https://rememorio.github.io/blog/model-internals/persona-self-model/) / [Steering and Alignment](https://rememorio.github.io/blog/model-internals/steering-alignment/) |
| Agent Framework Source Notes | Bilingual twelve-part source-reading series comparing runtime responsibilities across AgentScope, local and cloud worksites, MCP/A2A/AG-UI/ACP, ADK, Agno, archived AutoGen and current MAF, CrewAI, Eino, and tRPC-Agent-Go context, Memory, and Evolution. The overview retains Pi as a design comparison and links its independent series. | [Gateway](https://rememorio.github.io/blog/agent-framework/) / [中文](https://rememorio.github.io/blog/agent-framework/zh/) / [English](https://rememorio.github.io/blog/agent-framework/en/) |
| Pi Agent Source Notes | Bilingual three-part source-reading route through [earendil-works/pi](https://github.com/earendil-works/pi): an extensible coding harness, sessions and context reconstruction, and tool discovery and data processing with Codemode and MCP. The same code change and test run connects all three chapters. | [Gateway](https://rememorio.github.io/blog/pi-agent/) / [中文](https://rememorio.github.io/blog/pi-agent/zh/) / [English](https://rememorio.github.io/blog/pi-agent/en/) |
| Claude Code Source Notes | Bilingual ten-part source-reading series on the March 31, 2026 [Claude Code mirror snapshot](https://github.com/Rememorio/claude-code/tree/5a774a2b62d7949c1d94e0b726281554d7893cfd), tracing runtime flow, memory, context relief, tools, permissions, extensions, subagents, hooks, resume, and prompt caching alongside official product docs. | [Gateway](https://rememorio.github.io/blog/claude-code/) / [中文](https://rememorio.github.io/blog/claude-code/zh/) / [English](https://rememorio.github.io/blog/claude-code/en/) |
| Codex Source Notes | Bilingual source-reading series on [openai/codex](https://github.com/openai/codex), from one governed turn to context, tools, memory, and Windows sandboxing. | [Gateway](https://rememorio.github.io/blog/codex/) / [中文](https://rememorio.github.io/blog/codex/zh/) / [English](https://rememorio.github.io/blog/codex/en/) |
| OpenClaw Source Notes | Bilingual eight-part source-reading route through [openclaw/openclaw](https://github.com/openclaw/openclaw), from one inbound message to Gateway control, session ownership, context, capabilities, security, multi-agent work, and restart recovery. | [Gateway](https://rememorio.github.io/blog/openclaw/) / [中文](https://rememorio.github.io/blog/openclaw/zh/) / [English](https://rememorio.github.io/blog/openclaw/en/) |
| DeepSeek Harness Source Notes | Bilingual seven-part source-reading route through [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness), from profile composition and one complete turn to Session v4, effect recovery, compaction budgets, unified child activations, and compatible persistent plugins. | [Gateway](https://rememorio.github.io/blog/deepseek-harness/) / [中文](https://rememorio.github.io/blog/deepseek-harness/zh/) / [English](https://rememorio.github.io/blog/deepseek-harness/en/) |
| Hermes Agent Source Notes | Bilingual seven-part route through [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) and [NousResearch/hermes-agent-self-evolution](https://github.com/NousResearch/hermes-agent-self-evolution): one runtime turn, instruction and state ownership, runtime and explicit learning, evaluation data, offline Skill optimization with DSPy and GEPA, paired evaluations before local adoption, and project verification with opt-in evidence recording and bounded delivery reminders. | [Series](https://rememorio.github.io/blog/hermes-agent/) / [中文目录](https://rememorio.github.io/blog/hermes-agent/zh/) / [English index](https://rememorio.github.io/blog/hermes-agent/en/) / [Part I 中文](https://rememorio.github.io/blog/hermes-agent/zh/task-runtime/) / [Part I English](https://rememorio.github.io/blog/hermes-agent/en/task-runtime/) / [Evaluation 中文](https://rememorio.github.io/blog/hermes-agent/zh/evaluation-dataset/) / [Evaluation English](https://rememorio.github.io/blog/hermes-agent/en/evaluation-dataset/) / [Self-Evolution 中文](https://rememorio.github.io/blog/hermes-agent/zh/self-evolution/) / [Self-Evolution English](https://rememorio.github.io/blog/hermes-agent/en/self-evolution/) / [Verification 中文](https://rememorio.github.io/blog/hermes-agent/zh/verification-adoption/) / [Verification English](https://rememorio.github.io/blog/hermes-agent/en/verification-adoption/) |
| AI Video Production Systems | Bilingual source-reading series comparing durable execution in [temporalio/temporal](https://github.com/temporalio/temporal) with the file-backed, agent-guided production workflow in [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage). | [Series](https://rememorio.github.io/blog/ai-video-production/) / [中文目录](https://rememorio.github.io/blog/ai-video-production/zh/) / [English index](https://rememorio.github.io/blog/ai-video-production/en/) / [Route 中文](https://rememorio.github.io/blog/ai-video-production/zh/overview/) / [Route English](https://rememorio.github.io/blog/ai-video-production/en/overview/) / [Temporal 中文](https://rememorio.github.io/blog/ai-video-production/zh/temporal/) / [Temporal English](https://rememorio.github.io/blog/ai-video-production/en/temporal/) / [OpenMontage 中文](https://rememorio.github.io/blog/ai-video-production/zh/openmontage/) / [OpenMontage English](https://rememorio.github.io/blog/ai-video-production/en/openmontage/) |
| Agent Self-Evolution | Bilingual series comparing how SkillOpt-Lite and Microsoft SkillOpt score the same spreadsheet fix using pass rates and the number of turns. Related projects include SkillOpt, GEPA, TextGrad, and EvoAgentX. | [Gateway](https://rememorio.github.io/blog/self-evolution/) / [中文目录](https://rememorio.github.io/blog/self-evolution/zh/) / [English index](https://rememorio.github.io/blog/self-evolution/en/) / [Part 1 中文](https://rememorio.github.io/blog/skillopt-lite/zh/) / [Part 1 English](https://rememorio.github.io/blog/skillopt-lite/en/) |
| Agent Memory | Bilingual route map and source notes for memory systems including [mem0ai/mem0](https://github.com/mem0ai/mem0), [letta-ai/letta](https://github.com/letta-ai/letta), [getzep/graphiti](https://github.com/getzep/graphiti), [langchain-ai/langmem](https://github.com/langchain-ai/langmem), [TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory), [volcengine/OpenViking](https://github.com/volcengine/OpenViking), [topoteretes/cognee](https://github.com/topoteretes/cognee), and [supermemoryai/supermemory](https://github.com/supermemoryai/supermemory). | [Gateway](https://rememorio.github.io/blog/agent-memory/) / [中文目录](https://rememorio.github.io/blog/agent-memory/zh/) / [English index](https://rememorio.github.io/blog/agent-memory/en/) / [Route 中文](https://rememorio.github.io/blog/agent-memory/overview/zh/) / [Route English](https://rememorio.github.io/blog/agent-memory/overview/en/) / [Mem0 Gateway](https://rememorio.github.io/blog/agent-memory/mem0-memory/) / [Mem0 中文](https://rememorio.github.io/blog/agent-memory/mem0-memory/zh/) / [Mem0 English](https://rememorio.github.io/blog/agent-memory/mem0-memory/en/) / [Letta 中文](https://rememorio.github.io/blog/agent-memory/letta/zh/) / [Letta English](https://rememorio.github.io/blog/agent-memory/letta/en/) / [Graphiti 中文](https://rememorio.github.io/blog/agent-memory/graphiti/zh/) / [Graphiti English](https://rememorio.github.io/blog/agent-memory/graphiti/en/) / [LangMem 中文](https://rememorio.github.io/blog/agent-memory/langmem/zh/) / [LangMem English](https://rememorio.github.io/blog/agent-memory/langmem/en/) / [TencentDB 中文](https://rememorio.github.io/blog/agent-memory/tencentdb-agent-memory/zh/) / [TencentDB English](https://rememorio.github.io/blog/agent-memory/tencentdb-agent-memory/en/) / [OpenViking Gateway](https://rememorio.github.io/blog/agent-memory/openviking/) / [OpenViking 中文](https://rememorio.github.io/blog/agent-memory/openviking/zh/) / [OpenViking English](https://rememorio.github.io/blog/agent-memory/openviking/en/) / [Cognee/Supermemory 中文](https://rememorio.github.io/blog/agent-memory/cognee-supermemory/zh/) / [Cognee/Supermemory English](https://rememorio.github.io/blog/agent-memory/cognee-supermemory/en/) |

Use the public site indexes as the canonical article catalog. The README should
stay stable as new essays are added.

## Repository Layout

```text
.
├── index.html                  # Site language gateway
├── zh/                         # Chinese blog home
├── en/                         # English blog home
├── skydive/                    # Skydive and Real-Time Agents series
│   ├── index.html              # Series language gateway
│   ├── assets/                 # Shared language-neutral figures
│   ├── zh/                     # Chinese index and articles
│   └── en/                     # English index and articles
├── go-runtime/                 # Go from Request to Production series
│   ├── index.html              # Series language gateway
│   ├── examples/fetchd/        # Continuous standard-library example
│   ├── zh/                     # Chinese articles and figures
│   └── en/                     # English articles and figures
├── ai-engineering/             # AI Engineering systems series
│   ├── index.html              # Series language gateway
│   ├── assets/                 # Shared language-neutral figures and styles
│   ├── zh/                     # Chinese articles
│   └── en/                     # English articles
├── jev-compaction/             # Standalone bilingual Jev article and localized figures
├── model-internals/            # Model internals and agent action series
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese overview and figures
│   ├── en/                     # English overview and figures
│   ├── j-space/                # Jacobian lens and workspace-like reasoning
│   ├── reasoning-observability/ # CoT, NLA, SAE, and latent reasoning
│   ├── persona-self-model/     # Persona vectors, Assistant axis, introspection
│   └── steering-alignment/     # Steering, reflection training, and auditing
├── agent-framework/            # Agent framework source-reading series
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese articles and figures
│   └── en/                     # English articles and figures
├── pi-agent/                   # Pi Agent source-reading series
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese route, chapters, and figures
│   └── en/                     # English route, chapters, and figures
├── claude-code/                # Claude Code series
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese articles and figures
│   └── en/                     # English articles and figures
├── codex/                      # Codex series
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese articles and figures
│   └── en/                     # English articles and figures
├── openclaw/                   # OpenClaw source-reading series
│   ├── index.html              # Series language gateway
│   ├── assets/                 # Shared language-neutral mechanism figures
│   ├── zh/                     # Chinese route and articles
│   └── en/                     # English route and articles
├── deepseek-harness/           # DeepSeek Harness source-reading series
│   ├── index.html              # Series language gateway
│   ├── assets/                 # Shared identifier-only mechanism figures
│   ├── zh/                     # Chinese route and articles
│   └── en/                     # English route and articles
├── hermes-agent/               # Hermes Agent source-reading series
│   ├── index.html              # Series gateway and route map
│   ├── zh/                     # Seven Chinese chapters and localized figures
│   ├── en/                     # Seven English chapters and localized figures
│   └── styles.css
├── ai-video-production/        # AI video production systems series
│   ├── index.html              # Series language gateway
│   ├── assets/                 # Neutral gateway visual
│   ├── zh/                     # Chinese route map, chapters, and localized figures
│   └── en/                     # English route map, chapters, and localized figures
├── agent-memory/               # Agent memory series map
│   ├── index.html              # Series language gateway
│   ├── zh/
│   ├── en/
│   ├── mem0-memory/            # Mem0 chapter used by the Agent Memory series
│   ├── letta/                  # Letta stateful agent memory chapter
│   ├── graphiti/               # Graphiti temporal context graph chapter
│   ├── langmem/                # LangMem and LangGraph workflow memory chapter
│   ├── tencentdb-agent-memory/ # TencentDB context offload and L0-L3 memory chapter
│   ├── openviking/             # OpenViking unified context-tree chapter
│   └── cognee-supermemory/     # Cognee and Supermemory platform memory chapter
├── self-evolution/             # Agent self-evolution series directory and project reading
│   ├── index.html              # Series language gateway
│   ├── zh/                     # Chinese index and localized overview
│   └── en/                     # English index and localized overview
├── skillopt-lite/              # Self-Evolution Part 1; established article URLs retained
├── .codex/skills/              # Local writing and image-generation rules
├── Eyjafjalla.png              # Rememorio figure brand asset
└── LICENSE
```

Every published page is an `index.html` file, giving every article a stable
directory URL such as `/codex/zh/tools/`.

## Local Preview

No install or build step is required. Run any static file server from the
repository root; Python's built-in server is the lowest-dependency option:

```bash
python3 -m http.server 4173
```

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Use a local server
when checking relative links, language gateways, canonical URLs, redirects,
stylesheets, and images.

## Content Conventions

Articles should read as plain, finished technical essays. A good article in this
repository:

- starts with a practical problem before naming internal mechanisms;
- states the evidence boundary early;
- links source claims to verified public source paths or canonical docs;
- explains lifecycle, ownership, and failure boundaries in reader-facing order;
- uses tables only when they make comparison or scanning easier;
- keeps public prose free of local paths, private notes, prompts, and process
  markers;
- ends with transferable rules the reader can reuse outside the named project.

For bilingual work, keep each edition as a sibling page:

- `<topic>/zh/`
- `<topic>/en/`
- `<topic>/` as the language gateway

Each edition should have its own title, metadata, table of contents, language
switch, canonical link, `hreflang` links, and localized alt text. Shared figures
are preferred when labels are concise and language-neutral.
For series pages, both languages should expose the same public chapter set,
route order, overview image, and navigation graph.

## Figure Conventions

Public figures are final PNG assets stored under the relevant article's
`assets/` directory to explain concrete mechanisms.

Figures should:

- use warm paper, restrained colors, and hand-drawn technical diagram styling;
- make ownership boundaries, lifecycles, or state ledgers visible;
- keep labels short and readable at article width;
- avoid misleading arrows, crowded callouts, and overlapping text;
- include one integrated Rememorio treatment; established series preserve the
  in-scene Eyjafjalla guide;
- keep series overview or route-map figures aligned with the published chapter
  list, ordering, labels, and alt text;
- be checked at both desktop and mobile widths before publication.

When prose changes alter a lifecycle, side path, state boundary, or comparison,
run a visual impact pass and update the relevant figure if needed.

## Maintenance Checklist

Before publishing changes:

- Preview the affected pages through a local static server.
- Verify relative image and stylesheet paths from each page depth.
- Check desktop and mobile widths for body, table, and image overflow.
- Confirm public images have meaningful `alt` text.
- Scan for local paths, temporary files, private prompts, and tool signatures.
- Sample-check representative GitHub source links.
- For bilingual changes, verify indexes, language switches, canonical links,
  `hreflang` links, and old hash redirects.
- For series changes, verify chapter navigation, overview images, route-map alt
  text, home cards, README entries, and language gateways all describe the same
  sequence.

## Acknowledgements

Thanks to [WineChord/books](https://github.com/WineChord/books) for inspiring
the long-form technical article presentation and source-reading discipline.

## License

This repository is licensed under the [MIT License](./LICENSE).
