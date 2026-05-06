import type { ArtworkNode } from "@/types/artwork";
import type { MapHighlight } from "@/types/map";

export const flowerArtworkNodes: ArtworkNode[] = [
  {
    id: "li-song-flower-basket-indoor-nature",
    theme: "flower",
    title: "李嵩《花篮图》（故宫博物院藏）",
    category: "花卉｜室内自然",
    era: "南宋 册页 绢本设色",
    position: { x: 0.055, y: 0.805 },
    imagePosition: { x: 0.11, y: 0.69 },
    image: "/assets/flower/li-song-flower-basket.jpg",
    artworkMeta: [
      "现藏：故宫博物院",
      "绢本设色，纵19.1厘米，横26.5厘米",
      "左下角款书“李嵩画”"
    ],
    artworkInfo:
      `这幅南宋册页绢本设色画，纵19.1厘米，横26.5厘米，左下角款书“李嵩画”。画面描绘一只编织精巧的竹篮，篮中插满夏季花卉：蜀葵高挑，栀子洁白，石榴红艳，萱花含苞待放。画家以双勾填色法细写花瓣脉络与叶片纹理，花叶的正反、俯仰、开合都交代得一丝不苟。这不是野外写生的自然主义记录，而是“已被修整过的插花艺术”——花篮中的花卉经过选择与修剪，呈现出人工安排的层次感。在宋代，插花与点茶、焚香、挂画并称“生活四艺”，是文人家庭装点居室的常规方式。我家照片中的黑色花瓶里插着干枝与绿叶，窗前的卷帘上印有圆形花鸟图案——两者都是将自然意象引入室内的手段。李嵩笔下的花篮需要每日换水修剪，我家的干枝与绿叶同样需要定期照料。这种“把自然请进家”的行为，从古至今都是家庭审美活动的重要部分。`,
    inspirationTitle: "窗前植物陈设｜被驯化的自然",
    inspirationImages: [
      {
        src: "/assets/flower/home-window-flower.jpg",
        alt: "窗前的室内植物、花器与柔和光线"
      }
    ],
    inspiration:
      `窗户前挂着一幅圆形花鸟图案的卷帘，画面中有柳枝与飞鸟；窗台上放置着黑色大花瓶，瓶中插有干枯枝条与几片绿叶，旁边还有小型茶具与蓝色小花瓶。整个场景经过精心安排，卷帘的圆形构图与花瓶的曲线轮廓相互呼应，自然意象（花鸟、枝叶）与人工器物（茶具、花瓶）交织在一起。光线从窗户进入，被卷帘过滤成柔和的暖黄色，使这个窗前角落成为家中一个半自然的“景观节点”。与宋代家庭插花的传统一样，这里的植物不再是野外的生命，而是被选择、被摆放、被观赏的室内陈设——它们的存在证明，居住者希望家中有一片“被驯化的自然”。`,
    keywords: ["花卉", "插花", "生活四艺", "室内自然"]
  }
];

export const flowerHighlights: MapHighlight[] = [
  {
    id: "flower-window-zone",
    label: "窗前植物",
    position: { x: 0.018, y: 0.755 },
    size: { width: 0.075, height: 0.105 }
  }
];

export const flowerSummary = {
  title: "花卉与室内自然｜窗前自然节点完成",
  text: "南宋花篮与家中窗前植物相互照见，自然被选择、修剪并安放为家庭中的审美角落。"
};
