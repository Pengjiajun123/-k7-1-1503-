import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const deskArtworkNodes: ArtworkNode[] = [
  {
    id: "study-room-desk",
    theme: "desk",
    title: "古画雅赏｜仇英《临宋人画册·书房图》",
    category: "书桌｜成长",
    era: "明代 仇英 真迹",
    position: { x: 0.91, y: 0.27 },
    imagePosition: { x: 0.86, y: 0.19 },
    image: "/assets/artworks/study-room-user.jpg",
    artworkMeta: [
      "现藏：上海博物馆",
      "绢本设色，纵27.2厘米，横25.5厘米"
    ],
    artworkInfo:
      '此册为仇英临摹宋人画册十五开之一，展现了一间意境别致的明代文人书房。画面中心一屏一榻，屏为独扇山水插屏，榻上坐一文士，脚踏矮几；床右侧置靠几，既可靠背，亦可搭足。画面右侧书案、绣墩虽非名贵木材，案上书卷琴棋却整齐有序。榻旁童子手持注子注酒，酒盏边设砚台一方。左下角茶炉静置，纱罩下托盏俨然。\n\n明代文人书房追求"明亮、安静又不过于宏敞"，几、榻、屏风为必备之物，琴与茶炉更是不可或缺——琴为携琴访友之用，茶炉为烹茶待客之需。此画虽因陋就简，却意境独特，充分展现了明代文人对清雅书斋的追求。',
    inspirationTitle: "自己的书桌｜成长",
    inspirationImages: [
      {
        src: "/assets/desk/my-desk-user-fast.jpg",
        alt: "自己的书桌"
      }
    ],
    inspiration:
      "每个人心中都有一张属于自己的书桌。或是童年时伏案写作业的小桌，或是少年时挑灯夜读的书案，或是成年后埋首工作的案台——但家中那方小小的天地，承载着我太多成长的足迹与梦想的萌芽。画中文士独坐书房的静谧，让我看到了在自己书桌前努力奋斗、不负青春的身影。",
    keywords: ["书房", "清雅", "伏案", "成长"]
  }
];

export const deskHighlights: MapHighlight[] = [
  {
    id: "desk-zone",
    label: "书桌",
    position: { x: 0.88, y: 0.22 },
    size: { width: 0.08, height: 0.12 }
  }
];

export const deskSummary = {
  title: "我的书桌｜成长 伏案节点完成",
  text: "古画中的清雅书斋与自己的书桌相互照见，成长从伏案的一隅开始。"
};
