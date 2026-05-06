import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const inkArtworkNodes: ArtworkNode[] = [
  {
    id: "wenhui-blessing-calligraphy",
    theme: "ink",
    title: "古画雅赏｜宋徽宗《文会图》",
    category: "笔墨纸砚｜祝福",
    era: "北宋 赵佶（传）真迹",
    position: { x: 0.52, y: 0.31 },
    imagePosition: { x: 0.52, y: 0.23 },
    image: "/assets/artworks/wenhui-user-fast.jpg",
    artworkMeta: [
      "现藏：台北故宫博物院",
      "绢本设色，纵184.4厘米，横123.9厘米"
    ],
    artworkInfo:
      '"儒林华国古今同，吟咏飞毫醒醉中。"画右上角有宋徽宗行书自题诗，左上角则有其宠臣蔡京和韵题跋。此诗此画，相得益彰，为后人展现出当年文会茶宴的真实画面。画中庭院宽敞，旁临曲池，栏楯围护。经年的老柳古槐下，文人们铺陈巨案，案上的盘碟酒卮排列有序。八九位文士围坐案旁，或端坐，或谈论，或持盏，或私语，儒衣纶巾，意态闲雅。竹边树下有两位文士正在寒暄，拱手行礼，神情和蔼。垂柳后设一石几，几上横仲尼式瑶琴一张，香炉一尊，琴谱数页，琴囊已解，似乎刚刚按弹过。\n\n前方备茶区，僮仆各司其职：一人手持汤瓶点茶，一人持长柄茶杓将茶汤盛入茶盏，炉火正炽，煎水正酣。左下角一青衣小茶童席地而坐，左手端茶碗，右手扶膝，正细细品饮——或许是渴极了，偷得片刻清闲。',
    inspirationTitle: "红纸黑字间的温度",
    inspirationImages: [
      {
        src: "/assets/ink/red-calligraphy-1-fast.jpg",
        alt: "家中写好的红纸春联"
      },
      {
        src: "/assets/ink/red-calligraphy-2-fast.jpg",
        alt: "红纸上的福字与书法"
      },
      {
        src: "/assets/ink/red-calligraphy-3-fast.jpg",
        alt: "挂在墙上的书法祝福"
      }
    ],
    inspiration:
      "每年腊月底，家中便铺开那张熟悉的书案。我取出珍藏的毛笔，母亲裁好洒金红纸，一家人围在一旁研墨。当笔尖触到红纸的那一刻，整个家便浸润在淡淡的墨香里。",
    keywords: ["文会", "笔墨", "红纸", "祝福"]
  }
];

export const inkHighlights: MapHighlight[] = [
  {
    id: "ink-writing-table-zone",
    label: "书案",
    position: { x: 0.46, y: 0.25 },
    size: { width: 0.15, height: 0.13 }
  }
];

export const inkSummary = {
  title: "笔墨纸砚｜祝福 书案节点完成",
  text: "古画中的文会茶宴与家中的红纸墨香相互照见，祝福从落笔的一刻开始。"
};
