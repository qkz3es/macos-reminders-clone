# macOS Reminders Clone

> ⚠️ **注意**: 本项目基于 **opencode coding agent** 和 **doubao-seed-2.0-code** 模型构建，仅用于测试AI编程


一个精美的 macOS Reminders 风格的提醒事项 Web 应用，使用 React + TypeScript + Zustand + Tailwind CSS 构建。

<img src="./example.png" alt="项目截图" width="600" style="max-width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">


## ✨ 特性

- 🎨 **macOS 风格界面** - 毛玻璃效果、流畅动画、圆角设计
- 📋 **智能列表** - 今天、计划、全部、已标记视图
- 📁 **自定义列表** - 工作、个人、购物等可配置列表
- ✅ **提醒管理** - 创建、编辑、删除提醒事项
- 🎯 **优先级设置** - 高/中/低优先级，颜色标记
- 📅 **截止日期** - 设置和显示截止日期
- 🔍 **实时搜索** - 快速搜索提醒内容
- 💾 **本地存储** - 数据自动保存到 localStorage
- 🎭 **精美动画** - 完成动画、滑入效果、过渡动画

## 🛠️ 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand
- **样式方案**: Tailwind CSS
- **数据存储**: localStorage
- **工具库**: uuid

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
todolist/
├── src/
│   ├── components/
│   │   ├── Sidebar/          # 侧边栏组件
│   │   ├── ReminderList/     # 提醒列表组件
│   │   ├── ReminderItem/     # 提醒项组件
│   │   ├── ReminderForm/     # 提醒表单组件
│   │   └── Toolbar/          # 工具栏组件
│   ├── stores/
│   │   └── reminderStore.ts  # Zustand 状态管理
│   ├── types/
│   │   └── index.ts          # TypeScript 类型定义
│   ├── utils/
│   │   └── storage.ts        # localStorage 工具
│   ├── App.tsx               # 主应用组件
│   ├── main.tsx              # 入口文件
│   └── index.css             # 全局样式
├── docs/
│   ├── plans/                # 规划文档
│   └── brainstorming/        # 需求和方案
├── AGENTS.md                 # AI 代理指南
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 设计亮点

### macOS 风格
- 毛玻璃效果（backdrop-filter）
- SF Pro 字体栈
- 圆角卡片设计
- 微妙的阴影和边框

### 动画效果
- 复选框勾选动画
- 列表项滑入效果
- 平滑的过渡动画
- 悬停状态反馈

### 优先级颜色
- 🔴 高优先级 - 红色 (#FF3B30)
- 🟡 中优先级 - 橙色 (#FF9500)
- 🔵 低优先级 - 蓝色 (#007AFF)

## 📝 开发规划

查看 [docs/plans/task_plan.md](docs/plans/task_plan.md) 了解详细的开发规划和进度。

### 当前状态
✅ **阶段 1-5 已完成** - MVP 版本已就绪  
🔄 **阶段 6 进行中** - 测试与优化

## 🤝 贡献指南

1. 阅读 [AGENTS.md](AGENTS.md) 了解代码规范
2. 查看 [docs/plans/task_plan.md](docs/plans/task_plan.md) 了解项目规划
3. Fork 本仓库
4. 创建特性分支
5. 提交更改
6. 发起 Pull Request

## 📄 许可证

MIT License

## 🙏 致谢

- 灵感来自 macOS Reminders
- React, TypeScript, Vite, Tailwind CSS, Zustand 团队
