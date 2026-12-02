"""Independent Yakumo edition, using Claude's licensed layout helpers and real photos.
No generated photography, account access, publishing, or original-file mutations.
"""
from pathlib import Path
import asyncio, io, json, os, re, base64
from PIL import Image, ImageOps, ImageDraw
from playwright.async_api import async_playwright

OUT = Path(__file__).resolve().parent
TOOLS = Path('/Users/blh/Library/Mobile Documents/com~apple~CloudDocs/Kita-Sora/01_官网/官网迭代/Fragments杂志-1201/Fragments制作工具')
env = {'__file__': str(TOOLS/'popeye.py')}
exec((TOOLS/'popeye.py').read_text().split('async def main():')[0], env)
doc, blob, ct, num, lab, STAR, SNOW, SQ, BUB = [env[k] for k in ['doc','blob','ct','num','lab','STAR','SNOW','SQ','BUB']]
img, RED, YEL, BLU = env['img'], env['RED'], env['YEL'], env['BLU']
PAPER='#fbf8f1'; INK='#1b1b1b'
pages=[]; manifest=[]

original_ct=ct
def ct(n,x,y,w,rot=0,z=5):
    # Keep the full silhouette above the caption area, including rotation margin.
    cut_image=Image.open(TOOLS/'cut'/f'y{n:02d}.png')
    w=min(w,max(50,738-y)*cut_image.width/cut_image.height*.94)
    return original_ct(n,x,y,round(w),rot,z)

def title(text,x=22,y=38,size=65,color=INK):
    return f'<h1 style="position:absolute;left:{x}px;top:{y}px;margin:0;font:400 {size}px/.98 DG;color:{color};z-index:12;letter-spacing:-1px;max-width:550px">{text}</h1>'
def tag(text,x,y,color=BLU):
    return f'<div class="tag" style="left:{x}px;top:{y}px;background:{color}">{text}</div>'
def vertical(text,x,y,color=YEL):
    return f'<div class="v" style="left:{x}px;top:{y}px;background:{color};padding:9px 5px;font:18px/1.25 MP;z-index:11">{text}</div>'
def photo(n,x,y,w,h,focus=(.5,.5)):
    return f'<img class="ph" src="{img(n,w,h,focus)}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">'
def footer(n,caption='',light=False):
    color='#fff' if light else INK
    return f'<div class="cap" style="left:22px;right:22px;top:758px;color:{color};font-size:10px;line-height:1.6;z-index:20">{caption}</div><div data-pending style="position:absolute;left:22px;top:803px;color:{color};font:13px GO;z-index:20">待 Lynn 写</div><div class="cap" style="right:22px;top:810px;color:{color}">{n:02d}</div>'
def header(n,label,light=False):
    color='#fff' if light else INK
    return f'<div class="hd" style="left:22px;color:{color}">FRAGMENTS ISSUE 02 ／ 八雲・冬</div><div class="hd" style="right:22px;color:{color}">P.{n:02d} {label}</div>'
def add(name,sources,body,bg=PAPER,notes=''):
    number=len(pages)
    html=doc(body,bg).replace('</head>','<meta name="viewport" content="width=device-width,initial-scale=1"><style>h1{font-weight:400}.s img{max-width:none}.s{isolation:isolate}.proof-note{font:11px GO}</style></head>')
    pages.append(html);manifest.append({'page':number,'theme':name,'photos':sources,'body':'待 Lynn 写','notes':notes,'friends_consent_needed':any(n in {4,9,12,16,18,23,34,36} for n in sources)})

# 00: keep the energetic cover construction, keep every cutout inside the trim.
add('八雲の冬',[21,4,13],photo(21,0,0,594,846)+title('Fragments',16,24,81,RED)+tag('ISSUE 02 ／ WINTER 2026',22,119,INK)
    +ct(4,108,290,355,0)+ct(13,325,602,240,3)+vertical('雪の町を、ひとまわり。',22,191)
    +'<div class="v" style="right:22px;top:168px;font:80px/1 DG;color:white;-webkit-text-stroke:2px #1b1b1b;paint-order:stroke;z-index:10">八雲の冬</div>'
    +BUB(30,530,'雪！',RED,18)+SNOW(492,537,'#fff',35)+STAR(270,695,YEL,32)+tag('TOWN / SNOW / BEAR',22,766,BLU)
    +'<div class="cap" style="left:22px;bottom:18px;color:white">YAKUMO, HOKKAIDO ／ 2026</div>',notes='封面仅用真实雪景、人物和房子；没有新增故事。')

# 01: the caption is now outside the cutout footprint.
add('雪の町を歩く',[28,23,26],photo(28,0,0,594,396)+header(1,'雪の町',True)+title('雪の町',22,45,78,'#fff')+tag('TOWN WALK',24,136)
    +'<div style="position:absolute;left:0;top:360px;width:594px;height:486px;border-radius:50% 50% 0 0/36px 36px 0 0;background:#fbf8f1"></div>'
    +ct(23,32,369,255,-3)+num(1,28,392)+blob(26,310,407,252,228,0,3)+num(2,320,408)
    +BUB(310,667,'まっしろ。',BLU,18)+vertical('雪の町',535,178)+STAR(255,627,RED,32)+SQ(320,716,225,BLU)
    +footer(1,'1 雪の道　2 雪のテーブル'),notes='人物不再盖住圆形照片的标签。')

add('かまくら',[16,36,32],header(2,'かまくら',True)+title('かまくら',23,48,72,'#fff')+vertical('雪の家',520,158)
    +blob(16,20,167,330,346,0,-2)+num(1,25,170)+ct(36,280,325,285,3)+num(2,310,350)
    +blob(32,28,538,270,186,1,-3)+num(3,28,540)+BUB(340,661,'かまくら！',RED,14)+SNOW(420,203,'#fff',42)+SNOW(238,499,YEL,31)+STAR(478,590,YEL,28)
    +footer(2,'1 雪の中　2 かまくらの中　3 入口から見た景色',True),BLU)

# 03: contained bear cutouts, no bleed-off edges; the cover no longer repeats this bear.
add('くまといっしょ',[29,11,2,0],header(3,'くま')+title('くまと<br>いっしょ',22,42,62,RED)+tag('THE BEAR CAME ALONG',23,179,INK)
    +ct(29,308,63,245,4)+num(1,310,70)+ct(0,25,279,220,-5)+num(2,22,280)+ct(11,273,378,175,6)+num(3,270,378)
    +ct(2,52,545,205,-4)+num(4,48,548)+BUB(330,656,'くま！',BLU,20)+STAR(241,250,RED,28)+STAR(481,440,'#fff',34)+SQ(328,723,218,RED)
    +footer(3,'1 部屋で　2 雪とくま　3 雪だらけ　4 近くで'),YEL,notes='小熊抠图完整置于页面内；没有沿用旧版出界坐标。')

add('赤い屋根',[17,35],photo(17,0,0,594,846)+header(4,'赤い屋根')+title('赤い屋根',22,45,72,RED)+tag('RED / WHITE / BLUE',24,132,INK)
    +blob(35,292,454,270,205,0,3)+num(2,300,457)+num(1,24,240)+vertical('雪をかぶった屋根',30,378)+STAR(480,189,YEL,30)+SNOW(235,590,'#fff',34)
    +footer(4,'1 赤い屋根　2 屋根の上の雪'))

add('夜の雪',[3,6],photo(3,0,0,594,846)+header(5,'夜の雪',True)+title('夜の雪',23,47,90,'#fff')+tag('AFTER DARK',24,153,RED)
    +num(1,24,258)+blob(6,254,494,307,211,1,3)+num(2,265,495)+BUB(39,647,'きらきら',BLU,18)+STAR(497,256,YEL,33)+SNOW(124,420,'#fff',26)
    +footer(5,'1 雪と灯り　2 車の中から',True),'#172d4b')

add('雪あそび',[12,9,7],header(6,'雪あそび')+title('雪あそび',22,42,73,BLU)+tag('OUT IN THE SNOW',24,128,RED)
    +ct(12,15,200,317,-4)+num(1,30,208)+blob(9,340,174,224,279,1,4)+num(2,345,180)+blob(7,260,503,260,220,0,-2)+num(3,270,507)
    +vertical('雪の中へ',527,487)+BUB(30,632,'雪！',RED,22)+SNOW(302,148,BLU,35)+STAR(186,712,RED,30)+SQ(31,709,132,BLU)
    +footer(6,'1 雪を投げる　2 雪の上　3 雪の壁'))

add('薪と道具',[20,37,18],header(7,'薪と道具')+title('薪と道具',22,44,68,INK)+tag('WINTER DETAILS',24,132,BLU)
    +ct(20,23,205,335,-2)+num(1,25,215)+blob(37,342,193,220,240,0,3)+num(2,348,197)+ct(18,240,465,216,2)+num(3,240,475)
    +vertical('冬のもの',520,495)+BUB(33,642,'薪小屋',RED,17)+STAR(218,497,RED,28)+SQ(31,710,173,BLU)
    +footer(7,'1 薪小屋　2 スコップ　3 雪のそば'),YEL)

add('空を見上げる',[10,25,38],photo(10,0,0,594,846)+header(8,'青空',True)+title('空を<br>見上げる',22,49,69,'#fff')+tag('BLUE SKY',24,202,RED)
    +blob(25,25,439,240,229,0,-3)+num(2,26,445)+blob(38,310,479,250,237,1,4)+num(3,315,483)+num(1,505,271)
    +vertical('青と白',522,154)+BUB(30,698,'まっさお。',BLU,16)+STAR(288,381,YEL,34)+SNOW(223,286,'#fff',28)
    +'<div style="position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(transparent,#112d5099);z-index:15"></div>'
    +footer(8,'1 木立と青空　2 屋根と空　3 雪と陽の光',True))

add('白い景色',[14,30,33],header(9,'白い景色')+title('白い景色',22,43,74,RED)+tag('WHITE LANDSCAPE',24,133,INK)
    +photo(14,0,185,594,305)+num(1,24,201)+blob(30,34,515,246,199,0,-3)+num(2,40,516)+blob(33,322,535,230,175,1,3)+num(3,326,536)
    +vertical('山と雪',534,277)+STAR(287,544,BLU,28)+BUB(44,684,'白。',BLU,17)+SQ(349,725,180,RED)
    +footer(9,'1 山と雪　2 小さな家　3 白い山'))

# 10: contents uses typography only: no repeated full photo across feature pages.
contents=[('雪の町を歩く','01'),('かまくら','02'),('くまといっしょ','03'),('赤い屋根','04'),('夜の雪','05'),('雪あそび','06'),('薪と道具','07'),('空を見上げる','08'),('白い景色','09')]
body=header(10,'もくじ')+title('もくじ',22,44,94,RED)+tag('IN THIS ISSUE',25,156,INK)+vertical('八雲・冬',514,227)
for i,(label,n) in enumerate(contents):
    y=233+i*54
    body+=f'<div class="n" style="left:28px;top:{y}px">{n}</div><div class="cap" style="left:71px;top:{y-3}px;font:22px GOB">{label}</div>'
body+=STAR(436,75,BLU,43)+SNOW(434,684,BLU,40)+SQ(288,752,240,RED)+footer(10,'exploring outward, settling inward.')
add('もくじ',[],body,YEL)

add('封底',[34],photo(34,0,0,594,846)+tag('FRAGMENTS ／ YAKUMO',24,27,INK)
    +'<div style="position:absolute;left:24px;top:632px;width:545px;font:italic 36px/1.15 EBI;color:#fff;z-index:10">exploring outward,<br>settling inward.</div>'
    +'<div class="cap" style="left:24px;bottom:24px;font-size:11px;color:white">八雲 ／ 2026　　Lynn</div>',notes='封底只使用品牌原句，不新增感谢语。')

assert len(pages)==12
photos=[n for p in manifest for n in p['photos']]
assert len(photos)==len(set(photos)), 'Do not repeat source photographs'
assert not set(photos)&{5,19,24,31,39}
OUT.joinpath('pages').mkdir(exist_ok=True)
for i,html in enumerate(pages): OUT.joinpath('pages',f'p{i:02d}.html').write_text(html)
OUT.joinpath('manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))

async def render():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True)
        page=await br.new_page(viewport={'width':594,'height':846},device_scale_factor=2)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        for i in range(len(pages)):
            await page.goto(OUT.joinpath('pages',f'p{i:02d}.html').as_uri());await page.evaluate('document.fonts.ready')
            await page.wait_for_function('Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)')
            await page.screenshot(path=str(OUT/f'p{i:02d}.png'))
            print(f'rendered {i+1}/{len(pages)}',flush=True)
        await br.close()
        assert not errors,errors
asyncio.run(render())
sheet=Image.new('RGB',(6*307+10,2*453+10),'#c8c6c2')
draw=ImageDraw.Draw(sheet)
for i in range(len(pages)):
    im=Image.open(OUT/f'p{i:02d}.png').convert('RGB');im.thumbnail((297,423))
    x=10+(i%6)*307;y=10+(i//6)*453;sheet.paste(im,(x,y));draw.text((x,y+426),f'{i:02d}  {manifest[i]["theme"]}',fill=INK)
sheet.save(OUT/'overview.jpg',quality=92)
images=[Image.open(OUT/f'p{i:02d}.png').convert('RGB') for i in range(len(pages))]
images[0].save(OUT/'Fragments-Yakumo-POPEYE-v1-screen.pdf',save_all=True,append_images=images[1:],resolution=144)
print('Done: 12 pages; 30 unique original photographs. Screen PDF, not print-ready.',flush=True)
