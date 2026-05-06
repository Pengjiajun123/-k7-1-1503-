from __future__ import annotations

import base64
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SCREENSHOT_DIR = ROOT / "screenshots" / "pdf-20260506"
OUTPUT_PDF = ROOT / "中国古代美术史作业_家_彭嘉峻_项目说明文档.pdf"
PROJECT_LINK = "腾讯云 COS 链接待部署生成；当前本地预览：http://localhost:3456"


def image_data(name: str) -> str:
    data = (SCREENSHOT_DIR / name).read_bytes()
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii")


THEMES = [
    {
        "title": "小宠物｜陪伴",
        "artwork": "宋徽宗《耄耋图》",
        "era": "北宋，赵佶，现藏台北故宫博物院",
        "image": "01_theme.png",
        "text": (
            "《耄耋图》以猫、蝶相映构成祝寿题材。“猫”与“耄”、“蝶”与“耋”谐音，"
            "使日常动物转化为吉祥寓意。项目把这一传统图像放回家庭角落：宠物不只是画中的符号，"
            "也成为当代家庭中持续发生的陪伴关系。"
        ),
    },
    {
        "title": "笔墨纸砚｜祝福",
        "artwork": "赵佶《文会图》",
        "era": "北宋，传赵佶，文人雅集题材",
        "image": "02_theme.png",
        "text": (
            "《文会图》表现文人围坐、品茗、书写的雅集秩序。项目将它与家中年节写春联的红纸、墨迹相连，"
            "把文人书写从审美活动延伸为家庭祝福。笔墨在这里不只是工具，而是年节仪式与家族记忆的载体。"
        ),
    },
    {
        "title": "妈妈做的饭菜｜温度",
        "artwork": "唐人《宫乐图》",
        "era": "唐代，佚名，现藏台北故宫博物院",
        "image": "03_theme.png",
        "text": (
            "《宫乐图》描绘仕女围坐宴饮、奏乐助兴的场景，体现唐代宫廷生活中的富丽与秩序。"
            "项目将这一宴饮图像转译为家中饭桌：从宫廷宴乐到妈妈端上的饭菜，食物把人的身体、时间和情感连接在一起。"
        ),
    },
    {
        "title": "我的书桌｜成长",
        "artwork": "仇英《临宋人画册・书房图》",
        "era": "明代，仇英，书房与文人生活题材",
        "image": "04_theme.png",
        "text": (
            "明代书房图像重视清雅、秩序与自我修养。项目把古代书房转化为自己的书桌，"
            "让书本、台灯、作业痕迹成为成长经验的视觉证据。书桌既是学习空间，也是家庭中最能记录个人时间的位置。"
        ),
    },
    {
        "title": "大家庭合影｜共同体",
        "artwork": "周文矩《重屏会棋图》",
        "era": "五代南唐，周文矩，现藏北京故宫博物院",
        "image": "05_theme.png",
        "text": (
            "《重屏会棋图》描绘南唐中主李璟与兄弟会棋，画面以屏中有屏的结构呈现家族、权力与亲情。"
            "项目把它与现代全家福对应，说明家庭共同体并不只存在于血缘之中，也存在于被共同观看和保存的影像里。"
        ),
    },
    {
        "title": "圈椅与坐姿｜安顿",
        "artwork": "明黄花梨透雕麒麟纹圈椅",
        "era": "明代家具，黄花梨木，上海博物馆藏",
        "image": "06_theme.png",
        "text": (
            "明式圈椅以流畅的椅圈和人体尺度体现“安坐”的美学。项目把古代圈椅与家中木椅相连，"
            "强调坐具不仅服务身体，也保存身体的记忆。一个人坐下来的片刻，就是家给予身体安顿的时刻。"
        ),
    },
    {
        "title": "茶具与茶时间｜仪式",
        "artwork": "建阳窑黑釉兔毫盏",
        "era": "宋代，建窑茶盏，故宫博物院藏",
        "image": "07_theme.png",
        "text": (
            "宋代兔毫盏因黑釉与茶色形成对比，成为点茶、斗茶的重要器物。项目把它与家中茶台对应，"
            "说明茶器改变的不只是饮水方式，更是日常时间的节奏。茶时间让家庭生活从忙碌中慢下来。"
        ),
    },
    {
        "title": "花卉与室内自然｜自然",
        "artwork": "李嵩《花篮图》",
        "era": "南宋，册页，绢本设色，故宫博物院藏",
        "image": "08_theme.png",
        "text": (
            "《花篮图》以精细设色表现被选择、修剪和安置的花卉。项目将它与阳台植物相连，"
            "说明自然进入家庭后并非原样存在，而是经过照料、摆放和观看，成为室内审美的一部分。"
        ),
    },
]


def build_html() -> str:
    theme_pages = []
    for index, theme in enumerate(THEMES, start=1):
        theme_pages.append(
            f"""
            <section class="page theme-page">
              <div class="page-kicker">第二部分｜主题节点 {index}/8</div>
              <h2>{theme["title"]}</h2>
              <div class="rule"></div>
              <div class="meta">
                <strong>对应作品：</strong>{theme["artwork"]}<br />
                <strong>时代与类型：</strong>{theme["era"]}
              </div>
              <p>{theme["text"]}</p>
              <figure>
                <img src="{image_data(theme["image"])}" alt="{theme["title"]} 截图" />
                <figcaption>图 {index + 1}　“{theme["title"]}”互动页面截图</figcaption>
              </figure>
            </section>
            """
        )

    return f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>中国古代美术史作业《家》项目说明文档</title>
  <style>
    @page {{ size: A4; margin: 18mm 18mm 16mm; }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      color: #231815;
      font-family: "Noto Serif SC", "SimSun", "Songti SC", "STSong", serif;
      background: #f7f0e4;
      line-height: 1.72;
      font-size: 11pt;
    }}
    .page {{
      break-after: page;
      min-height: 260mm;
      background:
        linear-gradient(rgba(255,255,255,.84), rgba(255,255,255,.88)),
        radial-gradient(circle at 10% 0%, rgba(146, 32, 24, .10), transparent 24%),
        #fbf7ef;
      border: 1px solid #d9c8ae;
      padding: 18mm;
      position: relative;
    }}
    .page:last-child {{ break-after: auto; }}
    .cover {{
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      border: 5px double #7c1f18;
      background:
        linear-gradient(rgba(248, 242, 229, .82), rgba(248, 242, 229, .92)),
        url("{image_data("00_home.png")}") center / cover no-repeat;
    }}
    .seal {{
      display: inline-grid;
      place-items: center;
      width: 28mm;
      height: 28mm;
      border: 2px solid #9a2f23;
      color: #9a2f23;
      font-weight: 700;
      letter-spacing: 2mm;
      margin-bottom: 18mm;
    }}
    h1 {{
      margin: 0;
      font-size: 35pt;
      letter-spacing: 6pt;
      font-family: "KaiTi", "STKaiti", "SimSun", serif;
    }}
    .subtitle {{
      margin-top: 8mm;
      font-size: 15pt;
      letter-spacing: 2pt;
      color: #5a4632;
    }}
    .cover-meta {{
      margin-top: 26mm;
      color: #3f3328;
      font-size: 11.5pt;
    }}
    .project-link {{
      margin-top: 12mm;
      padding: 5mm 7mm;
      border: 1px solid #bfa98b;
      background: rgba(255,255,255,.76);
      font-family: "Consolas", monospace;
      font-size: 9.5pt;
      color: #7c1f18;
      word-break: break-all;
    }}
    .page-kicker {{
      color: #9a2f23;
      font-weight: 700;
      letter-spacing: 1pt;
      margin-bottom: 3mm;
    }}
    h2 {{
      margin: 0;
      font-size: 20pt;
      font-family: "KaiTi", "STKaiti", "SimSun", serif;
      letter-spacing: 1.5pt;
    }}
    .rule {{
      height: 1px;
      background: linear-gradient(90deg, #8f2a20, transparent);
      margin: 5mm 0 8mm;
    }}
    p {{
      margin: 0 0 6mm;
      text-indent: 2em;
      text-align: justify;
    }}
    .meta {{
      margin: 0 0 7mm;
      padding: 5mm 6mm;
      background: #f3eadb;
      border-left: 4px solid #9a2f23;
      color: #4c3827;
    }}
    figure {{ margin: 8mm 0 0; }}
    img {{
      display: block;
      width: 100%;
      max-height: 122mm;
      object-fit: contain;
      border: 1px solid #d2bea2;
      background: #fff;
    }}
    figcaption {{
      margin-top: 3mm;
      text-align: center;
      color: #6c5b48;
      font-size: 9.5pt;
    }}
    .overview-grid {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5mm;
      margin-top: 7mm;
    }}
    .overview-card {{
      border: 1px solid #d8c6a9;
      background: rgba(255,255,255,.58);
      padding: 4mm;
    }}
    .overview-card strong {{ color: #8f2a20; }}
    .final-seal {{
      width: 30mm;
      height: 30mm;
      border: 2px solid #9a2f23;
      color: #9a2f23;
      display: grid;
      place-items: center;
      margin: 18mm auto 0;
      font-size: 18pt;
      font-family: "KaiTi", "STKaiti", "SimSun", serif;
    }}
  </style>
</head>
<body>
  <section class="page cover">
    <div>
      <div class="seal">美术史</div>
      <h1>家</h1>
      <div class="subtitle">中国古代美术与家庭空间的互动策展</div>
      <div class="cover-meta">
        中国古代美术史课程作业<br />
        姓名：彭嘉峻<br />
        项目名称：家 K7-1-1503
      </div>
      <div class="project-link">项目链接：{PROJECT_LINK}</div>
    </div>
  </section>

  <section class="page">
    <div class="page-kicker">第一部分｜项目说明</div>
    <h2>从古代图像到当代家庭</h2>
    <div class="rule"></div>
    <p>《家 K7-1-1503》是一份以“家”为核心概念的数字策展作业。项目把中国古代绘画、器物与现代家庭空间并置起来，让观者在一张家庭户型图中寻找艺术史的线索。它不是把古代作品简单陈列出来，而是把作品放回生活经验之中，讨论古代图像如何继续解释今天的家庭记忆、身体经验和日常仪式。</p>
    <p>整个项目设置八个主题节点：宠物、笔墨、饭菜、书桌、合影、圈椅、茶具和花卉。每个节点都包含一件中国古代美术作品，以及一个与之相呼应的家庭空间。通过点击地图上的交互点，观者可以在“作品信息”和“家庭灵感”之间切换，形成从古代图像到当代生活的双向阅读。</p>
    <figure>
      <img src="{image_data("00_home.png")}" alt="项目首页截图" />
      <figcaption>图 1　项目首页：以家庭户型图组织八个美术史主题节点</figcaption>
    </figure>
    <div class="overview-grid">
      <div class="overview-card"><strong>策展方法：</strong>以家庭空间作为展厅，把艺术史知识转化为可点击、可观看、可比较的生活节点。</div>
      <div class="overview-card"><strong>视觉风格：</strong>使用《千里江山图》式青绿山水背景、宣纸色界面与朱砂色强调，呼应中国古代美术气质。</div>
      <div class="overview-card"><strong>交互结构：</strong>左侧选择主题，右侧在户型图中显示热力区和作品节点，说明卡位于地图下方避免遮挡。</div>
      <div class="overview-card"><strong>响应式处理：</strong>桌面端完整显示地图与说明，手机端点击主题后自动滚动到地图区域。</div>
    </div>
  </section>

  {"".join(theme_pages)}

  <section class="page">
    <div class="page-kicker">第三部分｜总结</div>
    <h2>家作为美术史的观看现场</h2>
    <div class="rule"></div>
    <p>这份项目希望说明，中国古代美术史并不只存在于博物馆展柜或教材章节之中。猫蝶图中的祝寿寓意、文会图中的雅集秩序、宫乐图中的宴饮场景、明式圈椅中的身体尺度、宋代茶盏中的饮茶仪式，都可以在今天的家庭生活里找到新的对应关系。</p>
    <p>“家”因此成为一个观看现场：它容纳亲情、饮食、学习、休息、植物与器物，也容纳我们理解古代美术的入口。通过数字地图的方式，本项目把抽象的艺术史知识转化为可进入的空间经验，使古代作品与个人生活发生关系。</p>
    <p>项目最终呈现为一个可在线访问的互动网页，并以本说明文档记录其策展逻辑、视觉结构与每个主题节点的美术史依据。</p>
    <div class="project-link">项目链接：{PROJECT_LINK}</div>
    <div class="final-seal">家</div>
  </section>
</body>
</html>"""


def main() -> None:
    html = build_html()
    html_path = ROOT / "artifacts" / "submission_document.html"
    html_path.parent.mkdir(exist_ok=True)
    html_path.write_text(html, encoding="utf-8")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.set_content(html, wait_until="networkidle")
        page.pdf(
            path=str(OUTPUT_PDF),
            format="A4",
            print_background=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
            prefer_css_page_size=True,
        )
        browser.close()

    print(OUTPUT_PDF)


if __name__ == "__main__":
    main()
