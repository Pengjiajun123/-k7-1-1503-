

# 📄 spec.md

---

# 0. 项目基本信息

## 项目名称

《家-K7-1-1503》

## 项目类型

交互式数字媒体信息可视化网页应用

## 项目阶段

Phase 1（原型版本）

---

# 1. 项目目标（Project Goal）

构建一个以“家庭空间”为载体的交互式信息可视化系统。

用户通过点击不同主题，在同一家庭地图中激活不同空间节点，从而浏览家庭中的情感记忆。

第一阶段目标：

* 完成页面基础结构
* 完成地图交互机制
* 完成主题切换逻辑
* 完成「小宠物｜陪伴」模块

---

# 2. 核心设计原则（Design Principles）

1. **空间即信息结构**

   * 所有内容必须绑定到空间位置

2. **主题驱动交互**

   * 不同主题触发不同地图状态

3. **克制的视觉表达**

   * 避免炫技、避免过度动画

4. **记忆而非数据**

   * 信息呈现应具情绪与叙事

---

# 3. 技术架构（Tech Stack）

## 前端框架

* Next.js (App Router)
* TypeScript

## 样式系统

* Tailwind CSS

## 动画系统

* Framer Motion

## 状态管理

* React State（Phase 1）
* 可扩展 Zustand（Phase 2）

## 数据结构

* 本地 JSON / TS config

## 部署

* Vercel（建议）

---

# 4. 页面结构（Page Architecture）

```
HomePage
 ├── Sidebar（左侧主题区）
 └── MainStage（右侧地图区）
       ├── MapBase
       ├── MapHighlightLayer
       ├── NodeLayer
       ├── FloatingAssetLayer
       └── InfoOverlay
```

---

# 5. 页面布局（Layout）

## 左侧 Sidebar

宽度：280px ~ 360px

内容：

* 标题：家-K7-1-1503
* 副标题（可选）
* 主题列表（4个）
* 当前激活状态

---

## 右侧 MainStage

内容：

* 家庭地图
* 节点提示
* 动态素材
* 文案层

---

# 6. 主题系统（Theme System）

## 主题列表

| ID     | 标题     | 关键词 |
| ------ | ------ | --- |
| pet    | 小宠物    | 陪伴  |
| food   | 妈妈做的饭菜 | 温度  |
| desk   | 我的书桌   | 成长  |
| family | 大家庭合影  | 共同体 |

---

## Theme 数据结构

```ts
type Theme = {
  id: string;
  title: string;
  keyword: string;
  description: string;
};
```

---

# 7. 地图系统（Map System）

## 地图基础

* 使用家庭户型图作为底图
* 支持覆盖层（节点、素材、动画）

## 坐标系统

使用相对坐标（0~1）

```ts
type Position = {
  x: number;
  y: number;
};
```

---

## 地图图层（Layer System）

| 层级             | 说明   |
| -------------- | ---- |
| BaseMap        | 户型底图 |
| HighlightLayer | 区域高亮 |
| NodeLayer      | 节点   |
| AssetLayer     | 悬浮素材 |
| Overlay        | 文案层  |

---

# 8. 状态管理（State）

```ts
type ThemeKey = "pet" | "food" | "desk" | "family" | null;

type AppState = {
  activeTheme: ThemeKey;
};
```

---

# 9. 交互流程（Global Interaction）

## 初始状态

* 地图静态展示
* 无素材显示

## 点击主题

* 地图进入主题模式
* 显示相关节点

## 点击节点

* 展示内容
* 触发动画

---

# 10. 文件结构（File Structure）

```
/app
  page.tsx

/components
  Sidebar.tsx
  MainStage.tsx

  /map
    MapBase.tsx
    MapNodes.tsx
    MapAssets.tsx

  /themes
    ThemeNavItem.tsx

/data
  themes.ts
  pet.ts

/public/assets
  map.png
  cats/
```

---

# =========================

# 11. 模块一：小宠物｜陪伴（Pet Module）

# =========================

---

# 11.1 模块目标

通过猫在家庭空间中的不同出现位置，构建“陪伴”的空间叙事。

---

# 11.2 核心逻辑

不是一个节点，而是三个：

* 门口（迎接）
* 沙发（占据）
* 床（依附）

👉 构成“陪伴路径”

---

# 11.3 数据结构

```ts
type PetNode = {
  id: string;
  label: string;
  position: Position;
  asset: string;
  text: string;
};
```

---

# 11.4 节点定义

```ts
export const petNodes = [
  {
    id: "entrance",
    label: "门口",
    position: { x: 0.63, y: 0.47 },
    asset: "/assets/cats/cat_entrance.png",
    text: "它总是第一个知道你回家。"
  },
  {
    id: "sofa",
    label: "沙发",
    position: { x: 0.46, y: 0.63 },
    asset: "/assets/cats/cat_sofa.png",
    text: "它把家里最舒服的位置占走。"
  },
  {
    id: "bed",
    label: "床",
    position: { x: 0.73, y: 0.63 },
    asset: "/assets/cats/cat_bed.png",
    text: "有时候，它只是靠着你。"
  }
];
```

---

# 11.5 状态扩展

```ts
type PetState = {
  activeNode: string | null;
  visitedNodes: string[];
};
```

---

# 11.6 交互逻辑（Pet Flow）

## Step 1：进入主题

点击「小宠物」

* 显示3个节点
* 地图其他区域变暗

---

## Step 2：点击节点

触发：

* 显示猫图（非规则透明）
* 显示文案
* 记录 visited

---

## Step 3：全部访问完成

触发：

```text
它不是只待在某一个地方，
它在整个家里。
```

---

# 11.7 节点行为（Node Behavior）

## Node Marker

* 默认：小光点
* hover：放大
* click：波纹扩散

---

## Asset（猫图）

要求：

* PNG透明背景
* 非矩形
* 悬浮显示

样式：

```css
position: absolute;
filter: drop-shadow(0 10px 24px rgba(0,0,0,0.16));
```

动画：

* opacity: 0 → 1
* translateY(10px) → 0

---

# 11.8 不同节点表现差异

## 门口

* 动画：轻微浮现
* 情绪：迎接

---

## 沙发

* 动画：静态 + 呼吸感
* scale 微变化

---

## 床

* 动画：慢速出现
* 色调偏暖

---

# 11.9 组件设计（Pet）

```
PetThemeController
 ├── PetNodeMarker
 ├── PetAsset
 └── PetSummary
```

---

# 11.10 验收标准（Pet）

必须满足：

* 三个节点可点击
* 每个节点展示不同猫图
* 图像为透明不规则形状
* 有文案
* 有动画
* 三个节点访问后出现总结

---

# 12. 开发优先级（Priority）

## Phase 1

1. 页面布局
2. 地图展示
3. 主题切换
4. 宠物模块

## Phase 2（后续）

* 其他主题
* 动画优化
* 声音
* 数据扩展

---

# 13. Claude Code 执行指令

请基于本 spec：

1. 创建 Next.js + TS 项目
2. 实现页面布局
3. 实现主题系统
4. 实现地图系统
5. 实现 Pet 模块（完整交互）
6. 所有数据独立配置
7. 动画使用 Framer Motion
8. 风格保持克制、柔和
