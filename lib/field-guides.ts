// A short route for readers of existing guides. The source slug remains the campaign.
export const winterBulk = "https://gc-anzen.com/articles/genba-boukan-yusetsuzai-matomegai";
export const winterShop = "https://www.gc-select.com/pages/防寒対策2026-2027";
export const deicerShop = "https://www.gc-select.com/collections/bokan2026-slip";

type Topic = {
  title: string;
  action: string;
  storeLabel?: string;
  destination: string;
  shop?: [string, string];
  related: [string, string][];
  articles: string[];
};

const heatShop: [string, string] = ["暑さ対策用品", "https://www.gc-select.com/collections/安全機材用品-熱中症対策"];
const stockShop: [string, string] = ["防災用品", "https://www.gc-select.com/collections/安全機材用品-災害対策"];
const coneShop: [string, string] = ["コーン用品", "https://www.gc-select.com/collections/安全機材用品-コーン用品"];
const heater: [string, string] = ["暖房・防寒用品", winterShop];
const tools = "https://gc-anzen.com/products/kogu-kanamono";
const groups: Topic[] = [
  {
    title: "単管バリケードの手配", action: "貸出品とパイプの長さを見る",
    destination: "https://gc-anzen.com/products/barricade/tankan-barricade#stand",
    related: [["work-zone-demarcation","作業区画の設置"],["temporary-guardrail-rental","仮設ガードレールの違い"]],
    articles: ["tankan-barricade-rental-count"],
  },
  {
    title: "窓の文字と目隠し", action: "ガラス面の施工例と費用を見る",
    destination: "https://gc-sign.com/guide/window-sign#what",
    related: [["shop-entrance-change-sign","入口変更の案内"],["cutting-sheet-squeegee-felt","施工用スキージーの選び方"]],
    articles: ["window-sign-inside-outside"],
  },
  {
    title: "仮設通路の養生", action: "歩行者用の貸出仕様を見る",
    destination: "https://gc-anzen.com/products/kankyo-seibi/b-yama-rubber-mat",
    related: [["tankan-barricade-rental-count","区画のスタンド台数"],["outdoor-stair-anti-slip-tape","階段の滑り止め"]],
    articles: ["b-yama-rubber-mat-rental"],
  },
  {
    title: "作業台のマグネット収納", action: "コバンザメの品ぞろえを見る",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=コバンザメ",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["punching-panel-tool-hooks","有孔ボードのフック"],["magnetic-parts-tray-selection","ネジ用のマグネットトレー"]],
    articles: ["magnetic-tool-hooks-kobanzame"],
  },
  {
    title: "シート用のヘラ・保護材", action: "施工用品の品ぞろえを見る",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=スキージー",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["window-sign-inside-outside","店舗の窓サイン"],["shop-entrance-change-sign","入口変更のお知らせ"]],
    articles: ["cutting-sheet-squeegee-felt"],
  },
  {
    title: "トラロープの太さと長さ", action: "ロープと支柱をまとめて選ぶ",
    destination: "https://gc-anzen.com/products/kogu-kanamono/tora-rope#support",
    related: [["parking-lot-cone-placement","予約枠のコーン配置"],["work-zone-demarcation","作業区画の分け方"]],
    articles: ["tora-rope-parking-length"],
  },
  {
    title: "のぼりの採寸と設置", action: "店先での立て方と製作の流れを見る",
    destination: "https://gc-sign.com/guide/nobori-flag#order",
    related: [["store-sunshade-banner-length","日除け幕の長さ"],["temporary-parking-guidance-signs","駐車場の案内板"]],
    articles: ["nobori-pole-size"],
  },
  {
    title: "除草機と飛び石対策", action: "機材と取付条件を確認する",
    destination: "https://gc-anzen.com/products/kogu-kanamono/super-calmer-pro#decide",
    related: [["work-zone-demarcation","作業範囲の区切り方"],["sl-standing-sign-board-selection-guide","SL看板の寸法"]],
    articles: ["grass-cutting-parking-stones"],
  },
  {
    title: "結束バンドの寸法比較", action: "サインシティで耐候性タイプを探す",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=結束バンド%20耐候性",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["nobori-pole-size","のぼりの留め方"],["tora-rope-parking-length","区画用ロープの選び方"]],
    articles: ["outdoor-cable-tie-size"],
  },
  {
    title: "作業台の工具フック", action: "パネル用の工具フックを探す",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=パンチングパネル%20フック",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["workbench-tool-organization","工具の置き場所"],["socket-holder-rail","ソケットホルダー"]],
    articles: ["punching-panel-tool-hooks"],
  },
  {
    title: "コーンベースの内径と重さ", action: "2kgと4kgの仕様を見る",
    destination: "https://gc-anzen.com/products/color-cone/cone-base#specs",
    related: [["parking-lot-cone-placement", "駐車場の配置"], ["color-cone-selection", "コーンの種類"]],
    articles: ["cone-weight-inner-diameter"],
  },
  {
    title: "フレコンスタンドの選び方", action: "フレコンの保持枠を比較する",
    destination: "https://gc-anzen.com/products/kogu-kanamono/flecon-stand#specs",
    related: [["large-bag-for-construction-waste", "廃材に合う袋"], ["flexible-container-bag-selection", "フレコンの種類"]],
    articles: ["flecon-stand-selection"],
  },
  {
    title: "店頭幕の丈と棒袋の採寸", action: "店先の寸法で配置を試す",
    destination: "https://gc-sign.com/guide/storefront-banner#tool",
    related: [["poster-stand-a1-b1-depth", "店頭のA型看板"], ["tape-measure-width-selection", "採寸に使う道具"]],
    articles: ["store-sunshade-banner-length"],
  },
  {
    title: "給脂口の形とねじ規格", action: "A型の形状と入数を見る",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/209665.html",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["grease-gun-pump-guide", "グリスガンの選び方"], ["workbench-tool-organization", "工具の整理"]],
    articles: ["grease-nipple-thread-size"],
  },
  {
    title: "コンベックスの幅と長さ", action: "コンベックスの規格を比べる",
    destination: "https://www.gc-select.com/search?q=コンベックス",
    storeLabel: "グリーンクロスセレクト",
    related: [["long-distance-measuring-tools-selection", "長距離の測定"], ["poster-stand-a1-b1-depth", "看板の設置寸法"]],
    articles: ["tape-measure-width-selection"],
  },
  {
    title: "平台車のキャスターと荷台", action: "平台車の一覧を見る",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=平台車",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["side-handle-cart-guide", "横に持ち手のある台車"], ["cart-handle-hand-pinch-prevention-guide", "台車での手挟み対策"]],
    articles: ["flat-dolly-caster-selection"],
  },
  {
    title: "スタッフベストと差込式腕章", action: "差込式ベストの仕様を見る",
    destination: "https://gc-anzen.com/products/safety-gear/anzen-vest#vest-list",
    related: [["event-queue-guidance-equipment", "最後尾の案内"], ["reception-sign-stand", "受付の案内板"]],
    articles: ["event-staff-vest-insert"],
  },
  {
    title: "バリアリールの取り付け方", action: "シートの表示と寸法を比べる",
    destination: "https://gc-anzen.com/solutions/factory/barrier-reel#compare",
    related: [["safety-walkway-setup", "安全通路の幅"], ["work-zone-demarcation", "作業区画の設置"]],
    articles: ["barrier-reel-magnet-mount"],
  },
  {
    title: "A1・B1看板の設置寸法", action: "看板の配置図を見る",
    destination: "https://gc-sign.com/guide/poster-stand-size#tool",
    related: [["reception-sign-stand", "A3とA4の案内板"], ["event-queue-guidance-equipment", "列の案内表示"]],
    articles: ["poster-stand-a1-b1-depth"],
  },
  {
    title: "ネジ用のマグネットトレー", action: "マグネットトレーを探す",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=マグネットトレー",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["workbench-tool-organization", "作業台の工具整理"], ["parts-case-selection", "部品の保管ケース"]],
    articles: ["magnetic-parts-tray-selection"],
  },
  {
    title: "プラチェーンの連結部品", action: "チェーンジョイントを探す",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=チェーンジョイント",
    storeLabel: "看板のサインシティ Yahoo!店",
    related: [["color-cone-selection", "コーンの選び方"], ["plastic-chain-vs-cone-bar", "バーとの違い"]],
    articles: ["plastic-chain-joint-size"],
  },
  {
    title: "トラックの荷台昇降設備", action: "1段と2段の寸法を比べる",
    destination: "https://gc-anzen.com/products/kogu-kanamono/aluminum-truck-step#specs",
    related: [["ladder-stepladder-difference", "脚立・踏み台・はしごの違い"], ["truck-bed-rain-protection-storage-sheet-guide", "荷台の雨対策とシート選び"], ["ratchet-belt-end-fittings", "荷締めベルトの端の形と長さ"]],
    articles: ["truck-bed-step-selection"],
  },
  {
    title: "現場の泥落とし用品", action: "本体と連結プレートの貸出情報を見る",
    destination: "https://gc-anzen.com/products/kankyo-seibi/mud-step-os6036",
    related: [["company-car-interior-cleaning-routine-guide", "社用車・作業車の車内清掃"], ["truck-bed-step-selection", "荷台はしごとトラックステップ"], ["100v-commercial-pressure-washer-selection", "100V高圧洗浄機の選び方"]],
    articles: ["mud-removal-step-rental"],
  },
  {
    title: "工場見学の案内看板", action: "工程説明パネルの見本を作る",
    destination: "https://gc-sign.com/guide/factory-tour-sign#tool",
    related: [["factory-visitor-shoe-covers", "工場見学の靴カバーと必要数計算"], ["event-queue-guidance-equipment", "イベント待機列の作り方"], ["factory-floor-line-tape", "工場の床のラインテープ"]],
    articles: ["factory-tour-signage"],
  },
  {
    title: "見学者用の靴カバー", action: "Yahoo!店で入数と価格を見る",
    storeLabel: "看板のサインシティ Yahoo!店",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=シューズカバー",
    related: [["factory-tour-signage", "工場見学の順路と看板の文例"], ["food-factory-boots-drying-management", "食品工場の長靴乾燥と必要足数"], ["event-queue-guidance-equipment", "イベント待機列の作り方"]],
    articles: ["factory-visitor-shoe-covers"],
  },
  {
    title: "荷締めベルトの種類", action: "Yahoo!店で品番を確認する",
    storeLabel: "看板のサインシティ Yahoo!店",
    destination: "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=ベルト荷締機",
    related: [["truck-bed-rain-protection-storage-sheet-guide", "荷台の雨対策とシート選び"], ["truck-bed-step-selection", "荷台はしごとトラックステップ"], ["truck-wheel-chock", "輪止めの選び方"]],
    articles: ["ratchet-belt-end-fittings"],
  },
  {
    title: "工事写真用の黒板・測量用品",
    action: "記入欄と板面を比べる",
    destination: "https://gc-anzen.com/products/kokuban/hand-board#list",
    related: [["one-person-leveling-rotary-laser-guide","一人でレベル出しする手順"],["ky-board-size","KYボードのサイズと記入例"],["construction-site-safety-checklist","朝礼前からの安全点検項目"]],
    articles: ["construction-photo-board-solo"],
  },
  {
    title: "倉庫の棚ラベルと案内表示",
    action: "棚番表示の印刷例を見る",
    destination: "https://gc-sign.com/guide/shelf-labels#examples",
    related: [["steel-shelf-erabikata","スチール棚の寸法と耐荷重"],["factory-indoor-safety-mirror","工場の屋内安全ミラー"],["hand-lift-precautions","ハンドリフトの注意点"]],
    articles: ["warehouse-shelf-numbering"],
  },
  {
    title: "交差点の安全対策",
    action: "壁と天井のミラーを比較する",
    destination: "https://gc-anzen.com/solutions/factory/indoor-mirror#check",
    related: [["hand-lift-precautions","ハンドリフトの注意点"],["warehouse-shelf-numbering","倉庫の棚番とマグネット棚札"],["warehouse-safety-shoes","倉庫作業の安全靴の選び方"]],
    articles: ["factory-indoor-safety-mirror"],
  },
  {
    title: "階段と通路の転倒対策",
    action: "下地別にテープを選ぶ",
    destination: "https://gc-anzen.com/solutions/factory/anti-slip-tape#compare",
    related: [["warehouse-safety-shoes","倉庫作業の安全靴の選び方"],["factory-indoor-safety-mirror","工場の屋内安全ミラー"],["hand-lift-precautions","ハンドリフトの注意点"]],
    articles: ["outdoor-stair-anti-slip-tape"],
  },
  {
    title: "工事現場の危険予知活動",
    action: "作業別の記入例を見る",
    destination: "https://gc-anzen.com/articles/ky-katsudou-kinyurei#sec-2",
    related: [["construction-site-safety-checklist","朝礼前からの安全点検項目"],["construction-photo-board-solo","一人で撮る工事写真と小黒板"],["outdoor-stair-anti-slip-tape","階段の滑り止めテープ"]],
    articles: ["ky-board-size"],
  },
  {
    title: "作業台の工具と収納用品", action: "手工具の取扱品を見る",
    destination: "https://gc-anzen.com/products/kogu-kanamono#g1",
    related: [["workbench-tool-organization","作業台に戻しやすい工具整理"],["socket-12kaku-6kaku-sashikomikaku","6角・12角と差込角の違い"],["roller-cabinet-trusco","引き出し付きの工具収納を選ぶ"]],
    articles: ["socket-holder-rail"],
  },
  {
    title: "整備工場の備蓄と車載品", action: "油液処理キットの中身を比較",
    destination: "https://gc-anzen.com/products/kankyo-seibi/oil-spill-kit#specs",
    related: [["kerosene-tank-selection-guide","屋外灯油タンクの容量と寸法"],["truck-wheel-chock","整備車の輪止めの品番を選ぶ"],["factory-floor-line-tape","工場の床の区画とラインテープ"]],
    articles: ["oil-absorbent-mat-selection"],
  },
  {
    title: "搬入口の荷役用品", action: "輪止めの仕様と品番を見る",
    destination: "https://gc-anzen.com/solutions/parking/tire-stopper#compare",
    related: [["warehouse-delivery-reception-sign","納品受付と待機場所の看板例"],["truck-bed-rain-protection-storage-sheet-guide","トラックの荷台シートを選ぶ"],["oil-absorbent-mat-selection","整備場の油吸着材を選ぶ"]],
    articles: ["truck-wheel-chock"],
  },
  {
    title: "物流倉庫の案内と番号板", action: "搬入口の看板を写真で見る",
    destination: "https://gc-sign.com/enterprise/logistics-signs#approach",
    related: [["truck-wheel-chock","荷役時に使う輪止めの違い"],["safety-walkway-setup","歩行者通路とフォークリフトの交差点"],["parking-block-sticker","来客区画と契約区画を分ける"]],
    articles: ["warehouse-delivery-reception-sign"],
  },
  {
    title: "区画と入口を一緒に案内", action: "駐車場看板の表示例を見る",
    destination: "https://gc-sign.com/services/production/parking-signs#choices",
    related: [["parking-lot-cone-placement","予約枠をコーンで確保する方法"],["warehouse-delivery-reception-sign","納品車と来客の案内を分ける"],["temporary-parking-guidance-signs","臨時駐車場の誘導看板"]],
    articles: ["parking-block-sticker"],
  },
  {
    title: "工場の床面表示と通路の区画", action: "通路の表示用品を写真で比較",
    destination: "https://gc-anzen.com/solutions/factory-aisles#tape",
    related: [["safety-walkway-setup", "工場の安全通路の幅と歩車分離"], ["shop-entrance-change-sign", "改装中の入口案内と看板"], ["exhibition-booth-sign-size", "展示会1小間の看板と配置例"]],
    articles: ["factory-floor-line-tape"],
  },
  {
    title: "展示会の看板とブース装飾", action: "ブースの看板を写真で見る",
    destination: "https://gc-sign.com/guide/exhibition-sign#order-options",
    related: [["reception-sign-stand", "受付の案内板スタンド8機種"], ["event-queue-guidance-equipment", "待機列と最後尾の看板の選び方"], ["shop-entrance-change-sign", "改装中の入口案内と看板"]],
    articles: ["exhibition-booth-sign-size"],
  },
  {
    title: "イベントの受付・待機列を整える", action: "会場の案内用品を見る",
    destination: "https://gc-anzen.com/events/queue-management#products",
    related: [["event-queue-guidance-equipment", "待機列と最後尾の看板の選び方"], ["exhibition-booth-sign-size", "展示会1小間の看板と配置例"], ["shop-entrance-change-sign", "改装中の入口案内と看板"]],
    articles: ["reception-sign-stand"],
  },
  {
    title: "改修中の入口と仮通路の用品", action: "仮通路の区画用品を見る",
    destination: "https://gc-anzen.com/cases/renovation#scene-route",
    related: [["custom-construction-sign-order-guide", "工事看板の特注と名入れ"], ["reception-sign-stand", "受付の案内板スタンド8機種"], ["safety-walkway-setup", "工場の安全通路の幅と歩車分離"]],
    articles: ["shop-entrance-change-sign"],
  },
  {
    title: "道路工事の仮設防護柵を手配", action: "仮設ガードレールを試算・相談",
    destination: "https://gc-anzen.com/products/temporary-guardrail#planner",
    related: [["temporary-guardrail-rental","3m・5m材の重量と工区別の本数"],["event-fence-rental-planning","イベント用の区画フェンスを選ぶ"],["safety-walkway-setup","工場の安全通路を見直す"]],
    articles: ["pedestrian-barrier-rental"],
  },
  {
    title: "通路の配線保護とレンタル", action: "径と距離から必要巻数を試算",
    destination: "https://gc-anzen.com/products/road-material/code-protector#planner",
    related: [["pedestrian-barrier-rental","仮通路の車両側に必要な柵を調べる"],["event-security-camera-rental","イベント本部のカメラと電源を確認する"],["night-work-light-rental","夜間の作業照明を手配する"]],
    articles: ["outdoor-cable-protector-rental"],
  },
  {
    title: "イベント本部と巡回班のカメラ", action: "会場カメラのレンタル相談",
    destination: "https://gc-anzen.com/events/camera-rental#planner",
    related: [["event-queue-guidance-equipment","受付での待機列を準備する"],["temporary-parking-guidance-signs","駐車場の案内を整える"],["construction-site-closure-security-camera","資材置き場の防犯カメラを選ぶ"]],
    articles: ["event-security-camera-rental"],
  },
  {
    title: "交通規制の資材をまとめて手配", action: "道路工事の用品を見積もる",
    destination: "https://gc-anzen.com/cases/road#quote",
    related: [["temporary-guardrail-rental","仮設ガードレールの重量と本数を試算する"],["traffic-baton-battery-guide","誘導棒の電池と予備を確認する"],["night-work-light-rental","夜間作業用の投光器を選ぶ"]],
    articles: ["roadwork-traffic-control-equipment"],
  },
  {
    title: "誘導棒の手配と貸出の相談", action: "誘導棒の品番と電池を確認",
    destination: "https://gc-anzen.com/products/hoan-light/traffic-baton#compare",
    related: [["temporary-parking-guidance-signs","臨時駐車場の案内板を手配する"],["roadwork-traffic-control-equipment","道路工事の保安用品を確認する"]],
    articles: ["traffic-baton-battery-guide"],
  },
  {
    title: "仮設ガードレールの規格・数量と納品条件", action: "本数を試算・レンタル相談",
    destination: "https://gc-anzen.com/products/temporary-guardrail#planner",
    related: [["roadwork-traffic-control-equipment","道路工事の保安用品一覧を見る"],["sl-standing-sign-board-selection-guide","規制用のSL看板を選ぶ"],["pitaring-road-work-mat","減速を促すピタリングの使い方"],["safety-walkway-setup","安全通路の幅と表示を確認する"]],
    articles: ["temporary-guardrail-rental"],
  },
  {
    title: "作業区画の柵・脚・出入口の手配", action: "区画用フェンスを相談",
    destination: "https://gc-anzen.com/products/barricade",
    related: [["safety-walkway-setup","安全通路の幅を確認する"],["event-fence-rental-planning","イベント用の柵を借りる"],["temporary-guardrail-rental","道路工事の仮設ガードレールを手配する"]],
    articles: ["work-zone-demarcation"],
  },
  {
    title: "台車・ハンドリフトが通る場所の安全対策", action: "倉庫の通路用品を相談",
    destination: "https://gc-anzen.com/solutions/factory",
    related: [["hand-lifter-vs-hand-pallet","ハンドリフターとハンドパレットの違い"],["safety-walkway-setup","工場の安全通路を整備する"],["hand-lift-precautions","ハンドリフトを使う際の注意点"]],
    articles: ["hand-lifter-vs-hand-pallet","trusco-hand-pallet-erabikata","commercial-cart-selection-guide","trusco-kozou-stacker-lifter-selection-guide","trusco-steel-cart-selection-guide","side-handle-cart-guide","grand-cart-box-trolley-selection","kartio-load-capacity","carutio-cart-guide","caritio-720-780-compare","kartio-folding-fixed-selection","board-material-transport-cart","steel-shelf-erabikata"],
  },
  {
    title: "工事用の耐候性大型土のう", action: "1年用・3年用を比較",
    destination: "https://gc-anzen.com/products/large-sandbag",
    related: [["large-bag-for-construction-waste","ガラ袋とトン袋の違いを確認する"],["flexible-container-bag-selection","フレコンバッグの形を選ぶ"]],
    articles: ["large-bag-for-construction-waste","flexible-container-bag-selection"],
  },
  {
    title: "現場事務所の掲示用品", action: "安全掲示板・工程表を相談",
    destination: "https://gc-anzen.com/solutions/site-office",
    related: [["whiteboard-size-1200-1800-2400","ホワイトボードの横幅を比較する"],["steel-composite-board-whiteboard","壁面をホワイトボードにするには"]],
    articles: ["whiteboard-size-1200-1800-2400","steel-composite-board-whiteboard","magnet-sheet-selection"],
  },
  {
    title: "作業台まわりの工具・収納用品", action: "作業場の工具を一括相談",
    destination: tools,
    related: [["workbench-tool-organization","使う頻度で工具を整理する"],["trusco-desktop-tool-case-comparison","卓上ツールケースの引き出しを比較する"],["line-work-tool-wagon-selection","ライン作業の工具ワゴンを選ぶ"],["roller-cabinet-tool-storage-workflow-guide","工具箱とキャビネットを使い分ける"]],
    articles: ["parts-case-selection","milwaukee-packout-selection-guide","pelican-case-size-selection","workbench-tool-organization","trusco-desktop-tool-case-comparison","line-work-tool-wagon-selection","roller-cabinet-tool-storage-workflow-guide","roller-cabinet-trusco","tool-cabinet-moisture-control","heavy-duty-workbench-guide","toolbag-backpack-selection","workbench-erabikata","clamping-kit-t-slot-selection-guide"],
  },
  {
    title: "整備に使う工具と消耗品", action: "整備工具のまとめ買い相談",
    destination: tools,
    related: [["grease-gun-pump-guide","グリースガンの詰め方とエア抜き"],["farm-machinery-battery-charger-selection-guide","農機のバッテリーに合う充電器を選ぶ"],["ratchet-narrow-space-fastening-zyklop-guide","狭い場所のボルトを締める工具"],["workbench-tool-organization","整備工具の置き場所を決める"]],
    articles: ["socket-12kaku-6kaku-sashikomikaku","air-riveter-how-to-choose-guide","grease-gun-pump-guide","grease-lubricator-selection","farm-machinery-battery-charger-selection-guide","nichido-super-booster-battery-charger-guide","hydraulic-jack-tonnage-selection-guide","ratchet-narrow-space-fastening-zyklop-guide","bicycle-maintenance-tool-set-selection","truck-bed-rain-protection-storage-sheet-guide"],
  },
  {
    title: "電気工事に使う工具", action: "工具・金物の手配を相談",
    destination: tools,
    related: [["insulated-tool-service-life","絶縁工具の交換時期を確認する"],["duct-cutter-types-selection-guide","ダクトカッターの種類を比較する"],["electric-wire-upper-selection-guide","電動ワイヤーアッパーを選ぶ"],["cable-cutter-selection","ケーブルカッターを選ぶ"]],
    articles: ["insulated-tool-set-selection","insulated-tool-basics","insulated-tool-service-life","electrical-crimping-work-efficiency-guide","cable-cutter-selection","cable-cutter-cutting-capacity","battery-hydraulic-multifunction-tool-selection-guide","cable-rack-cutting-hydraulic-tool-guide","electric-wire-upper-selection-guide","duct-cutter-types-selection-guide"],
  },
  {
    title: "研削作業の火花養生と周囲の保護", action: "火花養生の適合を相談",
    destination: "https://gc-anzen.com/products/kakoi/spatter-sheet#consult",
    related: [["welding-spark-protection-sheet-selection","溶接時の火花の経路を確認する"],["grinder-polishing-dust-control-mask-guide","研削時の粉じん対策を確認する"],["spatter-sheet-vs-flame-retardant-sheet","防炎シートとの違いを知る"]],
    articles: ["grinder-spark-protection"],
  },
  {
    title: "溶接作業の火花養生", action: "養生シートの寸法を相談",
    destination: "https://gc-anzen.com/products/kakoi/spatter-sheet",
    related: [["grinder-spark-protection","グラインダーの火花用衝立と床養生を選ぶ"],["spatter-sheet-vs-flame-retardant-sheet","スパッタシートと防炎シートの違い"],["welding-spark-protection-sheet-selection","溶接・研削時の火花養生を確認する"],["welding-shade-glass-number-selection","遮光度番号を確認する"]],
    articles: ["welding-spark-protection-sheet-selection","pipe-welding-alignment-clamp-guide","pipe-welding-rotator-weld-roller-selection"],
  },
  {
    title: "高所での作業に備える", action: "安全保護具を相談",
    destination: "https://gc-anzen.com/products/safety-gear",
    related: [["ladder-stepladder-difference","はしごと脚立の違い"],["stepladder-height-law","脚立を使うときの高さとルール"],["construction-work-platform","作業台を使う場面を確認する"]],
    articles: ["ladder-stepladder-difference","stepladder-height-law","construction-work-platform"],
  },
  {
    title: "駐車場の雪と凍結に備える", action: "融雪剤をまとめて相談",
    destination: winterBulk, shop: ["凍結対策用品", deicerShop],
    related: [["snow-pole-parking-lot","除雪の目印を設置する"],["snow-dump-shovel-selection","スコップとスノーダンプを比較する"],["deicer-parking-howto","駐車場ごとに凍結防止剤の発注数を計算する"]],
    articles: ["snow-pole-parking-lot","snow-dump-shovel-selection","deicer-parking-howto"],
  },
  {
    title: "作業者の防寒と休憩所の準備", action: "防寒用品の一括相談",
    destination: winterBulk, shop: heater,
    related: [["kerosene-tank-selection-guide","屋外・室内用の灯油タンクの容量を比較する"],["genba-boukan-taisaku","防寒着と休憩所の備品をそろえる"],["factory-heating-not-effective-heater-guide","暖房が効きにくい工場の見直し方"],["deicer-parking-howto","搬入口と駐車場の凍結に備える"]],
    articles: ["genba-boukan-taisaku","factory-heating-not-effective-heater-guide","factory-spot-heating-far-infrared-electric-heater-guide","kerosene-tank-selection-guide"],
  },
  {
    title: "暑さの測定から休憩所の手配まで", action: "熱中症対策を相談",
    destination: "https://gc-anzen.com/heatstroke", shop: heatShop,
    related: [["construction-heatstroke-procedure","建設現場の報告・対応の手順書を作る"],["wbgt-meter-rental","暑さ指数計のレンタルと記録表"],["worksite-shade-tent-rental","同時に休む人数からテントの数を考える"]],
    articles: ["wbgt-work-rest-time-guideline","honey-heatstroke-prevention-guide","work-helmet-sweat-hygiene-guide","workwear-heat-measures-procurement-guide","fan-jacket-heatstroke-counterproductive","black-globe-wbgt-meter-selection-guide","jobsite-cooler-box-comparison","wet-towel-heatstroke-worksite","worksite-rest-area-heat","outdoor-shade-net-selection","workwear-heat-protection-clothing","outdoor-work-heat-clothing","helmet-heatstroke-risk","outdoor-work-heat-countermeasure-goods","outdoor-work-heatstroke-measures","portable-refrigerator-vs-cooler-box-worksite"],
  },
  {
    title: "作業台や倉庫の冷房・送風", action: "工場の暑さ対策を相談",
    destination: "https://gc-anzen.com/heatstroke/factory", shop: heatShop,
    related: [["industrial-fan-rental","棚の配置から工場扇の台数を考える"],["construction-spot-cooler-rental","スポットクーラーの電源と排熱を確認する"]],
    articles: ["warehouse-heat-countermeasures-large-fans","warehouse-summer-workwear","warehouse-heatstroke-taisaku","spot-cooler-rest-area","mechanic-heatstroke-prevention"],
  },
  {
    title: "浸水に備えた資材の補充", action: "水防資材の不足を確認",
    destination: "https://gc-anzen.com/solutions/flood-preparedness", shop: stockShop,
    related: [["flood-supply-inspection-checklist","水防資材の点検表を使う"],["store-torrential-rain-countermeasure-guide","店舗の出入口と搬入口に備える"],["company-flood-stockpile-sandbag-guide","土のうの備蓄方法を決める"]],
    articles: ["kigyo-suigai-taisaku-goods","store-torrential-rain-countermeasure-guide","store-flood-countermeasure-bcp-guide","company-flood-stockpile-sandbag-guide","factory-warehouse-flood-entry-protection-guide"],
  },
  {
    title: "人数・日数から備蓄を見直す", action: "防災備蓄の数量を計算",
    destination: "https://gc-anzen.com/solutions/bcp-stock", shop: stockShop,
    related: [["corporate-disaster-stockpile-list-guide","企業の備蓄リストを確認する"],["office-emergency-blanket-selection","非常用の毛布を選ぶ"],["car-emergency-kit-disaster-preparedness-guide","社用車の備えを確認する"]],
    articles: ["kigyo-bousai-bichiku-gimu","corporate-disaster-stockpile-list-guide","saigai-bichiku-rack-trusco","simple-toilet-stock-quantity","business-disaster-stockpile-checklist","office-disaster-prevention-supplies","car-emergency-kit-disaster-preparedness-guide"],
  },
  {
    title: "作業用電源の手配", action: "蓄電池のレンタル相談",
    destination: "https://gc-anzen.com/products/chikudenmaru",
    related: [["outdoor-worksite-portable-power","現場で使う機器の消費電力を確認する"],["portable-power-solar-charging-worksite-guide","ソーラー充電の条件を見る"],["asco-chikudenmaru-kps-0202-complete-guide","蓄電丸 KPS-0202の仕様を見る"]],
    articles: ["outdoor-worksite-portable-power","construction-portable-power-selection","portable-power-solar-charging-worksite-guide","asco-chikudenmaru-kps-0202-complete-guide"],
  },
  {
    title: "工場・倉庫の通路整備", action: "通路の区画を相談",
    destination: "https://gc-anzen.com/solutions/factory-aisles", shop: coneShop,
    related: [["safety-walkway-setup","歩行者の通路を表示する"],["plastic-chain-vs-cone-bar","チェーンとコーンバーを使い分ける"],["cart-handle-hand-pinch-prevention-guide","台車を使うときの手の挟まれ対策"]],
    articles: ["safety-walkway-setup","cart-handle-hand-pinch-prevention-guide","hand-lift-precautions","plastic-chain-vs-cone-bar"],
  },
  {
    title: "駐車場や構内での誘導と区画", action: "駐車場の用品を相談",
    destination: "https://gc-anzen.com/solutions/parking", shop: coneShop,
    related: [["parking-lot-cone-placement","予約枠に置くコーンとバーの本数を数える"],["temporary-parking-guidance-signs","臨時駐車場の案内を準備する"],["cone-sign-installation-guide","カラーコーンに案内を取り付ける"]],
    articles: ["parking-lot-curve-mirror-installation-standards","pipe-protector-parking-column-guard"],
  },
  {
    title: "予約区画のコーン・バー・重り", action: "コーンのレンタルを試算",
    destination: "https://gc-anzen.com/articles/color-cone-rental-ryoukin#planner",
    related: [["color-cone-selection","コーンの種類と色の選び方"],["temporary-parking-guidance-signs","臨時駐車場の案内を用意する"],["cone-sign-installation-guide","コーン用看板の取り付け方"]],
    articles: ["parking-lot-cone-placement"],
  },
  {
    title: "カラーコーンと付属品の手配", action: "コーンの一括見積もり",
    destination: "https://gc-anzen.com/products/color-cone", shop: coneShop,
    related: [["parking-lot-cone-placement","予約枠に置くコーンとバーの本数を数える"],["cone-sign-installation-guide","コーン用の看板と取付方法"],["plastic-chain-vs-cone-bar","通路を区切るバーとチェーンの違い"]],
    articles: ["color-cone-types-sizes","color-cone-selection"],
  },
  {
    title: "保護具の選定と数量の確認", action: "安全保護具を相談",
    destination: "https://gc-anzen.com/products/safety-gear",
    related: [["safety-shoes-jis-jsaa","安全靴・作業靴の規格を確認する"],["protective-gloves-types-selection-guide","作業に合わせて保護手袋を選ぶ"],["safety-glasses-single-vs-double-lens-selection-guide","保護メガネを比較する"]],
    articles: ["warehouse-safety-shoes","safety-shoes-jis-jsaa","safety-shoes-replacement","protective-gloves-types-selection-guide","cut-resistant-glove-level-selection-guide","safety-glasses-single-vs-double-lens-selection-guide","grinder-polishing-dust-control-mask-guide","shujinki-bojin-mask-heiyou","welding-shade-glass-number-selection","chemical-protective-clothing-selection"],
  },
  {
    title: "夜間の作業灯と投光器", action: "投光器のレンタル相談",
    destination: "https://gc-anzen.com/rental/battery-light",
    related: [["night-work-light-rental","夜間工事と停電作業の照明を手配する"],["night-patrol-work-light-selection","巡回に使うライトを選ぶ"],["floodlight-lumen-guide","投光器の明るさを比較する"],["outdoor-worksite-portable-power","屋外電源を用意する"]],
    articles: ["night-work-light-rental","floodlight-lumen-guide","led-floodlight-selection","work-light-selection","night-patrol-work-light-selection"],
  },
  {
    title: "工事の開始前にそろえるもの", action: "着工前の手配表を見る",
    destination: "https://gc-anzen.com/site-start",
    related: [["construction-safety-supplies-order-checklist","工事の保安用品を一式手配する"],["construction-site-closure-security-camera","休工中の監視カメラを準備する"]],
    articles: ["construction-site-safety-checklist","netis-safety-dx-rental"],
  },
  {
    title: "工事看板の図柄・枠・レンタル日数", action: "工事看板の貸出品を確認",
    destination: "https://gc-anzen.com/rental/kouji-kanban#finder",
    related: [["custom-construction-sign-order-guide","特注看板の発注内容をまとめる"],["construction-safety-banner-guide","安全標語の横幕とたれ幕を選ぶ"]],
    articles: ["sl-standing-sign-board-selection-guide"],
  },
  {
    title: "受付と待機列の暑さ対策", action: "イベント用品を相談",
    destination: "https://gc-anzen.com/events", shop: heatShop,
    related: [["mist-fan-rental","ミストファンの給水量を計算する"],["event-queue-guidance-equipment","待機列の案内と区画を準備する"]],
    articles: ["summer-festival-heat-tent"],
  },
  {
    title: "測量器具の販売とレンタル", action: "測量器具を相談",
    destination: "https://gc-anzen.com/products/sokuryo",
    related: [["laser-level-slope-calculation","勾配から測点ごとの高さを計算する"],["one-person-leveling-rotary-laser-guide","一人で行うレベル出しの準備"],["long-distance-measuring-tools-selection","測る距離に合う道具を探す"],["laser-level-line-count-selection","レーザー墨出し器を比較する"]],
    articles: ["laser-level-slope-calculation","long-distance-measuring-tools-selection","one-person-leveling-rotary-laser-guide","laser-level-line-count-selection"],
  },
];

export function fieldGuide(slug: string) {
  return groups.find(group => group.articles.includes(slug));
}


// A specific follow-up question for this article, independent of the consultation topic.
export const followUp: Record<string, [string, string]> = {
  "socket-12kaku-6kaku-sashikomikaku": ["socket-holder-rail", "手持ちのソケットをレールに整理する"],
  "grease-gun-pump-guide": ["oil-absorbent-mat-selection", "整備場に置く油吸着材の違い"],
  "warehouse-safety-shoes": ["warehouse-delivery-reception-sign", "荷受け時の受付と歩行ルートを分けるには"],
  "hand-lift-precautions": ["truck-wheel-chock", "搬入車の輪止めを車種別に確認する"],
  "pipe-protector-parking-column-guard": ["parking-block-sticker", "来客用の車止めシールを寸法で選ぶ"],
  "work-zone-demarcation": ["factory-floor-line-tape", "工場の区画線の色とラインテープの巻数を確認する"],
  "color-cone-selection": ["pedestrian-barrier-rental", "車両と歩行者を分ける柵の選び方"],
  "temporary-guardrail-rental": ["pedestrian-barrier-rental", "歩車道分離柵と仮設ガードレールの違い"],
  "outdoor-worksite-portable-power": ["night-work-light-rental", "充電式の投光器を夜間工事で使う"],
  "construction-portable-power-selection": ["outdoor-cable-protector-rental", "通路を横切る配線を保護するには"],
  "night-work-light-rental": ["traffic-baton-battery-guide", "手持ちの誘導棒の電池とレンタル品を確認する"],
  "parking-lot-cone-placement": ["temporary-parking-guidance-signs", "入口と満車時の案内板を借りるには"],
  "temporary-parking-guidance-signs": ["parking-lot-cone-placement", "駐車場の予約枠をコーンで区切る"],
  "pitaring-road-work-mat": ["temporary-guardrail-rental", "道路工事の仮設ガードレールを借りるときの確認事項"],
  "custom-construction-sign-order-guide": ["temporary-guardrail-rental", "歩道の切り替えで必要になる仮設防護柵の手配"],
  "safety-equipment-planning": ["temporary-guardrail-rental", "仮設ガードレールの見積もりを準備する"],
  "safety-walkway-setup": ["work-zone-demarcation", "荷下ろしや点検中の作業区画を設ける"],
  "grinder-polishing-dust-control-mask-guide": ["grinder-spark-protection", "研削火花の飛散と落下を防ぐ用品を選ぶ"],
  "welding-shade-glass-number-selection": ["welding-spark-protection-sheet-selection", "溶接の火花養生を床・壁・階下ごとに確認する"],
  "construction-safety-supplies-order-checklist": ["one-person-leveling-rotary-laser-guide", "高さ出しに使う測量用品をそろえる"],

  "plastic-chain-vs-cone-bar": ["parking-lot-cone-placement", "区切る位置を図で選んで本数を調べる"],
  "heavy-duty-workbench-guide": ["clamping-kit-t-slot-selection-guide", "工作機械のT溝に合うクランピングキットを調べる"],
  "air-blow-automation-chip-mist-control": ["relay-knocker-rkv-rkd-selection-guide", "粉体がホッパーに付着する場合のリレーノッカー選び"],
  "digital-clamp-meter-selection": ["compact-thermal-camera-flir-c5-c3x-guide", "設備点検用のサーモグラフィカメラを比較する"],
  "farm-forest-bear-safety": ["bear-spray-environment-ministry-requirements-guide", "クマ対策用品の表示と環境省の推奨要件を確認する"],
  "genba-boukan-taisaku": ["workwear-rainwear-water-repellent-restoration-guide", "作業着の撥水が落ちたときの手入れ"],
  "wet-towel-heatstroke-worksite": ["honey-heatstroke-prevention-guide", "暑い日の飲み物にはちみつを入れるときの注意点"],
  "helmet-heatstroke-risk": ["work-helmet-sweat-hygiene-guide", "ヘルメットの汗・蒸れ・におい対策"],
  "air-riveter-how-to-choose-guide": ["machine-soundproof-box-acoustic-material-guide", "コンプレッサーの騒音対策と吸音材の選び方"],
  "factory-window-insect-control": ["foglas-selection-guide", "窓からの視線を遮るフィルムの選び方"],
  "factory-breakroom-locker-room-odor-control": ["office-air-purifier-room-size", "休憩室の広さと空気清浄機の適用床面積を比べる"],
  "hose-reel-20m-30m-50m-chigai": ["100v-commercial-pressure-washer-selection", "水道と電源から100V高圧洗浄機を選ぶ"],
  "parking-lot-curve-mirror-installation-standards": ["hardened-weed-control-sand-bags-installation", "駐車場まわりの防草砂は何袋必要か調べる"],
  "magnetic-wall-diy": ["magnetic-kitchen-panel-size-selection", "マグネットが使えるキッチンパネルのサイズを比べる"],
  "jobsite-cooler-box-comparison": ["portable-refrigerator-vs-cooler-box-worksite", "保冷時間と電源でクーラーボックスと冷蔵庫を選ぶ"],
  "construction-site-safety-checklist": ["anchor-tensile-tester-selection", "アンカーの引張試験に使う機器を比較する"],
  "steel-composite-board-whiteboard": ["whiteboard-size-1200-1800-2400", "脚付きホワイトボードの幅を選ぶ"],
  "ratchet-narrow-space-fastening-zyklop-guide": ["bicycle-maintenance-tool-set-selection", "自転車の整備に使う工具とトルク管理"],
  "worksite-rest-area-heat": ["outdoor-shade-net-selection", "休憩所の遮光ネットを選ぶ"],
};
