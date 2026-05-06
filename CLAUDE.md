# 家-K7-1-1503 项目总览

## 1. 项目定位
- 项目名称：家-K7-1-1503
- 项目类型：交互式家庭空间 / 记忆策展网页应用
- 当前技术形态：基于 Next.js 的前端项目，以“家庭地图 + 主题叙事 + 艺术品节点交互”为核心
- 当前实现状态：4 个主题入口均已接入主舞台，并各自拥有独立 ThemeController

## 2. 技术栈
### 基础框架
- Next.js 15
- React 19
- TypeScript

### UI 与样式
- Tailwind CSS
- `app/globals.css` 中维护全局变量、基础样式与页面背景
- `next/font/google` 引入 Noto Sans SC

### 动画与交互
- Framer Motion

### 3D / 场景能力
- three
- @react-three/fiber
- @react-three/drei

### 开发脚本
- `npm run dev`：开发环境
- `npm run build`：生产构建
- `npm run start`：启动构建产物
- `npm run lint`：代码检查

## 3. 项目顶层结构
### 页面入口
- `app/page.tsx`
  - 页面主入口
  - 管理 `activeTheme`
  - 连接 `Sidebar` 与 `MainStage`

### 根布局
- `app/layout.tsx`
  - 注入全局字体
  - 定义站点 metadata

### 全局样式
- `app/globals.css`
  - 全局颜色变量
  - 基础元素样式
  - 页面背景与地图网格背景

## 4. 主要板块 / 模块划分
### 4.1 页面壳层
目录：`components/layout`

主要文件：
- `Sidebar.tsx`：左侧主题导航、项目信息、当前状态展示
- `MainStage.tsx`：右侧主舞台，根据当前主题切换到不同 ThemeController

### 4.2 主题导航层
目录：`components/themes`

主要文件：
- `ThemeNavItem.tsx`：单个主题入口按钮/卡片

### 4.3 地图与舞台通用层
目录：`components/map`

主要文件：
- `MapBase.tsx`：地图基础层
- `MapHighlightLayer.tsx`：高亮区域层
- `NodeLayer.tsx`：交互节点容器层
- `InfoOverlay.tsx`：右侧/上层信息说明区
- `AssetLayer.tsx`：素材层

这层的职责是提供所有主题都能复用的“舞台基础设施”。

### 4.4 3D 家庭场景层
目录：`components/scene`

主要文件：
- `HomeScene3D.tsx`
- `HomeShell.tsx`
- `HomeCamera.tsx`
- `HomeLights.tsx`
- `HomeWalls.tsx`
- `RoomMeshes.tsx`
- `HomeFurniture.tsx`
- `HomeLabels.tsx`

这部分负责家庭空间的三维场景表达，包括房间、家具、灯光、相机与空间标注。

### 4.5 艺术品交互层
目录：`components/artwork`

主要文件：
- `ArtworkNodeMarker.tsx`：艺术品交互节点
- `ArtworkInfoCard.tsx`：艺术品信息卡
- `ArtworkInspirationCard.tsx`：灵感/生活联想卡
- `ArtworkAsset.tsx`
- `ArtworkCardImage.tsx`

这部分负责“古画信息 + 现实生活联想”的双层叙事展示。

### 4.6 主题业务层
目录：
- `components/pet`
- `components/food`
- `components/desk`
- `components/family`

当前主题：
- pet：小宠物 / 陪伴
- food：妈妈做的饭菜 / 温度
- desk：我的书桌 / 成长
- family：大家庭合影 / 共同体

每个主题都拥有独立控制器：
- `PetThemeController.tsx`
- `FoodThemeController.tsx`
- `DeskThemeController.tsx`
- `FamilyThemeController.tsx`

这些控制器普遍采用相同模式：
- 维护 `activeNode`
- 维护 `activePanel`（`artwork` / `inspiration`）
- 维护 `visitedNodes`
- 渲染 `MapHighlightLayer`
- 渲染 `NodeLayer`
- 渲染 `InfoOverlay`
- 使用 `ArtworkInfoCard` 和 `ArtworkInspirationCard`
- 在节点体验完成后显示总结组件（当前复用 `PetSummary`）

## 5. 数据层
目录：`data`

主要文件：
- `themes.ts`：主题列表与主题文案
- `homeLayout.ts`：家庭空间数据，包括房间、家具、场景边界
- `pet.ts`：宠物主题节点、高亮、总结
- `food.ts`：饭菜主题节点、高亮、总结
- `desk.ts`：书桌主题节点、高亮、总结
- `family.ts`：家庭合影主题节点、高亮、总结

数据层是这个项目的重要特点：
- 组件主要消费 data 层配置
- 节点内容、位置、高亮区域、总结文案尽量放在数据文件中
- UI 组件负责渲染，不直接硬编码大段内容

## 6. 类型层
目录：`types`

主要文件：
- `theme.ts`：主题类型定义
- `map.ts`：地图坐标与高亮区域类型
- `artwork.ts`：艺术节点与面板类型
- `scene.ts`：房间、家具、场景结构类型
- `pet.ts`：宠物相关类型

重点说明：
- `types/theme.ts` 定义了主题主枚举：`pet | food | desk | family | null`
- `types/artwork.ts` 定义了每个艺术节点的数据结构，是主题数据的核心类型之一
- `types/scene.ts` 定义了家庭空间布局的数据结构，是 3D 场景渲染基础

## 7. 当前页面工作流
1. 进入 `app/page.tsx`
2. 页面维护当前 `activeTheme`
3. 左侧 `Sidebar` 展示主题入口
4. 用户点击主题后，`MainStage` 根据主题切换到对应 ThemeController
5. ThemeController 从 `data/*.ts` 中读取节点与高亮数据
6. 用户点击节点后，在 `InfoOverlay` 中查看：
   - 艺术品信息
   - 生活灵感 / 家庭记忆联想
7. 所有节点访问完成后，显示主题总结

## 8. 关键文件阅读顺序（给下一个 AI）
如果要最快理解项目，建议按下面顺序读：

1. `app/page.tsx`
   - 看页面入口与状态来源
2. `components/layout/MainStage.tsx`
   - 看主题如何切换、主舞台如何组织
3. `data/themes.ts`
   - 看主题定义
4. 任意一个主题控制器，例如：`components/pet/PetThemeController.tsx`
   - 看一个主题从节点到信息卡的完整交互链路
5. 对应主题数据文件，例如：`data/pet.ts`
   - 看节点内容、高亮位置、总结文案如何配置
6. `data/homeLayout.ts`
   - 看家庭空间与家具布局数据
7. `components/scene/*`
   - 看 3D 家庭场景如何被搭建
8. `types/*`
   - 看全局数据结构约束

## 9. 当前项目的实现特点
- 主题系统已经从“只有 pet 可体验”扩展到“四个主题都有独立控制器”
- 各主题控制器结构高度相似，说明后续可以继续抽象，但当前仍以清晰直观为主
- 数据与渲染分离较明显，适合继续扩展更多主题或节点
- 项目同时包含 2D 信息层与 3D 家庭场景层，后续改动时要注意二者是否同步

## 10. 现有文档关系
- `spec.md`：偏产品目标与初期结构设想
- `技术方案.md`：偏产品技术方案与架构设计说明
- `CLAUDE.md`：偏当前代码现状总览，供 AI 快速进入项目上下文

## 11. 后续 AI 工作建议
如果下次 AI 要继续开发，优先先确认以下几点：
- 要改的是“主题内容数据”还是“通用组件结构”
- 是否涉及 `data/*` 与 `components/*` 的同步修改
- 是否会影响 `MainStage.tsx` 的主题切换逻辑
- 是否需要同时检查 3D 场景层（`components/scene`）与地图 overlay 层（`components/map`）

## 12. 静态资源位置
- `public/assets/map.png`：地图相关资源
- `public/assets/artworks/*`：古画/艺术品图片
- `public/assets/cats/*`：宠物相关图片

如果新增主题图片或艺术品图片，优先放在 `public/assets` 下按类别整理。
