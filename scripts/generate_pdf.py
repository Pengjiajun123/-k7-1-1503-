from playwright.sync_api import sync_playwright
import os
import base64

BASE_DIR = r"c:\Users\PengJiaJun\Desktop\美术史作业"
SCREENSHOTS_DIR = os.path.join(BASE_DIR, "screenshots")
OUTPUT_PDF = os.path.join(BASE_DIR, "中国美术史作业_家K7-1-1503_项目说明文档.pdf")

def img_to_base64(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode()

# Embed all screenshots
screenshots = {
    "main": img_to_base64(os.path.join(SCREENSHOTS_DIR, "01_main_page.png")),
    "pet": img_to_base64(os.path.join(SCREENSHOTS_DIR, "02_theme_pet.png")),
    "food": img_to_base64(os.path.join(SCREENSHOTS_DIR, "03_theme_food.png")),
    "desk": img_to_base64(os.path.join(SCREENSHOTS_DIR, "04_theme_desk.png")),
    "family": img_to_base64(os.path.join(SCREENSHOTS_DIR, "05_theme_family.png")),
    "chair": img_to_base64(os.path.join(SCREENSHOTS_DIR, "06_theme_chair.png")),
    "ink": img_to_base64(os.path.join(SCREENSHOTS_DIR, "07_theme_ink.png")),
    "tea": img_to_base64(os.path.join(SCREENSHOTS_DIR, "08_theme_tea.png")),
    "flower": img_to_base64(os.path.join(SCREENSHOTS_DIR, "09_theme_flower.png")),
}

# Theme data
themes_data = [
    {
        "title": "小宠物 · 陪伴",
        "artwork": "宋徽宗《耄耋图》",
        "era": "北宋 赵佶 真迹，现藏台北故宫博物院",
        "desc": "耄耋合称，泛指高寿之年。猫谐音\"耄\"，蝶谐\"耋\"，象征福泽绵长。画中猫蝶相映，是中国书画里最温润的一笔吉祥。",
        "inspiration": "古画里的猫蝶是吉祥的符号，而眼前的它们，是我每日归家途中最柔软的牵挂。",
        "img": "pet",
    },
    {
        "title": "妈妈做的饭菜 · 温度",
        "artwork": "唐人《宫乐图》",
        "era": "唐代 佚名（北宋摹本），现藏台北故宫博物院",
        "desc": "十二位丽人围坐长方大案，或品茗，或行酒令，或奏乐助兴。人物丰腴华贵，额、鼻、下巴施\"三白\"，尽显盛唐气象。",
        "inspiration": "千年之前，宫廷女子的宴饮之乐；千年之后，寻常人家的烟火温情——食物的味道会消散，但母亲手中传出的饭香永远温暖。",
        "img": "food",
    },
    {
        "title": "我的书桌 · 成长",
        "artwork": "仇英《临宋人画册·书房图》",
        "era": "明代 仇英 真迹，现藏上海博物馆",
        "desc": "画面展现一间意境别致的明代文人书房。一屏一榻，书卷琴棋整齐有序。明代文人书房追求\"明亮、安静又不过于宏大\"。",
        "inspiration": "画中文士独坐书房的静谧，让我看到了在自己书桌前努力奋斗、不负青春的身影。",
        "img": "desk",
    },
    {
        "title": "大家庭合影 · 共同体",
        "artwork": "周文矩《重屏会棋图》",
        "era": "五代南唐 周文矩（北宋摹本），现藏北京故宫博物院",
        "desc": "描绘南唐中主李璟与三位弟弟会棋的情景。最精妙处在\"重屏\"构图：屏中有屏。画中座次与皇位继承人序列一致，既表现传位约定，更彰显皇室手足间的和睦亲情。",
        "inspiration": "画中四兄弟围坐会棋，血浓于水的默契与陪伴，不正是\"家\"作为共同体的真谛吗！",
        "img": "family",
    },
    {
        "title": "圈椅与坐姿 · 安顿",
        "artwork": "明黄花梨透雕麒麟纹圈椅",
        "era": "明代 黄花梨，现藏上海博物馆",
        "desc": "椅圈弧度一顺而下如环无端，靠背板透雕麒麟纹。王世襄将其列为\"所见明代圈椅以此对为第一\"。造型暗合《易经》\"环抱为吉\"的理念。",
        "inspiration": "好的坐具总会留下身体的记忆，而记忆正是\"家\"最朴素的定义。",
        "img": "chair",
    },
    {
        "title": "笔墨纸砚 · 祝福",
        "artwork": "宋徽宗《文会图》",
        "era": "北宋 赵佶（传）真迹，现藏台北故宫博物院",
        "desc": "儒林华国古今同，吟咏飞毫醒醉中。画中庭院宽敞，文人们铺陈巨案，八九位文士围坐案旁，意态闲雅。前方备茶区僮仆各司其职，煎水正酣。",
        "inspiration": "每年腊月底，家中铺开那张熟悉的书案。当笔尖触到红纸的那一刻，整个家便浸润在淡淡的墨香里。",
        "img": "ink",
    },
    {
        "title": "茶具与茶时间 · 仪式",
        "artwork": "建阳窑黑釉兔毫盏",
        "era": "宋代 建阳窑，现藏故宫博物院",
        "desc": "胎体厚重，釉色漆黑，内壁布满细密黄褐色兔毫纹。蔡襄《茶录》说\"茶色白，宜黑盏\"，斗茶时白色茶沫在黑釉衬托下清晰可见。",
        "inspiration": "古今茶器材质各异，但\"茶时间\"作为家庭日常仪式的本质从未改变——在特定时刻，以一套器物将日常时间切割出一个缓慢的片段。",
        "img": "tea",
    },
    {
        "title": "花卉与室内自然 · 自然",
        "artwork": "李嵩《花篮图》",
        "era": "南宋 册页 绢本设色，现藏故宫博物院",
        "desc": "竹篮中插满夏季花卉：蜀葵高挑，栀子洁白，石榴红艳。画家以双勾填色法细写花瓣脉络。在宋代，插花与点茶、焚香、挂画并称\"生活四艺\"。",
        "inspiration": "从南宋花篮到家中窗前植物，\"把自然请进家\"的行为，从古至今都是家庭审美活动的重要部分。",
        "img": "flower",
    },
]

def build_html():
    sections = []
    
    # Cover page
    sections.append(f'''
    <div class="page cover">
        <div class="cover-border">
            <div class="cover-content">
                <div class="seal">美术史</div>
                <h1 class="cover-title">家 · K7-1-1503</h1>
                <div class="cover-subtitle">古画与生活记忆的策展地图</div>
                <div class="cover-divider"></div>
                <p class="cover-meta">中国美术史课程作业</p>
                <p class="cover-meta">第一版</p>
                <div class="cover-link">
                    <p>在线访问地址</p>
                    <p class="url">https://out-omv54s2sp-shaadadlouni-5596s-projects.vercel.app</p>
                </div>
            </div>
        </div>
    </div>
    ''')
    
    # Introduction
    sections.append(f'''
    <div class="page">
        <h2 class="section-title">一、项目概述</h2>
        <div class="divider-line"></div>
        <p class="body-text">
            「家 K7-1-1503」是一个以中国古画为线索、以现代家庭空间为载体的互动策展项目。
            作品将八件经典中国美术作品——从北宋徽宗的《耄耋图》到南宋李嵩的《花篮图》——
            嵌入一幅当代家庭平面图，通过古画与日常生活的并置，构建一条跨越千年的视觉记忆通道。
        </p>
        <p class="body-text">
            项目采用 Next.js 技术栈构建，以交互式地图为核心界面，用户可从侧边栏选择不同主题，
            查看古画在对应家庭空间中的"策展节点"。每个节点包含两层叙事：
            古画鉴赏与现代生活映照，形成"以古观今、以今证古"的双向阅读体验。
        </p>
        <div class="screenshot-box">
            <img src="data:image/png;base64,{screenshots['main']}" />
            <div class="caption">图1 项目主界面——家庭平面图与主题导航</div>
        </div>
        <p class="body-text">
            在线访问地址：<span class="url-inline">https://out-omv54s2sp-shaadadlouni-5596s-projects.vercel.app</span>
        </p>
    </div>
    ''')
    
    # Theme pages
    for idx, t in enumerate(themes_data, start=1):
        sections.append(f'''
    <div class="page">
        <h2 class="section-title">二、主题鉴赏（{idx}/8）· {t['title']}</h2>
        <div class="divider-line"></div>
        <div class="artwork-info">
            <div class="artwork-name">古画：{t['artwork']}</div>
            <div class="artwork-era">{t['era']}</div>
        </div>
        <p class="body-text">{t['desc']}</p>
        <p class="body-text highlight-text">{t['inspiration']}</p>
        <div class="screenshot-box">
            <img src="data:image/png;base64,{screenshots[t['img']]}" />
            <div class="caption">图{idx+1} 主题界面——{t['title']}交互展示</div>
        </div>
    </div>
        ''')
    
    # Deployment appendix
    sections.append('''
    <div class="page">
        <h2 class="section-title">附录：项目部署与访问</h2>
        <div class="divider-line"></div>
        <p class="body-text">
            本项目为静态网站，已针对腾讯云 COS 对象存储静态网站托管进行优化打包。
            完整的自动部署脚本（<span class="url-inline">deploy-to-tencent-cos.py</span>）
            和手动部署指南（<span class="url-inline">腾讯云部署指南.md</span>）已随作业一并提交。
        </p>
        <div class="artwork-info">
            <div class="artwork-name">临时预览地址（Vercel 全球 CDN）</div>
            <div class="artwork-era">https://out-omv54s2sp-shaadadlouni-5596s-projects.vercel.app</div>
        </div>
        <p class="body-text">
            腾讯云 COS 部署步骤简述：创建存储桶 → 上传静态文件 → 开启静态网站 → 获取访问域名。
            推荐同时绑定自定义域名并开启 CDN 加速，以获得最佳的大陆访问体验。
        </p>
        <div class="screenshot-box">
            <img src="data:image/png;base64,''' + screenshots['main'] + '''" />
            <div class="caption">图10 项目主界面预览</div>
        </div>
    </div>
    ''')
    
    # Conclusion
    sections.append('''
    <div class="page">
        <h2 class="section-title">三、结语</h2>
        <div class="divider-line"></div>
        <p class="body-text">
            从宋徽宗笔下的猫蝶到归家时的柔软牵挂，从唐人《宫乐图》的宴乐到妈妈端上的饭菜，
            从周文矩的《重屏会棋图》到今日的全家福——古画从未远离我们的生活，
            它们只是换了一种方式，藏在我们每日经过的角落。
        </p>
        <p class="body-text">
            「家 K7-1-1503」试图用一张平面图、八幅古画、八个生活场景，
            证明中国美术史不是博物馆里的标本，而是可以走进日常、照见当下的活水。
            当指尖划过屏幕上的策展节点，触到的不仅是像素，更是千年以来中国人对"家"的共同记忆。
        </p>
        <div class="end-seal">完</div>
    </div>
    ''')
    
    html_template = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>中国美术史作业 — 家 K7-1-1503</title>
<style>
@page {
    size: A4;
    margin: 2cm 2.2cm;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
    font-family: "SimSun", "FangSong", "STSong", "Noto Serif SC", serif;
    color: #1a1a1a;
    background: #fff;
    line-height: 1.9;
    font-size: 11pt;
}
.page {
    page-break-after: always;
    min-height: 100vh;
    padding-bottom: 1cm;
}
.page:last-child {
    page-break-after: auto;
}

/* Cover */
.cover {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background: #faf7f0;
}
.cover-border {
    border: 3px double #8b0000;
    padding: 3cm 2cm;
    width: 100%;
    text-align: center;
    position: relative;
}
.cover-border::before, .cover-border::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid #8b0000;
}
.cover-border::before { top: -2px; left: -2px; border-right: none; border-bottom: none; }
.cover-border::after { bottom: -2px; right: -2px; border-left: none; border-top: none; }
.seal {
    display: inline-block;
    border: 2px solid #b22222;
    color: #b22222;
    padding: 4px 12px;
    font-size: 10pt;
    letter-spacing: 4px;
    margin-bottom: 2cm;
    font-weight: bold;
}
.cover-title {
    font-size: 32pt;
    font-weight: bold;
    letter-spacing: 8px;
    color: #1a1a1a;
    margin-bottom: 0.5cm;
    font-family: "SimHei", "KaiTi", "STKaiti", serif;
}
.cover-subtitle {
    font-size: 14pt;
    color: #555;
    letter-spacing: 4px;
    margin-bottom: 1.5cm;
}
.cover-divider {
    width: 60%;
    height: 1px;
    background: #8b0000;
    margin: 0 auto 1.5cm;
}
.cover-meta {
    font-size: 11pt;
    color: #444;
    letter-spacing: 2px;
    margin-bottom: 0.3cm;
}
.cover-link {
    margin-top: 2cm;
    padding: 0.8cm;
    background: #fff;
    border: 1px solid #ccc;
    display: inline-block;
}
.cover-link p { font-size: 10pt; color: #666; margin-bottom: 0.3cm; }
.cover-link .url { font-size: 9pt; color: #8b0000; font-family: monospace; letter-spacing: 0; }

/* Section */
.section-title {
    font-size: 16pt;
    font-weight: bold;
    color: #1a1a1a;
    letter-spacing: 3px;
    margin-bottom: 0.4cm;
    padding-left: 0.4cm;
    border-left: 4px solid #8b0000;
    font-family: "SimHei", "KaiTi", "STKaiti", serif;
}
.divider-line {
    width: 100%;
    height: 1px;
    background: #d4c4b0;
    margin-bottom: 0.8cm;
}
.body-text {
    text-indent: 2em;
    margin-bottom: 0.6cm;
    text-align: justify;
    font-size: 11pt;
    color: #2a2a2a;
}
.highlight-text {
    background: #faf3e0;
    padding: 0.4cm 0.6cm;
    border-left: 3px solid #b22222;
    text-indent: 0;
    font-style: italic;
    color: #5a3a1a;
}
.artwork-info {
    background: #f9f6f1;
    border: 1px solid #e0d6c8;
    padding: 0.5cm 0.8cm;
    margin-bottom: 0.6cm;
}
.artwork-name {
    font-size: 12pt;
    font-weight: bold;
    color: #8b0000;
    margin-bottom: 0.2cm;
    font-family: "SimHei", "KaiTi", "STKaiti", serif;
}
.artwork-era {
    font-size: 9.5pt;
    color: #666;
}
.screenshot-box {
    margin: 0.8cm 0;
    text-align: center;
}
.screenshot-box img {
    max-width: 100%;
    border: 1px solid #d4c4b0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.caption {
    font-size: 9.5pt;
    color: #666;
    margin-top: 0.3cm;
    font-style: italic;
}
.url-inline {
    color: #8b0000;
    font-family: monospace;
    font-size: 9.5pt;
    word-break: break-all;
}
.end-seal {
    text-align: center;
    font-size: 18pt;
    color: #8b0000;
    margin-top: 2cm;
    font-family: "SimHei", "KaiTi", "STKaiti", serif;
    letter-spacing: 6px;
}
</style>
</head>
<body>
__CONTENT__
</body>
</html>'''
    html_content = html_template.replace("__CONTENT__", '\n'.join(sections))
    
    return html_content

def generate_pdf():
    html = build_html()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html)
        page.pdf(
            path=OUTPUT_PDF,
            format="A4",
            margin={"top": "1.5cm", "bottom": "1.5cm", "left": "2cm", "right": "2cm"},
            print_background=True,
        )
        browser.close()
    print(f"PDF generated: {OUTPUT_PDF}")

if __name__ == "__main__":
    generate_pdf()
