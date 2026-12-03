# 宜昌 · 长江夜航

## 夷陵大桥 5.82 公里

沿江大道的岸上、江面、航拍共用「夷陵大桥」站。岸上从北岸步道看北塔与中塔，江面从上游看青蓝中塔与橙红南塔，航拍沿南跨望向江北。从首页、岸上或万达步行线北桥头点「从桥面看拉索」，核对两列锚头、红色双横栏、两侧车道和北塔。切黄昏，再退出近景、切江面，把里程拖过 6.00 公里再折返。机位在 `src/bridge-layout.js` 和 `src/avenue-layout.js`。运行 `npm run build` 后用 `python scripts/verify.py` 验收双击、HTTP 和 390px 触屏入口。 [桥面直达](index.html?view=avenue&stop=yiling&detail=stays) · [江面直达](index.html?view=avenue&stop=yiling&from=river) · [对照实拍](README.md#桥塔桥墩与夜间照明)

同站「江上看岸」点「近看中墩」，看桥面直梯、塔肩灯列、入围护的斜梯和水线护圈。切黄昏看锈色钢平台，点「回到江面」或按 Esc 后核对原里程和两塔构图。手机竖屏在菜单展开时也应能看见围护和塔肩。中墩外观在 `src/bridge-pier.js`，塔身涂装与投光在 `src/bridge-finishes.js`。 [江面中墩直达](index.html?view=avenue&stop=yiling&from=river&detail=pier) · [照片与估算范围](README.md#桥塔桥墩与夜间照明)

在「从桥面看拉索」里切换「桥面锚头」和「塔端索口」，黄昏时核对成对底筒与铺装交线、法兰开孔、贴着塔壁的外壳和环箍两侧的纵肋。也可从「江上航拍」点「近看塔端索口」，点「回到航拍」恢复同一里程的机位。桌面和 390px 竖屏都要能看清两列接头。外壳在 `src/bridge-stay-joints.js`，塔面交点和索轴在 `src/bridge-pylons.js`。全站验收会在 HTTP 场景中检查 236 根索的两端、远近模型对齐和底筒穿过铺装。 [桥面锚头](index.html?view=avenue&stop=yiling&detail=deck-anchor) · [塔端索口](index.html?view=avenue&stop=yiling&from=aerial&detail=tower-sockets) · [实拍与估算范围](README.md#夷陵长江大桥结构修订)

在「塔端观察位置」中选中塔、北塔、南塔的索列对照，先找最低一对退入塔叉内侧的索口，再比较折边上方两排之间的空档。抬头可以看到上部更密的双列。三个机位共用焦距和相对塔叉的机位距离。全站验收从渲染出来的六面索扇沿索轴检查最低一对与塔叉内侧相交，其余各排贴合顺桥向塔面，同时核对各层的高差、主跨与边跨的桥面索距和最外层索的左右倾角。进入各塔后可返回同一里程的原观察面。层位和机位在 `src/bridge-layout.js`。 [中塔](index.html?view=avenue&stop=yiling&from=aerial&detail=middle-sockets) · [北塔](index.html?view=avenue&stop=yiling&from=aerial&detail=north-sockets) · [南塔](index.html?view=avenue&stop=yiling&from=aerial&detail=south-sockets) · [照片与立面图](README.md#中塔与两座边塔的索口)

桥段性能可用 `python scripts/benchmark-avenue.py --yiling --output qa/yiling-frames.json` 单独复测。沿用下节的设备、视口和帧时间预算，两种视口各开一个冷缓存 Chrome 会话。记录首次可操作，进入桥面总览、桥面锚头、塔端索口和中墩到第二帧的时间，以及三个塔位在选项变更后到第二帧的时间。各机位转头及江面 5.48→5.82→6.18→5.82 公里均记录 P95、P99、最长帧、超过 100 毫秒的帧数和新增资源请求。

将选项换为 `--yiling-walk --output qa/yiling-walk.json` 可按网页原速复测。冷启动后先在岸上按住前进，再从江面 5.48 公里持续按前进到 6.18 公里，按后退折返 5.82 公里。桌面用鼠标按住方向键，390px 触屏模拟用触点按住同一控件。

2026 年 12 月 3 日，三塔索列对照版在下节的 RTX 5070 设备上完成原速往返和里程拖动。桌面冷启动用时 8.66–10.08 秒，390×844 触屏模拟为 8.03–11.42 秒。切换中塔、北塔、南塔的选项至第二帧，桌面为 22–34 毫秒，触屏模拟为 23–32 毫秒。四次会话在就绪后共发起 0 个资源请求，新链接 0 个 WebGL 着色程序。手机真机尚未实测。下表取原速路线实测，单位为毫秒。

| 操作 | 桌面 P95 / P99 / 最长帧 | 触屏模拟 P95 / P99 / 最长帧 | 超过 100 毫秒的帧数（桌面 / 触屏） |
| --- | ---: | ---: | ---: |
| 岸上起步 | 25.2 / 28.4 / 28.4 | 18.2 / 19.3 / 19.3 | 0 / 0 |
| 沿桥面看时转头 | 25.7 / 31.5 / 33.2 | 17.8 / 18.4 / 18.9 | 0 / 0 |
| 桥面锚头转头 | 18.3 / 19.5 / 19.6 | 18.0 / 20.7 / 35.0 | 0 / 0 |
| 北塔索口特写转头 | 23.6 / 26.8 / 30.4 | 23.7 / 47.3 / 79.7 | 0 / 0 |
| 中塔索列转头 | 18.6 / 25.1 / 25.1 | 17.7 / 18.2 / 18.4 | 0 / 0 |
| 北塔索列转头 | 19.0 / 20.5 / 21.9 | 18.0 / 18.5 / 18.6 | 0 / 0 |
| 南塔索列转头 | 18.2 / 21.8 / 22.9 | 17.7 / 18.1 / 18.2 | 0 / 0 |
| 中墩转头 | 28.8 / 34.2 / 35.9 | 24.7 / 32.9 / 36.1 | 0 / 0 |
| 江面 5.48 → 5.82 公里 | 31.8 / 39.7 / 77.0 | 22.3 / 29.8 / 52.6 | 0 / 0 |
| 江面 5.82 → 6.18 公里 | 20.1 / 23.2 / 40.0 | 19.5 / 25.8 / 92.4 | 0 / 0 |
| 江面 6.18 → 5.82 公里 | 20.9 / 24.4 / 39.2 | 19.2 / 25.2 / 118.2 | 0 / 1 |

本轮原始记录在 `qa/yiling-three-towers/normal-pace.json` 和 `qa/yiling-three-towers/slider.json`。上一次索口细化的记录和桌面 5.82 → 6.18 公里时间线保存在 `qa/yiling-stay-joints/`。

三处索列近景的两种视口、两种走法均在帧时间预算内。触屏模拟原速从 6.18 公里折返时，在 5.849 公里记录到一帧 118.2 毫秒。当次无新增请求或着色程序。

首轮超出预算的操作分别用 Chrome 时间线单独复测。里程取独立时间线采样器观察到最慢间隔时的位置，各组帧时间依次为 P95 / P99 / 最长帧，单位为毫秒。

| 视口与操作 | 首测 | 复测 | 时间线采样位置 | 复测超过 100 毫秒 | 时间线 |
| --- | ---: | ---: | ---: | ---: | --- |
| 桌面 · 原速 · 岸上起步 | 25.2 / 28.4 / 28.4 | 17.9 / 20.5 / 20.5 | 5.823 公里 | 0 | [查看](qa/yiling-three-towers/desktop-walk-first_walk-trace.json.gz) |
| 桌面 · 原速 · 沿桥面看时转头 | 25.7 / 31.5 / 33.2 | 21.6 / 27.2 / 30.4 | 5.820 公里 | 0 | [查看](qa/yiling-three-towers/desktop-walk-deck_drag-trace.json.gz) |
| 桌面 · 原速 · 中墩转头 | 28.8 / 34.2 / 35.9 | 24.4 / 28.1 / 29.0 | 5.820 公里 | 0 | [查看](qa/yiling-three-towers/desktop-walk-pier_drag-trace.json.gz) |
| 桌面 · 原速 · 江面 5.48 → 5.82 公里 | 31.8 / 39.7 / 77.0 | 25.6 / 30.3 / 52.2 | 5.726 公里 | 0 | [查看](qa/yiling-three-towers/desktop-walk-approach-trace.json.gz) |
| 触屏模拟 · 原速 · 江面 6.18 → 5.82 公里 | 19.2 / 25.2 / 118.2 | 18.8 / 24.5 / 232.7 | 5.834 公里 | 3 | [查看](qa/yiling-three-towers/touch-walk-return-trace.json.gz) |
| 桌面 · 快拖 · 中墩转头 | 27.5 / 33.7 / 44.8 | 19.3 / 23.3 / 32.3 | 5.820 公里 | 0 | [查看](qa/yiling-three-towers/desktop-slider-pier_drag-trace.json.gz) |
| 桌面 · 快拖 · 江面 5.48 → 5.82 公里 | 36.7 / 43.4 / 77.3 | 26.7 / 31.2 / 32.6 | 5.701 公里 | 0 | [查看](qa/yiling-three-towers/desktop-slider-approach-trace.json.gz) |
| 桌面 · 快拖 · 江面 5.82 → 6.18 公里 | 31.0 / 56.1 / 58.1 | 23.0 / 25.6 / 42.0 | 5.892 公里 | 0 | [查看](qa/yiling-three-towers/desktop-slider-pass-trace.json.gz) |
| 桌面 · 快拖 · 江面 6.18 → 5.82 公里 | 30.3 / 37.5 / 41.9 | 20.4 / 24.8 / 28.2 | 5.928 公里 | 0 | [查看](qa/yiling-three-towers/desktop-slider-return-trace.json.gz) |

触屏原速折返的复测在约 5.834–5.835 公里出现三次长帧，最长动画回调占用 224.0 毫秒。桌面接近桥段时，原速和快拖复测的 P95 分别为 25.6 和 26.7 毫秒，均略高于 25 毫秒目标。

### 从灰模到夜航的展示短片

在本站目录运行 `python scripts/render-bridge-showcase.py --preview` 可看十二帧试镜，去掉 `--preview` 输出 [13 秒横屏样片](qa/bridge-showcase/夷陵长江大桥-从灰模到夜航.mp4)。重拍依赖已安装的 npm 依赖、Chrome、Python Playwright、NumPy、SciPy、Pillow 和 FFmpeg。

摄影和材质在 `scripts/bridge-showcase.js`。镜头从 5.82 公里江面机位开始，两遍渲染共用相机、船位和时间。前 3.7 秒按高度显出桥墩、主梁和塔柱，再展开索面并显出游船。3.70 到 4.27 秒从左向右擦出夜景，之后摄影机与船交会，最后回看两座亮灯的桥塔。船机声、江水声和方位变化由导出脚本合成。结构显现顺序用于拆解模型。节奏参考 [Untitled 的哈尔滨高铁站短片](https://www.douyin.com/video/7714628223544384755)。

运行 `python scripts/render-bridge-showcase.py --waterfront` 输出 [23 秒沿江建筑篇](qa/waterfront-showcase/宜昌沿江夜航-江岸建筑篇.mp4)。加 `--preview` 可导出十六帧试镜。五个镜头在 `scripts/waterfront-showcase.js`。先看夷陵长江大桥与北岸楼群，再到镇江阁和建行大厦，看同一机位的灰模切换到夜景。8 秒切近看飞檐，11.6 秒转到九码头的候船厅与三栋蓝冠住宅，16.4 秒从万达写字楼拉开，在宜昌国际广场和远桥同框处收尾。取景对照[江上航拍夜景资料](README.md#江上航拍夜景)。

运行 `python scripts/render-bridge-showcase.py --flight` 输出 [33 秒连续航拍《宜昌 · 一江灯起》](qa/river-flight/宜昌一江灯起-从夷陵大桥飞越江岸.mp4)。加 `--preview` 可看二十四帧试镜。镜头在约 11 米高的江面从夷陵大桥中塔与北塔之间穿过，顺江飞向九码头、万达和国际广场。3.55 至 20.77 秒，十五栋楼和游客中心按各自的地图轮廓依次搭起，逐段使用原模型的阳台、窗框和幕墙。最高的主塔封顶后留出一拍，21.65 至 22.20 秒沿岸一起亮灯，水面按同一机位重算倒影。随后升高回望大桥和整段江岸。航线与分层渲染在 `scripts/river-flight.js`，装配、落位声与开灯共用 `scripts/river-flight-cues.json`。装配顺序和灯光时序是本片的演示编排。

## 天然塔、宜万铁路桥和伍家岗桥

在「沿江大道全线」选择天然塔，点「近看西门」核对券顶、石额、两片门扇和石阶的前后关系。铁路桥选「江上航拍」，用两处拱顶、粉色中墩的水线和远处伍家岗桥北塔对照周星亮原图。伍家岗桥可在「岸上步行」点「从桥面看塔冠」观察六车道和南塔花格，再切江上航拍比较两座索塔。在约 390px 宽的视口内实际点进并返回两个近景，切换夜景、黄昏并拖动里程。 [天然塔近景](index.html?view=avenue&stop=tower&detail=portal) · [铁路桥航拍](index.html?view=avenue&stop=rail&from=aerial) · [伍家岗桥面](index.html?view=avenue&stop=wujia&detail=deck) · [实拍资料与取景依据](README.md#三处沿江地标)

天然塔的基础轮廓、铺地和两张小纹理随入口装入。在大道里程距离天然塔 1400 米处开始下载和解码照片，超过 1900 米会取消尚未完成的请求。已上传的两张图最多保留一组，离开范围 30 秒后换回小纹理。读取失败时可继续走动，停在附近会在 4 秒后重试。HTTP 入口读取两个本地 WebP，双击入口用普通脚本载入同一对图片。原照取自 README 中 Fxqf 的作品，依次传入 `python scripts/bake-pagoda.py "Tianran Pagoda 6.jpg" "Tianran Pagoda 7.jpg"` 即可重做砖纹、券门图集和缩略图。`npm run build` 同时生成主程序和双击入口的近景脚本。

沿线性能基准使用 Windows、Core Ultra 7 265K、GeForce RTX 5070 和 Chrome 的 D3D11 后端。桌面为 1280×720、DPR 1，触屏模拟为 390×844、DPR 2。执行 `python scripts/benchmark-avenue.py --landmarks --output qa/landmark-frames.json`。两种视口分别启动新浏览器并禁用 HTTP 缓存，从宜港吊机冷启动，在 8.167 公里按住前进跨过预取范围，到天然塔、铁路桥与伍家岗桥后折返。帧间隔用连续两次动画回调实际开始的时间计算。目标为冷启动 12 秒以内，近图触发至首个就绪帧 250 毫秒以内，各段 P95 ≤ 25 毫秒、P99 ≤ 50 毫秒、最长帧 ≤ 100 毫秒。记录每段超过 100 毫秒的帧数和折返时重新请求的图片数，真机另列。

2026 年 12 月 2 日的两轮冷启动实测如下。帧时间取两轮中较慢的一轮，单位为毫秒。桌面跨站中有一次长帧超过目标。

| 视口与阶段 | P95 | P99 | 最长帧 | 两轮合计超过 100 毫秒 |
| --- | ---: | ---: | ---: | ---: |
| 桌面起步 | 18.0 | 18.2 | 39.6 | 0 |
| 桌面跨站 | 24.5 | 60.0 | 155.4 | 1 |
| 桌面折返 | 18.0 | 18.3 | 18.3 | 0 |
| 触屏模拟起步 | 18.0 | 18.5 | 39.1 | 0 |
| 触屏模拟跨站 | 17.5 | 18.1 | 18.4 | 0 |
| 触屏模拟折返 | 18.0 | 18.2 | 18.2 | 0 |

桌面首次可操作为 8.23、8.55 秒，高清图为 49、48 毫秒。触屏模拟为 7.91、9.06 秒和 66、49 毫秒。两轮全部折返均复用了已加载的图片，路线运行期间新增的 WebGL 着色程序均为零。针对 155.4 毫秒长帧又按原路线复测一次，桌面跨站最长 18.6 毫秒，触屏模拟跨站最长 18.3 毫秒，全程未出现超过 100 毫秒的帧。脚本会为后续长帧记录里程、观察方向和缓冲区上传量。本次没有手机真机数据。

## 站点运行与其他机位

- 下游航拍从 `stop=bailin&from=aerial` 看桥前滩口和桥后弯道，断面取自 `src/bailin-banks.json`。改动水线后执行 `python scripts/bake-avenue.py` 和 `npm run build`，以便岸坡及地形开口同步。到 22.25 公里和终点分别核对公路大桥两塔的左右次序、主缆金色点灯和水中倒影，再用 390 像素宽的竖屏查看。照片出处及卫星影像日期见 [江上航拍夜景](README.md#江上航拍夜景)。

- 全线航拍在 `index.html?view=avenue&from=aerial` 点「播放航线」，到夷陵桥可直接用 `stop=yiling`。用 `stop=xiling` 检查镇江阁、建行和至喜桥的前后关系，用 `stop=wujia` 检查近岸与对岸两座塔冠及主缆点灯。全线和万达至中南路都支持从当前里程播放、暂停、手动接手和终点重播。相机在 `src/avenue-layout.js`，播放时长按镜头移动和转角在 `src/avenue-flight.js` 计算。执行 `npm run build` 和 `python scripts/verify.py` 核对桌面、手机、双击及 HTTP 入口。 [实拍依据与估算范围](README.md#江上航拍夜景)

- 九码头 6680 米和万达 6900 米共用一段连续的江上机位。用 `index.html?view=avenue&stop=wharf&from=aerial` 看三栋住宅的蓝色楼冠、金色阳台和泊船冷暖倒影，再打开 `index.html?view=avenue&section=wanda-zhongnan&stop=wanda&from=aerial` 核对三座写字楼、酒店窗间柱、国际广场和前景客轮。`python scripts/bake-wharf-lights.py` 重建两种实拍灯色，已有原图时可加 `--photos 万达正面.jpg 九码头斜拍.jpg`。运行 `npm run build` 后，`python scripts/verify.py` 在桌面和手机上检查地标顺序、实际渲染灯色和机位衔接。 [照片来源和拍摄时间](README.md#江上航拍夜景)

- 上游两站用 `index.html?view=avenue&stop=gezhouba&from=aerial` 和 `stop=zhixi&from=aerial` 验收。葛洲坝从库面朝下游看两组浅色闸首、蓝白横灯与暖岸倒影，在 0.14～0.16 公里间拖动核对过渡。至喜桥从北岸回看两座红塔、西坝街灯与回环匝道。桌面和 390px 触屏都要能切黄昏、返回夜景并拖动里程。`python scripts/verify.py` 检查两处实景取景、灯色和机位连续性。库岸、双向桥头和西坝道路线取自 `scripts/bake-avenue.py`，局部照明在 `src/upper-avenue-lights.js`。 [实拍、施工时点与近似范围](README.md#江上航拍夜景)

- 全线窗灯的街区权重在 `src/avenue-radiance.json`，用 `python scripts/bake-night-radiance.py` 从 2024 年 VIIRS 月度影像重建。窗孔与原楼面图集用同一条 `bake-facades.py` 命令生成。铁路桥后的立面灯在 `src/rail-skyline.js`。验收时在 13.70 公里、柏临河口和 18.30 公里看后排楼群，在灯塔广场看林坡暗部，再切铁路桥航拍核对拱后冷白竖灯、淡粉楼层灯和琥珀色灯带。 [来源和拍摄时间](README.md#江上航拍夜景)

- 三处沿江地标从 `index.html?view=avenue&stop=crane` 开始验收。看江豚、陪伴兔和入槽的水幕，切黄昏查看梁上旧字。点「天然塔」核对从台基到塔刹的完整轮廓，再到「灯塔广场」比较岸上的中央踏步和航拍中的上游库房、白塔、下游传送架。三处模型分别在 `src/yigang-crane.js`、`src/tianran-pagoda.js`、`src/lighthouse-square.js`。更新后运行 `npm run check`、`npm run build` 和 `python scripts/verify.py`，后者覆盖双击、HTTP、390px 触屏、三处航拍取景与灯塔中央踏步遮挡。[实拍、日期与近似范围](README.md#三处沿江地标)

- 「沿江大道 → 江上航拍」用 `index.html?view=avenue&stop=wharf&from=aerial` 看九码头、万达和宜昌国际广场，`stop=xiling&from=aerial` 看镇江阁和老城江湾。切江面平视或岸上步行时保持当前里程，区段入口「万达 → 中南路」和「回到大道全线」沿用航拍视角。验收桌面和 390px 触屏的天际线、暖色车道、树带与水面倒影，再切黄昏、拖里程并往返夜游。`python scripts/verify.py` 覆盖这些操作。机位在 `src/avenue-layout.js`，后排街区数据在 `src/avenue-context.json`，由 `python scripts/bake-avenue.py` 从缓存的公开地图数据生成。[航拍依据](README.md#江上航拍夜景)
- 全线用江面与航拍顺序核对 2.40、2.47、7.38、7.53、9.53、9.72 公里处的城景和岸线，再看柏临河口及灯塔广场。相邻机位应持续看见同一组岸线和街区，老城接合处两侧的路面光斑与暗部都应可见。`stop=zhixi&from=aerial` 核对红塔和北岸回环匝道，`stop=rail&from=aerial` 核对双拱、梁灯和倒影。更新沿江地形与街区时，先运行 `python scripts/bake-avenue.py`，再运行 `python scripts/bake-avenue-cover.py` 和 `npm run build`。街区采样另需 rasterio 和 pyshp，地表脚本需 NumPy、Pillow 和 requests。

- 全线地标取景用 `index.html?view=avenue&stop=wujia&from=river` 对照暖白花冠索塔，点「公路大桥」对照红色门架。「铁路桥」应同时看见两个拱顶，天然塔的塔刹和石台基都应入画。万达至中南路段在「杨岔路」切江上，旧码头两端引桥要同时入画。`python scripts/verify.py` 会用桌面和手机宽度核对这些位置。[实景依据与近似范围](README.md#沿江大道全线)

- 万达往下游至中南路使用 `index.html?view=avenue&section=wanda-zhongnan`。加 `&stop=taiping` 或 `&stop=playground` 检查桥拱与江豚滑梯，加 `&stop=fujiang&from=river` 看福江铭座和廊桥水岸，加 `&stop=zhongnan&from=river` 看路口三栋商务楼、护坡和江面反射。按大道绝对里程 6900–9092 米定位，页面里程从万达起算。验收用 `python scripts/verify.py` 检查八站、两端、岸江切换、返回全线保留里程和 390px 触控。岸线模型在 `src/zhongnan-waterfront.js` 和 `src/zhongnan-playground.js`，首排高楼在 `src/avenue-frontages.js`，机位在 `src/zhongnan-layout.js`。[实景依据](README.md#万达到中南路)
- 切站性能回归覆盖江豚乐园岸上点「杨岔路」、切到江上再拖动。桌面鼠标和 390px 触控都要能转头，过程中 WebGL 新链接的程序数应为零。复测首次卡顿时，在新开的浏览器会话直接进入 `index.html?view=avenue&section=wanda-zhongnan&stop=playground`，比较第一次切站和返回后再切的耗时。动画水纹逐帧更新，交互中可复用上一张岸线反射，拍照及成片逐帧重绘倒影。
- 运行 `python scripts/benchmark-avenue.py` 逐站检查全线 13 站与万达—中南路 8 个机位，测试岸上、江上连续往返拖动和跨站折返。加 `--mobile` 测 390px 触屏，加 `--output 路径` 单独保存每轮帧间隔、点击到第二帧的时间、新上传的模型数据和新链接的着色程序数。同一台设备先后运行两种测试。`scripts/verify.py` 同时检查加载进度、资源失败重试、图形设备恢复，以及西陵一路和杨岔路切站时的着色程序数。

- 双击本目录的 `index.html` 即可打开。也可以从 Sites 工作区运行 `python -m http.server 8080 --bind 127.0.0.1`，再访问 `http://127.0.0.1:8080/yichang-river-night/index.html`。两种入口共用 `assets/night.js`，无需外部请求即可进入主场景。
- 改动 JS 后运行 `npm ci`、`npm run check` 和 `npm run build`。主要入口是 `src/main.js`，路线上四个站点和成片机位在 `src/tour.js`。在网页中切镇江阁、滨江步道、长江夜航和夷陵长江大桥，再点「江边走」「船上看」「航拍」。拖动画面转头。在步行模式，按 W/S 或触屏方向键移动。
- 从本站目录运行 `python scripts/verify.py`，使用 Chrome 和 Python Playwright 实测 `file://`、HTTP 和 390px 手机宽度。本开放场景使用 WebGL 2。加入 `--film` 可同时核验总览和本站的成片播放。
- 首页从夷陵大桥南跨斜望江北，中塔和北塔须同时入画。机位在 `src/tour.js` 的 `homeBridgeView`，江北楼面光源在 `src/skyline-lights.js`。用桌面和 390px 手机核对两座塔尖露出菜单、中塔左侧金黄与钴蓝竖灯之间留有暗窗。对照原图检查夜空与无倒影江面的近黑灰度、桥塔高光和塔脚倒影，再往返「黄昏」，看窗灯与岸灯相对天光的变化。首页右上「机位直达」在窄屏默认收起，可选「点军南岸」回看磨基山。取景依据和近似范围见 [README](README.md)。
- 进景后默认隐藏控件。移动鼠标、按 Tab 或触屏点画面唤醒，空闲约 3 秒淡出。唤醒后的页顶可直接切四条路线，底部可打开六个机位。验收时往返夜游与全线，核对夜游原机位和全线原里程及岸上、江上视角。在区间内点「回到大道全线」，从区间当前的里程和视角继续。`python scripts/verify.py` 覆盖这些切换、首页取景、暗部、沉浸与唤醒。
- 「沿江大道全线」用 `index.html?view=avenue` 直达，`stop=crane`、`stop=tower`、`stop=lighthouse` 可直达三处地标。附加 `&from=river` 从江上看岸。「两岸」中的全线入口首次会打开江上视角。验收时核对 13 站、任意里程与两端、同一里程切换岸上与江面、手机前进键、黄昏和返回后切换万达步行。地理数据已随站点打包，需要重新取样时运行 `python scripts/bake-avenue.py`（Python、requests、Shapely 2.1、Pillow），再运行 `npm run build`。首次取样需访问 OpenStreetMap 及 Terrarium 高程，缓存放在 `qa/`。
- 运行 `python ../tools/render_ep78_yichang_night.py --preview` 抽取各镜的首、中、尾帧，去掉 `--preview` 重建 1080p、24 fps 成片。依赖 Chrome、Python 的 `playwright`、`edge-tts`、`numpy`、`scipy` 和 FFmpeg。全片由网页逐帧录制，配音用云希 `+10%`。验收时检查镇江阁四层檐口、船尾 V 形水纹随船移动、三塔同框以及桥下过渡。
- 场景以镇江阁为坐标原点，沿江方向为 X，水位为 Y=0。`src/map.json` 保留岸线和楼体轮廓，来源见 [场景资料](README.md)；`scripts/bake-map.py` 可从相邻宜昌词云站的数据重新生成。
- 镇江阁沿江楼座和建筑编号在 `src/riverfront-layout.js`，体量与幕墙在 `src/riverfront-towers.js`，窗内材质与黄昏亮度在 `src/facade-materials.js`。屋前街巷的坐标在 `src/riverfront-streets.js`。背景楼体沿用 `src/architecture.js` 的材质图集。更新该图集时运行 `python scripts/bake-facades.py scripts/material-source/riverfront-facade-v2.png`，再运行 `npm run build`。树冠在 `src/vegetation.js`，河面镜像、波纹和尾流在 `src/river.js`。
- 在「镇江阁」停在江面机位核对岸边前后排，再点「航拍」看建行弧顶、美岸长堤裙房和圣雅各堂后方的楼群。切到「黄昏」核对窗墙和石材色差，从步道或楼阁侧面核对阳台进深。成片可用 7.9 秒、13 秒和 23.25 秒对照立面、步道树冠与桥灯倒影。
- 磨基山和远山使用 `src/terrain.json`，在项目目录执行 `python scripts/bake-terrain.py` 可重新采样公开高程。护坡贴图用 `python scripts/bake-revetment.py` 从项目原图重建。此后运行 `npm run build`。先核对「滨江步道」中的台阶和休憩亭，再切「长江夜航」核对坡形。从路线 84% 拖到 93% 检查桥下连续通过。
- 在「长江夜航」站点选「磨基山」，也可打开 `index.html?view=moji`。依次切换左上角「青金」「冰蓝」「金红」，核对沿坡的树冠光、弱光过渡与倒影同时变色。林冠与灯点共用 `src/moji-lighting.js` 的布光，观景台和塔在 `src/dianjun.js`。点「黄昏」核对照明衰减，再选一套配色回到夜景。
- 夷陵长江大桥的跨度、桥面标高函数和索位在 `src/bridge-layout.js`，塔柱和索锚在 `src/bridge-pylons.js`，主梁、桥面及辅助墩在 `src/bridge-structure.js`。桥灯和混凝土表面分别在 `src/bridge-lighting.js` 和 `src/bridge-finishes.js`。在「夷陵大桥」站点用「桥墩」看中墩围护、检修平台和水线反光，切换黄昏核对材质，再用「航拍」看塔身开口和成对锚索。从导览 84% 拖到 93% 核对薄翼、箱底与墩身连接。设计图、成桥检测和实拍见 [README.md](README.md#夷陵长江大桥结构修订)。
- 在「夷陵大桥」点「南岸」或打开 `index.html?view=south`。用桌面和 390px 手机窄屏核对三座桥塔、山后国华锦都的六座楼和桥下倒影。地点说明在画面上方，给水面留出位置。机位在 `src/tour.js`，楼座和道路取自 `src/map.json` 与 `src/dianjun-layout.js`，材质和照明在 `src/dianjun.js`。
- 在「夷陵大桥」点「北岸」或打开 `index.html?view=north`。核对九码头、万达与皇冠假日酒店、宜昌国际广场三座塔楼和水面倒影。塔楼幕墙、楼冠和阳台在 `src/wujia-towers.js`，玻璃材质和窗灯在 `src/wujia-glazing.js`，地形和相邻楼体对反光的遮挡在 `src/wujia-horizon.js`。切换「黄昏」核对玻璃亮度变化与窗灯衰减。商场在 `src/wujia-buildings.js`，台地、游客中心与灯光在 `src/wujia-waterfront.js`。手机窄屏也要能在「北岸」「南岸」之间切换。
- `index.html?view=walk&stop=wanda&detail=front` 查看万达临江 1 号门。核对门前石阶、玻璃门厅和屋顶中英文招牌，再点「回到江边」恢复原步行点。用 `index.html?view=avenue&section=wanda-zhongnan&stop=wanda&from=river` 核对三个塔楼、橙红裙楼和皇冠假日酒店同框。万达临江裙楼及前场在 `src/wujia-wanda.js`，实拍时相和来源见 [江北主城](README.md#江北主城)。
- 在首页或「北岸」点「从万达步行」，也可直接打开 `index.html?view=walk`。拖里程查看任意路段，按 W/S 或点前进和后退键走动，拖画面转头。依次查看万达、九码头、和平公园、北桥头、纪念园、胜利四路、一马路、二马路、双亭广场、学院街、屈原广场和镇江阁。把里程从 1.04 公里拖过 1.08 公里检查桥下弯道。路线和机位在 `src/walk-layout.js`、`src/tour.js`，步道和景观在 `src/walking-shore.js`，首排楼体在 `src/walk-buildings.js`。`python scripts/verify.py` 覆盖此入口的桌面和触屏交互。
- 步行地标可用 `index.html?view=walk&stop=hotel`、`stop=wharf`、`stop=memorial`、`stop=pavilions` 直达。国酒在 `src/international-hotel.js`，切黄昏从正面核对折面、浅石窗带与圆形楼冠，再切回夜景看青绿灯线、窗灯和入口。另对照九码头的挑檐与钟楼、纪念园的镂刻石板与铁锚、双亭的檐下和牌坊。[实拍资料](README.md#沿线地标实拍校形)
- 九码头的穿模复现场景在「万达 → 镇江阁」步行约 0.17 公里，从铺装边缘低头看登船引桥，再转身看通往游客中心的宽台阶。`python scripts/verify.py` 在 HTTP 入口逐段检查四处登船台阶和三处广场台阶的左、中、右踏面是否被路面或护坡遮住。
- `stop=peace` 看草坡与临江步道，`stop=bridge` 看桥墩和四级岸坡，`stop=wharf` 看港站和接浮趸的引桥。沿 `stop=ermalu` 往双亭走，转向沿江大道核对底商、石牌坊前的斑马线与广场。用 `stop=quyuan` 查看石柱、塑像和木桨灯。护岸横截面在 `src/city.js`，对应细节在 `src/peace-park.js`、`src/wujia-waterfront.js`、`src/old-city.js` 和 `src/quyuan-square.js`。
- `stop=yima` 和 `stop=college` 用于核对一马路入口和宜红茶室。`stop=ermalu&detail=street`、`stop=pavilions&detail=orange`、`stop=hotel&detail=entry` 可直接进入近看机位。点「回到江边」、按 Esc 或前进可回到原步行路线。老城构筑物和节点园路在 `src/old-city-park.js`，近看机位随站点定义在 `src/walk-layout.js`。江北主城的街灯与沿街路面在 `src/wujia-street.js`，近岸分段反射在 `src/river.js`。
- 查看 0–5.75 秒的首次登场确认游船船艏、层间灯线和倒影都入画；5.75–10.292 秒检查镇江阁短边山花、檐下斗拱和台基雕板；26.667–31.333 秒观察桥底混凝土和节段缝是否随相机移动。
- 镇江阁的「阁灯」可用 `index.html?view=pavilion` 直达。核对四层檐口、临江挑台到水面的倒影，再切黄昏查看粉墙、木栏和檐下望板。步行终点的近看入口为 `index.html?view=walk&stop=pavilion&detail=show`，用「回到江边」或 Esc 返回同一里程。阁体在 `src/pavilion.js`，观景台与广场在 `src/pavilion-terrace.js`，楼体投影和地面受光在 `src/pavilion-lighting.js`。运行 `python scripts/verify.py` 检查两个机位的桌面与手机取景。[照片与取景说明](README.md#镇江阁与临江观景台)
- 更新本集时按[系列创作规则](../video-series/AGENTS.md)维护总览卡片和[成片索引](../video-series/manifest.md)。
- 「长江夜航 → 两岸」在同一处江心转向，直达地址为 `index.html?view=banks` 和 `index.html?view=banks&bank=south`。在桌面和 390px 手机宽度切换两岸与黄昏，核对船、九码头和国际广场的倒影，以及南岸楼冠同山脊的遮挡。机位在 `src/tour.js`，楼体灯光在 `src/wujia-towers.js`、`src/wujia-glazing.js` 和 `src/dianjun.js`，反射滤波在 `src/river.js`。运行 `python scripts/verify.py` 检查两向取景和控件。
