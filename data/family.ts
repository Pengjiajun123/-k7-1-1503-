import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const familyArtworkNodes: ArtworkNode[] = [
  {
    id: "family-chess-gathering",
    theme: "family",
    title: "古画雅赏｜周文矩《重屏会棋图》",
    category: "合影｜共同体",
    era: "五代南唐 周文矩 真迹（北宋摹本）",
    position: { x: 0.44, y: 0.71 },
    imagePosition: { x: 0.44, y: 0.61 },
    image: "/assets/artworks/family-chess-user-fast.jpg",
    artworkMeta: [
      "现藏：北京故宫博物院",
      "绢本设色，纵40.3厘米，横70.5厘米"
    ],
    artworkInfo:
      '此图描绘南唐中主李璟与其三位弟弟会棋的情景。画面中央，中主李璟头戴高帽、手持盘盒，居中观棋；对弈者为齐王景达与江王景逖，太弟晋王景遂并榻而坐。四人衣纹用"战笔描"——线条细劲曲折，略带顿挫抖动，如李煜书法之气。\n\n画面最精妙处在于"重屏"构图：人物背后立一屏风，上绘白居易《偶眠》诗意，图中又有一山水小屏，屏中有屏，故曰"重屏"。屏风前二床榻上，老者与男侍闲坐，女侍整理床铺，一派家居闲适之景。\n\n据考证，此图创作于南唐保大年间，画中棋者的座次与中主设定的皇位继承人序列一致，既表现了兄弟间的传位约定，更彰显了皇室手足间的和睦亲情。',
    inspirationTitle: "家庭的合影｜共同体",
    inspirationImages: [
      {
        src: "/assets/family/family-gathering-1.jpg",
        alt: "一家人围坐庆生合影"
      },
      {
        src: "/assets/family/family-gathering-2-fast.jpg",
        alt: "大家庭生日合影"
      }
    ],
    inspiration:
      '帝王之家难得之亲情，寻常百姓家日日之温暖。画中四兄弟围坐会棋，或凝神对弈，或从容观战，那种血浓于水的默契与陪伴，不正是"家"作为共同体的真谛吗！今日我们拍摄全家福，古人以画笔定格亲情——千年之后，那份家人相聚的温馨依然动我心弦。',
    keywords: ["会棋", "重屏", "亲情", "共同体"]
  }
];

export const familyHighlights: MapHighlight[] = [
  {
    id: "family-gathering-zone",
    label: "合影",
    position: { x: 0.4, y: 0.62 },
    size: { width: 0.18, height: 0.2 }
  }
];

export const familySummary = {
  title: "家庭的合影｜共同体 合影节点完成",
  text: "古画中的兄弟会棋与今日的全家福相互照见，共同体从家人相聚开始。"
};
