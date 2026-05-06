import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const chairArtworkNodes: ArtworkNode[] = [
  {
    id: "huanghuali-quanyi-sitting",
    theme: "chair",
    title: "明黄花梨透雕麒麟纹圈椅（上海博物馆藏）",
    category: "圈椅｜坐姿",
    era: "明代 黄花梨",
    position: { x: 0.72, y: 0.55 },
    imagePosition: { x: 0.72, y: 0.45 },
    image: "/assets/chair/ming-huanghuali-quanyi.jpg",
    artworkMeta: ["现藏：上海博物馆", "黄花梨木，靠背板透雕麒麟纹"],
    artworkInfo:
      `这件明代圈椅以黄花梨为材，椅圈弧度从搭脑延伸至扶手，一顺而下如环无端，靠背板透雕麒麟纹，座面下券口牙子曲线圆劲。王世襄在《明式家具珍赏》中将其列为“所见明代圈椅以此对为第一”。它的造型暗合《易经》“环抱为吉”的理念，后背的S形曲线贴合人体脊椎，使“坐”这一日常行为同时获得礼仪性与舒适性。在古人生活中，圈椅既可以是书斋中的独处之座，也可以是厅堂里的待客之位——它用物理形制界定了“家”中不同的社交距离。我家照片中的那把木质椅子上，放着一个绣有花卉的柔软靠垫，椅背弧度与明代圈椅异曲同工。当代家庭或许不再强调坐姿的礼仪规范，但人依然需要一个让身体安顿下来的角落。看到这把明代圈椅，我想到家中那把椅子扶手上被手掌磨出的光泽：好的坐具总会留下身体的记忆，而记忆正是“家”最朴素的定义。`,
    inspirationTitle: "家中的木质圈椅｜片刻松弛",
    inspirationImages: [
      {
        src: "/assets/chair/home-quanyi-user.jpg",
        alt: "靠墙放置的木质圈椅与花卉靠垫"
      }
    ],
    inspiration:
      `一把木质圈椅靠墙放置，椅上放着绣有花卉的靠垫，背景是带有植物图案的壁纸。暖黄色灯光从一侧照来，在墙面投下柔和的阴影。椅子没有被使用时，靠垫的褶皱却显示出它刚刚被倚靠过的痕迹。这个角落没有客厅的开阔，也没有卧室的私密，它是家中一个“过渡性”的空间——人可以在这里短暂停留，阅读、发呆或等待。靠垫上的刺绣花卉与壁纸上的植物图案相互呼应，将自然意象编织进休息的行为中。这把椅子不需要很大，因为它服务的不是社交，而是身体与精神的片刻松弛。它与明代圈椅的距离，只是材质与雕饰的简繁之别，但在“为人提供一个落座之处”这个功能上，两者完全一致的。`,
    keywords: ["圈椅", "坐姿", "安顿", "身体记忆"]
  }
];

export const chairHighlights: MapHighlight[] = [
  {
    id: "chair-transition-zone",
    label: "过渡角落",
    position: { x: 0.68, y: 0.48 },
    size: { width: 0.12, height: 0.16 }
  }
];

export const chairSummary = {
  title: "圈椅与坐姿｜安顿 坐具节点完成",
  text: "明代圈椅与家中木椅相互照见，安顿从一个可以落座的角落开始。"
};
