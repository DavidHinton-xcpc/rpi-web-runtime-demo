# rpi-web 运行时设置 / 明细 / 执行轨迹 · 重设计 Demo

现状复刻 + 两套整改方案，一比一还原 rpi-web（`rpi-extension/packages/rpi-web`，2026-11-28 main）的 design token 与组件样式，明暗主题可切换。

## 页面

| 页面 | 说明 |
|---|---|
| [index.html](https://davidhinton-xcpc.github.io/rpi-web-runtime-demo/) | 总览：问题 → 方案映射表（含源码行号） |
| [current.html](https://davidhinton-xcpc.github.io/rpi-web-runtime-demo/current.html) | 现状 1:1 复刻（6 处问题角标） |
| [demo-a.html](https://davidhinton-xcpc.github.io/rpi-web-runtime-demo/demo-a.html) | 方案 A · 设置/明细分离（推荐，双右栏互斥，可交互联动） |
| [demo-b.html](https://davidhinton-xcpc.github.io/rpi-web-runtime-demo/demo-b.html) | 方案 B · 单面板三 Tab（设置/明细/轨迹） |

## 整改要点

1. 面板标题「运行时与上下文」→「运行时设置」，与模型菜单入口同名。
2. 设置面板只留可调项（模型 / 思考深度 / 工具开关 / 新会话默认值）；「自动朗读」等本地偏好归入默认值组。
3. footer「明细」改为打开只读的「会话明细」页：用量、模型、首轮注入（内置提示词 / APPEND_SYSTEM.md / AGENTS.md 及 token 估算）、工具与扩展（skills / extensions / MCP）、会话诊断。
4. 执行轨迹并入明细（A：底部区块；B：Tab 3），顶部工具栏 Activity 按钮移除；设置面板内不出现任何轨迹条目。
5. 设置调整 → 明细即时体现（demo 内可交互验证）。

## 实现说明

- 颜色 / 圆角 / 阴影 / 字号逐值取自 `frontend/src/styles.css` 的 `:root` 与 `[data-theme="dark"]`。
- `inspector` / `stat-row` / `context-bar` / `composer` / `slim-metrics` / `dropdown-popover` / `trace-*` 按源码同名类 1:1 还原；图标取自项目锁定的 `lucide-react 0.468.0` 原始 SVG 路径。
- 下拉菜单复刻真实 `Dropdown` 的 portal + fixed 定位行为（打开互斥、Esc / 点击外部关闭）。
- 数据均为演示数据，不发任何网络请求。
