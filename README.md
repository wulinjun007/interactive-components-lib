# 交互组件库 (Interactive Components Library)

参考 [merach-design-system-replica](https://github.com/wulinjun007/merach-design-system-replica) 的框架（React + Vite + Tailwind + 原子设计导航），用于展示和使用基于 Figma 「交互组件」的 UI 组件。

## ⚠️ 重要说明
- **Figma 源文件无法直接读取**（链接受限制）。当前组件为启动器示例，基于常见 Figma 交互组件模式（按钮状态、开关、复选框等）。
- 所有标注 `// TODO: 根据 Figma 补充` 的部分需你手动填充实际变体、颜色、尺寸、交互逻辑。
- 目标：生成 AI 可读的组件库（语义命名、manifest、示例），便于你在项目中直接引用。

## 本地运行
```bash
npm ci
npm run dev
```

## 部署
GitHub Pages: 设置 base 为 `/interactive-components-lib/` 后 `npm run build:pages`，将 `dist` 推到 `gh-pages` 分支。

## 组件列表（启动版）
- Button（default / hover / active / disabled）
- Switch（on / off）
- Checkbox（checked / unchecked / indeterminate）
- 更多组件待从 Figma 导入

请提供 Figma 组件截图或导出详情以完善与对齐。
