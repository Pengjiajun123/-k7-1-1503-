import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const teaArtworkNodes: ArtworkNode[] = [
  {
    id: "jianyang-tuhao-tea-time",
    theme: "tea",
    title: "建阳窑黑釉兔毫盏（故宫博物院藏）",
    category: "茶具｜茶时间",
    era: "宋代 建阳窑",
    position: { x: 0.47, y: 0.79 },
    imagePosition: { x: 0.47, y: 0.68 },
    image: "/assets/tea/song-jianyao-tuhao-zhan.jpg",
    artworkMeta: [
      "现藏：故宫博物院",
      "黑釉兔毫纹，厚胎，宋代点茶与斗茶器具"
    ],
    artworkInfo:
      `这件宋代茶盏胎体厚重，釉色漆黑，内壁布满细密的黄褐色兔毫纹，那是高温下铁结晶自然析出的纹理，每只盏的纹路都独一无二。蔡襄《茶录》说“茶色白，宜黑盏”，因为斗茶时白色的茶沫在黑釉衬托下清晰可见，且厚胎“熁之久热难冷”，最宜点茶。宋徽宗在《大观茶论》中进一步明确：“盏色贵青黑，玉毫条达者为上。”兔毫盏因此成为宋代家庭与文人雅集中最常见的茶器。\n\n它不仅是工具，更是审美对象：品茶时，目光会在黑釉与兔毫的交界处游移，饮茶的行为因此被赋予了视觉享受。我家照片中的茶台上，玻璃茶壶正坐在加热底座上，竹制茶则与茶杯整齐排列。玻璃材质让茶汤的颜色一目了然，这与宋人以黑釉衬白沫的逻辑恰好相反，但目的相同：都是为了在饮茶时“看见”茶。古今茶器材质各异，但“茶时间”作为家庭日常仪式的本质从未改变。`,
    inspirationTitle: "木质茶台｜家庭里的茶时间",
    inspirationImages: [
      {
        src: "/assets/tea/home-tea-table.jpg",
        alt: "木质茶台上的玻璃茶壶、竹制茶筒、茶杯和茶叶罐"
      }
    ],
    inspiration:
      `一张木质茶台上摆放着玻璃茶壶、竹制茶筒、茶杯和茶叶罐，背景中可以看到窗户和更多的茶具陈设。茶壶透明，可以看到内部的水位和茶叶舒展的状态；竹制器具上有使用的磨痕。整个台面略显拥挤，器物之间没有严格的间距，像是刚刚使用过或随时准备被使用。\n\n这个茶台不是表演性的“茶道空间”，而是家庭日常生活中真正被频繁使用的角落。背景中的窗户透入自然光，与台面上的灯光叠加，形成一种介于室内与室外之间的氛围。玻璃茶壶与宋代兔毫盏相隔千年，却共享同一种家庭功能：在特定时刻，以一套器物将日常时间切割出一个缓慢的片段。`,
    keywords: ["茶具", "点茶", "兔毫盏", "家庭仪式"]
  }
];

export const teaHighlights: MapHighlight[] = [
  {
    id: "tea-table-balcony-zone",
    label: "茶台",
    position: { x: 0.39, y: 0.74 },
    size: { width: 0.18, height: 0.12 }
  }
];

export const teaSummary = {
  title: "茶具与茶时间｜日常仪式节点完成",
  text: "宋代兔毫盏与家中玻璃茶壶相互照见，茶时间在器物、光线与等待中被慢慢切分出来。"
};
