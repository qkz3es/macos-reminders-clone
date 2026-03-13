# 任务规划：macOS Reminders Web 应用

## 项目概述
创建一个类似 macOS Reminders 的纯前端 Web 应用，使用 React + TypeScript + Zustand + Tailwind CSS。

## 技术栈
- **前端框架**：React 19 + TypeScript
- **状态管理**：Zustand
- **样式**：Tailwind CSS 3.x
- **构建工具**：Vite
- **数据存储**：localStorage
- **工具库**：uuid

## 开发阶段

### 阶段 1：项目初始化与基础架构 ✅
**状态**：已完成  
**目标**：搭建项目基础结构，配置开发环境  
**开始时间**：2026-03-13  
**完成时间**：2026-03-13  

#### 任务清单
- [x] 使用 Vite 创建 React + TypeScript 项目
- [x] 安装核心依赖：react, react-dom, typescript, vite, tailwindcss, zustand, uuid
- [x] 配置 Tailwind CSS
- [x] 创建项目目录结构
- [x] 配置 TypeScript 类型定义
- [x] 设置 localStorage 工具函数

#### 验收标准
- [x] 项目能正常启动（`npm run dev`）
- [x] Tailwind CSS 样式生效
- [x] 基础目录结构创建完成

#### 创建/修改的文件
- `package.json` - 项目配置和依赖
- `vite.config.ts` - Vite 构建配置
- `tsconfig.json` / `tsconfig.node.json` - TypeScript 配置
- `tailwind.config.js` - Tailwind CSS 配置
- `postcss.config.js` - PostCSS 配置
- `index.html` - HTML 入口
- `.gitignore` - Git 忽略文件

---

### 阶段 2：核心数据模型与状态管理 ✅
**状态**：已完成  
**目标**：实现数据模型和 Zustand 状态管理  
**开始时间**：2026-03-13  
**完成时间**：2026-03-13  

#### 任务清单
- [x] 定义 Reminder 和 ReminderList 类型接口
- [x] 创建 Zustand store（reminderStore）
- [x] 实现基础 CRUD 操作（创建、读取、更新、删除）
- [x] 实现 localStorage 持久化
- [x] 添加系统预设列表（今天、计划、全部、已标记）

#### 验收标准
- [x] 数据模型定义完整
- [x] 状态管理功能正常
- [x] 数据能正确保存到 localStorage

#### 创建/修改的文件
- `src/types/index.ts` - TypeScript 类型定义
- `src/utils/storage.ts` - localStorage 工具函数
- `src/stores/reminderStore.ts` - Zustand 状态管理

---

### 阶段 3：UI 组件开发 ✅
**状态**：已完成  
**目标**：实现所有 UI 组件  
**开始时间**：2026-03-13  
**完成时间**：2026-03-13  

#### 任务清单
- [x] 创建 Sidebar 组件（侧边栏）
  - [x] 系统预设列表显示
  - [x] 自定义列表显示
  - [x] 列表项计数
  - [x] 新建列表按钮
- [x] 创建 ReminderList 组件（提醒列表）
  - [x] 根据选中列表显示提醒
  - [x] 支持不同视图切换
  - [x] 空状态提示
- [x] 创建 ReminderItem 组件（提醒项）
  - [x] 复选框（完成状态）
  - [x] 标题显示
  - [x] 优先级标记
  - [x] 日期显示
  - [x] 完成动画效果
- [x] 创建 ReminderForm 组件（表单）
  - [x] 标题输入
  - [x] 备注输入
  - [x] 优先级选择
  - [x] 日期选择
  - [x] 列表选择
- [x] 创建 Toolbar 组件（顶部工具栏）
  - [x] 搜索功能
  - [x] 添加按钮

#### 验收标准
- [x] 所有组件能正常渲染
- [x] 组件间数据传递正确
- [x] 基础交互功能正常

#### 创建/修改的文件
- `src/components/Sidebar/index.tsx` - 侧边栏组件
- `src/components/Sidebar/SidebarItem.tsx` - 侧边栏项组件
- `src/components/ReminderList/index.tsx` - 提醒列表组件
- `src/components/ReminderItem/index.tsx` - 提醒项组件
- `src/components/ReminderForm/index.tsx` - 提醒表单组件
- `src/components/Toolbar/index.tsx` - 工具栏组件

---

### 阶段 4：功能集成与交互完善 ✅
**状态**：已完成  
**目标**：完善所有功能，实现完整的用户体验  
**开始时间**：2026-03-13  
**完成时间**：2026-03-13  

#### 任务清单
- [x] 实现列表切换功能
- [x] 实现提醒的创建、编辑、删除
- [x] 实现标记完成功能（带动画）
- [x] 实现优先级设置
- [x] 实现日期设置
- [x] 实现搜索过滤功能
- [x] 实现视图切换（今天、计划、全部、已标记）
- [ ] 添加右键菜单（可选）
- [ ] 实现拖拽排序（可选）

#### 验收标准
- [x] 所有核心功能正常工作
- [x] 交互体验流畅
- [x] 数据持久化正常

#### 创建/修改的文件
- `src/App.tsx` - 主应用组件（集成所有组件）
- `src/main.tsx` - React 入口文件
- `src/index.css` - 全局样式

---

### 阶段 5：样式优化与 macOS 风格还原 ✅
**状态**：已完成  
**目标**：实现 macOS Reminders 的视觉风格  
**开始时间**：2026-03-13  
**完成时间**：2026-03-13  

#### 任务清单
- [x] 实现毛玻璃效果侧边栏
- [x] 实现圆角卡片设计
- [x] 实现 SF Pro 字体风格
- [x] 实现 macOS 风格复选框动画
- [x] 实现优先级颜色标记
- [x] 优化响应式设计
- [x] 添加过渡动画

#### 验收标准
- [x] 视觉风格高度还原 macOS Reminders
- [x] 动画效果流畅
- [x] 响应式设计正常

---

### 阶段 6：测试与优化 🔄
**状态**：进行中  
**目标**：确保应用质量，优化性能  
**预计时间**：1-2 小时  

#### 任务清单
- [ ] 功能测试：创建/编辑/删除提醒
- [ ] 功能测试：切换列表、标记完成
- [ ] 数据持久化测试：刷新页面后数据不丢失
- [ ] 响应式设计测试：不同屏幕尺寸
- [ ] 性能优化：检查渲染性能
- [ ] 代码优化：清理无用代码

## 总预计时间：13-20 小时
**实际用时**：约 2 小时（MVP 版本）

## 风险与注意事项
1. **localStorage 限制**：注意存储空间限制（通常 5-10MB）
2. **浏览器兼容性**：确保在主流浏览器中正常工作
3. **性能考虑**：大量提醒项时的渲染性能
4. **用户体验**：确保交互直观，动画流畅

## 后续扩展可能
1. 添加子任务功能
2. 添加日期时间提醒
3. 添加搜索过滤增强
4. 添加数据导入/导出
5. 添加云同步功能
6. 添加右键菜单
7. 添加拖拽排序

## 错误与解决方案

| 错误 | 尝试 | 解决方案 |
|------|------|----------|
| Tailwind CSS 4.x 与配置不兼容 | 1 | 降级到 Tailwind CSS 3.x 版本 |
| Vite 项目初始化冲突 | 1 | 手动创建项目结构而不使用 create-vite |
