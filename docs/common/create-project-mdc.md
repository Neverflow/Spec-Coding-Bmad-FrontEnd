# 生成项目规范说明文档（MDC）的提示词

## 目标

为 `apps/` 目录下的项目创建项目规范与架构说明文档（`.mdc` 文件），文档将保存在 `.cursor/rules/` 目录下，用于为 AI 助手提供项目上下文和开发规范。

## 输出位置

- **文件路径**: `.cursor/rules/{项目名称}.mdc`
- **文件格式**: Markdown 文件，包含 frontmatter 元数据

## 文档结构模板

### Frontmatter（文件头部）

```yaml
---
description: {项目名称} 项目规范与架构说明
globs:
  - "apps/{项目名称}/**"
alwaysApply: false
---
```

### 主要内容结构

1. **项目概述**
2. **技术栈**
3. **项目架构**
4. **代码规范**（可选，如果项目有特殊规范）
5. **关键配置说明**
6. **开发工作流**
7. **依赖说明**
8. **业务模块说明**（可选）
9. **质量红线**（可选）
10. **性能优化要点**（可选）
11. **错误监控**（可选）
12. **注意事项**

## 分析步骤

### 第一步：收集基础信息

1. **读取 `package.json`**
   - 提取项目名称、版本
   - 提取所有依赖（dependencies 和 devDependencies）
   - 提取 scripts 命令
   - 识别技术栈（Vue 版本、TypeScript、Vite、UI 框架等）

2. **读取配置文件**
   - `vite.config.mts` / `vite.config.ts` - 了解构建配置、代理、端口等
   - `tsconfig.json` - 了解 TypeScript 配置
   - `language.json` / `yuling.json` - 了解国际化方案
   - `.sentryclirc` - 了解错误监控配置

3. **分析目录结构**
   - 遍历 `src/` 目录，了解项目组织方式
   - 识别核心目录：`api/`, `components/`, `pages/`, `stores/`, `utils/`, `plugins/` 等
   - 记录特殊目录和文件

### 第二步：分析技术栈

根据 `package.json` 和项目结构，分类整理技术栈：

#### 核心框架
- Vue 版本（从 package.json 或 node_modules 推断）
- TypeScript 版本和配置
- Vite 版本
- Vue Router（如果有）

#### UI 框架与组件库
- Vuetify / Element Plus / Ant Design 等
- 内部组件库（如 `@hiwork/components`）
- 图标库（`@mdi/font`, `vue-tabler-icons` 等）

#### 状态管理与数据
- Pinia / Vuex
- Axios 版本
- 其他数据相关库

#### 工具库
- dayjs / moment
- lodash-es
- 其他工具库

#### 国际化
- `@hiwork/yuling` 或其他方案
- 文案文件位置

#### 开发/构建工具
- vite-plugin-pages
- unplugin-vue-components
- 其他 Vite 插件

#### 监控与性能
- Sentry
- 性能监控工具

### 第三步：分析项目架构
**核心要点：重要的导航不要以 ... 来省略，你要以帮助 AI 导航为核心目标去思考，每个通用组件和 hooks 都要列出并解释**

1. **目录结构**
   - 使用树状结构展示主要目录
   - 为每个主要目录添加注释说明用途
   - 突出特殊目录或文件

2. **核心架构模式**
   - 路由系统（文件路由/手动配置）
   - 权限控制方式
   - API 封装方式
   - 状态管理方式
   - 消息系统
   - 国际化方案

### 第四步：分析配置

1. **Vite 配置要点**
   - 开发服务器端口
   - 代理配置
   - 代码分割策略
   - 构建目标
   - 特殊插件配置

2. **TypeScript 配置要点**
   - 严格模式设置
   - 路径别名
   - 模块解析方式

3. **环境变量**
   - 环境判断方式
   - 特殊环境配置

### 第五步：分析开发工作流

从 `package.json` 的 `scripts` 中提取：
- 开发命令（`dev`）
- 构建命令（`build`, `build-prod`, `build-test` 等）
- 国际化命令（`trans`, `rollback`）
- 其他特殊命令

### 第六步：分析业务模块（可选）

如果项目有明确的业务模块：
- 列出主要业务模块
- 说明每个模块的功能
- 记录路由路径

### 第七步：提取质量红线（可选）

如果项目有特殊规范或约束：
- 代码规范要求
- 禁止事项
- 必须遵循的规则

## 编写指南

### 1. 项目概述

```markdown
## 项目概述

**项目名称**: {从 package.json 获取}  
**项目类型**: {根据项目特点描述，如 "Vue 3 企业级管理后台系统"}  
**主要功能**: {简要描述项目核心功能，1-2 句话}
```

### 2. 技术栈

按类别组织，每个依赖注明版本号（从 package.json 获取）：

```markdown
## 技术栈

### 核心框架
- **Vue 3.x.x**: 使用 Composition API + `<script setup lang="ts">`
- **TypeScript x.x.x**: 严格模式
- **Vite x.x.x**: 构建工具
- **Vue Router**: 路由方案

### UI 框架与组件库
- **Vuetify 3.x.x**: Material Design 组件库
- **@hiwork/components**: 内部组件库
...
```

**注意**：
- 只列出实际使用的依赖
- 版本号从 package.json 中获取
- 内部 workspace 依赖标注为 `workspace:*`
- 按重要性排序，核心框架在前

### 3. 项目架构

#### 目录结构

使用代码块展示，格式如下：

```markdown
### 目录结构

```
apps/{项目名称}/
├── src/
│   ├── api/                    # API 接口定义
│   ├── components/             # 公共组件
│   ├── pages/                  # 页面
...
├── vite.config.mts             # Vite 配置
├── package.json                # 依赖配置
...
```
```

**注意**：
- 只展示主要目录，不需要完整树状结构
- 为每个目录添加注释说明用途
- 突出特殊目录或文件

#### 核心架构模式

列出 3-6 个核心架构模式，每个模式用一句话说明：

```markdown
### 核心架构模式

1. **文件路由系统**: 使用 `vite-plugin-pages`，页面文件自动生成路由
2. **权限控制**: 路由创建前通过 `userPermissions` 过滤
3. **API 封装**: 统一通过 `utils/request.ts` 封装
...
```

### 4. 关键配置说明

从 `vite.config.mts` 中提取关键配置：

```markdown
## 关键配置说明

### Vite 配置要点
- **开发服务器**: 端口 {端口号}，支持 0.0.0.0 访问
- **代理配置**: `/api` 代理到 {目标地址}
- **代码分割**: {说明分割策略}
- **构建目标**: {ES 版本}，支持 sourcemap（非开发环境）

### TypeScript 配置要点
- **严格模式**: {是否启用}
- **路径别名**: `@/*` 映射到 `src/*`
...
```

### 5. 开发工作流

从 `package.json` 的 `scripts` 提取：

```markdown
## 开发工作流

### 启动开发
```bash
pnpm dev          # 启动开发服务器（端口 {端口号}）
```

### 构建
```bash
pnpm build         # 类型检查 + 构建
pnpm build-prod     # 生产构建 + 上传 sourcemap
pnpm build-test     # 测试环境构建
```
...
```

### 6. 依赖说明

```markdown
## 依赖说明

### 内部 Workspace 依赖
- `@hiwork/components`: 内部组件库
- `@hiwork/utils`: 内部工具库
...

### 全局预设（如果有）
项目依赖 `window.__51__preset`，包含：
- `useNProgress`: 路由进度条
...
```

### 7. 业务模块说明（可选）

如果项目有明确的业务模块：

```markdown
## 业务模块说明

### 核心业务模块
1. **模块名称** (`/路由路径`): 功能描述
2. **模块名称** (`/路由路径`): 功能描述
...
```

### 8. 质量红线（可选）

如果项目有特殊规范：

```markdown
## 质量红线

- **禁止 `any` / 隐式 any**
- **所有文案必须使用 `$trans`**，不得硬编码中文
- **API 调用必须检查 `retCode === 1`** 后再处理数据
...
```

### 9. 注意事项

```markdown
## 注意事项

1. **Node 版本**: 要求 >= {版本号}
2. **包管理器**: 使用 `pnpm`（workspace 项目）
3. **浏览器兼容**: {说明兼容性方案}
...
```

## 检查清单

生成文档后，请检查以下内容：

- [ ] Frontmatter 中的 `description` 和 `globs` 正确
- [ ] 项目名称在所有地方保持一致
- [ ] 技术栈版本号准确（从 package.json 获取）
- [ ] 目录结构反映实际项目结构
- [ ] 配置信息准确（端口、代理等）
- [ ] 开发命令与 package.json 中的 scripts 一致
- [ ] 没有遗漏重要的技术栈或工具
- [ ] 文档格式正确，Markdown 语法无误
- [ ] 参考了 `hiwork-global-a.mdc` 和 `hiwork-global-b.mdc` 的格式

## 参考示例

- `.cursor/rules/apps/hiwork-global-a.mdc` - 详细的企业级管理后台示例
- `.cursor/rules/apps/hiwork-global-b.mdc` - 含 SSO 的多构建目标示例
- `.cursor/rules/apps/hiwork-global-c.mdc` - 轻量工作台示例

## 使用方式

1. 确定要生成文档的项目（位于 `apps/` 目录下）
2. 按照上述步骤分析项目
3. 使用模板生成 `.mdc` 文件
4. 保存到 `.cursor/rules/{项目名称}.mdc`
5. 检查并完善文档内容

## 注意事项

- **准确性优先**：确保所有信息都来自实际项目文件，不要猜测
- **简洁明了**：只包含关键信息，避免冗余
- **格式统一**：参考已有示例，保持格式一致
- **及时更新**：项目变更时及时更新文档
