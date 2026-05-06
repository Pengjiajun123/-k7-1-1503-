import type { MapHighlight } from "@/types/map";
import type { ArtworkNode } from "@/types/artwork";

export const petArtworkNodes: ArtworkNode[] = [
  {
    id: "cat-maodie-entrance",
    theme: "pet",
    title: "古画雅赏｜宋徽宗《耄耋图》",
    category: "门口｜猫",
    era: "北宋 赵佶 真迹",
    position: { x: 0.82, y: 0.38 },
    imagePosition: { x: 0.82, y: 0.28 },
    image: "/assets/artworks/maodie-detail-5.webp",
    artworkMeta: ["现藏：台北故宫博物院"],
    artworkInfo:
      '"耄"指九十岁，"耋"为八十岁，"耄耋"合称，泛指高寿之年。猫谐音"耄"，《诗·大雅》云"亦聿既耄"，故以猫寓长寿；蝶谐音"耋"，又作美好化身，象征福泽绵长。画中猫蝶相映，既是对生命的礼赞，更以谐音取"耄耋"之吉，祝愿长寿安康——这是中国书画里最温润的一笔吉祥。',
    inspirationTitle: "画里画外的陪伴",
    inspirationImages: [
      {
        src: "/assets/cats/cat_bag-fast.jpg",
        alt: "家猫躺在橙色袋子里"
      },
      {
        src: "/assets/cats/cat_stretch-fast.jpg",
        alt: "家猫低身伸展"
      }
    ],
    inspiration:
      "凝视徽宗笔下这栩栩如生的一幕，我不禁想起家中那两只小生灵。它们亦如画中猫儿般亲昵，时而追逐嬉戏，时而相拥而眠，憨态可掬。每至归家，门未开而声先至，它们总是急切地守在玄关，用温软的身躯蹭过脚踝，将一日的等待化作满怀的温情。古画里的猫蝶是吉祥的符号，而眼前的它们，是我每日归家途中最柔软的牵挂。",
    keywords: ["耄耋", "猫蝶", "长寿", "归家"]
  }
];

export const petHighlights: MapHighlight[] = [
  {
    id: "entry-zone",
    label: "大门门口",
    position: { x: 0.78, y: 0.30 },
    size: { width: 0.14, height: 0.18 }
  }
];

export const petSummary = {
  title: "小宠物｜陪伴 归家节点完成",
  text: "古画里的猫蝶与家门口的等待相互照见，陪伴从这一处开始。"
};
