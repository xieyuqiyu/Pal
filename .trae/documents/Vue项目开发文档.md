# Vue 3 + TypeScript + Pinia + NaiveUI 项目开发文档

## 1. 项目概述

本项目是基于 Vue 3 + TypeScript + Vite 构建的现代化前端应用，集成了 Pinia 状态管理和 NaiveUI 组件库，提供完整的开发环境和规范化的项目结构。

## 2. 项目结构说明

```
Pal/
├── .gitignore                 # Git忽略文件配置
├── .vscode/                   # VSCode编辑器配置
│   └── extensions.json        # 推荐插件配置
├── README.md                  # 项目说明文档
├── index.html                 # 入口HTML文件
├── package.json               # 项目依赖配置
├── pnpm-lock.yaml            # 依赖锁定文件
├── public/                    # 静态资源目录
│   └── vite.svg              # 静态图标
├── src/                       # 源代码目录
│   ├── App.vue               # 根组件
│   ├── main.ts               # 应用入口文件
│   ├── style.css             # 全局样式
│   ├── vite-env.d.ts         # Vite类型声明
│   ├── assets/               # 静态资源
│   │   └── vue.svg
│   ├── components/           # 公共组件
│   │   └── HelloWorld.vue
│   ├── views/                # 页面组件
│   ├── store/                # Pinia状态管理
│   ├── utils/                # 工具函数
│   └── config/               # 配置文件
├── tsconfig.json             # TypeScript配置
├── tsconfig.app.json         # 应用TypeScript配置
├── tsconfig.node.json        # Node环境TypeScript配置
└── vite.config.ts            # Vite构建配置
```

## 3. 目录功能详解

### 3.1 src/views/ - 页面组件

* 存放各个页面的Vue组件

* 按功能模块划分子目录

* 命名规范：使用PascalCase，如 `UserProfile.vue`

### 3.2 src/components/ - 公共组件

* 存放可复用的UI组件

* 按组件类型分类存放

* 命名规范：使用PascalCase，如 `BaseButton.vue`

### 3.3 src/store/ - 状态管理

* 使用Pinia进行状态管理

* 按业务模块划分store文件

* 命名规范：使用camelCase，如 `userStore.ts`

### 3.4 src/utils/ - 工具函数

* 存放公共工具函数和帮助方法

* 按功能分类，如 `request.ts`、`format.ts`

* 命名规范：使用camelCase

### 3.5 src/config/ - 配置文件

* 存放应用配置信息

* 如API地址、常量定义等

* 命名规范：使用camelCase，如 `apiConfig.ts`

## 4. 开发环境配置

### 4.1 依赖安装

```bash
# 安装项目依赖
pnpm install

# 安装Pinia状态管理
pnpm add pinia

# 安装NaiveUI组件库
pnpm add naive-ui

# 安装图标库（可选）
pnpm add @vicons/ionicons5
```

### 4.2 开发服务器启动

```bash
# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

## 5. 开发流程

### 5.1 新建页面组件

1. 在 `src/views/` 目录下创建新的Vue文件
2. 使用TypeScript编写组件逻辑
3. 配置路由（如使用Vue Router）
4. 添加必要的样式和交互

### 5.2 创建公共组件

1. 在 `src/components/` 目录下创建组件
2. 定义清晰的Props接口
3. 编写组件文档和使用示例
4. 导出组件供其他模块使用

### 5.3 状态管理

1. 在 `src/store/` 目录下创建store文件
2. 使用Pinia的defineStore定义状态
3. 在组件中通过useStore使用状态
4. 遵循单向数据流原则

### 5.4 工具函数开发

1. 在 `src/utils/` 目录下创建工具文件
2. 编写纯函数，避免副作用
3. 添加TypeScript类型定义
4. 编写单元测试（推荐）

## 6. 代码规范

### 6.1 命名规范

* **文件名**：使用PascalCase（组件）或camelCase（工具）

* **变量名**：使用camelCase

* **常量名**：使用UPPER\_SNAKE\_CASE

* **类型名**：使用PascalCase

### 6.2 代码风格

* 使用TypeScript进行类型检查

* 遵循Vue 3 Composition API规范

* 使用ESLint和Prettier进行代码格式化

* 添加必要的注释和文档

### 6.3 组件开发规范

```typescript
// 组件示例
<template>
  <div class="component-name">
    <!-- 模板内容 -->
  </div>
</template>

<script setup lang="ts">
// 导入依赖
import { ref, computed } from 'vue'

// 定义Props接口
interface Props {
  title: string
  count?: number
}

// 定义Props
const props = withDefaults(defineProps<Props>(), {
  count: 0
})

// 定义Emits
const emit = defineEmits<{
  click: [value: string]
}>()

// 响应式数据
const isVisible = ref(true)

// 计算属性
const displayText = computed(() => {
  return `${props.title}: ${props.count}`
})

// 方法
const handleClick = () => {
  emit('click', 'button clicked')
}
</script>

<style scoped>
.component-name {
  /* 组件样式 */
}
</style>
```

## 7. 技术栈说明

### 7.1 核心技术

* **Vue 3**：渐进式JavaScript框架

* **TypeScript**：JavaScript的超集，提供类型安全

* **Vite**：快速的构建工具

* **Pinia**：Vue的状态管理库

* **NaiveUI**：Vue 3组件库

### 7.2 开发工具

* **VSCode**：推荐的代码编辑器

* **Vue DevTools**：Vue调试工具

* **pnpm**：快速的包管理器

## 8. 部署说明

### 8.1 构建命令

```bash
# 构建生产版本
pnpm build
```

### 8.2 部署文件

构建完成后，`dist/` 目录包含所有需要部署的文件，可以部署到任何静态文件服务器。

## 9. 常见问题

### 9.1 依赖安装问题

* 确保使用pnpm作为包管理器

* 清除缓存：`pnpm store prune`

### 9.2 TypeScript类型错误

* 检查类型定义是否正确

* 确保导入路径正确

### 9.3 组件库使用

* 参考NaiveUI官方文档

* 按需导入组件以减少包体积

## 10. 扩展建议

### 10.1 可选依赖

* **Vue Router**：路由管理

* **Axios**：HTTP请求库

* **VueUse**：Vue组合式工具集

* **Tailwind CSS**：原子化CSS框架

### 10.2 开发工具

* **ESLint**：代码质量检查

* **Prettier**：代码格式化

* **Husky**：Git钩子管理

* **Vitest**：单元

