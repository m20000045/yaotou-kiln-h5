# 《72道窑火》尧头窑 H5

一份可直接在手机浏览器查看的静态 H5，无需 Node.js、构建步骤或在线 CDN。

## 查看

- 电脑：在文件管理器中双击 `index.html`，或在集成浏览器里打开。
- 手机：将整个文件夹上传到支持 HTTPS 的静态网页托管空间，然后用手机浏览器或微信打开页面地址。分享图片需要 HTTPS 下的浏览器分享能力；不支持分享的浏览器仍可下载窑变图。
- 部署时请保持 `assets/` 和 `vendor/` 与 `index.html`、`styles.css`、`app.js` 的相对目录不变。

## 在线体验

- 网页：https://m20000045.github.io/yaotou-kiln-h5/
- 扫码：`yaotou-kiln-h5-qr.png`

![扫码打开《72道窑火》](yaotou-kiln-h5-qr.png)

Swiper 和 GSAP 已放在 `vendor/` 中。用户提供的尧头窑实拍图和文创贴图保存在本地，并已转换、压缩为 WebP；第三屏的工序参考照片来自 Wikimedia Commons，需联网加载，且均明确标注为非尧头窑现场照片。淘洗步骤暂保留本地工序示意，避免用不匹配的照片代替。示例 MP4 仅作体验参考，没有作为页面视频嵌入。

## 体验窑变

在第三屏可用 12 个按钮逐项浏览选土、淘洗、练泥、拉坯、修坯、刻饰、阴干、素烧、施釉、装窑、烧成和出窑，并查看每一步对应的图片与解说。点击照片上的来源标签可查看作品页与授权；以下网络照片是其他地区或时期的工艺参考，不代表尧头窑现场。

在数字窑变页输入 `YAO72`，或使用 `YAO72-A1` 至 `YAO72-A4` 查看绑定到不同文创产品的演示结果。每个体验码只对应一炉和一款窑灵；同一码每次都会得到相同的 Q 版原创插画。保存或分享的 PNG 只展示这一码生成的单款窑灵，并附上黑瓷实拍灵感参考。村口、老村、拉坯、窑洞、窑墙、黑瓷和院落等实拍图均可打开解说，并通过左右按钮继续浏览。

**窑灵为原创 Q 版概念插画，不代表实际器型、烧成效果或真实釉色。**

**当前兑换码是前端演示数据，不具备真实核销、一次性领取或防重复兑换能力。** 正式发放实体产品兑换码前，应接入服务端核验，并由服务端签发兑换结果。

## 素材与依据

- 页面使用的照片与文创贴图：`C:\Users\赵佳怡\Desktop\H5材料`
- 项目叙事与产品信息：同目录中的 `大纲.txt`
- 页面中的年龄段数据：同目录中的《尧头窑数据洞察报告》
- 本地依赖的授权信息见 `vendor/THIRD-PARTY-NOTICES.txt`。

### 第三屏网络参考图

页面直接从 Wikimedia Commons 加载下列图片；原图未另行编辑，页面仅按版式裁切显示。每张图上的来源标签链接到其 Commons 文件页，其中包含作者、许可全文及许可链接。

| 工序 | 图片 / 作者 | 许可与来源 |
| --- | --- | --- |
| 选土 | [Skourta 陶土矿坑](https://commons.wikimedia.org/wiki/File:Skourta_clay_pit_11.JPG) · Marcus Cyron | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| 淘洗 | 本地工序示意图；尚未找到准确且授权清晰的对应实拍照片 | 不适用 |
| 练泥 | [Kneten von Ton vor der Verarbeitung 01](https://commons.wikimedia.org/wiki/File:Kneten_von_Ton_vor_der_Verarbeitung_01.jpg) · Kritzolina | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 拉坯 | [Potter in the open air museum Glentleiten 03](https://commons.wikimedia.org/wiki/File:Potter_in_the_open_air_museum_Glentleiten_03.jpg) · Kritzolina | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 修坯 | [Potter in the open air museum Glentleiten 02](https://commons.wikimedia.org/wiki/File:Potter_in_the_open_air_museum_Glentleiten_02.jpg) · Kritzolina | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 刻饰 | [Pottery vessel with incised decoration](https://commons.wikimedia.org/wiki/File:Pottery_vessel_with_incised_decoration_-_1rst_millenium_BC_-_Sialk_-_Kashan,_Isfahan_Province_-_National_Museum_of_Iran_-_Inv._number_867_-_(4).jpg) · Darafsh | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| 阴干 | [Clay pot drying](https://commons.wikimedia.org/wiki/File:Clay_pot_drying.jpg) · Alainahasan | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 素烧 | [Raw clay vessels and flower pots are sequenced for baking](https://commons.wikimedia.org/wiki/File:Raw_clay_vessels_and_flower_pots_are_sequenced_for_baking.jpg) · Mayurimdas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 施釉 | [Woman glazing pots and NweNyein](https://commons.wikimedia.org/wiki/File:Woman_glazing_pots_and_NweNyein.JPG) · Wewunmaster | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 装窑 | [Pots assembled for firing in a kiln](https://commons.wikimedia.org/wiki/File:Pots_assembled_for_firing_in_a_kiln.jpg) · VKeem | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 烧成 | [Clay pot workshop - pit fired pottery](https://commons.wikimedia.org/wiki/File:Clay_pot_workshop_-_pit_fired_pottery_20220916120834.jpg) · Philtom12 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 出窑 | [Helen Mason taking pottery from her kiln](https://commons.wikimedia.org/wiki/File:Mrs._Helen_Mason_taking_some_pottery_from_her_kiln,_which_is_fired_using_diesel_oil._Mrs._Mason_and_four_friends_built_the_kiln_themselves_(possibly_in_Waitakere,_Auckland).jpg) · Archives New Zealand | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
