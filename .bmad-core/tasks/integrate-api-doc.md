# 从后端标准化接口文档集成 API 定义任务

> **角色说明**: 执行此任务时，应采用 API Analyzer 的专业角色和原则（详见 my-api-analyzer.mdc）

## 任务目标

从后端标准化接口文档（OpenAPI 3.0 规范）和前端已实现代码中提取 API 定义，**按 Epic 顺序**逐个替换技术方案中的 API 占位符。

**核心原则**：
1. **简洁替换**：在 Epic 实施方案中，只替换 API 调用为实际接口路径或代码引用
2. **详细补充**：在"四、API 需求汇总"章节补充完整的接口定义（参数、返回值、错误码）
3. **缺失前置**：缺失接口只在文档顶部用简单表格列出，不展开详细说明

## 输入

- **前端技术方案文档路径**: 包含 API 需求占位符的技术方案文档
- **后端接口文档路径**: 遵循 OpenAPI 3.0 规范的标准化接口文档

## 输出

1. **更新后的前端技术方案文档**
   - **Epic 实施方案**：API 占位符被简洁替换（接口路径或代码引用）
   - **API 需求汇总**：补充完整的接口定义（参数、返回值、错误码）
   - API Status 保持 Draft（待人工审核）

2. **缺失接口清单**（如有）
   - 在文档最前面（文档信息表格之后）插入简洁的缺失接口表格
   - 只列出关键信息：序号、功能描述、涉及Epic、优先级
   - 不展开详细说明

## 执行步骤

### 第一步：准备工作 - 解析接口源

#### 1.1 解析后端接口文档

读取后端接口文档（OpenAPI 3.0 规范），构建接口索引：

```typescript
// 接口索引结构示例
const backendApiIndex = {
  "/api/module/action": {
    method: "POST",
    summary: "接口功能描述",
    operationId: "operationId",
    status: "✅ 已验证",
    codeLocation: "Controller.java:行号",
    // 完整定义（用于后续补充到 API 需求汇总章节）
    fullDefinition: { /* 请求参数、返回值、错误码等 */ }
  },
  // ... 其他接口
};
```

**提取内容**：
- 接口路径 + 请求方法（用于快速匹配）
- 接口描述（用于功能匹配）
- 实现状态、代码位置（用于标注）
- 完整定义（用于后续补充到 API 需求汇总）

#### 1.2 识别前端已实现接口

> **重要**：不要仅依赖 Epic 实施方案中的代码示例，需要全面扫描前端代码库

扫描前端代码，构建已实现接口索引：

```typescript
// 前端已实现接口索引示例
const frontendApiIndex = {
  "apiMethodName": {
    path: "/api/module/action",
    method: "POST",
    definedIn: "src/api/modules/module.ts:行号",
    typeFrom: "@hiwork/utils (ApiType)",
    usedIn: ["src/pages/module/index.vue:行号"],
    // 从类型定义中提取的结构
    requestType: "RequestDto",
    responseType: "ResponseVo",
  },
  // ... 其他接口
};
```

**识别方法**：

> **参考**：详细的 API 搜索策略和方法，请参考 `.bmad-core/utils/search-api-functions.md`

1. **搜索相关接口**（参考 `.bmad-core/utils/search-api-functions.md`）：
   - **使用语义搜索**：根据功能描述使用语义搜索工具查找相关接口
   - **搜索范围**：在 API 模块文件、类型文件、现有代码实现中搜索
   - **搜索策略**：优先匹配现有代码中已使用的接口，如果语义搜索未找到，再考虑使用关键词搜索作为补充

2. **提取 API 函数信息**：
   - API 函数名
   - 接口路径（从函数定义中提取）
   - 请求方法（从函数定义中提取）
   - 定义位置（精确到文件和行号）

3. **查找调用位置**：
   - 在整个项目中搜索该 API 函数的调用
   - 记录所有调用位置（文件路径 + 行号）

4. **提取类型定义**（如果有）：
   - 识别类型定义来源（如 `@hiwork/utils`）
   - 提取请求参数类型和返回值类型

**扫描范围**（参考 `.bmad-core/utils/search-api-functions.md`）：
- ✅ API 模块文件（`src/api/modules/*.ts`、`src/apis/*.ts`、`packages/utils/src/api/modules/*.ts`）
- ✅ API 类型文件（`src/api/types/*.ts`、`packages/utils/src/api/types/*.ts`）
- ✅ 统一的 API 导出文件（`src/apis/index.ts`）
- ✅ Epic 实施方案中提到的文件
- ✅ 与功能相关的其他文件

#### 1.3 深度分析前端已实现接口

> **重要**：对于前端已实现的接口，必须进行深度分析，提取完整的接口信息  
> **参考**：详细的 API 搜索策略和方法，请参考 `.bmad-core/utils/search-api-functions.md`

**分析步骤**：

1. **定位 API 函数定义**（参考 `.bmad-core/utils/search-api-functions.md`）
   - 使用语义搜索根据功能描述查找相关接口
   - 在 API 模块文件中找到函数定义
   - 记录精确的行号

2. **提取类型定义**（参考 `.bmad-core/utils/search-api-functions.md`）
   - 识别类型定义来源（如 `@hiwork/utils`）
   - 在类型文件中找到对应的类型定义
   - 提取请求参数类型和返回值类型

3. **解析接口路径和方法**
   - 从函数名推断（如 `postApiCompanyDetail` → `POST /api/company/detail`）
   - 或从函数实现中提取

4. **提取参数结构**
   - 从类型定义中提取所有请求参数
   - 标注参数类型、是否必填、字段说明
   - 识别嵌套对象的结构

5. **提取返回值结构**
   - 从类型定义中提取返回值结构
   - 标注字段类型和说明
   - 识别数组和嵌套对象的结构

6. **查找所有调用位置**（参考 `.bmad-core/utils/search-api-functions.md`）
   - 在整个项目中搜索该 API 函数的调用
   - 记录所有调用位置（文件路径 + 行号）
   - 分析调用模式（组件传参、参数格式化函数、直接调用、Hook 封装等）

**示例**：

```typescript
// 在 src/apis/index.ts:123 找到定义
export const postApiCompanyDetail = (params: ApiTypeEorA['postApiCompanyDetail']['request']) => {
  return request.post<ApiTypeEorA['postApiCompanyDetail']['response']>('/api/company/detail', params);
};

// 从 @hiwork/utils 的 ApiTypeEorA 中提取类型定义
type Request = {
  companyId: string; // 必填 - 企业ID
  includeDetail?: boolean; // 可选 - 是否包含详情
};

type Response = {
  companyId: string; // 企业ID
  companyName: string; // 企业名称
  registeredAddress: string; // 注册地址
  // ... 其他字段
};

// 查找调用位置
// - src/pages/company/detail.vue:45
// - src/pages/company/edit.vue:78
```

### 第二步：按 Epic 顺序处理 API 需求

> **关键**：按照技术方案中的 Epic 顺序（EPIC-1 → EPIC-2 → ... → EPIC-9），逐个处理每个 Epic 中的 API 调用。

#### 2.1 读取 Epic 列表

从技术方案的"Epic 划分"章节提取 Epic 列表和顺序：

```
EPIC-1: 功能模块A
EPIC-2: 功能模块B
EPIC-3: 功能模块C
...
```

#### 2.2 逐个处理 Epic

对每个 Epic，按以下步骤处理：

**步骤 A：识别 Epic 中的 API 调用**

在 Epic 的"实施方案"代码示例中查找 API 调用：

```typescript
// 示例：在 Epic 的实施方案中找到
const { data } = await API.methodNameA({...});
const { data } = await API.methodNameB({...});
```

提取：
- API 函数名（如 `methodNameA`）
- 功能描述（从注释或上下文推断）

**步骤 B：三源匹配接口**

对每个 API 调用，按优先级查找：

1. **优先级 1：后端接口文档**
   - 在后端接口索引中查找匹配的接口
   - 匹配规则：基于接口路径或功能描述
   - 找到则标记：✅ 后端已实现
   - **同时检查前端是否已有实现**：如果前端也有对应的 API 函数，需要对比分析变更

2. **优先级 2：前端已实现代码**
   - 在前端接口索引中查找（参考 `.bmad-core/utils/search-api-functions.md`）
   - 使用语义搜索根据功能描述查找相关接口
   - 基于 API 函数名或接口路径匹配
   - **重要**：即使在 Epic 代码示例中没有直接调用，也要扫描整个前端代码库
   - 找到则标记：📦 前端已实现

3. **优先级 3：缺失**
   - 两者都未找到，标记：❌ 缺失待确认
   - 记录到缺失接口清单

**特别注意**：
- 不要仅依赖 Epic 实施方案中的代码示例来判断前端是否已实现
- 需要扫描整个前端代码库（特别是 `src/api/` 或 `src/apis/` 目录）
- 对于功能相关的接口（如"企业管理"相关），要检查对应的 API 模块文件（如 `src/api/modules/company.ts`）

**步骤 C：简洁替换 API 占位符 + 变更分析**

在 Epic 的实施方案中，用简洁的方式替换 API 调用：

- **后端已实现**：添加简短注释说明接口路径
  - **如果前端也有实现**：分析后端接口的变更，判断前端代码是否需要调整
- **前端已实现**：添加简短注释说明代码位置
- **缺失待确认**：添加 TODO 注释

**变更分析（重要）**：
当后端接口文档中的接口在前端也有实现时，需要对比分析：

1. **请求参数变更**：
   - 后端新增了哪些参数？
   - 前端调用时是否需要传递这些新参数？
   - 如果需要，调整技术方案设计与实现

2. **返回值变更**：
   - 后端新增了哪些返回字段？
   - 前端是否需要处理这些新字段？
   - 如果需要，调整技术方案设计与实现

示例见"第三步"

### 第三步：简洁替换 Epic 中的 API 占位符

在每个 Epic 的实施方案中，用简洁的注释替换 API 调用，**不展开详细参数说明**。

#### 格式 1：后端已实现（✅）

**情况 A：前端未实现，需要新增**
```typescript
// API: POST /api/module/action (✅ 后端已提供，详见 API 需求汇总)
const { data } = await API.methodName({
  // 请求参数
});
```

**情况 B：前端已有实现，后端有变更**
```typescript
// API: POST /api/module/action (✅ 后端已提供，详见 API 需求汇总)
// ⚠️ 需要调整：后端新增了 field1、field2 参数，需要在调用时传递
// 前端已有: API.methodName (src/api/modules/module.ts:行号)
const { data } = await API.methodName({
  // 原有参数
  existingParam: value,
  // ✨ 新增参数
  field1: newValue1,
  field2: newValue2,
});

// ⚠️ 需要调整：后端返回值新增了 newField 字段，需要在界面上展示
// 处理新增的返回字段
const newField = data.newField; // ✨ 新增字段处理
```

**情况 C：前端已有实现，后端无变更**
```typescript
// API: POST /api/module/action (✅ 后端已提供，无变更)
// 前端已有: API.methodName (src/api/modules/module.ts:行号)
const { data } = await API.methodName({
  // 请求参数
});
```

#### 格式 2：前端已实现（📦）

```typescript
// API: POST /api/module/action (📦 前端已实现，详见 API 需求汇总)
// 函数: API.methodName | 定义: src/apis/index.ts:行号 | 类型: @hiwork/utils
const { data } = await API.methodName({
  // 请求参数
});
```

#### 格式 3：缺失待确认（❌）

```typescript
// TODO: API 缺失 - 功能描述 (详见文档顶部缺失接口清单)
const data = []; // 临时方案：使用 Mock 数据
```

**替换原则**：
1. **只添加一行注释**：说明接口路径和来源
2. **不展开参数**：参数说明统一在"API 需求汇总"章节补充
3. **保持代码完整**：不删除原有的 API 调用代码

### 第四步：补充完整接口定义到 API 需求汇总

对每个 Epic 的"前端改动说明"或"实施方案"章节，根据接口来源补充接口定义：

**补充位置**：在 Epic 的实施方案代码示例中，找到 API 调用位置，在其上方或附近添加接口定义说明。

**补充格式（根据接口来源不同）**：

#### 格式 1：后端已实现接口（✅ 后端已实现）

**情况 A：前端未实现，需要新增**

```typescript
// ============ 接口定义（✅ 后端已实现）============
// 接口：接口功能描述
// 路径：POST /api/module/action
// 实现状态：✅ 已验证
// 代码位置：Controller.java:行号
// 来源：后端接口文档（文档名称.md）
//
// 请求参数（RequestDto）：
// - param1: type (必填) - 参数说明
// - param2: type (可选) - 参数说明
// - ... 其他参数
//
// 返回值（ResponseVo）：
// - field1: type - 字段说明
// - field2: Array - 列表说明
//   - subField1: type - 字段说明
//   - ... 其他字段
//
// 错误码：
// - CODE001: 错误描述
// ===================================

// 实际调用代码
const { data } = await API.methodName({
  param1: value1,
  param2: value2,
});
```

**情况 B：前端已有实现，后端有变更**

```typescript
// ============ 接口定义（✅ 后端已实现，有变更）============
// 接口：接口功能描述
// 路径：POST /api/module/action
// 实现状态：✅ 已验证
// 代码位置：Controller.java:行号
// 来源：后端接口文档（文档名称.md）
// 前端已有：API.methodName (src/api/modules/module.ts:行号)
//
// ⚠️ 变更说明：
// 1. 请求参数新增：field1、field2
// 2. 返回值新增：newField1、newField2
// 3. 前端需要调整的地方：
//    - 调用时传递新增参数 field1、field2
//    - 处理返回值中的 newField1、newField2
//
// 请求参数（RequestDto）：
// - param1: type (必填) - 参数说明（原有）
// - param2: type (可选) - 参数说明（原有）
// - field1: type (可选) - ✨新增参数说明
// - field2: type (可选) - ✨新增参数说明
// - ... 其他参数
//
// 返回值（ResponseVo）：
// - field1: type - 字段说明（原有）
// - field2: Array - 列表说明（原有）
//   - subField1: type - 字段说明（原有）
//   - newField1: type - ✨新增字段说明
//   - newField2: type - ✨新增字段说明
//   - ... 其他字段
//
// 错误码：
// - CODE001: 错误描述
// ===================================

// ⚠️ 需要调整的调用代码
const { data } = await API.methodName({
  param1: value1,
  param2: value2,
  // ✨ 新增参数
  field1: newValue1,
  field2: newValue2,
});

// ⚠️ 需要处理新增的返回字段
const newField1 = data.newField1; // ✨ 新增字段处理
const newField2 = data.newField2; // ✨ 新增字段处理
```

#### 格式 2：前端已实现接口（📦 前端已实现）

```typescript
// ============ 接口定义（📦 前端已实现）============
// 接口：接口功能描述
// 路径：POST /api/module/action
// API 函数：API.methodName
// 定义位置：src/apis/index.ts:行号
// 类型定义：@hiwork/utils (ApiType)
// 调用位置：
//   - src/pages/module/page1.vue:行号
//   - src/pages/module/page2.vue:行号
//
// 请求参数（从类型定义推断）：
// - param1: type (必填) - 参数说明
// - param2: type (可选) - 参数说明
// - ... 其他参数
//
// 返回值（从类型定义推断）：
// - field1: type - 字段说明
// - field2: Array - 列表说明
//   - subField1: type - 字段说明
//   - ... 其他字段
//
// 备注：该接口在前端代码中已实现，但后端接口文档中未找到对应定义，
//       建议与后端确认是否需要更新接口文档
// ===================================

// 实际调用代码
const { data } = await API.methodName({
  param1: value1,
  param2: value2,
});
```

### 第四步：补充完整接口定义到 API 需求汇总

在"四、API 需求汇总"章节，为每个接口补充完整的定义：
- ✅ 后端已实现的接口：补充完整的参数、返回值、错误码定义
- 📦 前端已实现的接口：**必须详细标注**函数名、定义位置、类型定义、调用位置、参数和返回值结构

**补充格式**：

```markdown
### 4.1 模块相关API

| 功能描述 | 接口路径 | 请求方法 | 涉及Epic | 接口来源 | 实现状态 | 关键变更 | 备注 |
|---------|---------|---------|---------|---------|---------|---------|------|
| 功能A | /api/module/actionA | POST | EPIC-1, EPIC-2 | ✅ 后端已实现 | ✅ 已验证 | 新增字段说明 | 功能备注 |
| 功能B | /api/module/actionB | POST | EPIC-3 | 📦 前端已实现 | API.methodNameB | 定义位置: src/apis/index.ts:行号 | 后端文档待更新 |
| 功能C | - | - | EPIC-4 | ❌ 缺失待确认 | - | - | 详见文档顶部缺失接口清单 |

#### 详细接口定义

**功能A** (POST /api/module/actionA)

- **接口来源**: ✅ 后端已实现
- **实现状态**: ✅ 已验证
- **代码位置**: Controller.java:行号
- **请求参数** (RequestDto):
  - param1: type (必填) - 参数说明
  - param2: type (可选) - 参数说明
  - param3.field: type (可选) - ✨新增字段说明
  - ... 其他参数

- **返回值** (ResponseVo):
  - field1: type - 字段说明
  - field2: Array - 列表说明
    - subField1: type - 字段说明
    - subField2: type - ✨新增字段说明
    - ... 其他字段

- **错误码**:
  - CODE001: 错误描述

---

**功能B** (POST /api/module/actionB)

- **接口来源**: 📦 前端已实现
- **API 函数**: `API.methodNameB`
- **定义位置**: `src/apis/index.ts:行号`
- **类型定义**: `@hiwork/utils (ApiType)`
- **调用位置**: 
  - `src/pages/module/page1.vue:行号`
  - `src/pages/module/page2.vue:行号`
- **请求参数** (从类型定义推断):
  - param1: type - 参数说明
  - param2: type - 参数说明
- **返回值** (从类型定义推断):
  - field1: type - 字段说明
  - field2: type - 字段说明
- **备注**: 该接口在前端代码中已实现，但后端接口文档中未找到对应定义，建议与后端确认是否需要更新接口文档

---

**说明**：
- ✅ 后端已实现的接口：补充完整的接口定义（参数、返回值、错误码）
- 📦 前端已实现的接口：**必须详细标注**：
  - API 函数名（如 `API.methodNameB`）
  - 定义位置（精确到文件和行号）
  - 类型定义来源（如 `@hiwork/utils`）
  - 调用位置（哪些文件在使用）
  - 从类型定义中提取的参数和返回值结构
- ❌ 缺失待确认的接口：只在表格中列出，引导查看文档顶部
```

### 第五步：在文档顶部插入简洁的缺失接口表格

> **关键**：只用一个简单表格列出缺失接口，不展开详细说明

如果发现缺失接口，在文档最前面（文档信息表格之后）插入：

```markdown
## ⚠️ 待确认的缺失接口

> **重要提示**：以下接口在前端技术方案中有需求，但在后端接口文档和前端代码中均未找到定义，请与后端确认。

| 序号 | 功能描述 | 涉及Epic | 优先级 |
|-----|---------|---------|--------|
| 1 | 功能A | EPIC-X | P1 |
| 2 | 功能B | EPIC-Y | P1 |
| 3 | 功能C | EPIC-Z | P2 |

**说明**：请与后端确认这些接口的实现状态，或评估是否可以使用现有接口替代。
```

**注意**：
- **不展开详细说明**：不写"功能需求"、"前端调用位置"、"建议接口设计"等详细内容
- **只列关键信息**：序号、功能描述、涉及Epic、优先级
- **简洁明了**：让用户一眼看出缺失哪些接口

### 第六步：统计和验证

1. 统计接口集成情况：
   - ✅ 后端已实现：X 个
   - 📦 前端已实现：Y 个（后端文档可能需要更新）
   - ❌ 缺失待确认：Z 个（后端和前端都未实现）

2. 验证补充的接口定义：
   - 检查接口路径、方法是否正确
   - 检查请求参数是否包含前端所需的筛选条件
   - 检查返回值是否包含前端所需的字段
   - 检查错误码是否完整

3. 特别提示：
   - 对于"📦 前端已实现"的接口：
     - 必须精确标注 API 函数名、定义位置、类型定义来源、调用位置
     - 从类型定义中提取参数和返回值结构
     - 提醒用户可能需要与后端确认是否需要更新接口文档
   - 对于"❌ 缺失待确认"的接口，引导用户查看文档顶部的缺失接口清单

4. 保持 API Status 为 Draft，等待人工审核

### 第八步：保存更新后的文档

保存更新后的前端技术方案文档，确保：
- 所有 API 占位符已替换或标注为缺失
- "四、API 需求汇总"章节已更新
- 如有缺失接口，已在文档最前面插入"⚠️ 待确认的缺失接口"章节
- 文档格式保持一致，可读性良好

## 接口文档格式识别

### OpenAPI 3.0 规范（主要格式）

后端标准化接口文档遵循 OpenAPI 3.0 规范，典型结构：

```yaml
openapi: 3.0.3
info:
  title: API 标题
  version: 1.0.0

paths:
  /api/module/action:
    post:
      summary: 接口功能描述
      description: |
        详细描述...
        **变动方式**: 新增/修改
        **实现状态**: ✅ 已验证
        **代码位置**: Controller.java:行号
      operationId: operationId
      requestBody:
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/RequestDto'
      responses:
        '200':
          description: 操作成功
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ResultData'

components:
  schemas:
    RequestDto:
      type: object
      properties:
        param1:
          type: integer
          description: 参数说明
        data:
          $ref: '#/components/schemas/DataDto'
```

**解析重点**：
1. `paths` 下的每个路径对应一个接口
2. `summary` 是接口名称，`description` 包含详细说明、变动内容、实现状态
3. `requestBody.content.application/json.schema` 定义请求参数
4. `responses.200.content.application/json.schema` 定义返回值
5. `$ref` 引用 `components/schemas` 中的数据模型
6. `description` 中的 `**实现状态**: ✅ 已验证` 标注接口状态
7. `description` 中的 `**代码位置**: ...` 标注后端代码位置

### 数据模型解析

```yaml
components:
  schemas:
    DataDto:
      type: object
      description: 数据传输对象说明
      properties:
        field1:
          type: string
          description: 字段说明
          enum:
            - value1
            - value2
            - value3
        field2:
          type: string
          description: 字段说明
          maxLength: 128
      required:
        - field1
```

**解析重点**：
1. `properties` 下的每个字段对应一个参数
2. `type` 是字段类型
3. `description` 是字段说明
4. `enum` 是枚举值（如有）
5. `maxLength` 是最大长度（如有）
6. `required` 数组列出必填字段

### 错误码解析

```markdown
## 错误码定义

| 错误码 | 错误消息 | 说明 | HTTP状态码 | 实现状态 |
|---|---|---|---|---|
| CODE001 | 错误消息 | 错误说明 | 400 | ✅ 已验证 |
```

## 完成后提示

执行完成后，在控制台输出：

```
📊 接口集成统计（按 Epic 顺序处理）：
  ✅ 后端已实现：X 个
    - 前端未实现（需要新增）：X1 个
    - 前端已有实现（后端有变更，需要调整）：X2 个
    - 前端已有实现（后端无变更）：X3 个
  📦 前端已实现（后端文档缺失）：Y 个
  ❌ 缺失待确认：Z 个

📋 已处理的 Epic：
  ✅ EPIC-1: 功能模块A (X个接口)
  ✅ EPIC-2: 功能模块B (X个接口)
  ✅ EPIC-3: 功能模块C (X个接口，X个缺失)
  ...

⚠️ 缺失接口（已在文档顶部用简洁表格列出）：
  1. 功能A (EPIC-X) - P1
  2. 功能B (EPIC-Y) - P1
  3. 功能C (EPIC-Z) - P2

💡 下一步操作：
  1. 查看文档顶部的"⚠️ 待确认的缺失接口"表格
  2. 与后端确认缺失接口的实现状态
  3. 审核"四、API 需求汇总"章节的详细接口定义
  4. 审核通过后，手动将 API Status 修改为 Approved

📝 API Status: Draft（待人工审核）
```

## 注意事项

### 核心原则

1. **按 Epic 顺序处理**：严格按照技术方案中的 Epic 顺序（EPIC-1 → EPIC-2 → ...）逐个处理
2. **简洁替换**：在 Epic 实施方案中，只添加一行注释说明接口路径，不展开详细参数
3. **详细补充**：在"四、API 需求汇总"章节补充完整的接口定义（仅针对后端已实现的接口）
4. **缺失前置**：缺失接口用简洁表格在文档顶部列出，不展开详细说明

### 三源识别

5. **优先级顺序**：后端接口文档 → 前端已实现代码 → 缺失待确认
6. **前端代码扫描**：根据 Epic 实施方案中的文件路径，扫描 API 调用（如 `API.methodName(...)`）
7. **类型定义识别**：识别 API 类型定义位置（如 `@hiwork/utils`），准确标注接口来源
8. **前端接口详细标注**：对于 📦 前端已实现的接口，必须提供：
   - 完整的 API 函数名（如 `API.postApiCompanyDetail`）
   - 精确的定义位置（文件路径 + 行号）
   - 类型定义来源（如 `@hiwork/utils (ApiTypeEorA)`）
   - 所有调用位置（哪些文件在使用）
   - 从类型定义中提取的接口路径、请求方法、参数结构、返回值结构

### 格式要求

8. **突出新增字段**：使用 ✨ 标记新增或变更的字段，便于开发人员识别
9. **保持上下文**：不删除原有代码，只添加简短注释
10. **避免冗余**：同一接口在多处调用时，只在第一次出现处添加详细注释

### 验证要求

11. **验证完整性**：确保所有 Epic 中的 API 调用都有对应的标注（✅/📦/❌）
12. **验证顺序**：确保按 Epic 顺序处理，不跳过任何 Epic
13. **验证前端扫描**：不要仅依赖 Epic 代码示例，需要全面扫描前端 API 目录
14. **验证变更分析**：对于前端已有实现的接口，如果后端有变更，调整技术方案

## 示例：简洁的融合结果

### 原始技术方案（融合前）

```typescript
// 1. 初始化配置
const config = [
  {
    label: "选项A",
    value: "option-a",
    type: "TYPE_A",
  },
  // ... 其他配置
];

// 2. 获取数据列表
const { data } = await API.methodName({
  pageNum: 1,
  pageSize: 20,
  data: {
    filterField: "value",
  }
});
```

### 融合后技术方案

```typescript
// 1. 初始化配置
const config = [
  {
    label: "选项A",
    value: "option-a",
    type: "TYPE_A",
  },
  // ... 其他配置
];

// ============ 接口定义 ============
// 接口：接口功能描述
// 路径：POST /api/module/action
// 实现状态：✅ 已验证
// 代码位置：Controller.java:行号
//
// 变动内容：
// 1. RequestDto新增field1、field2字段
// 2. ResponseVo新增field3、field4字段
// 3. 查询逻辑支持按特定条件筛选
//
// 请求参数（PageRequest<RequestDto>）：
// {
//   pageNum: number (必填) - 页码，最小值1
//   pageSize: number (必填) - 每页数量，最小值1，最大值100
//   data: {
//     field1?: string - 字段说明
//     field2?: string - 字段说明，最大长度N
//     field3?: string - ✨新增字段说明
//     field4?: number - 状态说明(枚举值说明)
//     fieldList?: type[] - 列表字段说明
//     // ... 其他筛选条件
//   }
// }
//
// 返回值（PageResult<ResponseVo>）：
// {
//   code: "200",
//   message: "成功",
//   success: true,
//   data: {
//     total: number - 总记录数
//     pageNum: number - 当前页码
//     pageSize: number - 每页数量
//     pages: number - 总页数
//     list: [
//       {
//         id: string - ID
//         field1: string - 字段说明
//         field2: string - ✨新增字段说明
//         field3: number - 字段说明
//         field4: string - 字段说明
//         createTime: string - 创建时间
//         // ... 其他字段
//       }
//     ]
//   }
// }
//
// 错误码：
// - CODE001: 错误描述 (HTTP 400)
// ===================================

// 2. 获取数据列表
const { data } = await API.methodName({
  pageNum: 1,
  pageSize: 20,
  data: {
    filterField: "value",
    field3: "newValue", // 可选：新增筛选条件
  }
});
```

## 验证清单

融合完成后，请验证以下内容：

### 基础验证
- [ ] 所有 Epic 的实施方案中的 API 调用都有接口定义说明
- [ ] 新增字段使用 ✨ 标记
- [ ] "四、API 需求汇总"章节已更新完整的接口表格
- [ ] API Status 保持 Draft
- [ ] 文档格式保持一致，没有破坏原有结构

### 后端已实现接口（✅）
- [ ] 接口定义包含：路径、方法、实现状态、代码位置、请求参数、返回值、错误码
- [ ] 从后端接口文档中准确提取了参数和返回值结构
- [ ] 标注了所有新增或变更的字段
- [ ] **如果前端已有实现**：
  - [ ] 对比分析了后端接口的变更
  - [ ] 标注了前端已有的 API 函数位置
  - [ ] 在技术方案中调整需要调整的地方
  - [ ] 说明了具体需要调整的内容（新增参数、新增返回字段等）

### 前端已实现接口（📦）
- [ ] **必须包含**：完整的 API 函数名（如 `API.postApiCompanyDetail`）
- [ ] **必须包含**：精确的定义位置（文件路径 + 行号）
- [ ] **必须包含**：类型定义来源（如 `@hiwork/utils (ApiTypeEorA)`）
- [ ] **必须包含**：所有调用位置（哪些文件在使用）
- [ ] **必须包含**：从类型定义中提取的接口路径和请求方法
- [ ] **必须包含**：从类型定义中提取的请求参数结构
- [ ] **必须包含**：从类型定义中提取的返回值结构
- [ ] 添加了建议与后端确认的备注

### 缺失接口（❌）
- [ ] 缺失接口已在文档最前面插入"⚠️ 待确认的缺失接口"表格
- [ ] 缺失接口清单包含：序号、功能描述、涉及Epic、优先级
- [ ] 缺失接口在相关 Epic 的实施方案中已标注
