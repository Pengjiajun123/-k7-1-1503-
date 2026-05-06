import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const foodArtworkNodes: ArtworkNode[] = [
  {
    id: "gongyue-dining-table",
    theme: "food",
    title: "古画雅赏｜唐人《宫乐图》",
    category: "餐桌｜温度",
    era: "唐代 佚名 真迹（北宋摹本）",
    position: { x: 0.52, y: 0.31 },
    imagePosition: { x: 0.52, y: 0.23 },
    image: "/assets/artworks/gongyue-user-fast.jpg",
    artworkMeta: [
      "现藏：台北故宫博物院",
      "绢本设色，纵48.5厘米，横70厘米"
    ],
    artworkInfo:
      '"宫乐"者，宫中宴乐也。此图绘十二位丽人围坐长方大案，或品茗，或行酒令，或奏乐助兴。案上置茶釜、羽觞，一仕女正执长柄茶杓分茶；上方四人吹弹筚篥、琵琶、古筝、笙，一人击拍板以和节奏。桌下有小犬静卧，与女子们的动态相映成趣。\n\n画中人物面如满月，额、鼻、下巴施"三白法"，眉间点缀花钿，两颊绘"面靥"，身着齐胸襦裙，肩披彩帛，丰腴华贵，尽显盛唐气象。此图虽为北宋人临摹唐人作品，却保留了晚唐仕女画的忠实印证——"衣裳劲简，彩色柔丽"。',
    inspirationTitle: "妈妈的饭菜｜温度",
    inspirationImages: [
      {
        src: "/assets/food/mom-dishes-user-fast.jpg",
        alt: "妈妈做的饭菜摆满餐桌"
      }
    ],
    inspiration:
      "围坐一桌、共享美食的场景，恰如记忆中妈妈端上饭菜时一家人团聚的温馨画面。千年之前，宫廷女子的宴饮之乐；千年之后，寻常人家的烟火温情——食物的味道会消散，但母亲手中传出的饭香与家人围坐共食的记忆永远温暖。",
    keywords: ["宫乐", "宴饮", "饭香", "团聚"]
  }
];

export const foodHighlights: MapHighlight[] = [
  {
    id: "dining-table-zone",
    label: "餐桌",
    position: { x: 0.46, y: 0.25 },
    size: { width: 0.15, height: 0.13 }
  }
];

export const foodSummary = {
  title: "妈妈做的饭菜｜温度 归桌节点完成",
  text: "古画中的宴乐与家中饭菜相互照见，温度从围坐一桌开始。"
};
