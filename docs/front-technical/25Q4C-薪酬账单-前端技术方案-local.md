**Status**: Draft  
**API Status**: Draft  
**Review Status**: 需求匹配审查已完成 ✅

## 文档信息
| **需求名称** | 25Q4C-薪酬账单 |
| --- | --- |
| **标准化PRD** | docs/spec-prd/25Q4C-薪酬账单_standardization.md |
| **涉及系统端** | EOR A端（主要）、EOR B端（状态文案优化） |
| **技术方案版本** | V1.0 |
| **编写人** | 小技 |
| **创建日期** | 2025-12-30 |


## 一、需求概要
### 1.1 需求背景
配合薪酬模块完成账单模块相关改造，支持账单专员直接在EOR系统"账单模块"查看所有待创建和已创建账单，实现与"鲲鹏"系统的深度整合。当客户确认算薪结果后，系统自动生成"待创建"账单，账单专员只需补充费用信息和附件即可完成账单创建。

### 1.2 功能模块列表
| 模块编号 | 模块名称 | 模块描述 |
| --- | --- | --- |
| M1 | 账单列表管理 | A端账单列表新增待创建tab，展示业务来源和来源ID字段，支持筛选和"去创建"操作 |
| M2 | 账单详情展示 | A端账单详情展示业务来源和来源ID字段，支持跳转到来源模块，优化页面布局 |
| M3 | 账单创建管理 | 支持从待创建tab"去创建"补充账单信息，支持通用入口创建账单，放开合同类型限制 |
| M4 | 账单编辑管理 | 支持编辑待出账状态的薪酬账单 |
| M5 | 账单取消管理 | 支持已出账账单取消，取消后自动判断是否重新生成待创建账单 |
| M6 | 账单状态管理 | 新增待创建、已作废状态，更名草稿为待出账，优化状态提示文案 |
| M7 | 业务流程管理 | 薪酬账单正向流程和逆向流程，包括自动生成、取消、作废等场景 |
| M8 | 租户企业管理 | 租户企业信息维护方式调整，企业管理支持编辑国家/地区、注册地址、税号 |


### 1.3 设计资源
+ **交互原型**: [https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ **MasterGo-账单详情页优化**: [https://mastergo.com/goto/P9gkSCpo?page_id=1112:059044&file=152869307051901](https://mastergo.com/goto/P9gkSCpo?page_id=1112:059044&file=152869307051901)

## 二、技术方案概述
### 2.1 Epic 划分
| Epic 编号 | Epic 名称 | 优先级 | 涉及系统端 | 前端改动级别 | 状态 |
| --- | --- | --- | --- | --- | --- |
| EPIC-1 | 账单列表-待创建tab管理 | P0 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-2 | 账单列表-其他tab字段扩展 | P0 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-3 | 账单详情页优化 | P1 | A端、B端 | 🟡 前端配合 | 待开发 |
| EPIC-4 | 账单创建流程优化 | P0 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-5 | 账单编辑功能 | P1 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-6 | 账单取消与重新生成 | P1 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-7 | 账单状态管理优化 | P0 | A端、B端 | 🟡 前端配合 | 待开发 |
| EPIC-8 | 租户企业管理优化 | P1 | A端 | 🟡 前端配合 | 待开发 |
| EPIC-9 | 已作废tab特殊处理 | P1 | A端 | 🟡 前端配合 | 待开发 |


**图例说明**:

+ 🔴 前端主导：需要新建组件/页面/功能逻辑，或大幅修改现有实现
+ 🟡 前端配合：主要是配置/样式调整，或在现有模式上小幅扩展（如：添加tab、添加字段）
+ ⚪ 纯后端改造：完全由后端实现，前端无需修改代码

### 2.2 Epic 依赖关系
```mermaid
graph TB
    EPIC7[EPIC-7 账单状态管理优化] --> EPIC1[EPIC-1 账单列表-待创建tab管理]
    EPIC7 --> EPIC2[EPIC-2 账单列表-其他tab字段扩展]
    EPIC7 --> EPIC9[EPIC-9 已作废tab特殊处理]
    EPIC8[EPIC-8 租户企业管理优化] --> EPIC4[EPIC-4 账单创建流程优化]
    EPIC1 --> EPIC4
    EPIC4 --> EPIC5[EPIC-5 账单编辑功能]
    EPIC4 --> EPIC6[EPIC-6 账单取消与重新生成]
    EPIC2 --> EPIC3[EPIC-3 账单详情页优化]
```

**依赖说明**:

+ **EPIC-7** 是基础，定义了新的状态（待创建、已作废）和状态提示文案，其他Epic依赖这些状态定义
+ **EPIC-8** 影响账单创建时出账信息的获取方式，需要先实现
+ **EPIC-1** 提供待创建账单的入口，**EPIC-4** 依赖此入口
+ **EPIC-4** 的账单创建流程是 **EPIC-5** 和 **EPIC-6** 的基础
+ **EPIC-2** 的字段扩展影响 **EPIC-3** 的详情页展示

## 三、Epic 详细设计
> 注：本需求所有Epic均为前端配合级别，主要是在现有页面架构上扩展字段、添加tab、调整配置。
>

### 3.1 EPIC-1: 账单列表-待创建tab管理
#### Epic 概述
**Epic 技术目标**: 在账单列表页新增"待创建"tab（放在第一位），展示待创建账单列表，支持"去创建"操作和来源ID跳转。基于现有的tab切换架构扩展，在 `tabs` 数组中添加新tab配置，在 `headers` computed中添加新字段配置。待创建tab的操作列只显示"去创建"操作，不显示"详情"和"下载"操作。

**UI 参考**:

+ 原型图: [账单列表-待创建tab](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1766323780035-04792b2d-6f1f-478a-aecf-72f5bad940ef.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 在现有列表页架构上扩展tab和字段

**关键改动点**:

1. **Tab配置扩展** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 在 `tabs` 数组开头添加"待创建"tab配置
    - 调整tab顺序：待创建 → 待出账 → 已出账 → 已作废 → 已取消 → 全部
    - 添加tab提示文案（中英文）
2. **列表字段扩展** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 在 `headers` computed中添加待创建tab专属字段：业务来源、来源ID、来源名称
    - 配置字段筛选条件（业务来源下拉、来源ID输入、来源名称模糊搜索）
    - 实现来源ID点击跳转逻辑
3. **操作列特殊处理** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 待创建tab的操作列只显示"去创建"操作
    - 不显示"详情"和"下载"操作（因为待创建账单信息不完整，部分字段为空）
    - 点击"去创建"跳转到创建页面，携带账单ID参数（通过 query 参数传递）

**实施方案**:

**接口调用调整**：
- 现有代码使用 `API.postApiInvoicePage` 查询账单列表，通过 `formatReq` 函数格式化请求参数
- 需在 `formatReq` 函数中透传 `businessSource`、`sourceId`、`sourceName` 筛选参数（这些参数已通过 `headers` 的 `searchFilter` 配置自动收集到 `formVal` 中）
- ✅ **待创建tab枚举值**：待创建tab的 `invoiceTabEnum` 需设置为 `InvoiceTabEnum.PENDING_CREATION`（✅ 枚举值已在类型定义中存在）

```typescript
// 1. 在 tabs 数组开头添加待创建tab
// 注意：多语通过 yuling 自动化处理（执行 pnpm trans 命令），代码中直接使用中文字面量
const tabs = [
  {
    t: "待创建", // 多语将通过 yuling 自动化处理
    value: "pending-creation",
    invoiceTabEnum: "PENDING_CREATION", // ✅ 枚举值已在类型定义中存在
  },
  {
    t: "待出账", // 多语将通过 yuling 自动化处理
    value: tabMap.upcoming,
    invoiceTabEnum: "UPCOMING",
  },
  // ... 其他tabs
];

// 2. 在 headers computed中添加待创建专属字段
const headers = computed(() => {
  const curTabVal = curTab.value;
  const isPendingCreation = curTabVal === "pending-creation";
  
  return [
    {
      title: "账单编号",
      key: "invoiceNumber",
      // ... 配置
    },
    {
      title: "业务来源", // 多语将通过 yuling 自动化处理
      key: "businessSource",
      show: () => isPendingCreation,
      searchFilter: {
        type: "select",
        attrs: {
          items: [
            { label: "薪酬", value: "SALARY" }, // 多语将通过 yuling 自动化处理
            { label: "人事", value: "HR" },
            { label: "账单", value: "BILL" }
          ]
        }
      }
    },
    {
      title: "来源ID", // 多语将通过 yuling 自动化处理
      key: "sourceId",
      show: () => isPendingCreation,
      // 支持点击跳转，需使用 slot 实现，参考 slot_invoiceNumber 的实现方式
    },
    {
      title: "来源名称", // 多语将通过 yuling 自动化处理
      key: "sourceName",
      show: () => isPendingCreation,
      searchFilter: {
        type: "input",
        attrs: { maxlength: 30 }
      }
    },
    // ... 其他字段
  ];
});

// 3. 操作列特殊处理 - 待创建tab只显示"去创建"操作
const getAct = (record: IRecord) => {
  const curTabVal = curTab.value;
  const isPendingCreation = curTabVal === "pending-creation";
  
  // 待创建tab的操作列
  if (isPendingCreation) {
    return [
      {
        label: "去创建", // 多语将通过 yuling 自动化处理
        async click() {
          // ✅ 接口调用流程：先查询账单详情，然后通过 state.record 传递数据（与编辑模式保持一致）
          // 调用时机：用户点击"去创建"按钮时
          // 参数来源：从列表记录中获取 invoiceNumber
          // 返回值处理：将返回的 data 通过 router state 传递到创建页面
          const { data } = await API.postApiInvoiceDetail({
            invoiceNumber: record.invoiceNumber!,
          });
          router.push({
            path: "/bill/create",
            state: {
              record: data, // 使用 state.record 传递数据，与编辑模式保持一致
            },
          });
        }
      }
    ];
  }
  
  // 其他tab的操作列（保持现有逻辑）
  const acts = [
    {
      label: "详情",
      click() {
        goDetail(record);
      },
    },
    // ... 其他操作（确认到账、取消、下载、编辑、作废、驳回）
  ];
  
  return acts.filter((item) => !item.show || item.show());
};

// 4. 添加来源ID跳转逻辑
// 注意：需在列表字段的 slot 中实现点击跳转，参考现有 invoiceNumber 的 slot 实现
const handleSourceIdClick = (record) => {
  if (record.businessSource === "SALARY") {
    // 跳转到薪酬任务详情
    window.open(`/salaryAccounting/detail?id=${record.sourceId}`, "_blank");
  } else if (record.businessSource === "HR") {
    // 跳转到服务跟踪详情
    window.open(`/processTrace/detail?id=${record.sourceId}`, "_blank");
  }
};

// 在 headers 中配置来源ID字段时，需添加 slot 支持点击跳转：
// {
//   title: "来源ID",
//   key: "sourceId",
//   show: () => isPendingCreation,
//   // 使用 slot 实现点击跳转，参考 slot_invoiceNumber 的实现方式
// }
```

**影响范围**:

+ 修改文件: `apps/hiwork-global-a/src/pages/bill/index.vue`
+ 影响功能: 账单列表页tab切换和字段展示
+ 数据权限: 复用现有账单列表数据权限规则

#### 验收标准
**功能验收**:

- [ ] 待创建tab显示在第一位，默认进入待创建tab
- [ ] 待创建tab展示正确的提示文案（中英文）
- [ ] 列表正确展示账单编号、业务来源、来源ID、来源名称等字段
- [ ] 业务来源筛选下拉正确展示选项（薪酬/人事/账单）
- [ ] 来源ID支持点击跳转到对应模块详情页（新开tab）
- [ ] 操作列只显示"去创建"操作，不显示"详情"和"下载"
- [ ] "去创建"操作跳转到创建页面，基础信息已预填
- [ ] 全部tab不包含待创建状态的账单

**交互验收**:

- [ ] Tab切换流畅，筛选条件正确保留/重置
- [ ] 来源ID悬停显示可点击样式
- [ ] 来源名称超出30字符显示省略号，悬停显示完整内容
- [ ] 筛选条件输入超出长度限制时无法继续输入

---

### 3.2 EPIC-2: 账单列表-其他tab字段扩展
#### Epic 概述
**Epic 技术目标**: 在账单列表其他tab页（待出账、已出账、已作废、已取消、全部）新增"业务来源"和"来源ID"字段，支持筛选和跳转。在现有 `headers` computed中添加字段配置，通过 `show` 函数控制字段在不同tab的显示。

**UI 参考**:

+ 原型图: [账单列表-其他tab](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 在现有列表页架构上扩展字段

**关键改动点**:

1. **字段配置扩展** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 在 `headers` computed中添加"业务来源"和"来源ID"字段
    - 配置字段在不同tab的显示规则（通过 `show` 函数）
    - 配置筛选条件（业务来源下拉、来源ID输入）
2. **字段位置调整** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 将新字段插入到"合同编号"之后
    - 调整列宽以适应新字段
3. **来源ID跳转逻辑复用** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 复用EPIC-1的来源ID跳转逻辑
    - 支持新开tab页跳转

**实施方案**:

```typescript
// 在 headers computed中添加字段（位于"合同编号"之后）
const headers = computed(() => {
  const curTabVal = curTab.value;
  const isPendingCreation = curTabVal === "pending-creation";
  
  return [
    // ... 前面的字段
    {
      title: "合同编号",
      key: "contractNumber",
      // ... 配置
    },
    {
      title: "业务来源",
      key: "businessSource",
      show: () => !isPendingCreation, // 除待创建外的所有tab都显示
      searchFilter: {
        type: "select",
        attrs: {
          items: [
            { label: "薪酬", value: "SALARY" },
            { label: "人事", value: "HR" },
            { label: "账单", value: "BILL" }
          ]
        }
      }
    },
    {
      title: "来源ID",
      key: "sourceId",
      show: () => !isPendingCreation,
      searchFilter: {
        type: "input",
        attrs: { maxlength: 50 }
      },
      // 支持点击跳转
      value(record) {
        if (!record.sourceId) return "-";
        return record.sourceId;
      }
    },
    // ... 后面的字段
  ];
});
```

**影响范围**:

+ 修改文件: `apps/hiwork-global-a/src/pages/bill/index.vue`
+ 影响功能: 账单列表页所有tab（除待创建）的字段展示
+ 数据权限: 复用现有账单列表数据权限规则

#### 验收标准
**功能验收**:

- [ ] 待出账、已出账、已作废、已取消、全部tab正确展示业务来源和来源ID字段
- [ ] 字段位置在"合同编号"之后
- [ ] 业务来源筛选下拉正确展示选项
- [ ] 来源ID为空时展示"-"
- [ ] 来源ID支持点击跳转到对应模块详情页
- [ ] 全部tab不包含待创建状态的账单

**交互验收**:

- [ ] 字段展示不影响原有列表布局
- [ ] 来源ID悬停显示可点击样式
- [ ] 筛选功能正常工作，支持按业务来源和来源ID筛选

---

### 3.3 EPIC-3: 账单详情页优化
#### Epic 概述
**Epic 技术目标**: 在账单详情页新增"业务来源"和"来源ID"字段，支持跳转到来源模块，优化页面布局（状态置顶、删除重复信息、卡片标题调整）。

**UI 参考**:

+ 原型图: [MasterGo-账单详情页优化](https://mastergo.com/goto/P9gkSCpo?page_id=1112:059044&file=152869307051901)
+ 老样式: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765784521660-586e4347-79f3-43c6-9d42-112ccec3c650.png)
+ 新样式: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1767058967974-8b0c2fd1-fce6-4a9c-b05a-1d9860d44ac1.png)
+ 业务来源=薪酬/人事: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765770865864-733456fe-ec30-4558-826c-ddc21a28a991.png)
+ 业务来源=账单: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765770904097-9abbfb31-c4c6-42f4-821f-135069377e4e.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 调整布局和添加字段展示

**关键改动点**:

1. **布局优化** (`apps/hiwork-global-a/src/pages/bill/detail/index.vue`)
    - 将账单状态从卡片内部移到页面顶部置顶展示
    - 删除左上角"账单信息"标题和账单编号展示（与其他区域重复）
    - 右侧"账单信息"卡片标题更名为"基本信息"
2. **字段扩展** (`apps/hiwork-global-a/src/pages/bill/detail/index.vue`)
    - 在"基本信息"卡片中添加"业务来源"和"来源ID"字段
    - 业务来源为文本展示
    - 来源ID支持点击跳转（当业务来源=薪酬/人事时）
3. **B端详情页同步优化** (`apps/hiwork-global-b/src/pages/bill/detail/index.vue`)
    - 同步A端的布局优化（状态置顶、删除重复信息、卡片标题调整）
    - 暂不透出"业务来源"和"来源ID"字段

**实施方案**:

基于现有详情页结构（`apps/hiwork-global-a/src/pages/bill/detail/index.vue`）进行以下调整：

```vue
<!-- 1. 布局优化：状态从卡片内移到标题区域 -->
<template>
  <div class="w-100">
    <PageHeader
      :id="invoiceNumber"
      :title="$trans('3af93c79679', '账单详情')"
      :chip="statusChip"
      customBack
      show-back
      @back="router.push('/bill')"
    />
    <v-container>
      <v-row>
        <!-- 左侧：账单信息卡片 -->
        <v-col cols="8">
          <v-card>
            <v-card-text>
              <!-- 删除原有的标题区域（包含"账单信息"标题和编号） -->
              <!-- 删除原有的状态标签（已移到 PageHeader） -->
              
              <!-- 账单信息内容保持不变（收款方、付款方、日期、金额等） -->
              <!-- 参考现有实现：apps/hiwork-global-a/src/pages/bill/detail/index.vue -->
            </v-card-text>
          </v-card>
        </v-col>
        
        <!-- 右侧：基本信息卡片 -->
        <v-col cols="4">
          <v-card>
            <v-card-text>
              <!-- 卡片标题从"账单信息"更名为"基本信息" -->
              <div class="text-body-1 font-weight-medium mb-4">
                基本信息
              </div>
              
              <!-- 现有字段保持不变 -->
              <div class="info-panel">
                <div class="info-row">
                  <div class="text-text-2">租户名称</div>
                  <div class="text-text-1">{{ info.tenantName }}</div>
                </div>
                <div class="info-row">
                  <div class="text-text-2">账单类型</div>
                  <div class="text-text-1">{{ info.invoiceTypeName }}</div>
                </div>
                
                <!-- 新增：业务来源字段 -->
                <div class="info-row">
                  <div class="text-text-2">业务来源</div>
                  <div class="text-text-1">{{ info.businessSource || "-" }}</div>
                </div>
                
                <!-- 新增：来源ID字段（支持点击跳转） -->
                <div class="info-row">
                  <div class="text-text-2">来源ID</div>
                  <div class="text-text-1">
                    <span
                      v-if="info.sourceId && info.businessSource !== 'BILL'"
                      class="text-primary-6 cursor-pointer"
                      @click="handleSourceIdClick"
                    >
                      {{ info.sourceId }}
                    </span>
                    <span v-else>{{ info.sourceId || "-" }}</span>
                  </div>
                </div>
                
                <!-- 其他现有字段保持不变 -->
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { PageHeader, billFormat } from "@hiwork/components";
import { $trans } from "@hiwork/yuling";

const { StatusColorConf, AllStatus } = billFormat;

// 1. 计算状态标签配置，用于 PageHeader 的 chip prop
const statusChip = computed(() => {
  if (!info.value?.status || !StatusColorConf.value[info.value.status]) {
    return undefined;
  }
  const statusConf = StatusColorConf.value[info.value.status];
  return {
    variant: "outlined" as const,
    color: statusConf.color,
    title: statusConf.label,
  };
});

// 2. 添加来源ID跳转逻辑
const handleSourceIdClick = () => {
  if (info.value.businessSource === "SALARY") {
    window.open(`/salaryAccounting/detail?id=${info.value.sourceId}`, "_blank");
  } else if (info.value.businessSource === "HR") {
    window.open(`/processTrace/detail?id=${info.value.sourceId}`, "_blank");
  }
};
</script>

```

**关键调整说明**：

1. **状态展示位置**：从原卡片标题内的 TagColor 移到 PageHeader 的 chip prop 中展示
2. **删除重复信息**：删除左侧卡片原有的"账单信息"标题和 `#{{ invoiceNumber }}` 展示（invoiceNumber 已通过 PageHeader 的 id prop 展示）
3. **卡片标题更名**：右侧卡片标题从"账单信息"改为"基本信息"
4. **字段展示方式**：复用现有的 `info-row` 样式，保持与其他字段一致
5. **来源ID交互**：仅当业务来源为"薪酬"或"人事"时，来源ID才可点击跳转
6. **状态标签配置**：通过 computed 计算 statusChip，将 StatusColorConf 的配置转换为 PageHeader 的 chip prop 格式

**影响范围**:

+ 修改文件: 
    - `apps/hiwork-global-a/src/pages/bill/detail/index.vue`
    - `apps/hiwork-global-b/src/pages/bill/detail/index.vue`
+ 影响功能: 账单详情页布局和字段展示

#### 验收标准
**功能验收**:

- [ ] A端账单详情页状态置顶展示
- [ ] A端删除左上角重复的"账单信息"标题和编号
- [ ] A端"账单信息"卡片标题更名为"基本信息"
- [ ] A端正确展示"业务来源"和"来源ID"字段
- [ ] A端来源ID支持点击跳转（业务来源=薪酬/人事时）
- [ ] A端来源ID为空或业务来源=账单时展示"-"
- [ ] B端同步布局优化，不展示业务来源和来源ID字段

**交互验收**:

- [ ] 布局调整后页面整体协调美观
- [ ] 来源ID悬停显示可点击样式（可点击时）
- [ ] 跳转到来源模块详情页正确打开新tab

---

### 3.4 EPIC-4: 账单创建流程优化
#### Epic 概述
**Epic 技术目标**: 优化账单创建流程，支持从待创建tab"去创建"（信息预填）、通用入口创建、放开合同类型限制、支持0元账单。基于现有的多步骤创建流程扩展，在 `stepFirst.vue` 和 `stepTwo.vue` 中扩展字段和逻辑。

**UI 参考**:

+ 原型图: [账单创建流程](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ 标题区域（账单编号和复制按钮）: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765439349938-75375e77-71b5-4b51-94b6-d7104e67579d.png)
+ 从待创建去创建: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765784455330-d8a1b352-f9e6-415c-82b8-fa9e94bf7c0a.png)
+ 出账主体信息: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765438450370-d09f3976-1dda-4fc6-af85-62ade0464090.png)
+ 账单类型&关联来源: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765438427293-a61828e1-1e0c-4cad-a066-7c8a43e20334.png)
+ 日期设置: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765438416542-d2d30034-3750-440f-9208-146a3549522b.png)
+ 币种和账户: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765438404807-8d3bca7f-46a9-422d-b3db-2d0fdfa10380.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 扩展创建流程字段和逻辑

**关键改动点**:

1. **从待创建去创建** (`apps/hiwork-global-a/src/pages/bill/create/index.vue`)
    - 支持从待创建tab携带账单ID进入创建页面
    - 根据账单ID查询账单信息，预填第一步基础信息
    - 账单编号在标题右侧展示（已生成），支持复制功能
      - **直接使用 `PageHeader` 组件的 `id` prop**：传入 `invoiceNumber` 即可自动显示"ID: 账单编号"和复制按钮
      - `PageHeader` 组件已内置复制功能（使用 `useClipboard`），复制成功后自动显示提示消息
      - UI参考：见上方"UI 参考"部分的"标题区域（账单编号和复制按钮）"图片
2. **第一步字段扩展** (`apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`)
    - 在"账单类型&关联来源"区域添加"业务来源"和"来源ID"字段
    - 业务来源和来源ID为只读展示（从待创建账单获取）
    - 放开合同类型限制，支持查询所有类型合同（EOR/Payroll/ECC/Contractor）
3. **第二步支持0元账单** (`apps/hiwork-global-a/src/pages/bill/components/create/stepTwo.vue`)
    - ✅ **现有实现已支持0元账单**：`validTotalMount()` 函数只校验 `invoiceAmount < 0`，允许 `>= 0`（包括0）
    - ✅ **总金额编辑校验已支持0元**：`val >= 0` 规则允许总金额为0
    - ✅ **费用项校验已支持0元**：费用项金额校验已注释掉"金额必须大于0"的限制
    - 0元账单创建成功后，出账时自动标记为"已支付"（后端处理）
4. **出账信息获取优化** (`apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`)
    - 出账信息从企业管理模块获取（依赖EPIC-8）
    - 获取国家/地区、注册地址、税号等信息

**实施方案**:

**接口调用调整**：
- **查询账单详情**：从待创建tab进入创建页面时，列表页已通过 `API.postApiInvoiceDetail({ invoiceNumber })` 查询账单详情，返回的 `InvoiceDetailInfoVo.invoiceDetailInfo` 包含 `businessSource`、`sourceId`、`sourceName` 字段（✅ 已存在于类型定义中），可直接用于预填
- **查询合同列表**：现有代码使用 `API.postApiInvoiceGetContractNumber` 查询合同列表，`contactType` 参数为可选字段，不传该参数即可查询所有类型合同（EOR/Payroll/ECC/Contractor）
- **创建/更新账单**：使用 `API.postApiInvoiceAddOrUpdate` 提交账单信息，从待创建进入时，需在 `invoiceInfo` 中包含 `businessSource`、`sourceId`、`sourceName` 字段（✅ 已存在于类型定义中）

```typescript
// 1. 创建页面支持从待创建进入
// apps/hiwork-global-a/src/pages/bill/create/index.vue
// 注意：现有代码使用 window.history.state.record 传递编辑数据
// 从待创建进入时，列表页已通过 API.postApiInvoiceDetail 查询账单详情，直接通过 state.record 传递即可
// 返回的 data.invoiceDetailInfo 包含 businessSource、sourceId、sourceName 字段，可直接用于预填

// 账单编号（从待创建进入时已生成）
const invoiceNumber = computed(() => {
  const record = window.history.state.record as ApiTypeEorA.InvoiceDetailInfoVo;
  return record?.invoiceDetailInfo?.invoiceNumber || '';
});

onBeforeMount(async () => {
  // 通过 window.history.state.record 获取账单数据（创建和编辑模式统一）
  const record = window.history.state.record as ApiTypeEorA.InvoiceDetailInfoVo;
  isEdit.value = Boolean(record);
  await oneForm.value?.formIns?.reset();
  twoForm.value?.clearError();
  getCurrentDate().then(currentDay => {
    // 创建时默认出账日期为当前东八区日期
    if (!record) {
      model.value.invoiceDate = currentDay;
    }
  });
  curStep.value = AllStep[0].value;
  if (record) {
    billStatus.value = record?.invoiceDetailInfo?.status;
    model.value = billFormat.responseToForm(record);
    // ... 现有逻辑
  }
});

// 模板部分：标题区域显示账单编号和复制按钮
// UI参考：见上方"UI 参考"部分的"标题区域（账单编号和复制按钮）"图片
// 直接使用 PageHeader 组件的 id prop 即可实现
// <template>
//   <div class="w-100 pb-12">
//     <PageHeader :title="drawerTitle" :id="invoiceNumber" show-back />
//     <!-- ... 其他内容 -->
//   </div>
// </template>

// 2. 第一步字段扩展
// apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue
import { ApiTypeEorA } from "@hiwork/utils";

const groups = computed(() => {
  // 判断是否从待创建进入：检查账单状态是否为 PENDING_CREATION（待创建状态）
  const isFromPendingCreation = props.billStatus === ApiTypeEorA.InvoiceStatusEnum.PENDING_CREATION;
  
  return [
    {
      title: "出账主体信息",
      fields: [
        // ... 现有字段
      ]
    },
    {
      title: "账单类型&关联来源",
      fields: [
        {
          label: "账单类型",
          key: "invoiceType",
          // ... 配置
        },
        {
          label: "业务来源",
          key: "businessSource",
          componentType: "text",
          show: () => isFromPendingCreation,
          disabled: true,
        },
        {
          label: "来源ID",
          key: "sourceId",
          componentType: "text",
          show: () => isFromPendingCreation,
          disabled: true,
        },
      ]
    },
    // ... 其他分组
  ];
});

// 3. 放开合同类型限制
// 现有代码使用 API.postApiInvoiceGetContractNumber 查询合同列表
// ContractInfoDto 中有 contactType 参数（合同类型，可选字段）
// ✅ 不传 contactType 参数即可查询所有类型合同（EOR/Payroll/ECC/Contractor）

const getContractList = async () => {
  const res = await API.postApiInvoiceGetContractNumber({
    tenantId: model.value.tenantId,
    companyId: model.value.toCompanyCode,
    ourSignSubject: model.value.ourSignSubject,
    // ✅ 不传 contactType 参数即可查询所有类型合同
    // contactType: undefined, // 不传该参数
  });
  // ... 处理结果
};

// 4. 第二步支持0元账单
// apps/hiwork-global-a/src/pages/bill/components/create/stepTwo.vue
// ✅ 现有实现已支持0元账单，无需修改
// validTotalMount() 函数（第165-172行）只校验 invoiceAmount < 0，允许 >= 0（包括0）
// 总金额编辑校验（第30行）使用 val >= 0 规则，已支持0元
// 费用项金额校验已注释掉"金额必须大于0"的限制
```

**影响范围**:

+ 修改文件:
    - `apps/hiwork-global-a/src/pages/bill/create/index.vue`
    - `apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`
    - `apps/hiwork-global-a/src/pages/bill/components/create/stepTwo.vue`
+ 影响功能: 账单创建流程
+ 依赖: EPIC-8（出账信息从企业管理模块获取）

#### 验收标准
**功能验收**:

- [ ] 从待创建tab点击"去创建"，正确跳转到创建页面
- [ ] 创建页面标题显示"创建账单"（非"编辑账单"）
- [ ] 第一步基础信息正确预填（租户、付款方、账单类型等）
- [ ] 第一步正确展示业务来源、来源ID、来源名称字段（只读）
- [ ] 合同编号支持查询所有类型合同（EOR/Payroll/ECC/Contractor）
- [ ] 第二步支持输入0元账单，校验通过
- [ ] 0元账单创建成功后，出账时自动标记为"已支付"
- [ ] 出账信息从企业管理模块正确获取

**交互验收**:

- [ ] 从待创建进入和通用入口进入的体验一致
- [ ] 预填信息可以修改（除业务来源、来源ID、来源名称外）
- [ ] 字段联动逻辑正常工作
- [ ] 0元账单创建成功提示正确

---

### 3.5 EPIC-5: 账单编辑功能
#### Epic 概述
**Epic 技术目标**: 支持编辑待出账状态的薪酬账单，关联薪酬任务的字段禁止修改。现有代码已支持编辑模式，本期需扩展字段可编辑性控制规则。

**UI 参考**:

+ 原型图: [账单编辑](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ 编辑页面: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765439290434-4e34ccd9-cbbc-4a3a-84d2-8e0c3fbaca09.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 扩展现有编辑模式的字段可编辑性控制

**关键改动点**:

1. **字段可编辑性控制** (`apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`)
    - 关联薪酬任务的字段禁止修改（租户、付款方、账单类型、业务来源、来源ID等）
    - 允许修改的字段：出账日期、出账截止日、月份、收款账户、原始核算币种

**实施方案**:

```typescript
// 字段可编辑性控制
// apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue
const groups = computed(() => {
  const isEditMode = props.isEdit;
  const hasSalarySource = model.value.businessSource === "SALARY";
  
  return [
    {
      title: "出账主体信息",
      fields: [
        {
          label: "租户名称",
          key: "tenantCode",
          disabled: isEditMode && hasSalarySource, // 关联薪酬任务时禁止修改
          // ... 配置
        },
        {
          label: "付款方",
          key: "toCompanyCode",
          disabled: isEditMode && hasSalarySource,
          // ... 配置
        },
        // ... 其他字段
      ]
    },
    {
      title: "日期设置",
      fields: [
        {
          label: "出账日期",
          key: "invoiceDate",
          disabled: false, // 允许修改
          // ... 配置
        },
        // ... 其他允许修改的字段
      ]
    },
    // ... 其他分组
  ];
});
```

**影响范围**:

+ 修改文件: `apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`
+ 影响功能: 账单编辑流程的字段可编辑性控制

#### 验收标准
**功能验收**:

- [ ] 账单列表和详情页仅在待出账状态显示"编辑"操作
- [ ] 点击"编辑"正确跳转到编辑页面
- [ ] 编辑页面标题显示"编辑账单"
- [ ] 编辑页面正确展示账单编号
- [ ] 关联薪酬任务的字段禁止修改（租户、付款方、账单类型等）
- [ ] 允许修改的字段可以正常编辑（出账日期、收款账户等）
- [ ] 编辑保存成功后正确更新账单信息

**交互验收**:

- [ ] 禁止修改的字段显示禁用样式
- [ ] 编辑保存成功后显示提示信息
- [ ] 编辑失败时显示错误提示

---

### 3.6 EPIC-6: 账单取消与重新生成
#### Epic 概述
**Epic 技术目标**: 支持已出账账单取消，取消后系统判断是否需要重新生成待创建账单。扩展现有的取消功能，添加重新生成逻辑。

**UI 参考**:

+ 原型图: [账单取消](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 扩展现有取消功能

**关键改动点**:

1. **取消条件控制** (`apps/hiwork-global-a/src/pages/bill/index.vue` 和 `detail/index.vue`)
    - 仅已出账状态且已支付金额=0时显示"取消"操作
    - 已支付金额>0时不显示"取消"操作
2. **取消逻辑扩展** (`apps/hiwork-global-a/src/pages/bill/components/reasonModal.vue`)
    - 复用现有的取消原因输入弹窗
    - 取消成功后显示提示信息
    - 后端自动判断是否重新生成待创建账单（前端无需处理）

**实施方案**:

```typescript
// 1. 取消条件控制和取消逻辑
// apps/hiwork-global-a/src/pages/bill/index.vue
// 注意：现有代码已实现取消功能（Line 620-653），本期需调整取消条件判断
// 现有实现使用 reasonModal 组件和 reasonModalProps 配置

// 在 getAct 函数中找到取消操作，调整 show 条件
const getAct = (record: IRecord) => {
  const recordStatus = record.status;
  const acts = [
    // ... 其他操作
    {
      key: "cancel",
      label: $trans("3b41aa73a03", "取消"),
      show: () =>
        // 本期调整：仅已出账状态且已支付金额=0时显示取消按钮
        numberZero(record.paidAmount) &&
        recordStatus &&
        [
          AllStatus.pending,      // 未逾期
          AllStatus.overdue,      // 已逾期
          AllStatus.processing,   // 处理中
          AllStatus.paid,         // 已支付（已支付金额=0）
        ].includes(recordStatus),
      click() {
        // 复用现有的 reasonModal 实现
        reasonModalProps.value = {
          title: $trans("b41aa73a03c", "确认取消该账单"),
          tip: $trans(
            "41aa73a03c2",
            "账单一旦取消将无法恢复，确认要取消该账单吗？",
          ),
          async submit(cancelReason: string) {
            const { retCode } = await API.postApiInvoiceCancel({
              invoiceNumber: record.invoiceNumber,
              cancelReason,
            });
            if (retCode === 1) {
              messageService.success($trans("1aa73a03c2d", "取消成功"));
              return true;
            }
            return false;
          },
        };
        reasonModalRef.value?.open();
      },
    },
    // ... 其他操作
  ];
  return acts.filter((item) => !item.show || item.show());
};
```

**影响范围**:

+ 修改文件:
    - `apps/hiwork-global-a/src/pages/bill/index.vue`
    - `apps/hiwork-global-a/src/pages/bill/detail/index.vue`
+ 影响功能: 账单取消流程
+ 后端处理: 取消后自动判断是否重新生成待创建账单

#### 验收标准
**功能验收**:

- [ ] 仅已出账状态且已支付金额=0时显示"取消"操作
- [ ] 已支付金额>0时不显示"取消"操作
- [ ] 点击"取消"正确打开取消原因输入弹窗
- [ ] 取消原因为必填项
- [ ] 取消成功后显示提示信息
- [ ] 取消成功后账单状态变更为"已取消"
- [ ] 后端正确判断是否重新生成待创建账单

**交互验收**:

- [ ] 取消原因输入框校验正确
- [ ] 取消成功后列表/详情页状态及时刷新
- [ ] 取消失败时显示错误提示

---

### 3.7 EPIC-7: 账单状态管理优化
#### Epic 概述
**Epic 技术目标**: 新增"待创建"、"已作废"状态，更名"草稿"为"待出账"，优化各状态提示文案（A端和B端）。更新状态枚举定义和状态文案配置。

**UI 参考**:

+ 原型图: [账单状态](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ 状态流转图: <!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/jpeg/40966524/1766323653977-72e6562f-a171-4ea3-9404-b0f5f568b223.jpeg)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 更新状态枚举和文案配置

**关键改动点**:

1. **状态枚举扩展** (`@hiwork/components/src/BillPreview/format.ts`)
    - 添加"待创建"状态枚举：`PENDING_CREATION`（新增）
    - 更新"待出账"状态枚举：`WAIT_ISSUE` → `SCHEDULED`（更名，现有值为 `AllStatus.upcoming = "WAIT_ISSUE"`）
    - 更新"已作废"状态枚举：保持 `INVALIDATE`（现有值为 `AllStatus.abolish = "INVALIDATE"`，无需新增，只需更新文案）
2. **状态文案更新** (`@hiwork/components/billFormat`)
    - 更新所有状态的中英文文案
    - 添加状态提示文案（A端和B端）
3. **状态颜色配置** (`@hiwork/components/billFormat`)
    - 配置新状态的颜色样式

**实施方案**:

> **⚠️**** Review 提醒**：状态枚举值确认
>
> + **问题**：技术方案中提到的状态枚举值（如 `SCHEDULED`、`VOIDED`）与现有代码中的实际值（`WAIT_ISSUE`、`INVALIDATE`）不一致
> + **建议**：需与后端确认状态枚举值的最终定义，确保前后端一致
> + **需确认**：后端是否统一使用新的状态值（`SCHEDULED`、`VOIDED`），还是保持现有值（`WAIT_ISSUE`、`INVALIDATE`）仅更新文案
>

```typescript
// @hiwork/components/src/BillPreview/format.ts

// 1. 状态枚举扩展
// 注意：现有代码中 AllStatus.upcoming = "WAIT_ISSUE"（草稿），AllStatus.abolish = "INVALIDATE"（已作废）
export const AllStatus = {
  pendingCreation: "PENDING_CREATION", // 新增：待创建
  upcoming: "WAIT_ISSUE", // 保持现有值，仅更新文案为"待出账"（原"草稿"）
  // 或如果后端统一使用 SCHEDULED：
  // upcoming: "SCHEDULED", // 更名：待出账（需确认后端是否统一使用 SCHEDULED）
  pending: "PENDING", // 未逾期
  overdue: "OVERDUE", // 已逾期
  processing: "PROCESSING", // 处理中
  partiallyPaid: "PAID_PART", // 部分支付（注意：现有值为 "PAID_PART"）
  paid: "PAID_ALL", // 已支付（注意：现有值为 "PAID_ALL"）
  abolish: "INVALIDATE", // 已作废（保持现有值，仅更新文案）
  // 或如果后端统一使用 VOIDED：
  // abolish: "VOIDED", // 已作废（需确认后端是否统一使用 VOIDED）
  cancelled: "CANCEL", // 已取消（注意：现有值为 "CANCEL"）
};

// 2. 状态文案配置（只配置中文，英文通过 yulin 流程处理）
// 注意：直接写中文字符串，执行 pnpm trans 命令自动化处理多语言
export const StatusColorConf = computed<Record<string, BillStatusConf>>(() => {
  return {
    [AllStatus.pendingCreation]: {
      color: "warning",
      label: "待创建", // 多语将通过 yuling 自动化处理
      desc: "账单信息已预先生成，需要完善信息完成创建。",
    },
    [AllStatus.upcoming]: {
      color: "#5ECBCA",
      label: "待出账", // 原"草稿"，更名"待出账"
      desc: "账单已创建完成，待到达预定出账日期后自动发布。在出账前可随时编辑或作废。",
    },
    // ... 其他状态配置保持不变
    [AllStatus.abolish]: {
      color: "text-2",
      label: "已作废",
      desc: "该账单已在出账前作废，不会发布且对客户不可见。",
    },
    // ... 其他状态
  };
});

// 3. 状态提示文案（A端，只配置中文）
// 注意：状态提示文案通过 StatusColorConf 的 desc 字段配置，直接写中文字符串，执行 pnpm trans 命令自动化处理多语言

// 注意：状态颜色配置已包含在 StatusColorConf 的 color 字段中，无需单独配置
```

**影响范围**:

+ 修改文件:
    - `packages/components/src/BillPreview/format.ts`（注意：实际文件路径，不是 index.ts）
+ 影响功能: 所有涉及账单状态展示的页面（A端和B端）
+ 多语言: 状态文案只配置中文，直接写中文字符串，执行 `pnpm trans` 命令自动化处理多语言（英文会经过 yulin 流程最后处理）

#### 影响范围分析
**共享资源修改清单**：

+ `packages/components/src/BillPreview/format.ts`：修改（状态枚举扩展、状态文案更新、状态颜色配置）
    - 新增 `AllStatus.pendingCreation` 状态枚举
    - 更新 `AllStatus.upcoming` 状态文案（"草稿" → "待出账"）
    - 更新 `AllStatus.abolish` 状态文案
    - 更新 `StatusColorConf` 配置，新增待创建状态颜色配置，更新待出账和已作废状态文案
    - 更新所有状态的中文提示文案（只配置中文，英文通过 yulin 流程处理）

**受影响应用/模块**：

| 应用/模块 | 影响页面/功能 | 影响类型 | 测试重点 |
| --- | --- | --- | --- |
| EOR A端 | 账单列表页 (`apps/hiwork-global-a/src/pages/bill/index.vue`) | 状态展示、状态筛选 | 待创建tab状态标签、状态筛选下拉、状态提示文案 |
| EOR A端 | 账单详情页 (`apps/hiwork-global-a/src/pages/bill/detail/index.vue`) | 状态展示 | 状态标签、状态提示文案 |
| EOR A端 | 账单创建页 (`apps/hiwork-global-a/src/pages/bill/create/index.vue`) | 状态判断 | 创建后状态流转 |
| EOR A端 | 账单编辑页 (`apps/hiwork-global-a/src/pages/bill/components/create/stepFirst.vue`) | 状态判断 | 编辑条件判断（待出账状态） |
| EOR A端 | 状态提示组件 (`apps/hiwork-global-a/src/pages/bill/components/StatusTip.vue`) | 状态展示 | 状态提示文案展示 |
| EOR B端 | 账单列表页 (`apps/hiwork-global-b/src/pages/bill/index.vue`) | 状态展示、状态筛选 | 状态标签、状态筛选下拉、状态提示文案 |
| EOR B端 | 账单详情页 (`apps/hiwork-global-b/src/pages/bill/detail/index.vue`) | 状态展示 | 状态标签、状态提示文案 |
| EOR B端 | 状态提示组件 (`apps/hiwork-global-b/src/pages/bill/components/StatusTip.vue`) | 状态展示 | 状态提示文案展示 |


**回归测试计划**：

1. **EOR A端**：
    - [ ] 账单列表页：验证所有状态标签正确展示（待创建、待出账、已作废等）
    - [ ] 账单列表页：验证状态筛选下拉包含新状态
    - [ ] 账单列表页：验证状态提示文案正确展示（点击状态图标）
    - [ ] 账单详情页：验证状态标签正确展示
    - [ ] 账单详情页：验证状态提示文案正确展示
    - [ ] 账单创建页：验证创建后状态正确流转到"待出账"
    - [ ] 账单编辑页：验证仅待出账状态可编辑
    - [ ] 状态提示组件：验证所有状态提示文案正确展示（中英文）
    - [ ] 多语言切换：验证状态文案在多语言切换时正确更新
2. **EOR B端**：
    - [ ] 账单列表页：验证所有状态标签正确展示（待出账、已作废等）
    - [ ] 账单列表页：验证状态筛选下拉包含更新后的状态
    - [ ] 账单列表页：验证状态提示文案正确展示（点击状态图标）
    - [ ] 账单详情页：验证状态标签正确展示
    - [ ] 账单详情页：验证状态提示文案正确展示
    - [ ] 状态提示组件：验证所有状态提示文案正确展示（中英文）
    - [ ] 多语言切换：验证状态文案在多语言切换时正确更新
3. **共享组件库**：
    - [ ] 验证 `billFormat.AllStatus` 枚举值正确导出
    - [ ] 验证 `billFormat.StatusColorConf` 配置正确导出
    - [ ] 验证状态枚举值与后端接口返回的状态值一致
    - [ ] 验证状态文案通过 `$trans` 函数正确处理多语言

#### 验收标准
**功能验收**:

- [ ] 新增"待创建"状态正确展示
- [ ] 新增"已作废"状态正确展示
- [ ] "草稿"状态更名为"待出账"
- [ ] 所有状态文案正确展示（中英文）
- [ ] A端状态提示文案正确展示
- [ ] B端状态提示文案正确展示
- [ ] 状态颜色配置正确

**交互验收**:

- [ ] 状态标签颜色正确
- [ ] 状态提示文案位置和样式正确
- [ ] 多语言切换时状态文案正确更新

---

### 3.8 EPIC-8: 租户企业管理优化
#### Epic 概述
**Epic 技术目标**: 优化租户企业信息维护方式，企业管理支持编辑国家/地区、注册地址、税号，简化租户创建企业流程。

**UI 参考**:

+ 原型图: [租户企业管理](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ 租户创建企业: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1766998674496-6544c2ac-34a6-49b5-94be-e101c3247a77.png)
+ 租户添加企业: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1767058225284-c1c76af9-bc12-4f27-bb13-4576484916da.png) <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1767058314927-11cfc7e7-727b-4cd5-bdc8-d59713604d17.png)
+ 企业管理详情: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1767058707422-d4715d55-7f8b-4262-966a-c44484e8249c.png) <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1767058716750-91c9e553-ff90-4b29-8627-bafc5ee3540c.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 调整企业信息字段和流程

**关键改动点**:

1. **租户创建企业流程简化** (`apps/hiwork-global-a/src/pages/tenant/add/components/selectCompany.vue`)
    - 删除"企业出账信息"步骤，合并到"企业基本信息"
    - 字段调整：企业基础信息 → 企业基本信息
    - 添加字段：国家/地区、税号、注册地址（原出账地址）
    - **字段可编辑性**：若系统不存在该企业，注册地址和税号字段允许编辑
    - 创建企业只需一步完成
2. **租户添加企业优化** (`apps/hiwork-global-a/src/pages/tenant/add/components/selectCompany.vue`)
    - 选择企业后自动拉取企业信息（国家/地区、税号、注册地址）
    - **字段可编辑性**：若系统存在该企业，拉取的信息不可修改（只读展示）
3. **租户企业列表调整** (`apps/hiwork-global-a/src/pages/tenant/detail/components/company.vue`)
    - "出账地址"更名为"注册地址"
    - "更新人"和"更新时间"更名为"添加人"和"添加时间"
    - 删除操作列的"编辑"功能，只保留"移除"
4. **企业管理支持编辑** (`apps/hiwork-global-a/src/pages/company/detail/components/info.vue`)
    - 企业详情新增"国家/地区"、"注册地址"、"税号"字段展示
    - 添加"编辑"按钮，支持编辑这三个字段
    - 编辑成功后记录操作日志

**实施方案**:

**接口调用调整**：
- ✅ **查询企业是否存在**：使用 `API.postApiTenantCompanyListByParams` 查询企业是否存在，传入 `tenantId`、`areaId`、`companyName`
- ✅ **创建企业**：使用 `API.postApiCompanyCreate` 创建企业，需传入 `areaId`、`companyName`、`companyAddress`、`companyTaxCode`（✅ 接口已增加地址和税号字段）
- ✅ **查询企业详情**：使用 `API.postApiCompanyDetail` 查询企业基础信息
- ✅ **更新企业信息**：使用 `API.postApiCompanyEdit`（新增）更新企业基础信息，包括 `areaId`、`companyAddress`、`companyTaxCode`（⚠️ `postApiTenantCompanyEdit` 接口已废弃）
- ✅ **绑定租户企业**：使用 `API.postApiTenantCompanyBind` 绑定租户企业，需传入 `tenantId`、`areaId`、`companyName`、`companyId`、`address`、`taxCode`（⚠️ 接口已去除邮编、省、地区名称字段）

```typescript
// 1. 租户创建企业流程简化
// apps/hiwork-global-a/src/components/companyAdd/useCompanyAdd.ts
// 注意：根据需求调整，企业不存在时，注册地址和税号字段允许编辑

// 在组件顶层定义响应式状态
const isCompanyExists = ref(false); // 标记企业是否存在
const formModel = ref({
  areaId: "",
  companyName: "",
  companyAddress: "",  // ✅ 字段名：companyAddress（注册地址）
  companyTaxCode: "",  // ✅ 字段名：companyTaxCode（税号）
});

// 查询企业是否存在（根据租户ID + 国家/地区 + 企业名称）
// ✅ 使用现有接口：postApiTenantCompanyListByParams
const checkCompanyExists = async (tenantId: string, areaId: number, companyName: string) => {
  if (!tenantId || !areaId || !companyName) {
    isCompanyExists.value = false;
    return;
  }
  
  try {
    const res = await API.postApiTenantCompanyListByParams({
      tenantId,
      areaId,
      companyName,
    });
    
    // 如果企业存在（返回 data: true），设置为只读
    isCompanyExists.value = res.data === true;
    
    // 如果企业存在，需通过租户企业列表接口获取详细信息（包括注册地址和税号）
    if (isCompanyExists.value) {
      // ✅ 通过租户企业列表接口获取企业详细信息
      // import { getTenantCompanyList } from '@/api/modules/tenant';
      // const res = await getTenantCompanyList({
      //   pageNo: 1,
      //   pageSize: 100,
      //   data: { tenantId, companyId: res.data.companyId }
      // });
      // 从列表中查找匹配的企业，获取 address 和 taxCode
    }
  } catch (error) {
    console.error("查询企业是否存在失败", error);
    isCompanyExists.value = false;
  }
};

// 监听国家/地区和企业名称变化，自动查询企业是否存在
watch(
  [() => formModel.value.areaId, () => formModel.value.companyName],
  ([areaId, companyName]) => {
    // 需要传入租户ID
    checkCompanyExists(tenantId.value, areaId, companyName);
  }
);

const formGroups = computed(() => [
  {
    title: "企业基本信息", // 更名
    fields: [
      {
        label: "国家/地区",
        key: "areaId",
        required: true,
        componentType: "autoComplete",
        disabled: isCompanyExists.value, // 企业存在时不可编辑
        // ... 配置
      },
      {
        label: "企业名称",
        key: "companyName",
        required: true,
        componentType: "input",
        disabled: isCompanyExists.value, // 企业存在时不可编辑
        // ... 配置
      },
      {
        label: "注册地址", // 原出账地址
        key: "companyAddress",  // ✅ 字段名：companyAddress
        required: true,
        componentType: "input",
        disabled: isCompanyExists.value, // 企业存在时不可编辑，企业不存在时允许编辑
        // ... 配置
      },
      {
        label: "税号",
        key: "companyTaxCode",  // ✅ 字段名：companyTaxCode
        required: false, // 印尼主体必填
        componentType: "input",
        disabled: isCompanyExists.value, // 企业存在时不可编辑，企业不存在时允许编辑
        // ... 配置
      },
    ]
  }
]);

// 创建企业时调用接口
const handleCreateCompany = async () => {
  const res = await API.postApiCompanyCreate({
    areaId: formModel.value.areaId,
    companyName: formModel.value.companyName,
    companyAddress: formModel.value.companyAddress,  // ✅ 新增字段：地址
    companyTaxCode: formModel.value.companyTaxCode,  // ✅ 新增字段：税号
  });
  
  if (res.retCode === 1) {
    messageService.success("企业创建成功");
    // 创建成功后，继续绑定租户企业流程
  }
};

// 2. 租户添加企业优化
// apps/hiwork-global-a/src/pages/tenant/add/components/selectCompany.vue
// 注意：企业已存在时，自动拉取的信息不可修改（只读展示）

// 在组件顶层定义响应式状态
const isCompanyExists = ref(false); // 标记企业是否存在（添加企业场景下，选择企业后即为存在）
const companyInfo = ref({
  areaId: "",
  areaName: "",
  companyName: "",
  address: "",
  taxCode: "",
});

// 选择企业后，从后端获取企业详情并设置为只读
const handleCompanySelect = async (companyId: string) => {
  // 1. 获取企业基础信息
  const res = await API.postApiCompanyDetail({ companyId: Number(companyId) });
  if (res.retCode === 1) {
    // 2. 如果租户已绑定该企业，从租户企业列表获取地址和税号信息
    // import { getTenantCompanyList } from '@/api/modules/tenant';
    // const tenantCompanyRes = await getTenantCompanyList({
    //   pageNo: 1,
    //   pageSize: 100,
    //   data: { tenantId, companyId }
    // });
    // const tenantCompany = tenantCompanyRes.data?.data?.find(item => item.companyId === companyId);
    
    // 自动拉取企业信息
    companyInfo.value = {
      areaId: res.data.areaId,
      areaName: res.data.areaName,
      companyName: res.data.companyName,
      // 地址和税号从租户企业关联表获取（如果已绑定）
      address: tenantCompany?.address || "",  // 从租户企业关联表获取
      taxCode: tenantCompany?.taxCode || "",   // 从租户企业关联表获取
    };
    // 标记为企业已存在，字段设置为只读
    isCompanyExists.value = true;
  }
};

// 字段配置中，企业已存在时所有字段设置为 disabled: true
const formFields = computed(() => {
  return [
    {
      label: "国家/地区",
      key: "areaId",
      disabled: isCompanyExists.value, // 企业存在时不可编辑
      // ... 配置
    },
    {
      label: "企业名称",
      key: "companyName",
      disabled: isCompanyExists.value, // 企业存在时不可编辑
      // ... 配置
    },
    {
      label: "注册地址",
      key: "address",
      disabled: isCompanyExists.value, // 企业存在时不可编辑
      // ... 配置
    },
    {
      label: "税号",
      key: "taxCode",
      disabled: isCompanyExists.value, // 企业存在时不可编辑
      // ... 配置
    },
  ];
});

// 3. 企业管理支持编辑
// apps/hiwork-global-a/src/pages/company/detail/components/info.vue
// 需要同时修改 template 和 script

// Template 部分：添加编辑模式UI
<template>
  <div class="mt-4">
    <v-card class="mb-4">
      <v-card-text>
        <div class="d-flex justify-space-between align-center mb-4">
          <div class="text-subtitle-2">
            {{ $trans("1b808466e52", "基本信息") }}
          </div>
          <v-btn
            v-if="!isEditing"
            variant="text"
            color="primary"
            @click="handleEdit"
          >
            {{ $trans("edit", "编辑") }}
          </v-btn>
          <div v-else>
            <v-btn variant="text" @click="handleCancel">
              {{ $trans("cancel", "取消") }}
            </v-btn>
            <v-btn
              variant="text"
              color="primary"
              @click="handleSave"
            >
              {{ $trans("save", "保存") }}
            </v-btn>
          </div>
        </div>
        <v-row>
          <v-col
            v-for="item in infoColumns"
            :key="item.prop"
            :cols="item.cols ?? 6"
          >
            <PlainField v-if="!isEditing || !editableFields.includes(item.prop)" :label="item.label">
              <template #value>
                <span v-if="item.prop === 'createTime'">{{
                  utcToLocal(infoDetail[item.prop]) ?? "--"
                }}</span>
                <span v-else>{{ infoDetail[item.prop] ?? "--" }}</span>
              </template>
            </PlainField>
            <!-- 编辑模式下的可编辑字段 -->
            <v-text-field
              v-else-if="item.prop === 'address'"
              v-model="editForm.companyAddress"  // ✅ 字段名：companyAddress
              :label="item.label"
              variant="outlined"
              density="compact"
            />
            <v-text-field
              v-else-if="item.prop === 'taxCode'"
              v-model="editForm.companyTaxCode"  // ✅ 字段名：companyTaxCode
              :label="item.label"
              variant="outlined"
              density="compact"
            />
            <v-autocomplete
              v-else-if="item.prop === 'areaName'"
              v-model="editForm.areaId"
              :label="item.label"
              :items="areaList"
              item-title="areaName"
              item-value="areaId"
              variant="outlined"
              density="compact"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <!-- ... 其他卡片 -->
  </div>
</template>
// Script 部分：添加编辑逻辑
const isEditing = ref(false);
const editableFields = ['areaName', 'address', 'taxCode'];
const editForm = ref({
  areaId: "",
  companyAddress: "",  // ✅ 字段名：companyAddress（注册地址）
  companyTaxCode: "",  // ✅ 字段名：companyTaxCode（税号）
});
const areaList = ref([]); // 需要从接口获取国家/地区列表

const infoColumns = [
  {
    prop: "areaName",
    label: $trans("935afd6b1b8", "国家/地区"),
  },
  {
    prop: "companyName",
    label: $trans("35afd6b1b80", "企业名称"),
  },
  {
    prop: "address",
    label: $trans("address", "注册地址"),
  },
  {
    prop: "taxCode",
    label: $trans("taxCode", "税号"),
  },
  {
    prop: "createTime",
    label: $trans("5afd6b1b808", "创建时间"),
  },
];

const handleEdit = () => {
  isEditing.value = true;
  editForm.value = {
    areaId: infoDetail.value.areaId,
    companyAddress: infoDetail.value.companyAddress || infoDetail.value.address,  // ✅ 字段名：companyAddress
    companyTaxCode: infoDetail.value.companyTaxCode || infoDetail.value.taxCode,  // ✅ 字段名：companyTaxCode
  };
};

const handleCancel = () => {
  isEditing.value = false;
  editForm.value = {
    areaId: "",
    companyAddress: "",  // ✅ 字段名：companyAddress
    companyTaxCode: "",   // ✅ 字段名：companyTaxCode
  };
};

const handleSave = async () => {
  // ✅ 使用新接口：postApiCompanyEdit（⚠️ postApiTenantCompanyEdit 已废弃）
  // 注意：需要传入企业ID（companyId），而不是租户企业关联表的ID
  const res = await API.postApiCompanyEdit({
    companyId: infoDetail.value.id,  // 企业ID
    areaId: editForm.value.areaId,
    companyAddress: editForm.value.address,  // ✅ 字段名：companyAddress
    companyTaxCode: editForm.value.taxCode,  // ✅ 字段名：companyTaxCode
  });
  
  if (res.retCode === 1) {
    messageService.success("企业信息更新成功");
    isEditing.value = false;
    // 刷新详情
    init();
  }
};
```

**影响范围**:

+ 修改文件:
    - `apps/hiwork-global-a/src/components/companyAdd/useCompanyAdd.ts`
    - `apps/hiwork-global-a/src/pages/tenant/add/components/selectCompany.vue`
    - `apps/hiwork-global-a/src/pages/tenant/detail/components/company.vue`
    - `apps/hiwork-global-a/src/pages/company/detail/components/info.vue`
+ 影响功能: 租户企业管理、企业管理
+ 影响账单创建: 出账信息从企业管理模块获取

#### 验收标准
**功能验收**:

- [ ] 租户创建企业只需一步完成
- [ ] 租户创建企业正确展示国家/地区、税号、注册地址字段
- [ ] **租户创建企业时，注册地址和税号字段可编辑**（企业不存在场景）
- [ ] 租户添加企业选择后自动拉取企业信息
- [ ] **租户添加企业时，拉取的企业信息不可修改**（企业已存在场景）
- [ ] 租户企业列表字段更名正确（注册地址、添加人、添加时间）
- [ ] 租户企业列表删除"编辑"功能，保留"移除"
- [ ] 企业管理详情正确展示国家/地区、税号、注册地址
- [ ] 企业管理详情支持编辑这三个字段
- [ ] 企业信息编辑成功后记录操作日志
- [ ] 账单创建时正确从企业管理模块获取出账信息

**交互验收**:

- [ ] 租户创建企业流程简化后体验流畅
- [ ] 租户创建企业时，注册地址和税号字段可正常编辑
- [ ] 租户添加企业自动拉取信息后不可修改
- [ ] 企业管理编辑模式切换流畅
- [ ] 企业信息编辑成功后显示提示信息

---

### 3.9 EPIC-9: 已作废tab特殊处理
#### Epic 概述
**Epic 技术目标**: 已作废tab展示所有已作废账单，待创建账单作废时部分字段为空，不支持查看详情和下载。

**UI 参考**:

+ 原型图: [已作废tab](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ 已作废列表: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1765455117497-c476e447-193b-4525-8f3c-f2d497af90cc.png)
+ 待创建账单作废: <!-- 这是一张图片，ocr 内容为： -->
![](../front-technical-images/1766976116283-514ba110-bd55-4166-9546-5c4a934bf0a7.png)

#### 前端改动说明
**改动类型**: 🟡 前端配合 - 添加新tab和特殊展示逻辑

**关键改动点**:

1. **添加已作废tab** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 在tabs数组中添加"已作废"tab
    - 配置tab顺序和枚举值
2. **字段空值处理** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 月份、账单金额、出账日期、付款截止日为空时展示"-"
    - 其他字段正常展示
3. **操作列特殊处理** (`apps/hiwork-global-a/src/pages/bill/index.vue`)
    - 已作废tab不展示操作按钮图标
    - 不支持查看详情和下载

**实施方案**:

```typescript
// 1. 添加已作废tab
// apps/hiwork-global-a/src/pages/bill/index.vue
// 注意：现有代码中已有"已作废"tab，value 为 tabMap.invalid，invoiceTabEnum 为 "INVALIDATE"
// 需确认：是否需要调整 tab 顺序，或仅更新 tab 文案和枚举值
const tabs = [
  // ... 其他tabs（待创建、待出账、已出账）
  {
    t: "已作废", // 多语将通过 yuling 自动化处理
    value: tabMap.invalid, // 保持现有值 "invalid"
    invoiceTabEnum: "INVALIDATE", // 保持现有枚举值，或根据后端更新为 "VOIDED"
  },
  // ... 其他tabs（已取消、全部）
];

// 2. 字段空值处理
const headers = computed(() => {
  const curTabVal = curTab.value;
  const isVoidedTab = curTabVal === "voided";
  
  return [
    // ... 其他字段
    {
      title: "月份",
      key: "period",
      value(record) {
        return record.period || "-";
      }
    },
    {
      title: "账单金额",
      key: "invoiceAmount",
      value(record) {
        if (!record.invoiceAmount) return "-";
        return `${floatStr(record.invoiceAmount)}${record.paidCurrency}`;
      }
    },
    {
      title: "出账日期",
      key: "invoiceDate",
      value(record) {
        return record.invoiceDate || "-";
      }
    },
    {
      title: "付款截止日",
      key: "dueDate",
      value(record) {
        return record.dueDate || "-";
      }
    },
    {
      title: "操作", // 多语将通过 yuling 自动化处理
      key: "actions",
      show: () => !isVoidedTab, // 已作废tab不显示操作列
      // 注意：在 getAct 函数中也需要特殊处理，已作废tab返回空数组
    },
  ];
});
```

**影响范围**:

+ 修改文件:
    - `apps/hiwork-global-a/src/pages/bill/index.vue`
+ 影响功能: 账单列表页已作废tab

#### 验收标准
**功能验收**:

- [ ] 已作废tab正确展示在tab列表中
- [ ] 已作废tab正确展示所有已作废账单
- [ ] 月份、账单金额、出账日期、付款截止日为空时展示"-"
- [ ] 其他字段正常展示
- [ ] 已作废tab不显示操作列
- [ ] 已作废tab不支持查看详情和下载

**交互验收**:

- [ ] 已作废tab切换流畅
- [ ] 空值字段展示"-"样式正确

## 四、API 需求汇总

> **⚠️ Review 提醒**：接口使用与完善性审查
> - **审查范围**：接口使用方式合理性、接口定义完整性、接口变更说明完整性
> - **审查结果**：已基于实际代码分析，补充和完善接口定义和变更说明
> - **关键发现**：
>   1. ✅ InvoiceTabEnum 枚举已包含 PENDING_CREATION 值，可直接使用
>   2. ✅ 业务来源相关字段（businessSource、sourceId、sourceName）已在类型定义中存在，可直接使用
>   3. ✅ 企业相关接口已全部实现：查询企业是否存在（postApiTenantCompanyListByParams）、创建企业（postApiCompanyCreate，已增加地址和税号字段）、更新企业信息（postApiCompanyEdit，新增接口，原 postApiTenantCompanyEdit 已废弃）
>   4. ⚠️ **接口变更**：
>      - 创建企业接口（postApiCompanyCreate）已增加地址和税号字段
>      - 绑定租户企业接口（postApiTenantCompanyBind）已去除邮编、省、地区名称字段
>      - 更新企业信息接口从 `postApiTenantCompanyEdit`（已废弃）改为 `postApiCompanyEdit`（新增）
>   5. ✅ 企业的注册地址和税号信息存储在租户企业关联表中，需通过租户企业相关接口获取和更新

### 4.0 接口汇总表格

| 接口编号 | 接口名称 | 接口函数 | 路径 | 方法 | 涉及Epic | 状态 |
|---------|---------|---------|------|------|---------|------|
| API-1 | 查询账单列表（支持待创建tab） | postApiInvoicePage | /api/invoice/page | POST | EPIC-1、EPIC-2 | ✅ 已实现 |
| API-2 | 查询账单详情 | postApiInvoiceDetail | /api/invoice/detail | POST | EPIC-2、EPIC-3、EPIC-4 | ✅ 已实现 |
| API-3 | 查询合同列表 | postApiInvoiceGetContractNumber | /api/invoice/get/contract/number | POST | EPIC-4 | ✅ 已实现 |
| API-4 | 创建/更新账单 | postApiInvoiceAddOrUpdate | /api/invoice/addOrUpdate | POST | EPIC-4、EPIC-5 | ✅ 已实现 |
| API-5 | 取消账单 | postApiInvoiceCancel | /api/invoice/cancel | POST | EPIC-6 | ✅ 已实现 |
| API-6 | 查询企业详情 | postApiCompanyDetail | /api/company/detail | POST | EPIC-8 | ✅ 已实现 |
| API-7 | 创建企业 | postApiCompanyCreate | /api/company/create | POST | EPIC-8 | ✅ 已实现 |
| API-8 | 查询企业是否存在 | postApiTenantCompanyListByParams | /api/tenant/companyListByParams | POST | EPIC-8 | ✅ 已实现 |
| API-9 | 更新企业信息 | postApiCompanyEdit | /api/company/edit | POST | EPIC-8 | ✅ 已实现（新增，原接口已废弃） |
| API-9-1 | 绑定租户企业 | postApiTenantCompanyBind | /api/tenant/company/bind | POST | EPIC-8 | ✅ 已实现（字段已调整） |
| API-10 | 查询租户企业列表 | getTenantCompanyList | /api/tenant/company/page/list | POST | EPIC-8 | ✅ 已实现 |
| API-11 | 移除租户企业关联 | removeTenantCompany | /api/tenant/company/remove | POST | EPIC-8 | ✅ 已实现 |

### 4.1 账单相关API

#### API-1: 查询账单列表（支持待创建tab）

**接口函数**: `postApiInvoicePage`  
**路径**: `POST /api/invoice/page`  
**涉及Epic**: EPIC-1、EPIC-2

**请求参数**（`PageVOInvoicePageDto`）：
```typescript
interface PageVOInvoicePageDto {
  pageNo?: number;
  pageSize?: number;
  total?: number;
  data?: InvoicePageDto;
  sortOrders?: SortOrder[];
}

interface InvoicePageDto {
  // 原有字段省略...
  invoiceTabEnum: InvoiceTabEnum;     // 账单列表 tab 枚举（UPCOMING/ISSUED/CANCELLED/INVALIDATE/ALL_A/PAYMENT/PROCESSING）
  businessSource?: BusinessSourceEnum; // ✅ 已存在：业务来源:hr人事/salary薪酬/invoice账单
  sourceId?: string;                   // ✅ 已存在：来源ID:薪酬任务编号/服务跟踪单号
  sourceName?: string;                 // ✅ 已存在：来源名称:算薪任务名称
  // ... 其他筛选字段
}

enum InvoiceTabEnum {
  UPCOMING = 'UPCOMING',
  ISSUED = 'ISSUED',
  CANCELLED = 'CANCELLED',
  INVALIDATE = 'INVALIDATE',
  ALL_A = 'ALL_A',
  PAYMENT = 'PAYMENT',
  PROCESSING = 'PROCESSING',
  PENDING_CREATION = 'PENDING_CREATION', // ✅ 已存在：待创建
}

enum BusinessSourceEnum {
  HR = 'HR',        // 人事
  SALARY = 'SALARY', // 薪酬
  INVOICE = 'INVOICE', // 账单（需确认枚举值）
}
```

**返回值**（`ResultDataPageVOListInvoicePageInfoVo`）：
```typescript
interface InvoicePageInfoVo {
  // 原有字段省略...
  businessSource?: BusinessSourceEnum;  // ✅ 已存在：业务来源:hr人事/salary薪酬/invoice账单
  businessSourceName?: string;         // ✅ 已存在：业务来源名称
  sourceId?: string;                   // ✅ 已存在：来源ID:薪酬任务编号/服务跟踪单号
  sourceName?: string;                 // ✅ 已存在：来源名称:算薪任务名称
  // ... 其他字段
}
```

**关键变更说明**：
- ✅ **新增请求参数**：`businessSource`、`sourceId`、`sourceName` 字段已在 `InvoicePageDto` 中定义，可直接使用
- ✅ **新增返回字段**：`businessSource`、`businessSourceName`、`sourceId`、`sourceName` 字段已在 `InvoicePageInfoVo` 中定义，可直接使用
- ✅ **枚举值已存在**：`InvoiceTabEnum` 中已包含 `PENDING_CREATION` 枚举值，可直接使用

**实施方案调整**：
- 现有代码使用 `formatReq` 函数格式化请求参数，需在 `formatReq` 中添加 `businessSource`、`sourceId`、`sourceName` 参数的透传（这些参数已通过 `headers` 的 `searchFilter` 配置自动收集到 `formVal` 中）
- 列表字段通过 `headers` computed 配置，新增字段已在 `InvoicePageInfoVo` 中定义，可直接使用
- ✅ **待创建tab枚举值**：`InvoiceTabEnum.PENDING_CREATION` 枚举值已在类型定义中存在，可直接使用

---

#### API-2: 查询账单详情

**接口函数**: `postApiInvoiceDetail`  
**路径**: `POST /api/invoice/detail`  
**涉及Epic**: EPIC-2、EPIC-3、EPIC-4

**请求参数**（`InvoiceDetailDto`）：
```typescript
interface InvoiceDetailDto {
  invoiceNumber: string; // 使用账单编号查询
}
```

**返回值**（`ResultDataInvoiceDetailInfoVo`）：
```typescript
interface InvoiceDetailInfoVo {
  invoiceDetailInfo?: DetailInfoVo; // 账单基础信息
  receiveAccountInfo?: AccountInfoVo;
  payRollChargeInfoVos?: PayRollChargeInfoVo[];
  taxItemInfoList?: TaxItemInfoVo1[];
}

interface DetailInfoVo {
  // 原有字段省略...
  businessSource?: BusinessSourceEnum;  // ✅ 已存在：业务来源:hr人事/salary薪酬/invoice账单
  businessSourceName?: string;         // ✅ 已存在：业务来源名称
  sourceId?: string;                   // ✅ 已存在：来源ID:薪酬任务编号/服务跟踪单号
  sourceName?: string;                 // ✅ 已存在：来源名称:算薪任务名称
  // ... 其他字段
}
```

**关键变更说明**：
- ✅ **新增返回字段**：`businessSource`、`businessSourceName`、`sourceId`、`sourceName` 字段已在 `DetailInfoVo` 中定义，可直接使用

**实施方案调整**：
- 现有代码已使用 `API.postApiInvoiceDetail` 查询账单详情，返回的 `DetailInfoVo` 已包含业务来源和来源ID字段
- 详情页展示时直接从 `invoiceDetailInfo` 中读取 `businessSource`、`sourceId`、`sourceName` 字段

---

#### API-3: 查询合同列表

**接口函数**: `postApiInvoiceGetContractNumber`  
**路径**: `POST /api/invoice/get/contract/number`  
**涉及Epic**: EPIC-4

**请求参数**（`ContractInfoDto`）：
```typescript
interface ContractInfoDto {
  tenantId: string;        // 租户ID
  ourSignSubject?: number; // 主体ID
  companyId: string;       // 企业主键编码ID
  contactType?: string;    // ✅ 已存在：合同类型（可选字段），不传该参数可查询所有类型合同
}
```

**返回值**（`ResultDataListKunPengContractVo`）：
```typescript
interface KunPengContractVo {
  // 合同信息
}
```

**关键变更说明**：
- ✅ **参数行为说明**：`contactType` 参数为可选字段，不传该参数即可查询所有类型合同（EOR/Payroll/ECC/Contractor）
- 如需查询特定类型合同，可传入对应的合同类型值

**实施方案调整**：
- 现有代码在 `stepFirst.vue` 中使用 `postApiInvoiceGetContractNumber` 查询合同列表
- ✅ **放开合同类型限制**：不传 `contactType` 参数即可查询所有类型合同
- 实现方式：在调用接口时，不传入 `contactType` 参数或传入 `undefined`

---

#### API-4: 创建/更新账单

**接口函数**: `postApiInvoiceAddOrUpdate`  
**路径**: `POST /api/invoice/addOrUpdate`  
**涉及Epic**: EPIC-4、EPIC-5

**请求参数**（`InvoiceCreateOrUpdateDto`）：
```typescript
interface InvoiceCreateOrUpdateDto {
  invoiceInfo: InvoiceInfoVo; // 账单基本信息
  itemInfoVoList: InvoiceItemInfoVo[]; // 账单项目信息集合
  taxInfoVoList: TaxItemInfoVo1[]; // 账单tax信息集合
}

interface InvoiceInfoVo {
  invoiceNumber?: string; // 账单编号：新增不填、修改必填
  tenantCode: string;
  tenantId: string;
  tenantName: string;
  // ... 其他字段
  businessSource?: BusinessSourceEnum;  // ✅ 已存在：业务来源:hr人事/salary薪酬/invoice账单
  sourceId?: string;                   // ✅ 已存在：来源ID:薪酬任务编号/服务跟踪单号
  sourceName?: string;                 // ✅ 已存在：来源名称:算薪任务名称
  // ... 其他字段
}
```

**返回值**（`ResultDataString`）：
```typescript
interface ResultDataString {
  data: string; // 账单编号
}
```

**关键变更说明**：
- ✅ **新增请求字段**：`businessSource`、`sourceId`、`sourceName` 字段已在 `InvoiceInfoVo` 中定义，可直接使用
- ⚠️ **行为变更**：需确认后端是否已放开总金额=0的校验限制，支持创建0元账单

**实施方案调整**：
- 现有代码在创建/编辑页面使用 `postApiInvoiceAddOrUpdate` 提交账单信息
- 创建账单时，如果从待创建tab进入，需在 `invoiceInfo` 中包含 `businessSource`、`sourceId`、`sourceName` 字段（这些字段已在类型定义中存在）
- 编辑账单时，关联薪酬任务的字段（包括 `businessSource`、`sourceId`、`sourceName`）禁止修改
- ⚠️ **0元账单校验**：需确认后端是否已放开总金额=0的校验限制，如果未放开，需联系后端补充

---

#### API-5: 取消账单

**接口函数**: `postApiInvoiceCancel`  
**路径**: `POST /api/invoice/cancel`  
**涉及Epic**: EPIC-6

**请求参数**（`InvoiceCancelDto`）：
```typescript
interface InvoiceCancelDto {
  invoiceNumber: string; // 账单编号
  cancelReason: string;  // 取消原因
}
```

**返回值**（`ResultDataBoolean`）：
```typescript
interface ResultDataBoolean {
  data: boolean; // 是否成功
}
```

**实施方案调整**：
- 现有代码已使用 `postApiInvoiceCancel` 取消账单，使用 `reasonModal` 组件输入取消原因
- ✅ **接口调用流程**：
  - 调用时机：用户点击"取消"按钮并输入取消原因后
  - 参数来源：从列表记录中获取 `invoiceNumber`，从弹窗表单中获取 `cancelReason`
  - 返回值处理：根据 `retCode === 1` 判断成功，显示成功提示并刷新列表
- 本期需调整取消条件：仅已出账状态且已支付金额=0时显示取消操作
- 取消成功后，后端自动判断是否重新生成待创建账单（前端无需处理）

---

### 4.2 企业管理相关API

#### API-6: 查询企业详情

**接口函数**: `postApiCompanyDetail`  
**路径**: `POST /api/company/detail`  
**涉及Epic**: EPIC-8

**请求参数**（`CompanyDetailDTO`）：
```typescript
interface CompanyDetailDTO {
  companyId: number; // 企业id
}
```

**返回值**（`ResultDataCompanyDetailVO`）：
```typescript
interface CompanyDetailVO {
  id: string;              // 企业id
  companyCode: string;     // 企业编码
  companyName: string;    // 企业名称
  areaId: number;         // 国家地区id
  areaName: string;       // 国家地区名称
  createTime: string;     // 创建时间
}
```

**关键变更说明**：
- ✅ **接口已实现**：企业基础信息查询接口已存在
- 注意：企业的注册地址和税号信息存储在租户企业关联表中，需通过租户企业列表接口获取

**实施方案调整**：
- 现有代码使用 `postApiCompanyDetail` 查询企业基础信息
- 企业的注册地址和税号信息需通过租户企业列表接口（`getTenantCompanyList`）获取，返回的 `TenantCompanyVO` 包含 `address` 和 `taxCode` 字段

---

#### API-7: 创建企业

**接口函数**: `postApiCompanyCreate`  
**路径**: `POST /api/company/create`  
**涉及Epic**: EPIC-8

**请求参数**（`CreateCompanyDTO`）：
```typescript
interface CreateCompanyDTO {
  areaId: number;           // ✅ 已存在：地区id
  companyName: string;      // ✅ 已存在：企业名称
  companyAddress: string;   // ✅ 新增：企业-地址（注册地址）
  companyTaxCode?: string;  // ✅ 新增：企业-税号（可选）
}
```

**返回值**（`ResultDataCompanyCreateVO`）：
```typescript
interface ResultDataCompanyCreateVO {
  // 创建结果
}
```

**关键变更说明**：
- ✅ **接口已实现**：创建企业接口已存在
- ✅ **字段变更**：接口已增加 `companyAddress`（地址）和 `companyTaxCode`（税号）字段
- 创建企业时需要同时传入地址和税号信息

**实施方案调整**：
- 现有代码使用 `postApiCompanyCreate` 创建企业，需传入 `areaId`、`companyName`、`companyAddress`、`companyTaxCode`
- 创建企业时即可设置注册地址和税号，无需后续通过其他接口设置

---

#### API-8: 查询企业是否存在

**接口函数**: `postApiTenantCompanyListByParams`  
**路径**: `POST /api/tenant/companyListByParams`  
**涉及Epic**: EPIC-8

**请求参数**（`TenantIdRequestPramsDTO`）：
```typescript
interface TenantIdRequestPramsDTO {
  tenantId: string;    // 租户id
  areaId: number;      // 国家地区id
  companyName: string; // 企业名称
}
```

**返回值**（`ResultDataBoolean`）：
```typescript
interface ResultDataBoolean {
  data: boolean; // 企业是否存在
}
```

**关键变更说明**：
- ✅ **接口已实现**：查询企业是否存在接口已存在，通过租户ID、国家/地区ID和企业名称查询

**实施方案调整**：
- 现有代码使用 `postApiTenantCompanyListByParams` 查询企业是否存在
- 如果企业存在（返回 `data: true`），前端将相关字段设置为只读
- 如果企业不存在（返回 `data: false`），前端允许编辑所有字段

---

#### API-9: 更新企业信息

**接口函数**: `postApiCompanyEdit`（新增）  
**路径**: `POST /api/company/edit`  
**涉及Epic**: EPIC-8

**请求参数**（`EditCompanyDTO`）：
```typescript
interface EditCompanyDTO {
  areaId: number;           // 地区id
  companyId: string;        // 企业id
  companyAddress: string;   // 企业-地址（注册地址）
  companyTaxCode?: string;  // 企业-税号（可选）
}
```

**返回值**（`ResultData`）：
```typescript
interface ResultData {
  retCode: number;  // 返回码
  resultId: string; // 请求id
  msg: string;      // 返回消息
  data: any;        // 操作结果
}
```

**关键变更说明**：
- ✅ **接口新增**：新增 `postApiCompanyEdit` 接口，用于直接编辑企业基础信息
- ⚠️ **接口废弃**：`postApiTenantCompanyEdit`（`/api/tenant/company/edit`）接口已废弃，不再使用
- ✅ **字段简化**：新接口只包含 `areaId`、`companyId`、`companyAddress`、`companyTaxCode`，去除了邮编、省、城市等字段
- 注意：此接口直接更新企业基础信息，不是租户企业关联表信息

**实施方案调整**：
- ⚠️ **接口变更**：需将 `postApiTenantCompanyEdit` 替换为 `postApiCompanyEdit`
- 更新字段包括：`areaId`、`companyAddress`、`companyTaxCode`
- 需传入企业ID（`companyId`），而不是租户企业关联表的ID

---

#### API-9-1: 绑定租户企业

**接口函数**: `postApiTenantCompanyBind`  
**路径**: `POST /api/tenant/company/bind`  
**涉及Epic**: EPIC-8

**请求参数**（`BindTenantCompanyDTO`）：
```typescript
interface BindTenantCompanyDTO {
  tenantId: number;        // 租户id
  areaId: number;          // 企业绑定国家地区id
  companyName: string;     // 企业名称
  companyId?: number;      // 企业id（可选）
  address: string;         // ✅ 已存在：地址（注册地址）
  taxCode?: string;        // ✅ 已存在：税号（可选）
  // ⚠️ 已去除：postcode（邮编）、provinceId（省ID）、city（城市名称）、areaName（地区名称）等字段
}
```

**返回值**（`ResultDataString`）：
```typescript
interface ResultDataString {
  retCode: number;  // 返回码
  resultId: string; // 请求id
  msg: string;      // 返回消息
  data: string;     // 操作结果
}
```

**关键变更说明**：
- ✅ **接口已实现**：绑定租户企业接口已存在
- ⚠️ **字段变更**：接口已去除 `postcode`（邮编）、`provinceId`（省ID）、`city`（城市名称）、`areaName`（地区名称）等字段
- 现在只包含：`tenantId`、`areaId`、`companyName`、`companyId`、`address`、`taxCode`

**实施方案调整**：
- 现有代码使用 `postApiTenantCompanyBind` 绑定租户企业
- 绑定企业时只需传入 `tenantId`、`areaId`、`companyName`、`companyId`（可选）、`address`、`taxCode`
- 不再需要传入邮编、省、城市、地区名称等字段

---

### 4.3 租户管理相关API

#### API-10: 查询租户企业列表

**接口函数**: `getTenantCompanyList`  
**路径**: `POST /api/tenant/company/page/list`  
**涉及Epic**: EPIC-8

**请求参数**（`PageVOTenantCompanyPageDTO`）：
```typescript
interface PageVOTenantCompanyPageDTO {
  pageNo?: number;      // 当前页码,最小1
  pageSize?: number;    // 每页显示条数,范围1~100
  total?: number;       // 总条数
  data?: TenantCompanyPageDTO;
  sortOrders?: SortOrder[];
}

interface TenantCompanyPageDTO {
  tenantId: string;           // 租户id（必填）
  companyId?: string;         // 企业id（可选）
  areaId?: string;            // 国家地区id（可选）
  updateBy?: string;          // 更新人（可选）
  updateTimeStart?: string;   // 更新开始时间:yyyy-MM-dd HH:mm:ss（可选）
  updateTimeEnd?: string;     // 更新结束时间:yyyy-MM-dd HH:mm:ss（可选）
}
```

**返回值**（`ResultDataPageVOListTenantCompanyVO`）：
```typescript
interface PageVOListTenantCompanyVO {
  pageNo?: number;      // 当前页码
  pageSize?: number;    // 每页显示条数
  total?: number;       // 总条数
  data?: TenantCompanyVO[];
  sortOrders?: SortOrder[];
}

interface TenantCompanyVO {
  id: number;                    // 关联id
  companyId: string;            // 企业id
  companyName: string;          // 企业名称
  companyCode: string;          // 注册Code
  companyAreaId: number;        // 企业 国家/地区id
  companyAreaName: string;      // 企业 国家/地区名称
  areaId: number;               // 出账 国家/地区id
  areaName: string;             // 出账 国家/地区名称
  provinceId?: number;          // 省ID
  provinceName?: string;        // 省名称
  city: string;                 // 城市名称
  address: string;              // ✅ 已存在：地址（注册地址）
  postcode?: string;            // 邮编
  taxCode?: string;             // ✅ 已存在：税号
  updaterName: string;          // ✅ 已存在：更新人（添加人）
  updaterEmail: string;         // 更新人邮箱
  updateTime: string;           // ✅ 已存在：更新时间（添加时间）
  isAuth: boolean;              // 是否认证主体
}
```

**关键变更说明**：
- ✅ **接口已实现**：查询租户企业列表接口已存在
- ✅ **字段完整**：返回的 `TenantCompanyVO` 包含注册地址（`address`）、税号（`taxCode`）、更新人（`updaterName`）、更新时间（`updateTime`）字段
- 注意：字段名称是"更新人"和"更新时间"，对应需求中的"添加人"和"添加时间"

**实施方案调整**：
- 现有代码使用 `getTenantCompanyList` 查询租户企业列表
- 返回的 `TenantCompanyVO` 包含所有需要的字段：`address`（注册地址）、`taxCode`（税号）、`updaterName`（更新人/添加人）、`updateTime`（更新时间/添加时间）
- 字段映射：`updaterName` → "添加人"，`updateTime` → "添加时间"

---

#### API-11: 移除租户企业关联

**接口函数**: `removeTenantCompany`  
**路径**: `POST /api/tenant/company/remove`  
**涉及Epic**: EPIC-8

**请求参数**（`TenantCompanyRemoveDTO`）：
```typescript
interface TenantCompanyRemoveDTO {
  tenantId: number;              // 租户id
  companyId: number;             // 企业id
  companyRemoveReason: string;   // 移除原因
}
```

**返回值**（`ResultDataString`）：
```typescript
interface ResultDataString {
  retCode: number;  // 返回码
  resultId: string; // 请求id
  msg: string;      // 返回消息
  data: string;      // 操作结果
}
```

**关键变更说明**：
- ✅ **接口已实现**：移除租户企业关联接口已存在
- 接口功能：移除租户与企业的关联关系，不删除企业本身
- 需要传入移除原因（`companyRemoveReason`）

**实施方案调整**：
- 现有代码使用 `removeTenantCompany` 移除租户企业关联
- 需传入 `tenantId`、`companyId` 和 `companyRemoveReason`（移除原因）
- 移除成功后，企业本身不会被删除，只是移除了与租户的关联关系

---

## 五、共享组件与工具复用
### 5.1 复用的共享组件
| 组件名称 | 组件路径 | 复用场景 | 使用方式 |
| --- | --- | --- | --- |
| PageHeader | @hiwork/components | 所有页面头部 | 直接使用 |
| FilterTable | src/components/filterTable | 账单列表页 | 直接使用，扩展headers配置 |
| SearchForm | @hiwork/components | 筛选表单 | 直接使用 |
| SearchTable | @hiwork/components | 数据表格 | 直接使用 |
| TagColor | @hiwork/components | 状态标签展示 | 直接使用，扩展状态配置 |
| PlainField | @hiwork/components | 详情页字段展示 | 直接使用 |
| BillPreview | @hiwork/components | 账单预览 | 直接使用 |
| GroupForm | src/pages/bill/components/create/groupForm.vue | 账单创建/编辑表单 | 复用现有组件，扩展字段配置 |
| ConfirmDialog | src/components/confirmDialog | 确认对话框 | 直接使用 |
| ReasonModal | src/pages/bill/components/reasonModal.vue | 取消原因输入 | 直接使用 |


### 5.2 复用的Hooks
| Hook名称 | Hook路径 | 复用场景 | 使用方式 |
| --- | --- | --- | --- |
| useTable | src/hooks/useTable.ts | 表格数据管理和分页 | 直接使用 |
| useVerify | src/utils/index.ts | 表单校验 | 直接使用 |


### 5.3 复用的工具函数
| 工具函数名 | 文件路径 | 复用场景 |
| --- | --- | --- |
| floatStr | @hiwork/utils | 金额格式化 |
| numberZero | @hiwork/utils | 数字零值处理 |
| formatDate | src/utils/date.ts | 日期格式化 |
| utcToLocal | src/utils/localTime.ts | UTC时间转本地时间 |
| $trans | @hiwork/yuling | 多语言翻译 |


### 5.4 新增/修改的共享资源
| 资源名称 | 资源路径 | 变更类型 | 说明 | 受影响应用 |
| --- | --- | --- | --- | --- |
| billFormat | `packages/components/src/BillPreview/format.ts` | 修改 | 扩展状态枚举和文案配置 | EOR A端、EOR B端 |


**详细说明**：

+ **修改内容**：
    - 新增 `AllStatus.pendingCreation` 状态枚举（`PENDING_CREATION`）
    - 更新 `AllStatus.upcoming` 状态文案（"草稿" → "待出账"）
    - 更新 `AllStatus.abolish` 状态文案
    - 更新 `StatusColorConf` 配置，新增待创建状态颜色配置，更新待出账和已作废状态文案
    - 更新所有状态的中英文提示文案
+ **受影响应用**：
    - **EOR A端**：账单列表页、账单详情页、账单创建页、账单编辑页、状态提示组件
    - **EOR B端**：账单列表页、账单详情页、状态提示组件
+ **影响范围**：所有使用 `billFormat.AllStatus`、`billFormat.StatusColorConf` 的页面和组件
+ **回归测试**：需对所有受影响页面进行状态展示和状态文案的回归测试（详见 EPIC-7 影响范围分析）

---

## 六、依赖关系与风险
### 6.1 技术依赖
| 依赖项 | 依赖内容 | 影响范围 | 备注 |
| --- | --- | --- | --- |
| 后端API | 账单相关API接口 | 所有Epic | 需确保接口及时就绪，建议使用Mock数据先行开发 |
| 后端API | 企业管理相关API接口 | EPIC-8 | 影响账单创建时出账信息获取 |
| @hiwork/components | billFormat状态枚举 | EPIC-7 | 需更新组件库版本 |
| openapi-ts-request | API类型生成 | 所有Epic | 需重新生成API类型 |


### 6.2 业务依赖
| 依赖系统 | 依赖功能 | 对接人 | 说明 |
| --- | --- | --- | --- |
| 薪酬模块 | 客户确认算薪结果触发账单生成 | 后端团队 | 需确保薪酬模块正确触发账单生成事件 |
| 企业管理模块 | 企业信息查询和编辑 | 后端团队 | 需确保企业信息准确维护 |
| 鲲鹏系统 | 合同信息查询 | 后端团队 | 需确保合同信息同步准确 |


### 6.3 Epic间依赖
| 依赖关系 | 说明 | 风险 |
| --- | --- | --- |
| EPIC-7 → EPIC-1/2/9 | 状态管理是基础，需先实现 | 低 - 状态定义清晰 |
| EPIC-8 → EPIC-4 | 出账信息获取依赖企业管理优化 | 中 - 需协调开发顺序 |
| EPIC-1 → EPIC-4 | 待创建tab提供创建入口 | 低 - 可并行开发 |
| EPIC-4 → EPIC-5/6 | 创建流程是编辑和取消的基础 | 低 - 复用创建流程组件 |


### 6.4 风险与缓解措施
| 风险 | 影响 | 概率 | 缓解措施 | 负责人 |
| --- | --- | --- | --- | --- |
| API接口未就绪 | 高 | 中 | 使用Mock数据先行开发前端，接口就绪后切换；提前与后端确认接口设计 | 前端开发 |
| 状态枚举不一致 | 中 | 低 | 与后端确认状态枚举定义，统一前后端状态值 | 前端开发 |
| 企业信息字段缺失 | 中 | 低 | 提前与后端确认企业信息字段完整性 | 前端开发 |
| 合同类型限制放开后数据异常 | 中 | 中 | 充分测试各类型合同的查询和展示，确保数据准确 | 前端开发 |
| 0元账单逻辑异常 | 低 | 低 | 充分测试0元账单的创建、出账、支付流程 | 前端开发 |
| 字段联动逻辑复杂 | 中 | 中 | 使用computed和watch封装联动逻辑，编写单元测试 | 前端开发 |


---

## 七、附录
### 7.1 重点关注事项
#### 7.1.1 影响范围
| 影响功能/页面/组件 | 具体影响 | 影响程度 | 备注 |
| --- | --- | --- | --- |
| 账单列表页 | 新增待创建tab，扩展字段 | 高 | 核心功能，需充分测试 |
| 账单详情页 | 布局优化，新增字段 | 中 | 影响用户体验 |
| 账单创建流程 | 扩展字段，支持0元账单 | 高 | 核心流程，需充分测试 |
| 企业管理模块 | 新增编辑功能 | 中 | 影响出账信息维护 |
| 租户管理模块 | 简化创建企业流程 | 中 | 影响用户操作效率 |
| @hiwork/components (billFormat) | 扩展状态枚举和文案配置 | 高 | **跨应用影响**：影响 EOR A端和B端所有使用账单状态的页面，需进行回归测试 |


**共享组件影响范围详细说明**：

+ **修改的共享资源**：`packages/components/src/BillPreview/format.ts`
+ **受影响应用**：
    - **EOR A端**：账单列表页、账单详情页、账单创建页、账单编辑页、状态提示组件
    - **EOR B端**：账单列表页、账单详情页、状态提示组件
+ **影响类型**：状态枚举扩展、状态文案更新、状态颜色配置更新
+ **回归测试要求**：需对所有受影响页面进行状态展示和状态文案的回归测试（详见 EPIC-7 影响范围分析）

#### 7.1.2 兼容性考虑
+ 需要兼容现有账单数据，确保历史数据正常显示
+ 新增状态需要后端同步支持，确保前后端状态一致
+ 企业信息字段调整需要兼容历史数据
+ 合同类型限制放开后需要兼容各类型合同数据

#### 7.1.3 性能考虑
+ 账单列表页新增字段后，需注意列表渲染性能
+ 字段联动时避免频繁调用API，使用防抖处理
+ 企业信息查询需要缓存，避免重复请求

#### 7.1.4 安全考虑
+ 表单提交前进行数据校验，防止恶意数据提交
+ 敏感操作（取消账单、作废账单）需要二次确认
+ API调用需要错误处理，防止敏感信息泄露

#### 7.1.5 多语言处理
+ 所有新增文案需要通过 `$trans` 函数处理
+ 状态文案需要提供中英文版本
+ 提示信息需要支持多语言
+ 开发完成后执行 `pnpm trans` 命令自动化处理多语言

### 7.2 术语表
| 术语/缩写 | 定义 |
| --- | --- |
| 待创建账单 | 待创建是账单本身的一个状态，因此待创建账单也是账单，只是缺失了费用、税费、明细附件等信息，需要账单专员去通过点击"去创建"完成剩余信息的补充和提交 |
| 待出账 | 原"草稿"态，本期更新定义，更名为"待出账"。未出账的信息完整的账单，只待到达出账日期后出账 |
| 已作废 | "已作废"是一个不可逆的终态，"待创建"、"待出账"账单，均支持"作废"，作废后状态变更为"已作废" |
| 已取消 | 所有已出账账单取消后的终态，不可逆 |
| 业务来源 | 账单的来源模块，分为人事、薪酬、账单3个枚举值 |
| 来源ID | 账单关联的上游模块的唯一标识，如薪酬任务编号、人员入职服务跟踪单号 |
| 算薪结果 | 薪酬模块计算出的薪酬数据，客户确认后作为账单创建的依据 |
| 客户确认 | 客户在薪酬模块点击"确认核算数据"，确认算薪结果无误 |
| 薪酬任务 | 薪酬模块的任务单，一个薪酬任务可能有多次客户确认，每次确认对应一个账单 |
| 注册地址 | 企业注册地址，原"出账地址"，本期更名为"注册地址(Registered address)" |
| 出账地址 | 已废弃术语，本期更名为"注册地址" |
| EOR | Employer of Record，名义雇主服务 |
| Payroll | 薪酬代发服务 |
| ECC | Employment Compliance Consulting，雇佣合规咨询服务 |
| Contractor | 承包商服务 |
| Credit Note | 贷项通知单，用于账单取消或退款 |
| 鲲鹏 | 公司内部系统名称 |


### 7.3 相关文档
+ **标准化PRD**: [docs/spec-prd/25Q4C-薪酬账单_standardization.md](../spec-prd/25Q4C-薪酬账单_standardization.md)
+ **Epic索引**: [docs/epic-index/25Q4C-薪酬账单-Epic索引.md](../epic-index/25Q4C-薪酬账单-Epic索引.md)
+ **交互原型**: [https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ](https://modao.cc/proto/sOaO89xFt6xth8ascN0Xgz/sharing?view_mode=read_only&screen=rbpV4gBhu6fBo1wUJ)
+ **MasterGo-账单详情页优化**: [https://mastergo.com/goto/P9gkSCpo?page_id=1112:059044&file=152869307051901](https://mastergo.com/goto/P9gkSCpo?page_id=1112:059044&file=152869307051901)
+ **项目规范**: [.cursor/rules/apps/hiwork-global-a.mdc](../../.cursor/rules/apps/hiwork-global-a.mdc)
+ **EOR前端通用规则**: [.cursor/rules/eor-frontend-shared.mdc](../../.cursor/rules/eor-frontend-shared.mdc)
+ **共享组件库索引**: [.cursor/rules/shared/hiwork-components-index.mdc](../../.cursor/rules/shared/hiwork-components-index.mdc)

