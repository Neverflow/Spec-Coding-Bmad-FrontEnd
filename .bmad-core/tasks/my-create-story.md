<!-- Powered by BMAD™ Core -->

# Story 创建任务

## 目的

将 Epic 详细文档拆分为可独立开发的 Story，为每个 Story 提供完整的开发指南，使开发人员可以直接根据 Story 文档进行开发，无需查阅 Epic 或其他文档。

## 何时使用此任务

**使用此任务当：**
- Epic 详细文档已经完成
- 准备开始该 Epic 的开发工作
- 需要为开发人员创建可执行的 Story

**前置条件：**
- docs/epics/{epic_number}.{epic_title}.md 已完成
- Epic 文档中的 Story 拆分建议已确认
- 已理解项目前端规范（.cursor/rules/front.mdc）

## 执行步骤

### 步骤 1: 准备工作

1. **阅读 Epic 详细文档**
   - 打开 docs/epics/{epic_number}.{epic_title}.md
   - 理解 Epic 的整体目标和范围
   - 查看功能需求（FR）
   - 查看 UI/UX 要求
   - 查看数据需求
   - 查看校验规则
   - 查看边界情况处理
   - 查看 API 集成说明
   - **重点查看 Story 拆分建议**

2. **确认 Story 列表**
   - 根据 Epic 文档中的 Story 拆分建议
   - 确认 Story 的数量和顺序
   - 确认 Story 的依赖关系

示例（项目管理 Epic）：
```markdown
Story 列表：
1. Story 1.1: 项目列表页面基础功能 - 列表展示、分页、筛选
2. Story 1.2: 创建项目功能 - 创建按钮、弹窗、表单、校验、提交
3. Story 1.3: 编辑项目功能 - 编辑按钮、弹窗、表单预填充、校验、提交
4. Story 1.4: 停用/启用项目功能 - 停用/启用按钮、确认弹窗、提交
5. Story 1.5: 项目详情页面 - 详情页展示、操作按钮

依赖关系：
- Story 1.2、1.3、1.4 依赖 Story 1.1
- Story 1.5 可独立开发
```

### 步骤 2: 使用模板创建 Story 文档

使用 `create-doc.md` task 和 `my-story-tmpl.yaml` 模板开始创建 Story 文档。

3. **Story 基本信息**
   - Story ID：如 Story 1.1
   - Story 标题：从 Epic 文档的 Story 拆分建议中提取
   - 状态：Draft
   - 优先级：从 Epic 继承或根据重要性设置
   - 所属 Epic：Epic {num}: {title}
   - 预估时间：4 小时（0.5 人天，标准工作量）

### 步骤 3: Story 描述

4. **用户故事**
   - 使用标准的用户故事格式
   - 明确角色、动作、价值

格式：
```markdown
**As a** 产品经理,
**I want** 查看项目列表并进行筛选,
**so that** 我可以快速找到需要管理的项目
```

**编写技巧**：
- 角色：明确用户类型（产品经理、开发人员、管理员等）
- 动作：清晰描述用户要做什么
- 价值：说明为什么需要这个功能，带来什么价值

5. **上下文说明**
   - 提供 Story 的背景信息
   - 说明与其他功能的关系
   - 描述业务场景

示例：
```markdown
该 Story 实现项目列表页面的基础功能，是项目管理模块的入口页面。
用户需要通过该页面查看所有项目，并通过筛选快速找到目标项目。
该页面是后续创建、编辑、停用/启用等操作的基础。
```

### 步骤 4: 验收标准

6. **从 Epic 文档中提取并细化验收标准**
   - 查看 Epic 文档中的功能需求（FR）
   - 选择属于该 Story 的 FR
   - 转换为验收标准（AC）
   - 使用 AC1、AC2、AC3... 编号

**转换示例**：

Epic 中的 FR：
- FR1: 项目列表页面 - 展示项目列表，表头包含：项目ID、项目名称、源语言、目标语言、状态、创建时间
- FR2: 项目列表页面 - 支持分页，默认每页20条数据，显示总条数
- FR3: 项目列表页面 - 支持按项目ID、项目名称、状态筛选

Story 中的 AC：
- AC1: 项目列表页面正确展示所有项目，表头包含：项目ID、项目名称、源语言、目标语言、状态、创建时间
- AC2: 分页功能正常工作，默认每页20条数据，显示总条数，支持跳页
- AC3: 筛选功能正常工作，支持按项目ID（精准搜索）、项目名称（精准搜索）、状态（下拉单选）筛选
- AC4: 点击查询按钮后列表根据筛选条件刷新
- AC5: 点击重置按钮后筛选条件清空，列表显示全部数据
- AC6: 数据为空时显示缺省页，文案"暂无数据"
- AC7: 加载失败时显示错误提示，提供重试按钮

**关键点**：
- 验收标准应该清晰、具体、可测试
- 覆盖功能、UI、数据、边界情况
- 每个 AC 只描述一个验证点
- 使用明确的动词（展示、支持、显示等）

### 步骤 5: 实现任务

7. **将 Story 拆分为具体的实现任务**
   - 按开发流程组织任务
   - 任务清晰、具体、可操作
   - 为每个任务添加子任务
   - 引用对应的验收标准编号

**任务拆分原则**：
- 按功能模块拆分
- 按开发顺序排列
- 任务大小适中
- 子任务更加细化

**标准任务模板**（列表页面）：
```markdown
- [ ] 任务 1: 创建页面组件和路由配置
  - [ ] 创建 src/views/projects/ProjectList.vue 组件
  - [ ] 在 src/router/index.ts 中添加路由配置（path、name、component、meta）
  - [ ] 测试路由跳转是否正常

- [ ] 任务 2: 定义数据类型和 API 函数（准备工作）
  - [ ] 在 src/types/project.ts 中定义项目相关的 TypeScript 接口
  - [ ] 在 src/api/projects.ts 中实现 getProjectList API 函数
  - [ ] 测试 API 函数调用是否正常

- [ ] 任务 3: 实现数据展示（AC1）
  - [ ] 在组件中定义响应式数据（projectList, loading, error）
  - [ ] 实现 ElTable 表格组件，配置表头和列
  - [ ] 实现 fetchData 函数，调用 API 获取数据
  - [ ] 在 onMounted 钩子中调用 fetchData
  - [ ] 处理 loading 状态（表格 loading 属性）
  - [ ] 处理 error 状态（Toast 提示）
  - [ ] 测试数据是否正确展示

- [ ] 任务 4: 实现分页功能（AC2）
  - [ ] 定义分页相关的响应式数据（currentPage, pageSize, total）
  - [ ] 添加 ElPagination 组件，绑定分页数据
  - [ ] 实现分页变化的处理函数（handlePageChange）
  - [ ] 在 fetchData 中传递分页参数
  - [ ] 测试分页功能（翻页、跳页）

- [ ] 任务 5: 实现筛选功能（AC3, AC4, AC5）
  - [ ] 定义筛选相关的响应式数据（filters 对象）
  - [ ] 创建筛选表单（ElForm，包含项目ID、项目名称、状态输入框）
  - [ ] 实现查询按钮点击处理（handleSearch）
  - [ ] 实现重置按钮点击处理（handleReset）
  - [ ] 在 fetchData 中传递筛选参数
  - [ ] 测试筛选功能

- [ ] 任务 6: 处理边界情况（AC6, AC7）
  - [ ] 实现数据为空时的缺省页展示
  - [ ] 实现加载失败时的错误提示和重试按钮
  - [ ] 测试边界情况

- [ ] 任务 7: 样式优化和细节调整
  - [ ] 调整表格样式，确保美观
  - [ ] 调整筛选表单布局
  - [ ] 调整分页组件位置
  - [ ] 响应式适配（如需要）
  - [ ] 整体检查和测试
```

**关键点**：
- 任务按开发顺序排列
- 每个任务对应一个功能点
- 子任务更加细化，可操作
- 引用验收标准编号（AC）
- 包含测试步骤

### 步骤 6: 开发指南

这是 Story 文档最重要的部分，必须提供完整的开发上下文。

8. **技术栈**
   - 从 Epic 文档或项目规范中提取
   - 明确使用的技术和工具

固定内容：
```markdown
**框架**: Vue3 + `<script setup>` + TypeScript
**UI 组件库**: Element Plus
**状态管理**: Pinia / 组件内状态（根据需要选择）
**HTTP 请求**: Axios，统一封装在 src/api/request.ts
**其他库**: dayjs（时间格式化）、lodash（工具函数，按需）
```

9. **组件结构**
   - 明确该 Story 涉及的文件和组件
   - 说明文件的作用

示例：
```markdown
### 组件结构

该 Story 涉及以下文件：

- **主组件**: src/views/projects/ProjectList.vue - 项目列表页面主组件
- **API 文件**: src/api/projects.ts - 项目相关的 API 函数
- **类型定义**: src/types/project.ts - 项目相关的 TypeScript 类型定义
- **路由配置**: src/router/index.ts - 需要添加项目列表的路由

文件创建顺序：
1. 先创建类型定义文件（src/types/project.ts）
2. 再创建 API 文件（src/api/projects.ts）
3. 最后创建主组件（src/views/projects/ProjectList.vue）
4. 在路由配置中添加路由（src/router/index.ts）
```

10. **Element Plus 组件使用**
    - 从 Epic 文档中提取
    - 列出需要使用的组件及配置

示例：
```markdown
### Element Plus 组件使用

- **ElTable**: 展示列表数据
  - 配置: stripe（斑马纹）、border（边框）
  - 绑定: :data="projectList" :loading="loading"
  
- **ElTableColumn**: 表格列
  - 配置各列的 prop、label、width 等
  
- **ElPagination**: 实现分页
  - 配置: layout="total, prev, pager, next, jumper"
  - 绑定: v-model:current-page="currentPage" :page-size="pageSize" :total="total"
  - 事件: @current-change="handlePageChange"
  
- **ElForm**: 筛选表单
  - 配置: inline（内联布局）
  - 绑定: :model="filters"
  
- **ElFormItem**: 表单项
  - 配置各字段的 label
  
- **ElInput**: 文本输入框
  - 用于项目ID、项目名称筛选
  - 配置: placeholder、clearable
  
- **ElSelect**: 下拉选择框
  - 用于状态筛选
  - 配置: placeholder、clearable
  
- **ElOption**: 下拉选项
  - 为 ElSelect 提供选项
  
- **ElButton**: 按钮
  - 查询按钮: type="primary"
  - 重置按钮: type="default"
  
- **ElMessage**: 操作提示（通过 ElMessage 调用）
  - 用于错误提示: ElMessage.error('加载失败')
```

11. **API 集成**
    - 从 Epic 文档中提取 API 信息
    - 提供 API 函数定义和使用示例

示例：
```markdown
### API 集成

#### API 函数定义

在 src/api/projects.ts 中定义以下 API 函数：

```typescript
import request from './request'
import type { ProjectListQuery, ProjectListResponse } from '@/types/project'

/**
 * 获取项目列表
 */
export function getProjectList(params: ProjectListQuery): Promise<ProjectListResponse> {
  return request({
    url: '/api/projects',
    method: 'GET',
    params
  })
}
```

#### 类型定义

在 src/types/project.ts 中定义相关类型：

```typescript
// 项目列表查询参数
export interface ProjectListQuery {
  page: number
  pageSize: number
  projectId?: string
  projectName?: string
  status?: number
}

// 项目列表响应
export interface ProjectListResponse {
  data: {
    list: Project[]
    total: number
  }
}

// 项目信息
export interface Project {
  id: string
  name: string
  code: string
  sourceLanguage: string
  targetLanguages: string[]
  status: number  // 1: 启用, 0: 停用
  createdAt: number  // 时间戳
  description?: string
}
```

#### 使用示例

在组件中调用 API：

```typescript
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getProjectList } from '@/api/projects'
import type { Project } from '@/types/project'

const loading = ref(false)
const projectList = ref<Project[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(20)

// 筛选条件
const filters = ref({
  projectId: '',
  projectName: '',
  status: undefined
})

// 获取数据
const fetchData = async () => {
  loading.value = true
  try {
    const res = await getProjectList({
      page: currentPage.value,
      pageSize: pageSize.value,
      projectId: filters.value.projectId || undefined,
      projectName: filters.value.projectName || undefined,
      status: filters.value.status
    })
    projectList.value = res.data.list
    total.value = res.data.total
  } catch (error) {
    ElMessage.error('加载失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page
  fetchData()
}

// 查询
const handleSearch = () => {
  currentPage.value = 1  // 重置到第一页
  fetchData()
}

// 重置
const handleReset = () => {
  filters.value = {
    projectId: '',
    projectName: '',
    status: undefined
  }
  currentPage.value = 1
  fetchData()
}
```
```

12. **数据处理**
    - 从 Epic 文档中提取数据处理逻辑
    - 说明数据转换、格式化

示例：
```markdown
### 数据处理

#### 状态值转换
后端返回数字 1/0，前端需要转换为 "启用"/"停用" 显示：

```typescript
const getStatusText = (status: number): string => {
  return status === 1 ? '启用' : '停用'
}
```

在模板中使用：
```vue
<el-table-column prop="status" label="状态">
  <template #default="{ row }">
    {{ getStatusText(row.status) }}
  </template>
</el-table-column>
```

#### 时间格式化
后端返回时间戳（毫秒），前端格式化为 YYYY-MM-DD HH:mm:ss：

```typescript
import dayjs from 'dayjs'

const formatTime = (timestamp: number): string => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
}
```

在模板中使用：
```vue
<el-table-column prop="createdAt" label="创建时间">
  <template #default="{ row }">
    {{ formatTime(row.createdAt) }}
  </template>
</el-table-column>
```

#### 目标语言展示
后端返回语言数组，前端展示为逗号分隔的字符串：

```typescript
const formatLanguages = (languages: string[]): string => {
  return languages.join(', ')
}
```
```

13. **表单校验规则（如有）**
    - 如果该 Story 包含表单，从 Epic 文档中提取校验规则

14. **边界情况处理**
    - 从 Epic 文档中提取该 Story 相关的边界情况
    - 说明如何处理

示例：
```markdown
### 边界情况处理

1. **列表为空**：
   - 场景：首次进入页面或筛选后无数据
   - 处理：使用 ElEmpty 组件显示缺省页
   ```vue
   <el-table :data="projectList">
     <template #empty>
       <el-empty description="暂无数据" />
     </template>
   </el-table>
   ```

2. **加载失败**：
   - 场景：接口调用失败
   - 处理：Toast 提示错误信息
   ```typescript
   catch (error) {
     ElMessage.error('加载失败，请稍后重试')
   }
   ```

3. **网络超时**：
   - 场景：接口调用超时
   - 处理：request 封装中统一处理，Toast 提示 "网络连接超时"
```

15. **代码规范**
    - 引用项目前端规范
    - 强调关键规范

示例：
```markdown
### 代码规范

请严格遵循项目前端开发规范（.cursor/rules/front.mdc）：

**组件规范**：
- 组件名使用 PascalCase 命名（ProjectList.vue）
- 使用 `<script setup>` 语法
- 使用 TypeScript 类型注解
- 组件内数据使用 ref() 或 reactive() 管理
- 异步请求使用 async/await

**API 调用规范**：
- 所有请求通过 api 层函数封装（src/api/projects.ts）
- 不直接在组件内写 axios
- 接口调用应处理 loading、error
- 错误时使用 ElMessage 提示用户

**样式规范**：
- 尽量使用 Element Plus 默认样式
- 必要时使用 scoped CSS
- 避免全局样式污染

**代码质量**：
- 包含必要注释，逻辑清晰
- 无 ESLint 和 TypeScript 错误
- 代码格式规范，使用 Prettier 格式化
```

16. **参考示例**
    - 提供完整的组件代码示例或参考现有代码

### 步骤 7: 测试指南

17. **测试要求**
    - 说明测试的类型和环境

18. **测试用例**
    - 列出主要的测试用例
    - 覆盖功能、边界情况

19. **手动测试步骤**
    - 提供详细的测试步骤
    - 包括正常流程和异常流程

### 步骤 8: 完成标准

20. **定义 DoD**
    - 使用 checklist 形式
    - 覆盖功能、代码质量、测试等方面

示例：
```markdown
- [ ] 所有实现任务都已完成并打勾
- [ ] 所有验收标准都已满足并验证通过
- [ ] 代码符合项目前端规范（.cursor/rules/front.mdc）
- [ ] 无 ESLint 和 TypeScript 错误
- [ ] 代码已添加必要注释
- [ ] 所有测试用例都已通过
- [ ] 边界情况都已处理并测试
- [ ] 浏览器兼容性测试通过（Chrome、Firefox、Safari、Edge）
- [ ] UI 与设计稿一致（如有设计稿）
- [ ] 代码已提交到版本控制系统
- [ ] Story 状态已更新为 Done
```

### 步骤 9: 依赖关系

21. **说明依赖**
    - 依赖的 Story
    - 依赖的 API
    - 阻塞的 Story

### 步骤 10: 审查和输出

22. **质量检查**
    - [ ] 完整性：所有部分都已填写
    - [ ] 自包含性：开发人员无需查阅其他文档
    - [ ] 可执行性：任务清晰、可操作
    - [ ] 大小检查：Story 大小为 4 小时（0.5 人天）

23. **输出文档**
    - 使用 `*doc-out` 命令输出 Story 文档
    - 保存到 docs/stories/{epic_num}.{story_num}.{story_title}.md
    - 提交到版本控制系统

### 步骤 11: 交接给开发人员

24. **通知开发人员**
    - Story 文档已完成
    - 可以开始开发

## 质量标准

Story 文档应该达到以下标准：

### 完整性
- [ ] 所有必要部分都已填写
- [ ] 开发指南信息完整
- [ ] 验收标准清晰
- [ ] 任务分解合理

### 自包含性
- [ ] 开发人员无需查阅 Epic 文档
- [ ] 技术细节充分
- [ ] 代码示例足够
- [ ] API 信息完整

### 可执行性
- [ ] 任务清晰、可操作
- [ ] 验收标准可测试
- [ ] 完成标准明确
- [ ] 依赖关系清晰

### 大小适中
- [ ] Story 大小为 4 小时（0.5 人天）
- [ ] 不过大也不过小
- [ ] 功能完整

## 常见问题

### Q: Story 大小如何控制？
A: 原则上 Story 的开发时间控制在 4 小时（0.5 人天）。如果预估超过 4 小时，必须拆分为多个 Story。如果明显少于 4 小时（如 1-2 小时），考虑是否可以与其他 Story 合并，或者功能是否足够完整。

### Q: 开发指南要写到什么程度？
A: 要写到开发人员无需查阅 Epic 或其他文档即可完成开发的程度。包括：技术栈、组件结构、Element Plus 组件使用、API 集成（含代码示例）、数据处理、校验规则、边界情况、代码规范、参考示例。

### Q: 任务分解到什么粒度？
A: 任务应该清晰、具体、可操作。大任务可以分解为子任务。例如："实现数据展示"可以分解为"定义数据类型"、"实现表格组件"、"调用 API"、"处理 loading 状态"等子任务。

### Q: 验收标准如何编写？
A: 验收标准应该清晰、具体、可测试。每个 AC 只描述一个验证点。使用明确的动词（展示、支持、显示等）。覆盖功能、UI、数据、边界情况。

### Q: Story 之间的依赖关系如何处理？
A: 在 Story 文档的"依赖关系"部分明确说明。开发时应该按依赖顺序进行。如果一个 Story 依赖另一个 Story，应该先完成被依赖的 Story。

## 成功标准

任务成功完成的标准：
1. 产出了完整的 Story 文档（docs/stories/{epic_num}.{story_num}.{story_title}.md）
2. 文档结构遵循 my-story-tmpl.yaml 模板
3. Story 描述清晰，用户故事明确
4. 验收标准清晰、具体、可测试
5. 实现任务分解合理，任务清晰可操作
6. 开发指南完整，包含所有必要的技术信息
7. 技术栈、组件结构、API 集成说明清晰
8. 提供了充分的代码示例
9. 数据处理、校验规则、边界情况都有说明
10. 代码规范引用正确
11. 测试指南完整
12. 完成标准明确
13. 依赖关系清晰
14. 开发人员可以直接根据 Story 文档进行开发
15. Story 大小为 4 小时（0.5 人天）
16. 文档质量达标，通过质量检查

## 注意事项

1. **自包含原则**：Story 必须包含开发人员需要的所有信息，无需查阅其他文档
2. **提取而非重写**：从 Epic 文档中提取信息，不要重新创造
3. **技术细节**：提供足够的技术细节和代码示例
4. **大小控制**：Story 大小控制在 4 小时（0.5 人天）
5. **遵循规范**：严格遵循项目前端开发规范
6. **任务分解**：将 Story 分解为清晰的任务和子任务
7. **验收标准**：验收标准必须清晰、可测试
8. **依赖关系**：明确 Story 的依赖关系
9. **代码示例**：提供完整的代码示例，而不是伪代码
10. **边界情况**：不要遗漏边界情况的处理

