# 宜昌 · 长江夜航

- 全线地标取景用 `index.html?view=avenue&stop=wujia&from=river` 对照暖白花冠索塔，点「公路大桥」对照红色门架。「铁路桥」应同时看见两个拱顶，天然塔的塔刹和石台基都应入画。万达至中南路段在「杨岔路」切江上，旧码头两端引桥要同时入画。`python scripts/verify.py` 会用桌面和手机宽度核对这些位置。[实景依据与近似范围](README.md#沿江大道全线)

- 万达往下游至中南路使用 `index.html?view=avenue&section=wanda-zhongnan`。加 `&stop=taiping` 或 `&stop=playground` 检查桥拱与江豚滑梯，加 `&stop=zhongnan&from=river` 看路口楼群、护坡和江面反射。按大道绝对里程 6900–9092 米定位，页面里程从万达起算。验收用 `python scripts/verify.py` 检查七站、两端、岸江切换、返回全线保留里程和 390px 触控。模型在 `src/zhongnan-waterfront.js`、`src/zhongnan-playground.js`，机位在 `src/zhongnan-layout.js`。[实景依据](README.md#万达到中南路)
- 切站性能回归覆盖江豚乐园岸上点「杨岔路」、切到江上再拖动。桌面鼠标和 390px 触控都要能转头，过程中 WebGL 新链接的程序数应为零。复测首次卡顿时，在新开的浏览器会话直接进入 `index.html?view=avenue&section=wanda-zhongnan&stop=playground`，比较第一次切站和返回后再切的耗时。动画水纹逐帧更新，交互中可复用上一张岸线反射，拍照及成片逐帧重绘倒影。
- 运行 `python scripts/benchmark-avenue.py` 逐站检查全线 12 站与万达—中南路 7 个机位，测试岸上、江上连续往返拖动和跨站折返。加 `--mobile` 测 390px 触屏，加 `--output 路径` 单独保存每轮帧间隔、点击到第二帧的时间、新上传的模型数据和新链接的着色程序数。同一台设备先后运行两种测试。`scripts/verify.py` 同时检查加载进度、资源失败重试、图形设备恢复，以及西陵一路和杨岔路切站时的着色程序数。

- 双击本目录的 `index.html` 即可打开。也可以从 Sites 工作区运行 `python -m http.server 8080 --bind 127.0.0.1`，再访问 `http://127.0.0.1:8080/yichang-river-night/index.html`。两种入口共用 `assets/night.js`，无需外部请求即可进入主场景。
- 改动 JS 后运行 `npm ci`、`npm run check` 和 `npm run build`。主要入口是 `src/main.js`，路线上四个站点和成片机位在 `src/tour.js`。在网页中切镇江阁、滨江步道、长江夜航和夷陵长江大桥，再点「江边走」「船上看」「航拍」。拖动画面转头。在步行模式，按 W/S 或触屏方向键移动。
- 从本站目录运行 `python scripts/verify.py`，使用 Chrome 和 Python Playwright 实测 `file://`、HTTP 和 390px 手机宽度。本开放场景使用 WebGL 2。加入 `--film` 可同时核验总览和本站的成片播放。
- 「沿江大道全线」用 `index.html?view=avenue` 直达，`stop=crane`、`stop=tower`、`stop=lighthouse` 可直达三处地标。附加 `&from=river` 从江上看岸，从「两岸」点「沿江大道」也会进入江上视角。验收时核对 12 站、任意里程与两端、同一里程切换岸上与江面、手机前进键、黄昏和返回后切换万达步行。地理数据已随站点打包，需要重新取样时运行 `python scripts/bake-avenue.py`（Python、requests、Shapely 2.1、Pillow），再运行 `npm run build`。首次取样需访问 OpenStreetMap 及 Terrarium 高程，缓存放在 `qa/`。
- 运行 `python ../tools/render_ep78_yichang_night.py --preview` 抽取各镜的首、中、尾帧，去掉 `--preview` 重建 1080p、24 fps 成片。依赖 Chrome、Python 的 `playwright`、`edge-tts`、`numpy`、`scipy` 和 FFmpeg。全片由网页逐帧录制，配音用云希 `+10%`。验收时检查镇江阁四层檐口、船尾 V 形水纹随船移动、三塔同框以及桥下过渡。
- 场景以镇江阁为坐标原点，沿江方向为 X，水位为 Y=0。`src/map.json` 保留岸线和楼体轮廓，来源见 [场景资料](README.md)；`scripts/bake-map.py` 可从相邻宜昌词云站的数据重新生成。
- 镇江阁沿江楼座和建筑编号在 `src/riverfront-layout.js`，体量与幕墙在 `src/riverfront-towers.js`，窗内材质与黄昏亮度在 `src/facade-materials.js`。屋前街巷的坐标在 `src/riverfront-streets.js`。背景楼体沿用 `src/architecture.js` 的材质图集。更新该图集时运行 `python scripts/bake-facades.py scripts/material-source/riverfront-facade-v2.png`，再运行 `npm run build`。树冠在 `src/vegetation.js`，河面镜像、波纹和尾流在 `src/river.js`。
- 在「镇江阁」停在江面机位核对岸边前后排，再点「航拍」看建行弧顶、美岸长堤裙房和圣雅各堂后方的楼群。切到「黄昏」核对窗墙和石材色差，从步道或楼阁侧面核对阳台进深。成片可用 7.9 秒、13 秒和 23.25 秒对照立面、步道树冠与桥灯倒影。
- 磨基山和远山使用 `src/terrain.json`，在项目目录执行 `python scripts/bake-terrain.py` 可重新采样公开高程。护坡贴图用 `python scripts/bake-revetment.py` 从项目原图重建。此后运行 `npm run build`。先核对「滨江步道」中的台阶和休憩亭，再切「长江夜航」核对坡形。从路线 84% 拖到 93% 检查桥下连续通过。
- 在「长江夜航」站点选「磨基山」，也可打开 `index.html?view=moji`。依次切换左上角「青金」「冰蓝」「金红」，核对沿坡的树冠光、弱光过渡与倒影同时变色。林冠与灯点共用 `src/moji-lighting.js` 的布光，观景台和塔在 `src/dianjun.js`。点「黄昏」核对照明衰减，再选一套配色回到夜景。
- 夷陵长江大桥的跨度、桥面标高函数和索位在 `src/bridge-layout.js`，塔柱和索锚在 `src/bridge-pylons.js`，主梁、桥面及辅助墩在 `src/bridge-structure.js`。桥灯和混凝土表面分别在 `src/bridge-lighting.js` 和 `src/bridge-finishes.js`。在「夷陵大桥」站点用「桥墩」看中墩围护、检修平台和水线反光，切换黄昏核对材质，再用「航拍」看塔身开口和成对锚索。从导览 84% 拖到 93% 核对薄翼、箱底与墩身连接。设计图、成桥检测和实拍见 [README.md](README.md#夷陵长江大桥结构修订)。
- 在「夷陵大桥」点「南岸」或打开 `index.html?view=south`。用桌面和 390px 手机窄屏核对三座桥塔、山后国华锦都的六座楼和桥下倒影。地点说明在画面上方，给水面留出位置。机位在 `src/tour.js`，楼座和道路取自 `src/map.json` 与 `src/dianjun-layout.js`，材质和照明在 `src/dianjun.js`。
- 在「夷陵大桥」点「北岸」或打开 `index.html?view=north`。核对九码头、万达与皇冠假日酒店、宜昌国际广场三座塔楼和水面倒影。塔楼幕墙、楼冠和阳台在 `src/wujia-towers.js`，玻璃材质和窗灯在 `src/wujia-glazing.js`，地形和相邻楼体对反光的遮挡在 `src/wujia-horizon.js`。切换「黄昏」核对玻璃亮度变化与窗灯衰减。商场在 `src/wujia-buildings.js`，台地、游客中心与灯光在 `src/wujia-waterfront.js`。手机窄屏也要能在「北岸」「南岸」之间切换。
- 在首页或「北岸」点「从万达步行」，也可直接打开 `index.html?view=walk`。拖里程查看任意路段，按 W/S 或点前进和后退键走动，拖画面转头。依次查看万达、九码头、和平公园、北桥头、纪念园、胜利四路、一马路、二马路、双亭广场、学院街、屈原广场和镇江阁。把里程从 1.04 公里拖过 1.08 公里检查桥下弯道。路线和机位在 `src/walk-layout.js`、`src/tour.js`，步道和景观在 `src/walking-shore.js`，首排楼体在 `src/walk-buildings.js`。`python scripts/verify.py` 覆盖此入口的桌面和触屏交互。
- 步行地标可用 `index.html?view=walk&stop=hotel`、`stop=wharf`、`stop=memorial`、`stop=pavilions` 直达。国酒在 `src/international-hotel.js`，切黄昏从正面核对折面、浅石窗带与圆形楼冠，再切回夜景看青绿灯线、窗灯和入口。另对照九码头的挑檐与钟楼、纪念园的镂刻石板与铁锚、双亭的檐下和牌坊。[实拍资料](README.md#沿线地标实拍校形)
- 九码头的穿模复现场景在「万达 → 镇江阁」步行约 0.17 公里，从铺装边缘低头看登船引桥，再转身看通往游客中心的宽台阶。`python scripts/verify.py` 在 HTTP 入口逐段检查四处登船台阶和三处广场台阶的左、中、右踏面是否被路面或护坡遮住。
- `stop=peace` 看草坡与临江步道，`stop=bridge` 看桥墩和四级岸坡，`stop=wharf` 看港站和接浮趸的引桥。沿 `stop=ermalu` 往双亭走，转向沿江大道核对底商、石牌坊前的斑马线与广场。用 `stop=quyuan` 查看石柱、塑像和木桨灯。护岸横截面在 `src/city.js`，对应细节在 `src/peace-park.js`、`src/wujia-waterfront.js`、`src/old-city.js` 和 `src/quyuan-square.js`。
- `stop=yima` 和 `stop=college` 用于核对一马路入口和宜红茶室。`stop=ermalu&detail=street`、`stop=pavilions&detail=orange`、`stop=hotel&detail=entry` 可直接进入近看机位。点「回到江边」、按 Esc 或前进可回到原步行路线。老城构筑物和节点园路在 `src/old-city-park.js`，近看机位随站点定义在 `src/walk-layout.js`。江北主城的街灯与沿街路面在 `src/wujia-street.js`，近岸分段反射在 `src/river.js`。
- 查看 0–5.75 秒的首次登场确认游船船艏、层间灯线和倒影都入画；5.75–10.292 秒检查镇江阁短边山花、檐下斗拱和台基雕板；26.667–31.333 秒观察桥底混凝土和节段缝是否随相机移动。
- 镇江阁的「阁灯」可用 `index.html?view=pavilion` 直达。核对四层檐口、临江挑台到水面的倒影，再切黄昏查看粉墙、木栏和檐下望板。步行终点的近看入口为 `index.html?view=walk&stop=pavilion&detail=show`，用「回到江边」或 Esc 返回同一里程。阁体在 `src/pavilion.js`，观景台与广场在 `src/pavilion-terrace.js`，楼体投影和地面受光在 `src/pavilion-lighting.js`。运行 `python scripts/verify.py` 检查两个机位的桌面与手机取景。[照片与取景说明](README.md#镇江阁与临江观景台)
- 更新本集时按[系列创作规则](../video-series/AGENTS.md)维护总览卡片和[成片索引](../video-series/manifest.md)。
- 「长江夜航 → 两岸」在同一处江心转向，直达地址为 `index.html?view=banks` 和 `index.html?view=banks&bank=south`。在桌面和 390px 手机宽度切换两岸与黄昏，核对船、九码头和国际广场的倒影，以及南岸楼冠同山脊的遮挡。机位在 `src/tour.js`，楼体灯光在 `src/wujia-towers.js`、`src/wujia-glazing.js` 和 `src/dianjun.js`，反射滤波在 `src/river.js`。运行 `python scripts/verify.py` 检查两向取景和控件。
