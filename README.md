# 宜昌 · 长江夜航

[打开 GitHub Pages 线上版](https://zmc1212.github.io/yichang-river-night/)。推送 `main` 后，GitHub Actions 会重新构建并发布网页。

通过 [index.html](index.html) 打开首页，可在右上直接选机位或收起缩略图。进景时默认全屏观景，拖动画面转头。移动鼠标、按 Tab 或触屏点画面可唤醒操作，空闲约 3 秒淡出。页顶可切长江夜游、沿江大道全线、万达至镇江阁和万达至中南路，也可切黄昏、开关环境声和保存照片。底部可播放夜游、跳到沿途站点，或打开「机位直达」。

打开 [万达至镇江阁步行路线](index.html?view=walk)，可从九码头一路经过桥头和老城。点击沿途地标或拖动底部里程条切换位置，按 W/S 或屏幕箭头前进、后退。

「沿江大道全线」从葛洲坝走到宜昌长江公路大桥。拖动里程条可停在两站之间，点下方地名可直接到现场。左上角能在同一里程切换「岸上步行」「江上看岸」和「江上航拍」。在同一页面内切回全线，会接着上次的里程和视角。 [全线起点](index.html?view=avenue) · [九码头江上航拍](index.html?view=avenue&stop=wharf&from=aerial) · [江上看宜港老码头](index.html?view=avenue&stop=crane&from=river) · [古塔公园](index.html?view=avenue&stop=tower) · [磨盘溪灯塔](index.html?view=avenue&stop=lighthouse)

在镇江阁点「阁灯」，可从江上看金色檐口、楼体光纹和水面倒影。步行抵达终点后点「进广场看阁灯」，可从牌楼旁看回廊、格扇和台阶。 [江上看阁灯](index.html?view=pavilion) · [广场近看](index.html?view=walk&stop=pavilion&detail=show)

在「长江夜航」点「两岸」，可以从距水面约 13 米的同一个江心位置转头。北岸能看到游船经过九码头，南岸可以沿磨基山山脊找国华锦都的楼冠。点右上角「夜景」可切到黄昏，在同一角度比较岸灯和倒影。[江心看北岸](index.html?view=banks) · [江心看南岸](index.html?view=banks&bank=south)

## 实景依据

| 资料 | 场景依据 |
| --- | --- |
| [参考站《重庆》](https://lab.ytdeepsea.com/games/chongqing/) · 深海 AI 情报站 | 2026-11-29 查看开始页和自动游览。参考夜景中船、临水建筑和天际线的层次，以及低机位和自主切换视角。 |
| [宜昌市城市园林绿化建设管护中心 · 镇江阁](https://ylj.yichang.gov.cn/content-43970-961458-1.html) · 2024-08-08 | 以 26.29 米总高、重檐歇山屋顶、青石须弥座和汉白玉栏板校形。基于工作区《宜昌十景》的楼阁模型细化两侧格窗及夜间照明。 |
| [湖北省公共资源交易中心 · 夷陵长江大桥](https://www.hbbidcloud.cn/shengbenji/jyxx/004001/004001003/20240716/19fe53bc-3d2a-4920-8662-e325de050014.html) · 2024-07-17 | 核对三塔单索面结构、主桥 936 米、120+348+348+120 米跨度及 23 米主梁。 |
| [中新社 · 长江星河](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm) · 2026-10-20 | 周星亮航拍确认镇江阁暖色檐口、滨江护坡及邻近玻璃幕墙的冷暖关系。磨基山与船舶照片作为光照和取景参考。 |
| [三峡游客中心 · 宜昌长江夜游](https://www.sxykzxgw.cn/) | 核对镇江阁、夷陵大桥、磨基山沿夜游线路的地理关系。 |
| [© OpenStreetMap 贡献者 · ODbL](https://www.openstreetmap.org/copyright) | 长江面关系 3151691、夷陵长江大桥的道路中心线和附近建筑轮廓。数据由相邻宜昌词云站的 OSM 缓存重新投影，投影产物为 [map.json](src/map.json)。 |

镇江阁和主桥按已公布的形制制作。建筑高度、游船、局部岸线和照明采用取景估算。站点的约 64 秒导览压缩了实际航程。运行办法见 [AGENTS.md](AGENTS.md)，配音和镜头见 [EP78 分镜](../video-series/ep78-宜昌长江夜航-分镜脚本.md)。

Three.js 0.170.0 根据 [MIT 许可](assets/THREE-LICENSE.txt) 集成。场景使用可复现的几何、材质和程序环境声。

## 夜景精修版 · 2026-11-29

- 镇江阁后方的玻璃楼按航拍中的弧顶和竖向灯带重新成形，近岸住宅用带进深的阳台、栏杆和楼顶退台。住宅和玻璃幕墙使用可重复采样的分层立面材质，底商增加门廊和入口灯光。楼高、建筑内部和远岸形状仍按外部资料估算。
- 滨江树冠由独立枝杈和扫描叶片组成。护岸增加台阶剖面，花岗岩铺面接收不同范围的路灯和墙面光。石材、木材、铺面与叶片复用《宜昌十景》的贴图。[ambientCG 许可](https://docs.ambientcg.com/license/) · [Poly Haven 叶片来源](https://polyhaven.com/a/tree_small_02)
- 水面根据波纹方向扰动实时镜像。近处显示细碎高光，远处的桥灯和窗口倒影随距离合并，船尾的碎浪随船移动。
- 立面原稿由 Codex 原生生图生成。官方 Images API 请求返回 `expired_secret_key` 后改用原生工具。成功的[提示词](scripts/material-source/riverfront-facade-v2.txt)与[原稿](scripts/material-source/riverfront-facade-v2.png)随项目保存。原稿 SHA-256 为 `7707292748dc9cde165ec6c6116872c0a23cc522b839d9c06e5cdd980a0d4f91`。

## 第三版 · 临江近景

- 补建镇江阁歇山侧面的三角山花、檐下额枋与斗拱，以及朝江台基的石雕栏板。屋瓦、漆木、草地和桥腹混凝土沿用《宜昌十景》的 CC0 材质。阁体投光与步道灯分别照亮墙面、石材和近处树冠。 [镇江阁建筑形制](https://ylj.yichang.gov.cn/content-43970-961458-1.html) · [湖北日报夜间航拍](https://news.hubeidaily.net/pc/c_5464648.html)
- 游船按宜昌夜游船实拍重做了弧形船艏、层层收进的甲板和冷暖舱灯。船型和内部布局采用取景近似。船艏的短波与船尾水纹使用同一船位，过桥时可从水面同时看到桥灯与船灯。 [新华网首航图片](https://hb.cri.cn/n/20250527/a87893ec-18ff-f21f-e3c8-43121cf1c608.html)

### 镇江阁与临江观景台

- 白天的斜向照片用于校准观景台挑出护坡的轮廓、白石栏板、阁身转角的粉墙、两层木回廊和护坡上红字白底的禁泳提示。近看可以分辨瓦面、檐底望板与外侧筒瓦。广场入口铺石连接沿江大道一侧的人行空间。台面进深、铺装分缝和栏板细部按照片估算。 [镇江阁白天外景](https://gs.ctrip.com/html5/you/sight/yichang313/1511835.html) · [中新社镇江阁夜景航拍](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm)
- 从屈原广场步行靠近镇江阁，红色骑行道靠城侧，墨绿人行道靠江侧，路灯设在道外。阁旁的梯形休憩台按卫星影像定位，中央草坪和景石、两侧短踏步、三边顺栏铺板、木趴台与坐凳按 2022 年公布的俯拍和侧拍校形。平台尺寸、栏段间距和草木尺度按图估算。 [市园林中心实地踏勘](https://ylj.yichang.gov.cn/content-43955-959687-1.html) · [宜昌文旅·镇江阁绿道和休憩台](https://news.hbtv.com.cn/p/2293642.html) · [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9)
- 金檐和广场观众参考了 2026 年五一期间的现场照片。网页为「阁灯」创作了缓慢变化的山水纹样，以阁体为坐标投在墙面、柱身和格扇上。檐下背光处保留阴影，江水反射同一帧的光色。切到黄昏可以看清原有材质。光纹编排、灯位和观众分布为网页取景设计。 [湖北日报现场组图](https://news.hubeidaily.net/pc/c_5464648.html)

## 沿江高楼预览

- 用 OpenStreetMap 现有楼座和两组夜景实拍校对建行大厦及相邻街区的位置。建行的弧形楼冠、竖向幕墙灯与侧面横灯各自建模。邻近住宅用凹入式阳台和退台，石材写字楼用竖框和较宽的窗间墙。 [人民网江面视角](https://hb.people.com.cn/n2/2026/1018/c194063-41725141.html) · [中新社镇江阁航拍](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm)
- 首排楼体的玻璃反光、铝合金窗框和水泥外墙分别计算。住宅亮灯到户，办公灯集中在部分楼层的连续窗格，窗内的帘子和灯色按建筑用途变化。邻楼的楼高、屋顶设备、房间与亮灯格局为取景估算。
- 补看白天和夜间的对应机位后，按弧形临江面、斜侧翼和弧顶重做建行大厦。镇江阁对面复核了美岸长堤高低楼体与共用裙房，沿江再往东按带编号航拍布置美岸观邸写字楼和住宅，并补上圣雅各堂、地面入口和西陵一路、献福路等街巷。楼座按 OpenStreetMap 的建筑编号定位，横向退台、立面分格和照明按照片估算。 [建行大厦航拍](https://www.bilibili.com/video/BV16L4y1K7yM) · [镇江阁白天实拍](https://gs.ctrip.com/html5/you/sight/yichang313/1511835.html) · [美岸观邸分区施工航拍](https://yc.newhouse.fang.com/2019-05-27/32478061.htm) · [圣雅各堂资料](https://www.gospelheadline.com/article/index/id/35276)

## 江岸与天光精修预览

- 2026-11-29 在 Chrome 进入重庆参考站实测首个游览机位，对照了岸灯、主建筑与后方城市的亮度关系，以及灯光在水面上的连续反射。宜昌网页的游览从江面接到步道和江心，再从夷陵长江大桥下穿过。 [参考站](https://lab.ytdeepsea.com/games/chongqing/)
- 磨基山与两岸坡形采自 Mapzen Terrain Tiles（2026-11-29）。地形按本场景的江面高程、OpenStreetMap 岸线和现有桥面坐标调整。步道的休憩亭、花境、台阶与灯位按滨江公园的公开资料做取景设计。 [Terrarium 高程数据](https://registry.opendata.aws/terrain-tiles/) · [数据署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) · [磨基山森林公园](https://ylj.yichang.gov.cn/content-43955-959914-1.html) · [滨江绿道](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html)
- 云层采用 Poly Haven 的 Industrial Sunset (Pure Sky) 广角实拍，作者 Sergej Majboroda，Jarod Guest 制作纯天空版本，许可 CC0。沥青复用《宜昌十景》的 CC0 贴图。 [天空原片](https://polyhaven.com/a/industrial_sunset_puresky) · [ambientCG 许可](https://docs.ambientcg.com/license/)
- 护坡材质通过宿主原生生图生成。官方 Images API 请求返回 `expired_secret_key`。 [生图提示词](scripts/material-source/river-revetment-v5.txt) · [材质原图](scripts/material-source/river-revetment-v5.png)（SHA-256 `521267b7f306daedafc25972a83a54811faf9a53f0d16d078fb0b7dfbb830343`）

## 夷陵长江大桥结构修订

- 按设计图的塔身立面和主梁横断面重建三座倒 Y 形桥塔、塔腿与桥墩的接合处、四座边跨辅助墩和主梁。桥面宽 23 米，箱体深 3 米，中央箱底宽 5 米，两侧挑出薄翼。 [原设计论文图 3 和图 4](https://ptmc.tongji.edu.cn/yyljs/article/pdf/200403008)
- 中央分隔带的每组锚点有两根拉索，横向间距 1.2 米。边塔各 72 根，中塔 92 根；主跨索距 8 米，边跨 5.5 米。蓝白塔身、蓝色梁边、红色栏杆和中墩防撞设施参照恢复通车后的实拍。 [成桥检测](https://ptmc.tongji.edu.cn/yyljs/article/pdf/201102006) · [湖北日报实拍](https://news.cnhubei.com/content/2024-12/31/content_18813052.html)

网页按 120＋348＋348＋120 米的名义跨径布置主桥。江面标高、各跨首组锚点位置和构件装饰细节采用取景近似。

## 桥塔、桥墩与夜间照明

- 在「夷陵大桥」站点点击「桥墩」，从江面近看中墩的防撞围护、压顶、水线护舷、塔脚检修梯和外挑平台。点击「航拍」看三塔及中央索区的锥形锚头、套管和灯具。混凝土表面表现出浇筑分段、塔柱倒角和近水面的潮痕。 [湖北日报近景](https://news.hubeidaily.net/pc/c_3504377.html) · [极目新闻侧视](https://www.ctdsb.net/c1740_202410/2289663.html)
- 塔脚和中央索区投光采用夜航照片中的青蓝、暖橙和局部紫色，桥面路灯保留暖白。把同一三维灯光场景镜像到江面，再用波纹打散高光。这个配色取自一组夜航实拍，灯位、亮度和水面波况按网页机位估算。 [澎湃新闻夜航实拍](https://www.thepaper.cn/newsDetail_forward_30695332)

## 点军南岸

- 「夷陵大桥 → 南岸」参考万达江边夜拍中近塔在右、磨基山在左后的关系。从江北高处降低并收窄取景，放大山后六座住宅，让三座桥塔与水面倒影留在同一画面。斜拉索在远处保留可见的像素覆盖，灯光随投影粗细适当衰减。 [万达江边夜拍](https://www.sina.cn/news/detail/5214178501199046.html) · [北岸三塔夜景](https://dp.pconline.com.cn/dphoto/list_3453511.html)
- 国华锦都高层按公开的 32 层资料做体量，加入退进的窗组和阳台。对照点军航拍，用暖色屋檐灯和较柔和的墙面亮度区分楼座。后排五龙阳光按现有住宅组团和坡地分层。江南大道、医院路、五龙一路和部分楼座轮廓使用 OpenStreetMap。部分楼座的间距、楼高和灯具位置按照片及航拍影像估算。 [国华锦都楼层资料](https://m.fang.com/xf/yc/2615184068/housedetail.html) · [五龙阳光整治楼栋资料](https://ggzy.sc.yichang.gov.cn/djweb/jyxx/003002/003002005/20261021/8d792e9c-d40b-4e03-bb23-86549d76da93.html) · [点军蓝调航拍](https://www.thepaper.cn/newsDetail_forward_7400695)
- 江南院区的弧形门诊楼和住院楼按公开实拍校形。磨基山补上转播塔、公园入口大相框和临江悬挑观景台。山体保留实拍中的明暗层次，江南大道用暖白路灯。 [江南院区实拍](https://www.cnhubei.com/xwzt/2018/ycyy/yylq/201805/t4110887.shtml) · [大相框实拍](https://news.hubeidaily.net/pc/c_4758876.html) · [磨基山观景台实拍](https://news.cnhubei.com/content/2026-10/06/content_20223955.html)
- 「长江夜航 → 磨基山」从江北隔江看山脊、峰顶塔灯和观景台。山脊成簇照亮，余光向中坡衰减，坡脚保留暗部。左上角可切换青金、冰蓝和金红，江面实时反射相同的光色。灯位、配色与山顶平台尺度按公开资料及夜拍估算。 [青金实拍](https://www.gdzrlj.com/article/16120.html) · [冰蓝实拍](https://you.ctrip.com/travels/yichang313/4060192.html) · [金红实拍](https://news.hsw.cn/system/2026/1019/1967930.shtml)

## 江心看两岸

- 江心视角对照了重庆参考站中游船、近岸灯火和后排楼群的亮度层次。宜昌北岸按夜航照片区分九码头候船厅的暖光、后排住宅的窗灯、万达的格栅楼冠和国际广场的蓝色媒体幕墙。两座住宅的灯带从楼顶向下逐层收短。南岸按点军航拍处理国华锦都的暖檐、楼顶机房和桥头住宅的楼梯间。亮窗分布、幕墙动画和灯具强度均为网页取景设计。[重庆参考站](https://lab.ytdeepsea.com/games/chongqing/) · [宜昌市旅游发展委员会夜景图](https://m.thepaper.cn/newsDetail_forward_14212228) · [点军蓝调航拍](https://www.thepaper.cn/newsDetail_forward_7400695)
- 江水反射当前三维场景，沿水流方向的波峰让同一组灯出现断续的亮痕。远处水面保留相邻窗口的间隔，靠近机位的水面把楼冠和船灯打散。转向南岸时，住宅受山脊遮挡的部分在镜像中也受遮挡。江面波况按夜航机位调校。[长江夜游实拍](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm)

## 江北主城

- 「夷陵大桥 → 北岸」从长江下游看向伍家岗。九码头按实拍还原玻璃大厅、出挑木肋屋面和钟楼照明，后方住宅用挑出的楼板和玻璃栏板表现转角阳台。 [极目新闻九码头夜拍](https://www.ctdsb.net/c1676_202605/2741758.html) · [三峡旅游集团港站资料](https://www.sxykzxgw.cn/stxh/3.html)
- 伍家岗万达 1 号门正对三峡游客中心。临江面按两处 720 云全景和伍家岗商务楼宇导图核对，西端为石阶和双层门框，中段是橙红横肋与深色腰带，往下游接孔雀蓝玻璃和影城段。三座写字楼按全景中的浅色转角和分组竖框细化。720 云作品的平台更新时间为 2021 年 11 月 12 日，拍摄日期未标注。 [720 云沿江空中机位](https://www.720yun.com/t/29vktw29g2l?scene_id=72407837) · [720 云地面机位](https://www.720yun.com/t/29vktw29g2l?scene_id=72407834) · [伍家岗商务楼宇导图](https://df21wknb5.wasee.com/wt/df21wknb5) · [宜昌文旅门位资料](https://www.sina.cn/news/detail/5230012687191932.html)
- 三座写字楼媒体灯的颜色和竖线依据 2026 年 10 月 20 日刊发的隔江夜景，灯光编排和立面尺寸按画面估算。2026 年 9 月底原沃尔玛所在的负一层改造为江屿集与盒马，现有模型已更新旧招牌。后续核对项包括换新后的外部店招、背街立面和未入镜的细部。 [看临江 1 号门](index.html?view=walk&stop=wanda&detail=front) · [江上看万达全景](index.html?view=avenue&section=wanda-zhongnan&stop=wanda&from=river) · [中新网·伍家岗夜景](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm) · [项目方改造记录](https://m.winshang.com/news742540.html) · [影城运营方资料](https://www.ruyifilm.com/gywm/yclb/hzdq/hbs/0d92bb70965d11e982dc005056835733.html)
- 皇冠假日酒店用石材窗套、客房暖光和吊杆雨棚区分。宜昌国际广场主塔在弧形幕墙上布置冷色竖灯，设备层有狭长格栅，两座住宅的阳台有横向灯线。楼座轮廓和沿江大道双向车道来自 OpenStreetMap。 [皇冠假日外景照片](https://www.ihg.com.cn/crowneplaza/hotels/cn/zh/yichang/yihry/hoteldetail/photos-tours) · [宜昌国际广场设计方资料](http://www.archina.com/index.php?a=show&g=works&id=9183&m=index) · [国际广场媒体立面实拍](https://m.thepaper.cn/newsDetail_forward_14212228)
- [隔江看江北主城](index.html?view=north)能看到三组不同疏密的写字楼亮窗、宜昌国际广场玻璃反光与沿江大道商铺檐下的暖灯。路面补了分隔线、铺装和港站到商场的分段街灯。江面按近岸风浪变化重新采样场景反射，低处街灯和高处冷光有不同的碎亮与暗带。 [九码头夜拍](https://www.ctdsb.net/c1676_202605/2741758.html)

## 沿江大道全线

- 网页按道路中心线量得约 22.82 公里，经过老城、万达、原宜港码头、古塔公园、柏临河口、伍家岗大桥和磨盘溪。下游接入地图标作「伍临路」的路段，再到公路大桥北端。市里公布的约 25 公里是滨江绿道的工程口径。转弯、江岸、河口和沿线楼座采用公开地图，背景地形采自公开高程。 [宜昌市档案馆·沿江大道沿革](https://daj.yichang.gov.cn/content-62300-974474-1.html) · [滨江绿道全线实拍](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html) · [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)
- 老城段补了西陵一路观江台的两架望远镜、林下灰绿步道、树池和和平公园两翼的十八株友谊树。原宜港集装箱码头保留黄色门架、轮轨和蓝色江豚，临街一侧按实拍区分弧形玻璃楼和成排浅色阳台。 [西陵一路观江台](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0714/1043364.html) · [湖北日报·滨江公园走访](https://news.hubeidaily.net/mobile/c_1613460.html) · [宜港旧吊机与滨江住宅合影](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html)
- 天然塔按公布的 43.35 米总高和七层八棱形制调整逐层收分、错层拱券、叠涩出檐和塔刹。磨盘溪灯塔采用约 30 米高的白色塔身，塔顶设深色灯室，旧传送架延向码头。点击「夜景」可切到黄昏查看砖纹、塔窗和钢架。 [宜昌市民政局·天然塔](https://mzj.yichang.gov.cn/content-63849-997288-1.html) · [市园林中心·灯塔广场](https://ylj.yichang.gov.cn/content-43970-961427-1.html)
- 从江上依次看四座桥，至喜三江桥是高低红塔和中央索面，宜万铁路桥是共墩的两跨钢管拱，伍家岗桥的暖白塔冠有透空百合花格，公路大桥则有红色门架和两道上横梁。桥位、跨径和桥型取自公开资料，塔冠花格、构件粗细及夜间亮度按照片估算。 [湖北省公共资源交易中心·沿江桥梁资料](https://www.hbbidcloud.cn/shengbenji/jyxx/004001/004001003/20240716/19fe53bc-3d2a-4920-8662-e325de050014.html) · [中国科学院力学研究所·四座桥的实景照片](https://www.imech.ac.cn/science/lxyd/jctp/202405/t20240513_7159019.html) · [伍家岗大桥设计与建造访谈](https://www.cnhubei.com/cmdetail/1358108)
- 葛洲坝取三江下游望向二号船闸的角度，导墙、闸首房和远处的闸孔按公开影像定位。闸区厂房使用地图标注的工业建筑轮廓。三号闸区域采用扩能施工前的固定设施轮廓。柏临河口从西岸回看大道桥，草坡与两侧临水小径随河湾收进桥下。 [葛洲坝水利枢纽资料](https://www.shuizhishi.cn/c/2020-04-09/520306.shtml) · [三号船闸扩能工程现场](https://www.ctdsb.net/c1676_202610/2875936.html) · [宜昌市政府·柏临河生态廊道](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/jinriyaowen/2026/0105/1074328.html)
- 和平公园的岸上机位沿草坪看石鸽、弧形旗列和江面，江上机位能看到台地及临水踏步。扇形广场和园路按俯视照片校形，石鸽的姿态和摆位是近似复原。磨盘溪灯塔旁可看到旧传送架的蓝色排架、腹杆和架空输送带。 [湖北日报·和平公园改造前后](https://news.hubeidaily.net/mobile/c_1613460.html) · [宜昌市园林中心·灯塔广场实拍](https://ylj.yichang.gov.cn/content-43970-961427-1.html)

### 江上航拍夜景

- 从江面上空朝城区斜看。九码头机位可同框看见游客中心、万达写字楼、皇冠假日酒店和宜昌国际广场。西陵一路机位沿岸线看镇江阁、建行大厦及楼后的老城。岸线、灯色和前后景关系以公开航拍及隔江实拍校对。中新社组图刊发于 2026 年 10 月 20 日，其中镇江阁航拍由周星亮拍摄，图组未标注单张拍摄日期。 [中新社夜景组图](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm) · [宜昌国际广场设计方图集](https://www.archina.com/index.php?a=show&g=works&id=9183&m=index) · [伍家岗沿江远眺](https://news.hubeidaily.net/mobile/c_4655138.html)
- 江面和航拍共用两岸地形、后排楼群及街道。老城岸坡与延伸段在同一断面接合。以 OpenStreetMap 楼座为底，后排缺失楼座采用 Che 等人的 3D-GloBFP 2020 年卫星提取轮廓和估高。部分无标注楼高的楼座按欧盟联合研究中心 2018 年 GHS-BUILT-H 街区平均楼高估算。 [OpenStreetMap](https://www.openstreetmap.org/copyright) · [3D-GloBFP，CC BY 4.0](https://doi.org/10.5281/zenodo.15487006) · [GHS-BUILT-H，CC BY 4.0](https://registry.opendata.aws/ghs-built-h/) · [福江铭座航拍](https://df21wknb5.wasee.com/wt/df21wknb5?def_sid=1649129)
- 沿江车道按灯头向车道照射，暖白和中性白光在沥青上逐渐变暗。灯间、树带和背街保留暗部。主城缺少逐盏实测的路段按照片估算光斑强度和间距。江面反射同一组三维灯光。 [宜昌国际广场设计方图集](https://www.archina.com/index.php?a=show&g=works&id=9183&m=index) · [中新社夜景组图](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm)
- 用 2024 年 Sentinel-2 地表分类区分林坡、田地与建成区，用 OpenStreetMap 补入西坝、铁路桥至柏临河口及猇亭沿线有记录的街道和楼座。远山取 Terrarium 公开高程。地表分类经过重投影和着色。 [宜昌滨江绿廊实拍](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html) · [Sentinel-2 年度地表分类，Impact Observatory、Microsoft、Esri，CC BY 4.0](https://registry.opendata.aws/io-lulc/)
- 至喜三江桥北岸的回环匝道以地图中心线和郑杰的夜拍核对，桥面和匝道标高按影像估算。天然塔的暖白投光与宜万铁路桥的蓝白梁灯参照中新社 2026 年 10 月刊发的航拍。灯塔附近的山体和绿地按实拍保留，照明强弱按网页取景调节。 [至喜桥夜景](https://www.thepaper.cn/newsDetail_forward_13206854) · [中新社夜景组图](https://www.cac.gov.cn/2026-10/20/c_1794249419023085.htm) · [灯塔广场实拍](https://hb.cri.cn/2022-10-09/e760e7c0-c4b6-2709-4bad-46126734598e.html)
- 三种观察方式共用沿线里程。全线和万达至中南路区段都支持航拍直达。 [镇江阁江上航拍](index.html?view=avenue&stop=xiling&from=aerial) · [九码头江上航拍](index.html?view=avenue&stop=wharf&from=aerial) · [万达江上航拍](index.html?view=avenue&section=wanda-zhongnan&stop=wanda&from=aerial) · [福江铭座江上航拍](index.html?view=avenue&section=wanda-zhongnan&stop=fujiang&from=aerial)

## 万达到中南路

- 从万达临江广场到沿江大道与中南路交叉口，大道中心线约 2.19 公里。可连续拖动里程，或选择万达、港窑路、太平桥、福江铭座、江豚乐园、宜港吊机、杨岔路、中南路八个位置。在同一里程切换岸上、江面与航拍，夜景、黄昏均可查看。[从万达出发](index.html?view=avenue&section=wanda-zhongnan) · [江上看福江铭座](index.html?view=avenue&section=wanda-zhongnan&stop=fujiang&from=river) · [江上看中南路](index.html?view=avenue&section=wanda-zhongnan&stop=zhongnan&from=river)
- 运河在万寿桥下穿过沿江大道，经太平桥汇入长江。绿道、河道和车桥位置取自公开地图，步桥的弯形桥面、白色钢拱、分叉的河口护岸和宜港旧码头平台参照俯视影像建模。江豚滑梯按现场报道补了蓝色分板外壳、银色滑道、尾部水帘和浅池提水器。吊机位于游乐场下游。[宜昌市园林中心·滨江公园改造](https://ylj.yichang.gov.cn/content-43955-959687-1.html) · [湖北日报·江豚乐园现场照片](https://news.hubeidaily.net/pc/771503.html) · [宜昌市政府·宜港滨江公园](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0714/1043364.html)
- 杨岔路岸上按俯视影像布置圆形石铺、放射状嵌带与九个树池，街道侧留出开口。从江上能同时看到旧码头的双引桥、长趸台和岸上圆端低楼。中南路的粉黛分布在上方花带与临水护坡，临水台阶在两条花带之间。花色取秋季花期，构件尺寸、各户亮窗及倒影亮度按公开影像估算。 [江上看杨岔路](index.html?view=avenue&section=wanda-zhongnan&stop=yangcha&from=river) · [湖北日报·中南路段花坡](https://news.hubeidaily.net/mobile/c_3307942.html) · [© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)
- 福江铭座的弧形幕墙、屋顶格栅及红棕裙房，以及廊桥水岸的阳台线条和灰粉色山墙，取自福江航拍全景。福江的暖白竖线和屋顶两排暖色灯格参照三峡广电 2019 年发布的夜拍。 [福江航拍全景](https://df21wknb5.wasee.com/wt/df21wknb5?def_sid=1649129) · [三峡广电·福江铭座夜景](https://www.cnhubei.com/cmdetail/136394)
- 中南路三栋按全景和湖北日报 2025 年 6 月发布的完工航拍校形，从上游到下游依次为首信财富中心、泰江金悦府、九州方园。全景拍摄日期未标注，画面中的泰江金悦府仍在施工。楼高、玻璃色泽和夜间亮窗为模型近似。 [首信航拍全景](https://df21wknb5.wasee.com/wt/df21wknb5?def_sid=1649136) · [九州方园航拍全景](https://df21wknb5.wasee.com/wt/df21wknb5?def_sid=1649133) · [湖北日报·泰江金悦府完工航拍](https://news.hubeidaily.net/mobile/c_3922601.html)

## 万达至镇江阁步行实景

- 约 3.82 公里的网页路线沿 OpenStreetMap 滨江绿道连续铺设，依次经过十二处观察点。步行带铺灰石，骑行带用暗红铺面。[和平公园](index.html?view=walk&stop=peace)的草坡沿步道起伏，[夷陵桥下](index.html?view=walk&stop=bridge)的护坡改为四级石砌缓台，石缝留有低矮地被，两段有扶手的石阶通往临水平台。 [宜昌市绿道工程](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html) · [宜昌市园林中心桥下消落带](https://ylj.yichang.gov.cn/content-43955-959687-1.html) · [湖北日报滨江公园实拍](https://news.hubeidaily.net/mobile/c_1613460.html)
- 纪念园按地图点位和实拍补了仿船帆的铜色浮雕、铁锚和石铺前场。云集路口的两个亭子按双层八角绿釉瓦、朱红立柱和白石栏板建模，与石牌坊同场。 [宜昌大撤退纪念园资料](https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799430.shtml) · [纪念园实拍](https://www.krzzjn.com/show-917-146251.html) · [双亭广场实拍](https://you.ctrip.com/sight/yichang313/51550.html)
- 从桥头往老城，首排建筑沿地图轮廓细化。其余楼高、窗位、铺面和岸上高程为场景估算。

### 沿线地标实拍校形

- [九码头](index.html?view=walk&stop=wharf)按夜拍细化起伏屋面、挑檐木格栅和木斜撑。《三峡日报》记录了 2023 年 8 月 4 日傍晚从检票口沿台阶下行、经过登船桥上船的路线。邵勇拍摄的游客中心夜景发表于 2026 年 5 月 14 日，拍摄日期未注明。网页里的台阶在石铺步道边缘接入引桥和浮趸，暖白踏步灯、舱窗和灯带映入江面。具体级数和标牌位置仍待现场近照核对。 [改造工程资料](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/jinriyaowen/2023/0609/1051999.html) · [三峡日报现场记录](https://www.cn3x.com.cn/article/202308/18/c293006.html) · [湖北日报·邵勇夜拍](https://www.ctdsb.net/c1676_202605/2741758.html)
- [胜利四路国酒](index.html?view=walk&stop=hotel)以沿江大道 121 号旧楼为对象。正面和斜拍用于核对中轴折面、浅石窗带、逐层收分的楼肩和旋转餐厅。点「看门厅」可以[从沿江大道对面近看](index.html?view=walk&stop=hotel&detail=entry)红雨棚、旗杆石座、花盆和落客铺地，移动或点「回到江边」可回到步行路线。 [旧楼地址与旋转餐厅](https://www.chinaholiday.com/cn/city_686/31978.html) · [外观和入口相册](https://international.hotelyichang.cn/picture-1.html) · [2018 年正面夜拍](https://blog.creaders.net/u/6080/201806/323205.html)
- [二马路](index.html?view=walk&stop=ermalu)街口按地图补出四栋低楼的灰砖、深窗洞和临街木框。点「看街口」可[近看斑马线、门头和石板巷](index.html?view=walk&stop=ermalu&detail=street)。楼座和街巷位置参考 OpenStreetMap，拱窗、装饰与铺面按街区照片估算。云集路的红底白线过街口接入双亭广场石牌坊。 [湖北日报二马路实拍](https://news.hubeidaily.net/pc/c_3610954.html) · [长江产投街区资料](https://www.cjtouzi.com/xwzx/czqy_21/202502/t20250212_25718.shtml) · [双亭广场实拍](https://you.ctrip.com/sight/yichang313/51550.html)
- [一马路入口](index.html?view=walk&stop=yima)按公开航片还原砖红长坪、石铺轴线和两侧树池。双亭广场按航片对齐牌坊、亭子和中央铺地。点「看橘屋」可[近看屋檐、玻璃厅和旋梯](index.html?view=walk&stop=pavilions&detail=orange)。[学院街](index.html?view=walk&stop=college)补了飞鹰檐线和银灰镜面玻璃的宜红茶室。两处小建筑的位置、尺寸和部分夜间室内照明根据公开资料估算。 [滨江绿道实景](https://news.hubeidaily.net/mobile/c_1613460.html) · [双亭广场和楚凤地刻](https://epaper.cn3x.com.cn/sxrb/content/202601/09/c329645.html) · [宜昌市园林中心茶室资料](https://ylj.yichang.gov.cn/content-43955-959687-1.html) · [ArcGIS World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9)
- [屈原广场](index.html?view=walk&stop=quyuan)按约 8 米的总高做了石方柱、逐层出檐、座底群雕和手持《离骚》的立像。像的点位来自 OpenStreetMap，石栏、木桨灯和雕刻轮廓来自公开实景，细部尺度与夜间亮度为估算。 [宜昌市园林中心广场资料](https://ylj.yichang.gov.cn/content-43970-961458-1.html) · [维基共享资源·Fxqf 实拍](https://commons.wikimedia.org/wiki/File:%E4%B8%89%E9%97%BE%E5%A4%A7%E5%A4%AB%E5%B1%88%E5%8E%9F.jpg)
- 屈原广场靠江侧的灰石带内补了官帽椅。木座嵌在花岗岩石座上，背后接矮绿篱，靠背刻有「宜」字。椅型和镶嵌方式来自 2022 年 6 月的地面实拍，组距和可见组数按画面估算。 [湖北日报·滨江绿道座椅实拍](https://www.cnr.cn/hubei/jdt/20220608/t20220608_525855526.shtml) · [宜昌市人民政府·滨江绿道改造记录](https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/tupianxinwen/2022/0915/1045037.html)
- [纪念园](index.html?view=walk&stop=memorial)使用带镂空的厚石板、刻凿起伏和蓝铸铁锚。[双亭广场](index.html?view=walk&stop=pavilions)加入筒瓦、椽口、透雕额枋、石栏板和三开间石牌坊。局部雕刻纹样和尺寸参照照片估算。 [纪念园正面照片](https://www.krzzjn.com/show-1042-74148.html) · [牌坊和双亭实拍](https://you.ctrip.com/sight/yichang313/51550.html)
