# 工资工时计算器

一个基于 Vite + TypeScript + React 的现代化工资工时计算器，帮助您实时计算工作时间和收入。

## 功能特性

- 🕐 **实时时间显示** - 显示当前时间，实时更新
- 💰 **工资计算** - 根据月薪、工作时间和工作日计算实时收入
- 📅 **节假日识别** - 自动识别法定节假日和周末
- 💾 **数据持久化** - 自动保存设置到本地存储
- 📱 **响应式设计** - 支持移动端和桌面端
- 🎨 **现代化UI** - 使用 Tailwind CSS 构建的美观界面

## 技术栈

- **前端框架**: React 18
- **开发语言**: TypeScript
- **构建工具**: Vite
- **样式框架**: Tailwind CSS
- **时间处理**: Day.js
- **HTTP 请求**: Axios
- **图标**: Font Awesome

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── components/          # React 组件
│   ├── SalaryInput.tsx      # 工资输入组件
│   ├── WorkSettings.tsx     # 工作设置组件
│   ├── CalculationResults.tsx # 计算结果组件
│   └── StatusMessages.tsx   # 状态消息组件
├── hooks/              # 自定义 Hooks
│   ├── useLocalStorage.ts   # localStorage Hook
│   └── useSalaryCalculator.ts # 主要计算 Hook
├── utils/              # 工具函数
│   ├── holidayUtils.ts      # 节假日相关工具
│   └── calculationUtils.ts  # 计算相关工具
├── types/              # TypeScript 类型定义
│   └── index.ts
├── App.tsx             # 主应用组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 主要功能

### 工资计算
- 根据月薪计算每小时工资
- 实时计算今日已赚工资
- 计算本月累计收入

### 工时统计
- 实时显示今日已工作时间
- 计算本月工作日数量
- 自动扣除午休时间

### 节假日处理
- 自动获取法定节假日数据
- 识别周末和节假日
- 节假日不计入工作日

### 数据持久化
- 自动保存所有设置
- 本地缓存节假日数据
- 设置变更自动保存

## 配置说明

### 工作设置
- **月薪**: 设置您的月薪金额
- **上班时间**: 设置每日上班时间
- **下班时间**: 设置每日下班时间
- **午休时间**: 设置午休时长（分钟）
- **发薪日**: 设置每月发薪日期

### 隐私保护
- 工资信息默认隐藏，需要手动显示
- 所有数据仅存储在本地，不上传到服务器

## 开发说明

### 添加新功能
1. 在 `src/types/index.ts` 中定义相关类型
2. 在 `src/utils/` 中添加工具函数
3. 在 `src/hooks/` 中添加自定义 Hook
4. 在 `src/components/` 中创建组件
5. 在 `src/App.tsx` 中集成新功能

### 样式定制
项目使用 Tailwind CSS，可以通过修改 `tailwind.config.js` 来自定义样式。

## 许可证

MIT License 