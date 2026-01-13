# BMad 驱动前端开发工作流程

本文档描述了从标准化需求文档到代码实现的完整工作流程,每个步骤都包含具体的执行命令。

<img width="3343" height="1925" alt="image" src="https://github.com/user-attachments/assets/988f5032-85a9-413d-82e3-feff4063d384" />


**前置条件**: 标准化需求文档已在需求管理仓库中完成，存放在 `docs/spec-prd/{项目名称}-标准化需求.md`

---

## 步骤 1: 标准化前端技术方案

**Agent**: `@my-technical-solution-frontend` + `@my-api-analyzer`  
**输入文件**: `docs/spec-prd/{项目名称}-标准化需求.md`（状态必须为 Approved）  
**输出文件**: 
- `docs/front-technical/{项目名称}-前端技术方案.md`（主文档，包含完整 API 定义）
- `docs/epic-index/{项目名称}-Epic索引.md`（自动生成，用于导航，gitignore）

**说明**: 基于标准化需求 PRD 生成详细的前端技术方案，按 Epic 组织内容，具体到文件级别的实现规划，参考项目 cursor rules 和共享组件库。采用三步生成模式：生成框架 → 补充详细内容 → 集成 API 定义。

**重要**：技术方案采用**三步生成模式**，避免一次性生成内容过大导致不稳定，同时确保 API 定义完整：

### 第一步：生成框架和 Epic 列表

**执行 Prompt**:
```
@my-technical-solution-frontend *create-framework docs/spec-prd/{项目名称}-标准化需求.md
```


**输出**：
- 生成技术方案框架文档（包含 Epic 表格、依赖图、各 Epic 占位符）
- 生成 Epic 索引文件到 `docs/epic-index/` 目录

### 第二步：补充所有 Epic 详细内容

**执行 Prompt**:
```
@my-technical-solution-frontend *expand-all
```

**输出**：
- 完整的技术方案文档（API 部分使用占位符）
- **Status**: Draft
- **API Status**: Draft

### 第三步：集成 API 接口定义

**模式一：从接口文档导入**（推荐，如果有现成的接口文档）

**执行 Prompt**:
```
@my-technical-solution-frontend *integrate-api-doc docs/api/{接口文档名称}.md
```

**说明**：
- 从提供的接口文档（Markdown/Excel/Word）中提取 API 定义
- 回填到技术方案文档的 API 占位符位置
- 支持格式：Markdown、Excel、Word
- 接口文档应包含：接口路径、请求方法、参数、返回值
- 执行时 agent 会采用 API Analyzer 角色（详见 my-api-analyzer.mdc）

**模式二：智能 API 集成**（推荐，自动检测项目配置并选择最佳方式）

**执行 Prompt**:
```
@my-technical-solution-frontend *integrate-api-apifox
```

**说明**：
- AI 自动检测项目配置（是否有 openapi-ts-request.config.ts）
- 对于 EOR A/B/C 端：使用 OpenAPI 自动生成模式（pnpm openapi + 代码分析）
- 对于 Contractor 系列：使用 Apifox MCP 查询模式
- 支持混合项目（EOR + Contractor 同时涉及）
- 智能匹配功能需求与接口定义，回填到技术方案
- 执行时 agent 会采用 API Analyzer 角色（详见 my-api-analyzer.mdc）
- 详细执行流程见任务文档：`.bmad-core/tasks/integrate-api-apifox.md`

**模式三：从后端技术方案提取** ✨ 新增（推荐，如果后端已完成技术方案但接口文档未整理）

**执行 Prompt**:
```
@my-technical-solution-frontend *integrate-api-backend-doc docs/api/{后端技术方案文件名}.md
```

**说明**：
- 从后端标准化技术方案文档中提取接口定义
- 自动识别接口设计章节（2.X.3. 接口设计）
- 提取接口设计表格和 JSON 示例
- 支持新增/修改接口的识别
- 智能匹配功能描述，自动回填接口定义
- 执行时 agent 会采用 API Analyzer 角色（详见 my-api-analyzer.mdc）

**完成后状态**：API Status: Draft（待人工审核）

---

**状态验证**（两步审核）：

**第一步：审核 API 定义**
- 验证所有 API 占位符是否已替换为具体定义
- 确认接口 URL、method、参数、返回值的准确性
- 确认接口定义与后端一致
- 审核通过后，手动将 **API Status: Draft → Approved**

**第二步：审核整体文档**
- 确认技术方案的完整性和可行性
- 验证 Epic 划分的合理性
- 确认验收标准的明确性
- 审核通过后，手动将 **Status: Draft → Approved**

**⚠️ 重要**：两个状态都为 Approved 后才能进入下一步（Review 或 Story 生成）

---

## 步骤 1.5: 技术方案 Review（必须执行）

**Agent**: `@my-technical-solution-reviewer`  
**输入文件**: `docs/front-technical/{项目名称}-前端技术方案.md`（Status: Draft, API Status: Approved）  
**输出结果**: 直接修改技术方案文档，对无法自动修复的问题在文档中添加 `⚠️ Review 提醒` 标注  
**说明**: 对技术方案进行多维度审查，自动修复明确的问题，对需要确认的问题添加标注。**Review 是必须执行的步骤**，分为 3 个专项维度，按顺序执行。

### Review 执行步骤（按顺序）

#### 步骤 1：需求与技术方案匹配 Review

**执行 Prompt**:
```
@my-technical-solution-reviewer *review-requirement
```

**审查重点**：
- PRD 功能点是否在技术方案中完整体现
- 技术方案对业务规则、流程的理解是否与 PRD 一致
- 前端是否参与的判断是否合理（前端主导/前端配合/纯后端改造）
- Epic 之间的依赖关系是否正确、是否有循环依赖

#### 步骤 2：现有实现与技术方案设计 Review

**执行 Prompt**:
```
@my-technical-solution-reviewer *review-implementation
```

**审查重点**：
- 是否充分分析了现有代码实现
- 文件操作类型是否正确（新建/修改/复用）
- 是否复用了现有架构模式
- 是否避免了重复造轮子
- 技术选型是否符合项目规范

#### 步骤 3：共享组件影响范围 Review

**执行 Prompt**:
```
@my-technical-solution-reviewer *review-shared
```

**审查重点**：
- 是否识别了所有共享资源修改
- 是否列出了所有受影响的应用/模块
- 是否提供了详细的回归测试计划
- 影响范围分析是否完整

#### 步骤 4：接口使用与完善性 Review

**执行 Prompt**:
```
@my-technical-solution-reviewer *review-api
```

**审查重点**：
- **接口使用合理性**（重点）：
  - 接口调用时机是否合理（页面加载时、用户操作时、数据变更时）
  - 接口参数传递方式是否与技术方案实现匹配
  - 接口返回值处理是否完整（数据映射、错误处理、loading状态）
  - 接口调用位置是否合理（组件、页面、hooks）
- **接口定义完整性**（重点）：
  - 接口定义是否完整（请求参数、返回值、错误码）
  - 与后端对接后，接口定义是否包含了所有必要的字段
  - 字段说明是否详细（字段名称、类型、是否必填、说明）
- **接口变更说明完整性**（重点）：
  - 与后端对接后，接口变更说明是否完整
  - 变更说明是否包含新增字段、修改字段、删除字段、行为变更
  - 变更说明是否说明了变更的原因和影响
- 接口来源与状态是否明确（现有接口/后端本次提供/缺失待确认）
- 接口调用流程是否合理（调用顺序、依赖关系、错误处理）

---

**Review 完成后**：
- 根据 Review 结果修改技术方案
- 解决所有 `⚠️ Review 提醒` 标注的问题
- 确认技术方案状态为 **Status: Approved** 和 **API Status: Approved**
- 进入下一步（下载原型图）

    ↓

## 步骤 2: 下载技术方案中的原型图到本地

**操作**: 执行图片下载脚本，将技术方案中的在线原型图下载到本地  
**输入文件**: `docs/front-technical/{项目名称}-前端技术方案.md`（状态必须为 Approved，API Status 必须为 Approved）  
**输出文件**: `docs/front-technical/{项目名称}-前端技术方案-local.md`（带 -local 后缀的本地版本）  
**说明**: 将技术方案中的在线图片链接（如语雀、Figma 等）下载到本地 `docs/front-technical-images/` 目录，并生成使用本地图片链接的技术方案副本。这样可以确保后续 Epic 和 Story 拆分时，AI 能够直接读取图片内容进行参考。

**执行命令**:
```bash
node scripts/download-md-images.js
```

**重要说明**:
- 脚本会自动处理 `docs/front-technical/` 目录下所有不带 `-local` 后缀的 `.md` 文件
- 图片会下载到 `docs/front-technical-images/` 目录
- 生成的本地版本文件名为 `{原文件名}-local.md`
- 原始技术方案文件保持不变，方便后续更新
- **后续 Story 生成时，请使用 `-local.md` 版本作为输入文件**

    ↓

## 步骤 3: Story 生成（直接从技术方案）

**说明**: 由于技术方案文档（第三章节）已经包含了详细的 Epic 设计（Epic 概述、前端改动说明、实施方案、验收标准等），**无需再生成独立的 Epic 文档**，可以直接从技术方案生成 Story。

**Agent**: `@my-sm-frontend`  
**输入文件**: 
- `docs/front-technical/{项目名称}-前端技术方案-local.md`（**使用带 -local 后缀的本地版本**，状态必须为 Approved，API Status 必须为 Approved）
- `docs/epic-index/{项目名称}-Epic索引.md`（自动生成的索引文件，用于快速定位 Epic）

**输出文件**: `docs/stories/{Epic编号}.{Story编号}.{Story标题}.md`  
**说明**: 直接基于技术方案中的 Epic 详细设计生成 Story，继承原型图链接和技术方案细节。Agent 会自动分析 Epic 内容，判断是否需要拆分，并自动创建所有 Story。

**执行 Prompt**（为每个 Epic 执行一次）:
```
@my-sm-frontend *create-story Epic1
```

    ↓

## 步骤 4: Story 状态审核

**操作**: 人工审核 Story 文档，确认无误后将状态从 `Draft` 修改为 `Approved`  
**Story 状态**: Draft → Approved（人工审核）

**说明**: 由于 API 定义已在步骤 3 完成并审核通过，Story 中的 API 部分应继承自技术方案，无需再次分析。人工审核时需确认 Story 内容完整、功能描述清晰、与技术方案一致。

    ↓

## 步骤 5: 代码实现

**Agent**: `@my-dev-frontend`  
**输入文件**: 
- `docs/stories/{Story编号}.{Story标题}.md`（状态必须为 Approved）
- `docs/front-technical/{项目名称}-前端技术方案-local.md`（可选，用于获取更详细的 Epic 设计和原型图）

**说明**: Agent 会根据 Story 文档进行代码实现，Story 文档包含了所有必要的信息（实现任务、开发指南、实施示例代码、验收标准等）。Agent 会严格按照原型图还原、参考实施示例代码的思路进行代码实现。

**执行 Prompt**:
```
@my-dev-frontend *implement-story {Story文件}
```

**示例**:
- `@my-dev-frontend *implement-story docs/stories/1.1.账单列表-待创建tab管理.md`

**执行流程**:
1. Agent 读取 Story 文档，理解所有内容（实现任务、开发指南、验收标准等）
2. Agent 读取 Story 中引用的本地原型图，理解设计细节
3. Agent 按照 Story 中的实现任务顺序，逐个完成任务：
   - 参考实施示例代码（伪代码）的思路
   - 根据实际代码库架构实现代码
   - 参考原型图进行 UI 还原
   - 验证功能是否符合验收标准
   - 更新任务复选框
5. Agent 验证所有验收标准是否满足
6. Agent 更新 Story 文档中的任务复选框和文件清单

---

## 文件目录说明

- **`docs/spec-prd/`**: 标准化需求目录（提交到版本控制）
  - `{项目名称}-标准化需求.md`: 标准化后的需求文档（从需求管理仓库获取）
- **`docs/epic-index/`**: Epic 索引文件目录（gitignore，不提交到版本控制）
  - `{项目名称}-Epic索引.md`: Epic 索引文件（自动生成，用于快速定位技术方案中的 Epic）
- **`docs/front-technical/`**: 前端技术方案目录（提交到版本控制）
  - `{项目名称}-前端技术方案.md`: 按 Epic 组织的完整技术方案文档（含完整 API 定义和详细 Epic 设计，使用在线图片链接）
  - `{项目名称}-前端技术方案-local.md`: 带本地图片的技术方案文档（gitignore，不提交到版本控制，用于 Story 生成）
- **`docs/front-technical-images/`**: 技术方案原型图本地存储目录（gitignore，不提交到版本控制）
  - 存储从在线链接下载的原型图文件
- **`docs/api/`**: 接口文档目录（可选，如果使用文档模式集成 API）
- **`docs/stories/`**: Story 文档目录（gitignore，不提交到版本控制）

**注意**: 由于技术方案已包含详细的 Epic 设计，**不再需要独立的 Epic 文档目录**（`docs/epics/`），Story 直接从技术方案生成。
