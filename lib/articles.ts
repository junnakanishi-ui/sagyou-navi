import { SAFETY_GUIDES } from "@/lib/safety-guides";
import { EC_GUIDES, EC_GUIDE_DATE } from "@/lib/ec-guides";

import { fanGuide } from "@/lib/industrial-fan";
import { tentGuide } from "@/lib/shade-tent";
import { wbgtGuide } from "@/lib/wbgt-rental";
import { mistGuide } from "@/lib/mist-fan";
import { spotGuide } from "@/lib/spot-cooler";
import { aedGuide } from "@/lib/aed";
import { intercomGuide } from "@/lib/intercom";
import { pitaringGuide } from "@/lib/pitaring";
import { deskGuide } from "@/lib/trusco-desk-case";
import { winterGuides } from "@/lib/winter-guides";
import { spatterGuide } from "@/lib/spatter-guide";
import { heatGuide } from "@/lib/construction-heatstroke";

export type Article = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "guide" | "compare" | "howto";
  categoryLabel: string;
  thumbnail: string;
  date: string;
  updated?: string;
  readTime: string;
  available: boolean;
  path: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "cone-weight-inner-diameter",
    title: "カラーコーンの重り｜2kg・4kgの違いと内径の測り方",
    shortTitle: "コーンベースの内径と重さ",
    description: "カラーコーンの重りが途中で止まるときは？ コーンベッドの内径・外寸・厚みを2kgと4kgで比較。別付けの必要数と在庫を入力すると、追加注文数、運搬重量と運ぶ回数が分かります。",
    category: "compare",
    categoryLabel: "駐車場・区画用品",
    thumbnail: "/images/site-fit/base2.webp",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/cone-weight-inner-diameter",
  },
  {
    slug: "flecon-stand-selection",
    title: "トン袋を自立させるには？｜フレコンスタンドの寸法と折りたたみ式の選び方",
    shortTitle: "フレコンスタンドの選び方",
    description: "トン袋を開いたまま支えるには？ フレコンキーパー、STANDY、折りたたみ式スタンドの形と外寸を比較。1トン袋の採寸、分別場所の幅、交換用の袋と枠の数え方を紹介します。",
    category: "guide",
    categoryLabel: "廃材・分別用品",
    thumbnail: "/images/site-fit/5577.jpg",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/flecon-stand-selection",
  },
  {
    slug: "store-sunshade-banner-length",
    title: "日除け幕の長さの測り方｜斜めに張るときの計算、ハトメと棒袋の違い",
    shortTitle: "店頭幕の丈と棒袋の採寸",
    description: "店舗の軒先から斜めに張る日除け幕は何cm必要？ 高低差と出幅を使った計算例、ハトメの中心間隔、棒袋の平置き幅、今の金具で幕だけを交換する場合の注意点を写真で紹介します。",
    category: "howto",
    categoryLabel: "店舗の看板・幕",
    thumbnail: "/images/site-fit/sunshade-curtain.jpg",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/store-sunshade-banner-length",
  },
  {
    slug: "grease-nipple-thread-size",
    title: "グリスニップルの見分け方｜A型・B型・C型とR・G・M6の違い",
    shortTitle: "給脂口の形とねじ規格",
    description: "グリスニップルのA型・B型・C型はどこが違う？ R1/8とG1/8、M6のピッチ0.75と1.0を写真と品番で比較。PT・PF表記の読み方とグリスガンのノズルが合わない場合の確認点も紹介。",
    category: "compare",
    categoryLabel: "整備・給脂用品",
    thumbnail: "/images/site-fit/209665.jpg",
    date: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/grease-nipple-thread-size",
  },
  {
    slug: "tape-measure-width-selection",
    title: "長さを測る道具の選び方｜コンベックスの幅16・19・25mmの違い",
    shortTitle: "コンベックスの幅と長さ",
    description: "棚板・収納箱・搬入口の長さを測る道具はどれ？ コンベックスの19mmと25mmを同じ5.5mで比較。メジャーの爪が動く理由、内寸の測り方、直尺・巻尺を含む12商品の写真と重さを紹介。",
    category: "compare",
    categoryLabel: "測定工具",
    thumbnail: "/images/site-fit/6300059399.jpg",
    date: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/tape-measure-width-selection",
  },
  {
    slug: "flat-dolly-caster-selection",
    title: "平台車の選び方｜4輪自在と固定輪付きの違い",
    shortTitle: "平台車のキャスターと荷台",
    description: "平台車は4輪自在と自在2輪・固定2輪のどっちが便利？ トラスコのルートバンなど12商品を比較。棚下の高さ、箱の底寸法、縦に連結できる条件と6台セットの数え方を紹介します。",
    category: "compare",
    categoryLabel: "運搬用品",
    thumbnail: "/images/site-fit/160341.jpg",
    date: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/flat-dolly-caster-selection",
  },
  {
    slug: "event-staff-vest-insert",
    title: "イベント用スタッフベスト｜受付・誘導で使うA4差し込み式の選び方",
    shortTitle: "スタッフベストと差込式腕章",
    description: "イベントで使う差し込み式のスタッフベストはA4が入る？ 前後のポケット、反射ビブス、腕章を写真で比較。受付と誘導を交代する日の着数と中紙の枚数、ラミネートの注意点も紹介します。",
    category: "guide",
    categoryLabel: "イベント用品",
    thumbnail: "/images/site-kit/insert.webp",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/event-staff-vest-insert",
  },
  {
    slug: "barrier-reel-magnet-mount",
    title: "バリアリールの固定方法｜マグネットが付かない壁と鉄柱がない通路の区切り方",
    shortTitle: "バリアリールの取り付け方",
    description: "工場の作業区画でバリアリールの磁石が付かないときは？ 本体とシート先端の固定方法を分け、専用プレートとスタンドの違い、必要数や立入禁止表示の選び方を解説します。",
    category: "howto",
    categoryLabel: "工場の区画用品",
    thumbnail: "/images/site-kit/reel-b.webp",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/barrier-reel-magnet-mount",
  },
  {
    slug: "poster-stand-a1-b1-depth",
    title: "A1・B1ポスタースタンド｜A型看板の片面・両面の奥行き比較",
    shortTitle: "A1・B1看板の設置寸法",
    description: "A型看板は脚を開くと何cm？ 店先の幅と奥行きを入力し、ポスタースタンド8機種の余りと不足を確認。A1・B1の片面、両面、ロウタイプを写真と外寸で比較できます。",
    category: "compare",
    categoryLabel: "店頭の案内看板",
    thumbnail: "/images/site-kit/size.webp",
    date: "2027-01-01",
    updated: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/poster-stand-a1-b1-depth",
  },
  {
    slug: "magnetic-parts-tray-selection",
    title: "マグネットトレーの違い｜ネジ用の平面・波型・深型の選び方",
    shortTitle: "ネジ用のマグネットトレー",
    description: "整備中に外したネジの仮置きにはどんな皿が便利？ マグネットトレーの丸型と角型、底の形や深さを16製品の写真と寸法で比較。左右の部品の分け方や磁石に付かない部品の扱いも紹介。",
    category: "compare",
    categoryLabel: "工具整理用品",
    thumbnail: "/images/site-kit/244093.jpg",
    date: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/magnetic-parts-tray-selection",
  },
  {
    slug: "plastic-chain-joint-size",
    title: "プラチェーンのつなぎ方｜ジョイントの6mm・8mmの選び方",
    shortTitle: "プラチェーンの連結部品",
    description: "カラーコーンにチェーンを掛けるには？ ジョイントとコーンリングの違い、線径の測り方、入口を開けるときの個数を解説。6mm・8mmの接続部品や両端リング付きの製品を写真で比較できます。",
    category: "howto",
    categoryLabel: "駐車場の区画用品",
    thumbnail: "/images/site-kit/162986.jpg",
    date: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/plastic-chain-joint-size",
  },
  {
    slug: "truck-bed-step-selection",
    title: "トラックの荷台はしご｜あおりに掛ける1段・2段と手すりの選び方",
    shortTitle: "荷台はしごとトラックステップ",
    description: "トラックの荷台に掛ける昇降ステップは1段か2段か。あおりの厚さ、フックの幅、地面からの高さの測り方を図表で比較。手すり付きやワイドタイプの仕様、最大積載量2t以上の昇降設備の義務も確認できます。",
    category: "compare",
    categoryLabel: "荷役・昇降設備",
    thumbnail: "/images/vehicle-tour/scene.webp",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/truck-bed-step-selection",
  },
  {
    slug: "mud-removal-step-rental",
    title: "工事現場の泥落とし｜長靴用の踏み台とマットの違い",
    shortTitle: "泥落とし踏み台のレンタル",
    description: "現場事務所の入口で長靴の泥を落とす配置例。ワンステップ OS-6036の本体とマットの寸法、連結プレート、レンタルで必要な台数を解説。通路のゴムマットや購入品との違いも確認できます。",
    category: "guide",
    categoryLabel: "現場事務所・清掃",
    thumbnail: "/images/vehicle-tour/mud-step-os6036.jpg",
    date: "2026-12-31",
    readTime: "約6分",
    available: true,
    path: "/articles/mud-removal-step-rental",
  },
  {
    slug: "factory-tour-signage",
    title: "工場見学の案内表示｜順路の決め方と解説パネルの作り方",
    shortTitle: "工場見学の順路と看板の文例",
    description: "工場見学の受付、見学通路の矢印、解説パネル、返却口の案内文を実例で紹介。製造工程と逆に歩く場合の見学順路図、班ごとの時間のずらし方、貸出ヘルメットの収納幅も確認できます。",
    category: "howto",
    categoryLabel: "工場見学・案内看板",
    thumbnail: "/images/vehicle-tour/factory.webp",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/factory-tour-signage",
  },
  {
    slug: "factory-visitor-shoe-covers",
    title: "工場見学の靴カバー｜使い捨ては何足・何枚必要？",
    shortTitle: "工場見学の靴カバーと必要数計算",
    description: "来客用の使い捨てシューズカバーは50枚と50足で何人分？ 人数、履き替え、予備から袋数を計算。滑り止め付き不織布、PE、綿布など13商品のサイズと入数を写真で比較できます。",
    category: "compare",
    categoryLabel: "来客用備品・衛生管理",
    thumbnail: "/images/vehicle-tour/237406.jpg",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/factory-visitor-shoe-covers",
  },
  {
    slug: "ratchet-belt-end-fittings",
    title: "ラッシングベルトの選び方｜アイ・Jフック・エンドレスの違い",
    shortTitle: "荷締めベルトの端の形と長さ",
    description: "トラックの荷締めベルトはアイタイプ・Jフック・Sフック・エンドレスで何が違う？ 固定側と巻取側の長さ、車両の固定環との合わせ方を解説。トラスコのベルト荷締機15点を写真と品番で比較できます。",
    category: "compare",
    categoryLabel: "荷締め・積荷の固定",
    thumbnail: "/images/vehicle-tour/168530.jpg",
    date: "2026-12-31",
    readTime: "約8分",
    available: true,
    path: "/articles/ratchet-belt-end-fittings",
  },
  {
    slug: "construction-photo-board-solo",
    title: "工事用黒板で一人撮影するには｜伸縮式小黒板のサイズと書き方",
    shortTitle: "一人で撮る工事写真と小黒板",
    description: "工事写真を一人で撮るときの工事用黒板の選び方。伸縮式ホワイトボード11×14cmと14×17cm、設計・実測の記入例、反射やピンぼけの直し方を解説。携帯黒板本体と替え板を写真と品番で確認できます。",
    category: "howto",
    categoryLabel: "工事写真・測量",
    thumbnail: "/images/site-ops/write.webp",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/construction-photo-board-solo",
  },
  {
    slug: "warehouse-shelf-numbering",
    title: "倉庫の棚番の付け方｜列・連・段の数え方と棚札のサイズ",
    shortTitle: "倉庫の棚番とマグネット棚札",
    description: "倉庫の棚番号をどこから付ける？ ロケーション管理の列・連・段・間口を、見る向きを切り替えられる図で解説。ピッキングで迷わない棚札の位置とマグネット見出しプレート12点、色別の必要枚数を比較します。",
    category: "howto",
    categoryLabel: "倉庫・物流",
    thumbnail: "/images/site-ops/magnet-shelf.webp",
    date: "2026-12-31",
    readTime: "約8分",
    available: true,
    path: "/articles/warehouse-shelf-numbering",
  },
  {
    slug: "factory-indoor-safety-mirror",
    title: "工場の安全ミラーの選び方｜T字路・十字路で比べる壁掛けとドームミラーの違い",
    shortTitle: "工場の屋内安全ミラー",
    description: "工場や倉庫の交差点で棚の陰が見えないとき、壁と天井のどちらに屋内ミラーを付ける？ T字路と十字路の見え方、ラミとラミドーム4機種の寸法、フォークリフトと歩行者それぞれの死角の確認方法を解説します。",
    category: "compare",
    categoryLabel: "工場・倉庫の安全対策",
    thumbnail: "/images/site-ops/dome-scene.webp",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/factory-indoor-safety-mirror",
  },
  {
    slug: "outdoor-stair-anti-slip-tape",
    title: "屋外階段の滑り止めテープ｜下地と幅の選び方と巻数計算",
    shortTitle: "階段の滑り止めテープ",
    description: "雨で滑る屋外階段に使う滑り止めテープを平面・縞鋼板で比較。工場の鉄階段に貼る幅25・50・100mmの選び方とトラスコ12点を紹介。段数と切る長さから2・3・5・10m巻が何巻必要か計算できます。",
    category: "guide",
    categoryLabel: "工場・倉庫の安全対策",
    thumbnail: "/images/site-ops/plate.webp",
    date: "2026-12-31",
    readTime: "約8分",
    available: true,
    path: "/articles/outdoor-stair-anti-slip-tape",
  },
  {
    slug: "ky-board-size",
    title: "工事現場のKYボードのサイズ｜朝礼で使う用紙と記入欄の選び方",
    shortTitle: "KYボードのサイズと記入例",
    description: "工事現場の朝礼で使うKYボードを、危険予知活動表の記入例と写真で比較。馬印XHC54NとXHC55Nの違い、A4用紙2枚を貼る寸法、マグネットが使える無地ホワイトボードの選び方が分かります。",
    category: "compare",
    categoryLabel: "現場の安全管理",
    thumbnail: "/images/site-ops/074266.jpg",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/ky-board-size",
  },
  {
    slug: "socket-holder-rail",
    title: "ソケットホルダーの選び方｜差込角3種類とマグネット付き・レールの違い",
    shortTitle: "ソケットホルダーと差込角",
    description: "手持ちの10mmソケットはどのレールに合う？ 工具整理に使うトラスコのソケットホルダーを6.35・9.5・12.7mmで比較。引き出しに入る長さ、マグネットの有無、交換クリップと6角セットの品番まで写真で確認できます。",
    category: "compare",
    categoryLabel: "工具収納・整備用品",
    thumbnail: "/images/logistics/207866.jpg",
    date: "2026-12-31",
    readTime: "約6分",
    available: true,
    path: "/articles/socket-holder-rail"
  },
  {
    slug: "oil-absorbent-mat-selection",
    title: "油吸着マットの選び方｜油専用と油・水両用の違い、工場の備蓄量",
    shortTitle: "油吸着マットの違いと必要数",
    description: "整備工場で使う油吸着マットは油専用と油水兼用のどちら？ 雨の当たる屋外と機械下の違い、シート・ロール・チューブの選び方、交換頻度から求める備蓄量を実例と商品写真で解説します。",
    category: "guide",
    categoryLabel: "工場・油漏れ対策",
    thumbnail: "/images/logistics/sheets.webp",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/oil-absorbent-mat-selection"
  },
  {
    slug: "truck-wheel-chock",
    title: "トラックの輪止めの選び方｜2t・4t用のサイズ区分とひも付き2個組",
    shortTitle: "トラックの輪止めと注文単位",
    description: "トラックの輪止め（車輪止め・タイヤストッパー）を2t車用・4t車用、ひも付き2個組と単品で比較。ゴム製8品の品番、ロープ長、営業所での補充数、荷下ろし前後の確認点を紹介します。",
    category: "compare",
    categoryLabel: "運送・荷役用品",
    thumbnail: "/images/logistics/pair.webp",
    date: "2026-12-31",
    readTime: "約6分",
    available: true,
    path: "/articles/truck-wheel-chock"
  },
  {
    slug: "warehouse-delivery-reception-sign",
    title: "物流倉庫の納品受付看板｜搬入口・待機場所・バースの案内文例",
    shortTitle: "納品受付と搬入口の看板",
    description: "初めての納品先でトラックが迷うとき、受付看板に何を書く？ 物流倉庫の搬入口、待機場所、バース番号の表示を受付方法別の文例と配置図で解説。入荷と出荷が別棟の例、仮設表示と常設看板も比較します。",
    category: "guide",
    categoryLabel: "物流施設・構内案内",
    thumbnail: "/images/logistics/dock.webp",
    date: "2026-12-31",
    readTime: "約6分",
    available: true,
    path: "/articles/warehouse-delivery-reception-sign"
  },
  {
    slug: "parking-block-sticker",
    title: "駐車場の車止めシール｜来客用・前向き駐車の表示と必要枚数",
    shortTitle: "車止めシールと駐車場の表示",
    description: "駐車場のコンクリートブロックに貼る車止めシールを5種類の文言で比較。縦75×横300mmが収まるかの測り方、来客用・契約者専用・前向き駐車の使い分け、4・8・12枚入りの必要数を計算できます。",
    category: "compare",
    categoryLabel: "店舗・駐車場用品",
    thumbnail: "/images/logistics/172786.jpg",
    date: "2026-12-31",
    readTime: "約6分",
    available: true,
    path: "/articles/parking-block-sticker"
  },
  {
    slug: "factory-floor-line-tape",
    title: "工場の床用ラインテープ｜50mm幅は何巻必要？色・剥離紙・貼り替えの選び方",
    shortTitle: "工場のラインテープの選び方",
    description: "工場や倉庫の床に引くラインテープを写真と品番で比較。33m巻・50m巻を通路の両側や置き場の寸法から試算し、50mmと75mmの幅、白・黄・トラ柄、剥離紙の有無、台車で剥がれる場合の見直し方を解説します。",
    category: "compare",
    categoryLabel: "工場・倉庫の床表示",
    thumbnail: "/images/floor-signs/factory-floor.jpg",
    date: "2026-12-31",
    readTime: "約7分",
    available: true,
    path: "/articles/factory-floor-line-tape",
  },
  {
    slug: "exhibition-booth-sign-size",
    title: "展示会ブースの看板サイズ｜1小間にバナーとバックパネルを置く寸法例",
    shortTitle: "展示会1小間の看板と配置例",
    description: "展示会の1小間に看板を何枚置ける？ 幅3mの例で、社名板、幅600・900mmのバナースタンド、バックパネル、受付台を比較。来場者の向きと台座の奥行きから、入れる場所と読める位置を確認します。",
    category: "guide",
    categoryLabel: "展示会・会場設営",
    thumbnail: "/images/floor-signs/exhibition-booth.jpg",
    date: "2026-12-31",
    readTime: "約5分",
    available: true,
    path: "/articles/exhibition-booth-sign-size",
  },
  {
    slug: "reception-sign-stand",
    title: "受付の案内板スタンド｜A3とA4、縦横と高さを8機種で比較",
    shortTitle: "受付の案内板スタンド8機種",
    description: "受付や展示会で使う差し替え式サインスタンドはA3とA4のどっち？ 常磐精工のフロアサインスタンド8機種を商品写真と全高で比較。通常型とロウの違い、印刷の向き、台座と通路の測り方を紹介します。",
    category: "compare",
    categoryLabel: "受付・店舗用品",
    thumbnail: "/images/floor-signs/078757.jpg",
    date: "2026-12-31",
    updated: "2027-01-01",
    readTime: "約5分",
    available: true,
    path: "/articles/reception-sign-stand",
  },
  {
    slug: "shop-entrance-change-sign",
    title: "工事中の入口変更のお知らせ｜営業中の店舗で使える例文と矢印看板の置き方",
    shortTitle: "改装中の入口案内と看板",
    description: "店舗の改装中に入口が変わるときの貼り紙・看板を、旧入口、通路の分岐、仮入口の3か所で解説。営業中、駐車場からの誘導、工期延長の文例と、案内板やコーン、仮囲いの選び方を紹介します。",
    category: "guide",
    categoryLabel: "改修工事・店舗案内",
    thumbnail: "/images/floor-signs/construction-site-gate.jpg",
    date: "2026-12-31",
    readTime: "約5分",
    available: true,
    path: "/articles/shop-entrance-change-sign",
  },
  {
    slug: "pedestrian-barrier-rental",
    title: "歩車道分離柵のレンタル｜ガードフェンスと仮設ガードレールの違い",
    shortTitle: "歩車道分離柵の種類とレンタル",
    description: "歩行者通路を区切る柵と、車両の逸脱に備える防護柵の違いを写真で比較。歩道工事の仮通路、駐車場の出入口、催事会場を例に、図面のどこを見て、延長・脚幅・連結材をどう伝えるかを解説します。",
    category: "compare",
    categoryLabel: "道路工事・歩車分離",
    thumbnail: "/images/field-planning/guardrail-site.webp",
    date: "2026-12-31",
    readTime: "約5分",
    available: true,
    path: "/articles/pedestrian-barrier-rental",
  },
  {
    slug: "outdoor-cable-protector-rental",
    title: "ケーブルプロテクターのレンタル｜屋外の配線に合うマット・スロープの選び方",
    shortTitle: "屋外のケーブル保護とレンタル",
    description: "イベントや工事で通路を横切る配線をどう養生する？ ケーブルガードマットと穴に通すコードプロテクターの違い、プラグの測り方、スロープの適合、離れた区間ごとの必要巻数を写真と寸法例で確認できます。",
    category: "guide",
    categoryLabel: "屋外イベント・仮設配線",
    thumbnail: "/images/field-planning/music-festival-cable-night-path.webp",
    date: "2026-12-31",
    readTime: "約5分",
    available: true,
    path: "/articles/outdoor-cable-protector-rental",
  },
  {
    slug: "event-security-camera-rental",
    title: "イベントの監視カメラレンタル｜待機列と入口を本部で見るには何台必要？",
    shortTitle: "イベントの監視カメラと本部の準備",
    description: "イベントの混雑状況を本部で確認するために、入口・受付・巡回班を例に必要なカメラ台数を整理。短期レンタルの機種、電源なし・Wi-Fiなしの違い、本部PCでの同時表示と前日テストを解説します。",
    category: "guide",
    categoryLabel: "催事の運営・警備",
    thumbnail: "/images/field-planning/music-festival-entry-queue.webp",
    date: "2026-12-31",
    readTime: "約5分",
    available: true,
    path: "/articles/event-security-camera-rental",
  },
  {
    slug: "roadwork-traffic-control-equipment",
    title: "道路工事の保安用品一覧｜交通規制の資材を拾う手順とレンタル明細の例",
    shortTitle: "道路工事の交通規制資材一覧と手配例",
    description: "道路工事の規制図から、工事看板、バリケード、仮設ガードレール、保安灯をどう数える？ 歩道の切り替えを例に、昼夜で残す物と撤去する物、付属品、手持ち分を引いたレンタル数を明細にまとめます。",
    category: "guide",
    categoryLabel: "道路工事・交通規制",
    thumbnail: "/images/field-planning/warehouse-storage-aisle.webp",
    date: "2026-12-30",
    readTime: "約6分",
    available: true,
    path: "/articles/roadwork-traffic-control-equipment",
  },
  {
    slug: "traffic-baton-battery-guide",
    title: "誘導棒の電池は単2？単3？｜型別の本数と警備灯のレンタル手配",
    shortTitle: "誘導棒の電池とレンタルの確認表",
    description: "交通誘導棒の電池サイズと必要本数を品番別に確認。単2形2本のGC型・GL型と3本のG&R、単3形を使う例を比較し、予備電池の数え方や、イベントで警備灯を借りるときに確認したい付属品を解説します。",
    category: "howto",
    categoryLabel: "交通誘導・警備用品",
    thumbnail: "/images/field-planning/baton-scene.jpg",
    date: "2026-12-30",
    readTime: "約5分",
    available: true,
    path: "/articles/traffic-baton-battery-guide",
  },
  {
    slug: "temporary-guardrail-rental",
    title: "仮設ガードレールのレンタル｜3m・5mの重量とリース料金の見方",
    shortTitle: "仮設ガードレールのレンタルと費用",
    description: "置き式の仮設ガードレールの重量は、グリーンクロスのH形鋼一体型・B種で3m約330kg、5m約550kg。出入口を残す割付例と、2工区の本数・重量を比較できる試算表で、運搬費を含むレンタル見積もりを準備できます。",
    category: "guide",
    categoryLabel: "道路工事の仮設資材",
    thumbnail: "/images/field-planning/guardrail-site.webp",
    date: "2026-12-27",
    updated: "2026-12-30",
    readTime: "約7分",
    available: true,
    path: "/articles/temporary-guardrail-rental",
  },
  {
    slug: "work-zone-demarcation",
    title: "作業区画の設置と明示｜立入禁止の表示例とバリケードの選び方",
    shortTitle: "作業区画の設置と立入禁止の表示例",
    description: "倉庫の荷下ろしや工場の点検で作業区画をどう作る？入口と迂回路の表示例、バリアリール・A型バリケード・仮設フェンスの違い、作業後の解除手順とレンタルの相談例を紹介します。",
    category: "guide",
    categoryLabel: "工場・倉庫の作業区画",
    thumbnail: "/images/articles/restricted-work-area-cone-fence.jpg",
    date: "2026-12-27",
    readTime: "約6分",
    available: true,
    path: "/articles/work-zone-demarcation",
  },
  {
    slug: "laser-level-slope-calculation",
    title: "レーザーレベルで勾配を出す｜水勾配の計算と受光器の合わせ方",
    shortTitle: "水勾配の計算とレーザーレベルの使い方",
    description: "レーザーレベルで水勾配を出す方法を、5mで2％下げる例で解説。水平距離と勾配から高低差と途中の測点ごとのスタッフ読みを計算し、水平モードと勾配設定機能の使い分けを確認できます。",
    category: "howto",
    categoryLabel: "測量・高さ管理",
    thumbnail: "/images/articles/one-person-leveling-rotary-laser-guide/exterior-grading-height-check.jpg",
    date: "2026-12-26",
    readTime: "約6分",
    available: true,
    path: "/articles/laser-level-slope-calculation",
  },
  {
    slug: "grinder-spark-protection",
    title: "グラインダーの火花対策｜飛散防止の衝立と養生シートの使い分け",
    shortTitle: "グラインダーの火花対策と衝立の選び方",
    description: "ディスクグラインダーの火花対策を、横への飛散・床への落下・隙間への回り込みに分けて解説。火花用衝立の実寸、遮光カーテンとの違い、作業前後の確認事項を場所ごとに確認できます。",
    category: "howto",
    categoryLabel: "研削作業の安全対策",
    thumbnail: "/images/articles/welding-spark-protection-sheet-selection/grinder-spark-screen-protection.webp",
    date: "2026-12-26",
    readTime: "約6分",
    available: true,
    path: "/articles/grinder-spark-protection",
  },
  {
    slug: "parking-lot-cone-placement",
    title: "駐車場のコーンの置き方｜1台分・連続した予約枠の本数と重りの選び方",
    shortTitle: "駐車場のコーンの置き方と本数",
    description: "私有地の駐車場で来客用の1台分を確保するには？カラーコーンとバーを置く位置を図で選び、出入口を空けたときの本数を試算できます。駐車禁止の表示、重りの寸法、短期レンタルの手配例も紹介します。",
    category: "howto",
    categoryLabel: "駐車場の管理",
    thumbnail: "/images/articles/color-cones-parking-lot-use.jpg",
    date: "2026-12-26",
    updated: "2027-01-01",
    readTime: "約5分",
    available: true,
    path: "/articles/parking-lot-cone-placement",
  },
  {
    slug: "night-work-light-rental",
    title: "夜間工事の投光器レンタル｜電源なしの現場で何台・何時間必要？",
    shortTitle: "夜間工事の投光器の台数と点灯時間",
    description: "夜間工事や工場の停電作業で充電式投光器をレンタルする前に、搬入口・通路・作業場所の点灯時間が重なる時間帯を試算。三脚式とバッテリー式の機種比較、連夜の充電、見積もりの伝え方まで解説します。",
    category: "guide",
    categoryLabel: "夜間の仮設照明",
    thumbnail: "/images/articles/tripod-led-floodlight-night-construction.jpg",
    date: "2026-12-26",
    readTime: "約6分",
    available: true,
    path: "/articles/night-work-light-rental",
  },
  { ...fanGuide, category: "guide", categoryLabel: "現場・倉庫の暑さ対策", readTime: "約8分", available: true },
  { ...tentGuide, category: "guide", categoryLabel: "現場・イベントの暑さ対策", readTime: "約8分", available: true },
  { ...wbgtGuide, category: "guide", categoryLabel: "暑さ指数の測定・記録", readTime: "約8分", available: true },
  { ...mistGuide, category: "guide", categoryLabel: "現場・イベントの暑さ対策", readTime: "約8分", available: true },
  { ...spotGuide, category: "guide", categoryLabel: "現場の暑さ対策", readTime: "約8分", available: true },
  { ...aedGuide, category: "guide", categoryLabel: "現場の救急・安全用品", readTime: "約10分", available: true },
  { ...intercomGuide, category: "guide", categoryLabel: "工事現場の連絡用品", readTime: "約8分", available: true },
  { ...pitaringGuide, category: "guide", categoryLabel: "道路工事の安全用品", readTime: "約6分", available: true },
  { ...deskGuide, category: "compare", categoryLabel: "商品比較ガイド", readTime: "約6分", available: true },
  ...Object.values(winterGuides),
  {
    ...spatterGuide,
    category: "compare",
    categoryLabel: "商品比較ガイド",
    readTime: "約6分",
    available: true,
  },
  {
    ...heatGuide,
    category: "howto",
    categoryLabel: "現場の手順書",
    readTime: "約8分",
    available: true,
  },
  ...Object.values(EC_GUIDES).map((guide): Article => ({
    slug: guide.slug,
    title: guide.title,
    shortTitle: guide.shortTitle,
    description: guide.description,
    category: "guide",
    categoryLabel: "商品比較ガイド",
    thumbnail: guide.image,
    date: EC_GUIDE_DATE,
    readTime: guide.readTime,
    available: true,
    path: `/articles/${guide.slug}`,
  })),
  ...Object.values(SAFETY_GUIDES).map((guide): Article => ({
    slug: guide.slug,
    title: guide.title,
    shortTitle: guide.shortTitle,
    description: guide.description,
    category: "guide",
    categoryLabel: "手配ガイド",
    thumbnail: guide.image,
    date: guide.publishedAt.slice(0, 10),
    updated: "updatedAt" in guide ? guide.updatedAt.slice(0, 10) : undefined,
    readTime: guide.readTime,
    available: true,
    path: `/articles/${guide.slug}`,
  })),
  {
    slug: "netis-safety-dx-rental",
    title: "重機接触防止・AI危険予知のNETIS登録機材まとめ｜高額な安全DXをレンタルで導入する方法",
    shortTitle: "安全DX機材のNETIS登録とレンタル導入",
    description: "重機接触防止センサー、AI危険予知（KY支援）、遠隔監視カメラなどの安全DX機材を工事期間中だけレンタル導入する方法を解説。令和6年改定後の最新NETIS加点ルールや熱中症対策のワンストップ手配まで網羅します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/netis-safety-dx-rental/hero-netis-safety-dx.webp",
    date: "2026-11-24",
    readTime: "約12分",
    available: true,
    path: "/articles/netis-safety-dx-rental",
  },
  {
    slug: "construction-safety-banner-guide",
    title: "工事現場の横幕・たれ幕の選び方｜安全標語・サイズ・取付方法",
    shortTitle: "工事現場の横幕・たれ幕の選び方",
    description: "安全第一の横幕、縦長のたれ幕、単管標識を掲示場所・文言・サイズ・素材で比較。GCセレクトの6商品から、取付方法とひもの付属有無まで確認できます。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/construction-safety-banner-guide/1148010208.jpg",
    date: "2026-11-14",
    readTime: "約9分",
    available: true,
    path: "/articles/construction-safety-banner-guide",
  },
  {
    slug: "marathon-event-safety-equipment",
    title: "マラソン大会の運営備品チェックリスト｜コーン・フェンス・案内看板の準備",
    shortTitle: "マラソン大会の運営備品チェックリスト",
    description: "大会主催者・運営担当者向けに、場所別の安全保安用品、コーンとフェンスの使い分け、案内看板の原稿、必要数の確認、レンタル・納品・撤去の準備を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/marathon-event-safety-equipment/course-crossing.webp",
    date: "2026-11-14",
    readTime: "約10分",
    available: true,
    path: "/articles/marathon-event-safety-equipment",
  },
  {
    slug: "safety-supplies-rental-guide",
    title: "安全用品レンタルは短期でも使える？料金・購入比較と見積もりの準備",
    shortTitle: "安全用品レンタルの料金・短期利用ガイド",
    description: "工事・イベント向け安全用品レンタルの選び方。カラーコーン・バリケード・工事看板などの付属品、配送回収を含む費用比較、購入との使い分けを解説。付属品と返却の確認付き。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/safety-supplies-rental-guide/rental-yard.webp",
    date: "2026-11-10",
    readTime: "約10分",
    available: true,
    path: "/articles/safety-supplies-rental-guide",
  },
  {
    slug: "genba-boukan-taisaku",
    title:
      "現場の防寒対策ガイド｜冬の建設現場の服装・電熱グッズ・詰所暖房と経費の扱い【2026年版】",
    shortTitle: "現場の防寒対策ガイド",
    description:
      "冬の建設現場の防寒対策を「人・場所・現場」の3層で整理。作業服メーカーの防寒ブルゾン8モデル比較、電熱ベストや手袋の選び方、詰所ヒーターの電気代試算、寒中コンクリート養生の一酸化炭素対策、2026年度の現場環境改善費（防寒対策の積み上げ上限100%）まで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/products/1124850038.jpg",
    date: "2026-10-16",
    readTime: "約24分",
    available: true,
    path: "/articles/genba-boukan-taisaku",
  },
  {
    slug: "grease-gun-pump-guide",
    title:
      "グリスポンプとグリスガンの違い｜手詰め・エア抜きと給脂口の選び方",
    shortTitle: "グリースガンとグリースポンプの選び方",
    description:
      "グリースガンとグリースポンプの違いから、手動・エア式・電動の選び方、ペール缶・ドラム缶用ポンプ、充填ポンプによる詰め替え、ニップルとノズルの合わせ方、グリースが出ないときのエア抜きまでを整備・保全の現場目線で解説。メーカー公表値をもとにした比較表つきです。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/products/ta009288-kh500s.jpg",
    date: "2026-10-09",
    updated: "2027-01-01",
    readTime: "約28分",
    available: true,
    path: "/articles/grease-gun-pump-guide",
  },
  {
    slug: "kigyo-bousai-bichiku-gimu",
    title:
      "企業の防災備蓄は義務？法律・条例の結論と必要量【2026年版】",
    shortTitle: "企業の防災備蓄は義務？",
    description:
      "企業の防災備蓄に全国一律の法的義務はありませんが、東京都条例の努力義務と労働契約法の安全配慮義務から、実務上は備えが求められます。2026年1月改定の内閣府ガイドライン、2026年3月公表の実態調査、11月発足の防災庁まで踏まえ、1人あたりの必要量、人数別の早見表、トイレ・電源・救護用品の選び方を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/products/6300046023.jpg",
    date: "2026-10-09",
    readTime: "約30分",
    available: true,
    path: "/articles/kigyo-bousai-bichiku-gimu",
  },
  {
    slug: "kigyo-suigai-taisaku-goods",
    title:
      "企業の水害対策グッズ｜止水板・土のうの必要数と選び方【2026年版】",
    shortTitle: "企業の水害対策グッズ",
    description:
      "工場・倉庫・店舗・事務所の水害対策グッズを「止める・逃がす・続ける・戻す」の4層で整理。入口幅と想定浸水深から止水板・土のうの必要数を出す計算例、2026年5月開始の新しい防災気象情報に合わせた社内タイムライン、蓄電池の容量計算までまとめました。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/products/6300027727.jpg",
    date: "2026-10-09",
    readTime: "約28分",
    available: true,
    path: "/articles/kigyo-suigai-taisaku-goods",
  },
  {
    slug: "khk-worm-wheel-guide",
    title:
      "KHKウォームホイールの選び方｜型番の見方・AG/BG/CGの違い・相手ウォームと交換のポイント【トラスコ中山取扱い】",
    shortTitle: "KHKウォームホイールの選び方",
    description:
      "小原歯車工業（KHK）のウォームホイールを、型番の読み方（AG2-30R1＝モジュール2・歯数30・右ねじれ1条）、AG・AGF・AGDL・BG・CGの材質と精度の違い、相手ウォームの組み合わせ、減速比の計算、摩耗時の交換手順まで解説。トラスコ中山（オレンジブック）取扱いの36型番早見表付き。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/khk-worm-wheel-guide/eyecatch.webp",
    date: "2026-10-08",
    readTime: "約22分",
    available: true,
    path: "/articles/khk-worm-wheel-guide",
  },
  {
    slug: "roller-cabinet-trusco",
    title:
      "TRUSCOローラーキャビネットの選び方｜TFRC・TRC型番の違いと引出し構成の早見表【全31モデル】",
    shortTitle: "TRUSCOローラーキャビネットの選び方",
    description:
      "トラスコ中山のローラーキャビネットを、型番の読み方（TFRC＝ブラック/オレンジ、TRC-R＝レッド、S＝仕切板付）、引出し4〜8段の構成、50・100・150mmの引出しに入る工具、デバイダーなどのオプション、搬入時の注意点まで解説。全31モデルの早見表付き。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/roller-cabinet-trusco/eyecatch.webp",
    date: "2026-10-08",
    readTime: "約24分",
    available: true,
    path: "/articles/roller-cabinet-trusco",
  },
  {
    slug: "saigai-bichiku-rack-trusco",
    title:
      "TRUSCO災害備蓄ラックの選び方｜M1.5・M2・M3型の違いとサイズ早見表【人数から台数を逆算】",
    shortTitle: "TRUSCO災害備蓄ラックの選び方",
    description:
      "トラスコ中山の災害備蓄ラックをM1.5型・M2型・M3型の耐荷重、間口・奥行・高さ、単体と連結の組み合わせで比較。従業員数から必要な台数を逆算する早見表、棚割りの例、固定と点検の注意点まで、防災担当者向けにまとめました。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/saigai-bichiku-rack-trusco/eyecatch.webp",
    date: "2026-10-08",
    readTime: "約22分",
    available: true,
    path: "/articles/saigai-bichiku-rack-trusco",
  },
  {
    slug: "store-torrential-rain-countermeasure-guide",
    title:
      "店舗の豪雨対策｜浸水・休業リスクを減らす事前準備と入口対策チェックリスト【2026年版】",
    shortTitle: "店舗の豪雨対策チェックリスト",
    description:
      "店舗 豪雨対策をテーマに、浸水・休業リスクを減らす事前準備、入口・シャッター別の止水対策、吸水補助、浸水後の足元装備まで整理。危険時は避難優先の運用ルールとチェックリスト付き。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/store-torrential-rain-countermeasure-guide/store-torrential-rain-countermeasure-guide-main.webp",
    date: "2026-09-18",
    readTime: "約20分",
    available: true,
    path: "/articles/store-torrential-rain-countermeasure-guide",
  },
  {
    slug: "kerosene-tank-selection-guide",
    title:
      "ホームタンクの容量は何リットル？灯油タンク95型・195型・490型の見方",
    shortTitle: "灯油タンクの容量と寸法を6機種で比較",
    description:
      "屋外のホームタンクは95型で89L、195型で198L、490型で436Lの例があります。型名・容積・容量の違いをダイケンの品番から解説。室内用を含む6機種の写真と寸法も比較できます。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/kerosene-tank-selection-guide/kerosene-tank-selection-hero.webp",
    date: "2026-09-18",
    updated: "2027-01-01",
    readTime: "約18分",
    available: true,
    path: "/articles/kerosene-tank-selection-guide",
  },
  {
    slug: "clamping-kit-t-slot-selection-guide",
    title:
      "クランピングキットの選び方｜T溝サイズ・ねじ径・フライス盤への適合を失敗しない比較ガイド【2026年版】",
    shortTitle: "クランピングキットの選び方｜T溝サイズ比較",
    description:
      "クランピングキットの選び方を、T溝サイズ・ねじ径・フライス盤への適合で解説。TRUSCOのCK-8、CK-10、CK-12A、CK-14、CK-16を比較し、どのサイズを選べばよいか分かりやすく整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/clamping-kit-t-slot-selection-guide/clamping-kit-hero.webp",
    date: "2026-09-16",
    readTime: "約20分",
    available: true,
    path: "/articles/clamping-kit-t-slot-selection-guide",
  },
  {
    slug: "hydraulic-jack-tonnage-selection-guide",
    title:
      "油圧ジャッキの選び方｜何トンを選ぶ？2t・5t・10t・20t・30tの違いと用途を解説【2026年版】",
    shortTitle: "油圧ジャッキの選び方｜何トンを選ぶ？",
    description:
      "油圧ジャッキは何トンを選べばいい？作業用品ナビが、2t・5t・10t・20t・30tの違い、最低高さ、ストローク、ボトルジャッキ・油圧シザースジャッキ・ポンプ式油圧ジャッキセットの選び方を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/hydraulic-jack-tonnage-selection-guide/hydraulic-jack-selection-hero.webp",
    date: "2026-09-16",
    readTime: "約22分",
    available: true,
    path: "/articles/hydraulic-jack-tonnage-selection-guide",
  },
  {
    slug: "store-flood-countermeasure-bcp-guide",
    title:
      "店舗の浸水対策｜入口・シャッターを守る水害対策と営業再開までの備え【2026年版】",
    shortTitle: "店舗の浸水対策と水害BCP",
    description:
      "店舗の浸水対策を、平時・大雨前・浸水リスク上昇時・営業再開の4フェーズで解説。自動ドア・シャッター・通用口への止水板、吸水土のう、防水書類保管、在庫移動まで、路面店・小売店・飲食店が事前に準備したい水害対策を整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/store-flood-countermeasure-bcp-guide/store-flood-preparation-entrance.webp",
    date: "2026-09-03",
    readTime: "約24分",
    available: true,
    path: "/articles/store-flood-countermeasure-bcp-guide",
  },
  {
    slug: "farm-machinery-battery-charger-selection-guide",
    title:
      "農機のバッテリー充電器の選び方｜トラクター・コンバインの12V/24V・Ah・セルスタート【2026年版】",
    shortTitle: "農機のバッテリー充電器の選び方",
    description:
      "トラクター・コンバイン・田植機など農機のバッテリー充電器をどう選ぶか解説。12V/24V、バッテリー容量Ah、急速充電、セルスタート、長期保管の違いを整理し、日動工業NB-40・NB-50・NB-60・NB-120・NB-200を農機サイズ別に紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/farm-machinery-battery-charger-selection-guide/farm-machine-season-start-battery-check.webp",
    date: "2026-09-03",
    readTime: "約22分",
    available: true,
    path: "/articles/farm-machinery-battery-charger-selection-guide",
  },
  {
    slug: "nichido-super-booster-battery-charger-guide",
    title:
      "スーパーブースターとは？日動工業NB-40・50・60・120・200を12V/24V・セルスタート電流で比較【2026年版】",
    shortTitle: "スーパーブースター NBシリーズ比較",
    description:
      "日動工業の急速充電器「スーパーブースター」を比較。NB-40・NB-50・NB-60・NB-120・NB-200について、12V/24V、適合バッテリー容量、充電電流、セルスタート電流、タイマー、重量の違いを整理。普通車・農機・大型農機・トラック・重機でどの型式を選ぶかを解説します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail:
      "/images/articles/nichido-super-booster-battery-charger-guide/super-booster-battery-charger-workshop.webp",
    date: "2026-09-03",
    readTime: "約22分",
    available: true,
    path: "/articles/nichido-super-booster-battery-charger-guide",
  },
  {
    slug: "power-tool-voltage-drop-portable-transformer-guide",
    title:
      "電動工具の電圧降下対策｜200Vしかない現場で100V工具を使う方法とTRUSCO TPT-30BD【2026年版】",
    shortTitle: "電動工具の電圧降下対策とTPT-30BD",
    description:
      "100V電動工具のパワー不足や長い延長コードでの電圧降下、200Vしかない工事現場で100V工具を使う方法を解説。TRUSCO TPT-30BD（764-4639）の3kVA・30A、100V/115V出力、個別コンセント上限、昇圧・降圧の意味まで購入前に整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/power-tool-voltage-drop-portable-transformer-guide/power-tool-voltage-drop-worksite-hero.webp",
    date: "2026-09-02",
    readTime: "約18分",
    available: true,
    path: "/articles/power-tool-voltage-drop-portable-transformer-guide",
  },
  {
    slug: "relay-knocker-rkv-rkd-selection-guide",
    title:
      "リレーノッカーとは？ホッパーの粉体付着・閉塞に使うRKV/RKDの違いと選び方【2026年版】",
    shortTitle: "リレーノッカーとは？RKV/RKDの違いと選び方",
    description:
      "リレーノッカーとは何か、ホッパー・サイロ・シュートの粉体付着や閉塞にどう使うかを解説。EXENのRKVバイブタイプとRKDダイレクトタイプの違い、平面/曲面取付、RKV20P・RKV30PB・RKV60PB・RKD60PBなどの打撃エネルギーを比較し、AOC-1Bによる制御まで購入前に整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/relay-knocker-rkv-rkd-selection-guide/relay-knocker-powder-hopper-hero.webp",
    date: "2026-09-02",
    readTime: "約26分",
    available: true,
    path: "/articles/relay-knocker-rkv-rkd-selection-guide",
  },
  {
    slug: "compact-thermal-camera-flir-c5-c3x-guide",
    title:
      "コンパクトサーモグラフィカメラの選び方｜FLIR C5・C3-Xの違いと設備点検での使い分け【2026年版】",
    shortTitle: "コンパクトサーモグラフィカメラの選び方",
    description:
      "コンパクトサーモグラフィカメラを設備点検・電気点検・建物診断に使いたい方向けに、FLIR C5（89401-0202）とC3-X（90501-0201）を徹底比較。160×120と128×96の違い、400℃/300℃、MSX、Wi-Fi、FLIR Ignite、1-Touch Level/Span、IP54、放射率の注意点まで購入前に知りたい情報を整理します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail:
      "/images/articles/compact-thermal-camera-flir-c5-c3x-guide/compact-thermal-camera-facility-inspection.webp",
    date: "2026-09-02",
    readTime: "約22分",
    available: true,
    path: "/articles/compact-thermal-camera-flir-c5-c3x-guide",
  },
  {
    slug: "duct-cutter-types-selection-guide",
    title:
      "ダクトカッターとは？エアコン・配線ダクトの種類と選び方｜おすすめ8機種を用途別比較【2026年版】",
    shortTitle: "ダクトカッターの種類と選び方",
    description:
      "ダクトカッターは、エアコン配管化粧カバー用、配線ダクト・モール用、電線引出口加工用で選ぶ工具が異なます。TOP DC-100M/DC-120PJ、MCC ADC-101、Victor VD2100/2200、Merry LDC110/SX25、篠原電機DCF-80を用途・対応ダクト・切断能力で比較。使い方、冬の割れ対策、替刃の選び方まで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/duct-cutter-types-selection-guide/duct-cutter-guide-hero.webp",
    date: "2026-09-01",
    readTime: "約24分",
    available: true,
    path: "/articles/duct-cutter-types-selection-guide",
  },
  {
    slug: "air-riveter-how-to-choose-guide",
    title:
      "エアリベッターとは？使い方・仕組み・選び方｜ロブスターR2A1/R2A2など用途別に比較【2026年版】",
    shortTitle: "エアリベッターとは？使い方・仕組み・選び方",
    description:
      "エアリベッターとは何か、ブラインドリベットが締結される仕組み、基本の使い方、コンプレッサー条件、リベット径・材質による選び方を解説。ロブテックスR2A1/R2A2、TRUSCO TAR-270、アストロプロダクツを比較し、「切れない」「マンドレルが詰まる」ときの確認点、コードレスとの違いまで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/air-riveter-how-to-choose-guide/air-riveter-blind-rivet-workshop-hero.webp",
    date: "2026-09-01",
    readTime: "約24分",
    available: true,
    path: "/articles/air-riveter-how-to-choose-guide",
  },
  {
    slug: "asco-chikudenmaru-kps-0202-complete-guide",
    title:
      "アスコの蓄電丸 KPS-0202とは？IP65・2160Wh・使い方・ソーラー充電まで徹底解説【2026年版】",
    shortTitle: "アスコの蓄電丸 KPS-0202徹底解説",
    description:
      "アスコのポータブル電源「蓄電丸 KPS-0202」を徹底解説。定格2160Wh・2000W、使用中IP65、IK09、UPS、最大5台並列、ソーラー最大800W、Wi-Fi、低温時の制限、充電しながら使用する際の1500W制限、長期保管方法まで取扱説明書をもとに網羅します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/asco-chikudenmaru-kps-0202-complete-guide/chikudenmaru-worksite-power-concept.webp",
    date: "2026-08-31",
    readTime: "約25分",
    available: true,
    path: "/articles/asco-chikudenmaru-kps-0202-complete-guide",
  },
  {
    slug: "pipe-welding-alignment-clamp-guide",
    title:
      "パイプ溶接の芯出し方法｜配管の固定・開先・仮付けを安定させる治具の選び方【2026年版】",
    shortTitle: "パイプ溶接の芯出し方法",
    description:
      "パイプ溶接の芯出しは、溶接前の支持・固定・開先間隔・仮付けまでセットで考えることが重要です。国土交通省の管溶接仕様を踏まえ、WOC6/12、ISK-PC170E、WV6B、CPA60/120など芯出し治具の違いを適応径・作業性で比較。開先加工機やフランジ直角確認まで実務向けに整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/pipe-welding-alignment-clamp-guide/pipe-welding-alignment-clamp-hero.webp",
    date: "2026-08-31",
    readTime: "約20分",
    available: true,
    path: "/articles/pipe-welding-alignment-clamp-guide",
  },
  {
    slug: "car-emergency-kit-disaster-preparedness-guide",
    title:
      "車の防災グッズは何を常備する？地震・大雪・立ち往生に備える車載リストと「置きっぱなしNG」品【2026年版】",
    shortTitle: "車の防災グッズで必要なもの",
    description:
      "車に常備する防災グッズは何が必要？地震・大雪・立ち往生・水没など4つの場面から、脱出ハンマー、簡易トイレ、ブランケット、非常食などを整理。車載防災セット3種の違い、真夏の車内へ置きっぱなしにしない物、社用車の備えまで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/car-emergency-kit-disaster-preparedness-guide/car-disaster-emergency-kit-hero.webp",
    date: "2026-08-31",
    readTime: "約22分",
    available: true,
    path: "/articles/car-emergency-kit-disaster-preparedness-guide",
  },
  {
    slug: "corporate-disaster-stockpile-list-guide",
    title:
      "企業・施設の防災備蓄品リスト完全版｜蓄電池・簡易トイレ・非常食・防災セットまで総合解説【2026年版】",
    shortTitle: "企業・施設の防災備蓄品リスト",
    description:
      "企業・施設・事務所の防災備蓄品を何から揃えるべきか迷う方向けに、蓄電池、テント・間仕切り、防災マット、防災毛布、非常食、防災セット、簡易トイレ、防災グッズの選び方を総合解説。GC-select掲載商品もカテゴリ別に紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/bosai/hero.jpg",
    date: "2026-09-01",
    readTime: "約24分",
    available: true,
    path: "/articles/corporate-disaster-stockpile-list-guide",
  },
  {
    slug: "bear-spray-environment-ministry-requirements-guide",
    title:
      "環境省のクマ撃退スプレー推奨要件とは？6項目と選び方・性能比較【2026年版】",
    shortTitle: "クマ撃退スプレーの環境省推奨要件",
    description:
      "2026年8月に環境省が公表したクマ撃退スプレーの推奨要件を、CRC濃度1.0〜2.0％程度、噴射距離7.5m程度以上、噴射時間6秒程度以上、霧状噴射、安全装置・携行ケース、使用期限まで分かりやすく解説。熊よけスプレーを価格だけで選ばないための比較ポイントを整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/bear-spray-environment-ministry-requirements-guide/bear-spray-environment-requirements-hero.webp",
    date: "2026-08-28",
    readTime: "約18分",
    available: true,
    path: "/articles/bear-spray-environment-ministry-requirements-guide",
  },
  {
    slug: "cable-rack-cutting-hydraulic-tool-guide",
    title:
      "ケーブルラックの切断を効率化するには？専用カッターとコードレス電動油圧式圧着工具の選び方【2026年版】",
    shortTitle: "ケーブルラック切断工具の選び方",
    description:
      "ケーブルラックの親桁を現場で切断するとき、バンドソー・切削工具・専用ラックカッターをどう使い分けるかを解説。QR/SR、バリ・切り粉、コードレス電動油圧式圧着工具とアタッチメントの組み合わせまで電気工事向けに整理します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/cable-rack-cutting-hydraulic-tool-guide/cable-rack-cutting-electrical-work-hero.webp",
    date: "2026-08-28",
    readTime: "約20分",
    available: true,
    path: "/articles/cable-rack-cutting-hydraulic-tool-guide",
  },
  {
    slug: "workwear-rainwear-water-repellent-restoration-guide",
    title:
      "作業着・レインウェアの撥水を復活させるには？生地用撥水スプレーの選び方と長持ちさせるコツ【2026年版】",
    shortTitle: "作業着・レインウェアの撥水復活",
    description:
      "レインウェアや作業着の撥水が弱くなった時に、洗濯・熱処理・生地用撥水スプレーでどう復活させるかを解説。TU-100/TU-300 生地用超撥水剤 HAJIKU の違い、サイズ選び、繊維素材への使い方の考え方まで分かりやすく整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/workwear-rainwear-water-repellent-restoration-guide/workwear-rainwear-water-repellent-hero.webp",
    date: "2026-08-21",
    readTime: "約16分",
    available: true,
    path: "/articles/workwear-rainwear-water-repellent-restoration-guide",
  },
  {
    slug: "company-car-interior-cleaning-routine-guide",
    title: "社用車の車内清掃｜作業車の砂・泥対策と短時間で続く掃除ルール",
    shortTitle: "社用車・作業車の車内清掃",
    description: "社用車の足元に残る砂や泥を減らすには？ 作業車に乗る前の泥落とし、利用後の清掃、シートの隙間やマットの掃除、小型掃除機の選び方を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/company-car-interior-cleaning-routine-guide/company-car-interior-quick-cleaning-hero.webp",
    date: "2026-08-20",
    updated: "2026-12-31",
    readTime: "約18分",
    available: true,
    path: "/articles/company-car-interior-cleaning-routine-guide",
  },
  {
    slug: "portable-power-solar-charging-worksite-guide",
    title:
      "屋外現場でポータブル電源を長く使うには？充電切れ対策と200Wソーラーパネルの運用【2026年版】",
    shortTitle: "ポータブル電源の充電切れ対策",
    description:
      "工事現場・屋外イベントなど、コンセントが取れない場所でポータブル電源を長く使うための考え方を解説。消費Whとソーラーで補えるWhの計算、200Wパネル、互換性、設置・安全面まで法人向けに整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/portable-power-solar-charging-worksite-guide/worksite-portable-power-solar-charging-hero.webp",
    date: "2026-08-20",
    readTime: "約22分",
    available: true,
    path: "/articles/portable-power-solar-charging-worksite-guide",
  },
  {
    slug: "company-flood-stockpile-sandbag-guide",
    title:
      "会社・工場の水害対策で何を備蓄する？土のう・吸水土のうの選び方と配置・運用【2026年版】",
    shortTitle: "会社・工場の水害対策備蓄と土のう",
    description:
      "会社・工場・倉庫の水害対策で、土のうは何を何袋備えるべきか。普通土のう・吸水土のう・耐候性土のう・大型土のうの違いを、保管場所、設置人員、初動手順まで含めて実務目線で整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/company-flood-stockpile-sandbag-guide/company-flood-preparation-sandbags-hero.jpg",
    date: "2026-08-12",
    readTime: "約28分",
    available: true,
    path: "/articles/company-flood-stockpile-sandbag-guide",
  },
  {
    slug: "cart-handle-hand-pinch-prevention-guide",
    title:
      "台車で手を挟む事故を防ぐには？ハンドルまわりの安全対策と用途別台車の選び方【2026年版】",
    shortTitle: "台車で手を挟む事故を防ぐには？",
    description:
      "台車やカゴ台車で手を挟むヒヤリハットを減らしたい方向けに、ハンドルまわりの安全対策をわかりやすく解説。台車用緩衝材「おててまもるくん」の特長・取り付け方・適した現場に加え、樹脂製台車、折りたたみ台車、平台車、金網台車など用途別の選び方も紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/cart-handle-hand-pinch-prevention-guide/cart-handle-safety-hero.jpg",
    date: "2026-08-12",
    readTime: "約22分",
    available: true,
    path: "/articles/cart-handle-hand-pinch-prevention-guide",
  },
  {
    slug: "ratchet-narrow-space-fastening-zyklop-guide",
    title:
      "狭い場所のボルト締めを速くするには？首振り・早回しラチェットの選び方とWeraサイクロップ比較【2026年版】",
    shortTitle: "狭い場所のボルト締めを速くするには？",
    description:
      "狭い場所でラチェットを振れない、ボルト締めに時間がかかる現場向けに、首振り・薄型・早回しラチェットの選び方を解説。WeraサイクロップのSpeed・Metal・Hybrid・Miniの違い、1/4・3/8・1/2の使い分け、セット選びまで実務目線で整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/ratchet-narrow-space-fastening-zyklop-guide/narrow-space-ratchet-work-hero.jpg",
    date: "2026-08-12",
    readTime: "約26分",
    available: true,
    path: "/articles/ratchet-narrow-space-fastening-zyklop-guide",
  },
  {
    slug: "wire-cutting-work-efficiency-guide",
    title:
      "電線の切断作業を効率化するには？太いケーブルで手が疲れる原因と工具の見直し方【2026年版】",
    shortTitle: "電線の切断作業を効率化するには？",
    description:
      "太い電線やケーブルの切断で手が疲れる、時間がかかる、工具の持ち替えが多い現場向けに、手動・長柄・ラチェット・充電式・コード式をどう使い分けるかを解説。切断回数、線種・サイズ、作業姿勢、電源・バッテリ管理から省力化の判断基準を整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/wire-cutting-work-efficiency-guide/wire-cutting-efficiency-hero.jpg",
    date: "2026-08-17",
    readTime: "約22分",
    available: true,
    path: "/articles/wire-cutting-work-efficiency-guide",
  },
  {
    slug: "manual-press-fit-work-efficiency-guide",
    title:
      "圧入の手作業を効率化するには？ハンドプレスの選び方とラックピニオン・トグルの違い【2026年版】",
    shortTitle: "圧入の手作業を効率化するには？ハンドプレスの選び方",
    description:
      "ベアリング・シャフト・ピンなどの圧入や、カシメ・打抜きの手作業を効率化したい方向けに、ハンドプレスの選び方を解説。ラックピニオン式とトグル式の違い、推力・ストローク・ワークハイトの見方、仲精機の代表モデル、治具と作業台の考え方まで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/manual-press-fit-work-efficiency-guide/manual-press-fit-work-efficiency-hero.jpg",
    date: "2026-08-12",
    readTime: "約24分",
    available: true,
    path: "/articles/manual-press-fit-work-efficiency-guide",
  },
  {
    slug: "honey-heatstroke-prevention-guide",
    title:
      "はちみつは熱中症対策になる？はちみつ水・塩・レモンの考え方【2026年版】",
    shortTitle: "はちみつは熱中症対策になる？",
    description:
      "はちみつは熱中症対策に使える？文部科学省の食品成分表をもとに、はちみつの糖質・ナトリウム量、はちみつ水や塩・レモンとの組み合わせ、市販の水分・塩分補給品との使い分けを解説。暑い現場でのプレクーリングや身体冷却も紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/honey-heatstroke-prevention-guide/honey-heatstroke-worksite-hero.jpg",
    date: "2026-08-09",
    readTime: "約18分",
    available: true,
    path: "/articles/honey-heatstroke-prevention-guide",
  },
  {
    slug: "work-helmet-sweat-hygiene-guide",
    title:
      "作業用ヘルメットの汗・蒸れ対策｜汗が目に入る・臭い・ベタつきを減らすインナーの選び方【2026年版】",
    shortTitle: "作業用ヘルメットの汗・蒸れ対策",
    description:
      "作業用ヘルメットの汗・蒸れ・臭いが気になる現場向けに、汗取りバンド、吸汗速乾インナー、消臭タイプ、使い捨て衛生キャップ、冷感インナーの違いを解説。高通気ヘルメットへの切り替え判断や法人支給の選び方まで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/work-helmet-sweat-hygiene-guide/work-helmet-sweat-control-hero.jpg",
    date: "2026-08-09",
    readTime: "約26分",
    available: true,
    path: "/articles/work-helmet-sweat-hygiene-guide",
  },
  {
    slug: "roller-cabinet-tool-storage-workflow-guide",
    title:
      "工具収納はローラーキャビネットで改善できる？工具箱・ワゴン・作業台との違いと選び方【2026年版】",
    shortTitle: "工具収納はローラーキャビネットで改善できる？",
    description:
      "工具が片付かない工場・整備現場向けに、ローラーキャビネットの選び方を解説。工具箱・ワゴン・作業台との違い、引出し構成、仕切板・サイドテーブル・サイドポケットの活用、導入前チェックポイントまで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/roller-cabinet-tool-storage-workflow-guide/roller-cabinet-tool-storage-hero.jpg",
    date: "2026-08-09",
    readTime: "約24分",
    available: true,
    path: "/articles/roller-cabinet-tool-storage-workflow-guide",
  },
  {
    slug: "safety-glasses-single-vs-double-lens-selection-guide",
    title:
      "保護メガネは一眼型・二眼型どっち？違いと作業別の選び方【2026年版】",
    shortTitle: "保護メガネは一眼型・二眼型どっち？",
    description:
      "一眼型と二眼型の保護メガネは何が違うのか。研磨・切削・草刈り・工場作業を想定し、飛来方向、粉じん、フィット、度付きメガネ併用、曇り、JIS規格から選び方を解説。オーバーグラスや特殊用途品も整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/safety-glasses-single-vs-double-lens-selection-guide/safety-glasses-single-double-hero.jpg",
    date: "2026-08-09",
    readTime: "約28分",
    available: true,
    path: "/articles/safety-glasses-single-vs-double-lens-selection-guide",
  },
  {
    slug: "truck-bed-rain-protection-storage-sheet-guide",
    title:
      "トラック荷台の雨対策｜工具・資材を濡らさないアルミBOXとトラックシートの選び方【2026年版】",
    shortTitle: "トラック荷台の雨対策（アルミBOX・シート）",
    description:
      "軽トラ・平ボディの荷台で工具や資材を雨から守る方法を解説。アルミ製BOX、トラックシート、ロープ、補修材の役割分担とサイズ選び、雨水がたまる失敗、法人車両での標準化まで実務目線で整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/truck-bed-rain-protection-storage-sheet-guide/truck-bed-rain-protection-hero.jpg",
    date: "2026-08-09",
    updated: "2026-12-31",
    readTime: "約22分",
    available: true,
    path: "/articles/truck-bed-rain-protection-storage-sheet-guide",
  },
  {
    slug: "factory-warehouse-flood-entry-protection-guide",
    title:
      "工場・倉庫の浸水対策｜シャッター・搬入口を守る止水板と土のう代替品の選び方【2026年版】",
    shortTitle: "工場・倉庫の浸水対策（止水板・吸水土のう）",
    description:
      "工場・倉庫の浸水対策を、シャッター・搬入口・通用口など水の侵入口から解説。止水板・簡易パネル・吸水土のうを、幅、高さ、床条件、設置人数、保管性で比較し、選び方・備蓄・設置訓練まで実務的に整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/factory-warehouse-flood-entry-protection-guide/factory-warehouse-flood-barrier-hero.webp",
    date: "2026-08-09",
    readTime: "約24分",
    available: true,
    path: "/articles/factory-warehouse-flood-entry-protection-guide",
  },
  {
    slug: "grinder-polishing-dust-control-mask-guide",
    title:
      "グラインダー・研磨作業の粉じん対策｜防じんマスクと集じんの選び方【2026年版】",
    shortTitle: "グラインダー粉じん対策と防じんマスク",
    description:
      "グラインダー・サンダー・研磨・バリ取りで舞う粉じんをどう減らすかを、集じん・局所排気・防じんマスクの順に整理。DS2・RL3、使い捨て式と取替え式、排気弁、フィットテスト、交換管理まで2026年の厚労省情報をもとに解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/grinder-polishing-dust-control-mask-guide/grinder-dust-control-hero.jpg",
    date: "2026-08-07",
    readTime: "約26分",
    available: true,
    path: "/articles/grinder-polishing-dust-control-mask-guide",
  },
  {
    slug: "cut-resistant-glove-level-selection-guide",
    title:
      "耐切創手袋はどう選ぶ？レベルC・D・手袋・腕カバー・下履きの使い分け【2026年版】",
    shortTitle: "耐切創手袋のレベルと選び方",
    description:
      "耐切創手袋の選び方を、レベルC・D、PU・ニトリル・アラミド、下履き、腕カバー、前掛けまで含めて解説。板金・ガラス・金属バリ・開梱作業の切創対策に役立つ記事です。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/cut-resistant-glove-level-selection-guide/cut-resistant-glove-selection-hero.jpg",
    date: "2026-08-07",
    readTime: "約24分",
    available: true,
    path: "/articles/cut-resistant-glove-level-selection-guide",
  },
  {
    slug: "protective-gloves-types-selection-guide",
    title:
      "保護手袋の種類を用途別に解説｜耐切創・耐熱・防振・使い捨ての違いと選び方【2026年版】",
    shortTitle: "保護手袋の種類と選び方",
    description:
      "保護手袋の種類を危険源から逆引きで解説。一般作業用、耐切創、耐熱・溶接、防振、化学防護、使い捨て、電気絶縁用の違いと選び方を整理し、GC-select掲載商品も比較。ボール盤など手袋を着用してはいけない作業も紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/protective-gloves-types-selection-guide/protective-gloves-types-hero.webp",
    date: "2026-09-01",
    readTime: "約26分",
    available: true,
    path: "/articles/protective-gloves-types-selection-guide",
  },
  {
    slug: "factory-heating-not-effective-heater-guide",
    title:
      "工場・倉庫で暖房が効かない原因は？熱風・遠赤外線・ヒーターベストの寒さ対策【2026年版】",
    shortTitle: "工場・倉庫で暖房が効かない原因と対策",
    description:
      "工場や倉庫で暖房を強くしても足元が寒い原因を、高天井・シャッター・広い空間・作業者移動から解説。熱風式・放射式・遠赤外線・屋外ガスヒーター・ヒーターベストを3層で使い分けます。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/factory-heating-not-effective-heater-guide/factory-warehouse-heating-not-effective-hero.jpg",
    date: "2026-08-07",
    readTime: "約28分",
    available: true,
    path: "/articles/factory-heating-not-effective-heater-guide",
  },
  {
    slug: "factory-spot-heating-far-infrared-electric-heater-guide",
    title:
      "工場のスポット暖房｜高天井・倉庫で使う遠赤外線電気ヒーターの選び方【2026年】",
    shortTitle: "工場のスポット暖房｜遠赤外線電気ヒーターの選び方",
    description:
      "工場・倉庫で暖房をつけても寒い原因と、作業者がいる場所だけを暖めるスポット暖房の考え方を解説。遠赤外線電気ヒーターの特徴、100V・単相200V・3相200V、床置き・天吊りの違いを法人向けに比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/factory-spot-heating-far-infrared-electric-heater-guide/factory-spot-heating-far-infrared-hero.webp",
    date: "2026-08-28",
    readTime: "約18分",
    available: true,
    path: "/articles/factory-spot-heating-far-infrared-electric-heater-guide",
  },
  {
    slug: "battery-hydraulic-multifunction-tool-selection-guide",
    title:
      "充電油圧式多機能工具はどう選ぶ？圧着・切断・打ち抜きを1台にまとめる導入判断【2026年版】",
    shortTitle: "充電油圧式多機能工具の選び方",
    description:
      "泉 S7GM200R・S7GM250R・RECLI1460MS1・Panasonic EZ46A4XBを例に、充電油圧式多機能工具の選び方を解説。圧着・切断・打ち抜きを1台にまとめる考え方や、本体のみと周辺資産の比較ポイントを整理します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/battery-hydraulic-multifunction-tool-selection-guide/battery-hydraulic-multitool-hero.jpg",
    date: "2026-08-06",
    readTime: "約22分",
    available: true,
    path: "/articles/battery-hydraulic-multifunction-tool-selection-guide",
  },
  {
    slug: "electrical-crimping-work-efficiency-guide",
    title:
      "電線の圧着作業を効率化するには？手動工具から充電式圧着器へ切り替える判断基準【2026年版】",
    shortTitle: "圧着作業の効率化ガイド",
    description:
      "電線の圧着作業で手が疲れる、太い電線の端末処理に時間がかかる方へ。手動工具から充電式圧着器へ切り替える判断基準、小型端子・14〜60・14〜250・150〜325㎟の使い分けを解説します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/electrical-crimping-work-efficiency-guide/electrical-crimping-efficiency-hero.jpg",
    date: "2026-08-06",
    readTime: "約24分",
    available: true,
    path: "/articles/electrical-crimping-work-efficiency-guide",
  },
  {
    slug: "night-patrol-work-light-selection",
    title:
      "夜間巡回のライトはどう選ぶ？警備・設備点検・停電対応で使い分ける懐中電灯・ヘッドライト【2026年版】",
    shortTitle: "夜間巡回のライトの選び方",
    description:
      "夜間巡回や暗所点検に使うライトを、懐中電灯・ヘッドライト・マグネット作業灯・警告灯・防爆ライトに分けて解説。明るさ、照射距離、点灯時間、充電方式も比較します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/night-patrol-work-light-selection/night-patrol-work-light-hero.jpg",
    date: "2026-08-05",
    readTime: "約22分",
    available: true,
    path: "/articles/night-patrol-work-light-selection",
  },
  {
    slug: "machine-soundproof-box-acoustic-material-guide",
    title:
      "防音ボックスの吸音材はどう選ぶ？コンプレッサー・発電機・機械カバーの騒音対策とカームフレックス比較【2026年版】",
    shortTitle: "防音ボックスの吸音材の選び方",
    description:
      "防音ボックスの内側に貼る吸音材を探している方向けに、吸音・遮音・制振の違い、コンプレッサー・発電機・機械カバーでの選び方、カームフレックスF-4LF・F-4・F-55・F-6の違いを解説します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/machine-soundproof-box-acoustic-material-guide/machine-soundproof-box-acoustic-material-hero.jpg",
    date: "2026-08-05",
    readTime: "約22分",
    available: true,
    path: "/articles/machine-soundproof-box-acoustic-material-guide",
  },
  {
    slug: "foam-gap-filling-urethane-spray-guide",
    title:
      "発泡ウレタンで隙間埋めする方法｜配管・窓枠・貫通部の使い分けと失敗しない選び方【2026年版】",
    shortTitle: "発泡ウレタンで隙間埋めする方法",
    description:
      "発泡ウレタンで隙間埋めしたい方向けに、340ml・750ml・ハイスペック・ガンタイプの違い、配管・窓枠・貫通部での使い分け、専用ガンや洗浄剤の必要性まで解説します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/foam-gap-filling-urethane-spray-guide/urethane-foam-gap-filling-hero.jpg",
    date: "2026-08-05",
    readTime: "約18分",
    available: true,
    path: "/articles/foam-gap-filling-urethane-spray-guide",
  },
  {
    slug: "one-person-leveling-rotary-laser-guide",
    title: "回転レーザーレベルの使い方｜一人でレベル出しする手順と高さの読み方",
    shortTitle: "回転レーザーで一人でレベル出し",
    description: "回転レーザーレベルで一人で高さを出す方法を、基準点の読み、受光器の合わせ方、目標高の計算例で解説。オートレベルや墨出し器との違い、測量器具のセットとレンタル相談の確認点も紹介します。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail:
      "/images/articles/one-person-leveling-rotary-laser-guide/one-person-leveling-rotary-laser-hero.jpg",
    date: "2026-08-05",
    updated: "2026-12-31",
    readTime: "約9分",
    available: true,
    path: "/articles/one-person-leveling-rotary-laser-guide",
  },
  {
    slug: "workwear-heat-measures-procurement-guide",
    title:
      "暑さ対策の作業服は“服だけ”で選ばない。法人が失敗しない支給設計と現場別の組み合わせ【2026年版】",
    shortTitle: "暑さ対策の作業服は“服だけ”で選ばない",
    description:
      "暑さ対策の作業服を検討している法人向けに、水冷服・冷却ビブス・保冷剤・補給用品・休憩所設備・WBGT計まで含めた支給設計の考え方を解説します。",
    category: "guide",
    categoryLabel: "熱中症・暑さ対策",
    thumbnail:
      "/images/articles/workwear-heat-measures-procurement-guide/workwear-procurement-hero.jpg",
    date: "2026-08-04",
    readTime: "約20分",
    available: true,
    path: "/articles/workwear-heat-measures-procurement-guide",
  },
  {
    slug: "welding-spark-protection-sheet-selection",
    title: "溶接の火花養生のやり方｜床・壁・開口部と階下の確認、シートの選び方",
    shortTitle: "溶接・溶断の火花養生",
    description: "溶接・溶断の火花養生を、床の隙間、壁の裏、階下、風のある屋外に分けて解説。スパッタシート2号・4号・6号の実寸、JIS A 1323、火気作業後の点検と見積もり例を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/welding-spark-protection-sheet-selection/spatter-sheet-types-comparison.webp",
    date: "2026-08-04",
    updated: "2026-12-26",
    readTime: "約7分",
    available: true,
    path: "/articles/welding-spark-protection-sheet-selection",
  },
  {
    slug: "food-factory-boots-drying-management",
    title: "食品工場の長靴乾燥｜業務用ドライヤー30・40・50足の選び方",
    shortTitle: "食品工場の長靴乾燥と必要足数",
    description: "食品工場で洗った長靴が乾かない場合の水切りと保管、従業員と見学者の長靴が重なる時間の数え方。業務用長靴ドライヤー30・40・50足用の寸法や電源を比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/food-factory-boots-drying-management/food-factory-boots-drying-hero.webp",
    date: "2026-08-04",
    updated: "2026-12-31",
    readTime: "約18分",
    available: true,
    path: "/articles/food-factory-boots-drying-management",
  },
  {
    slug: "warehouse-heat-countermeasures-large-fans",
    title:
      "倉庫の暑さ対策に大型扇風機は有効？工場扇・冷風機・スポットクーラーの選び方【2026年版】",
    shortTitle: "倉庫の暑さ対策に大型扇風機は有効？",
    description:
      "倉庫の暑さ対策で大型扇風機を検討する方向けに、工場扇・冷風機・スポットクーラー・ミスト・空調服・計測器の違いと選び方を解説します。広さ・固定作業点・荷捌き場・電源条件で使い分けできます。",
    category: "guide",
    categoryLabel: "熱中症・暑さ対策",
    thumbnail:
      "/images/warehouse-heat-countermeasures-large-fans/warehouse-large-fan-heat-countermeasure-hero.webp",
    date: "2026-08-03",
    readTime: "約16分",
    available: true,
    path: "/articles/warehouse-heat-countermeasures-large-fans",
  },
  {
    slug: "summer-festival-heat-tent",
    title:
      "夏祭りの暑さ対策テントの選び方｜用途・サイズ別のおすすめと会場を涼しくするコツ",
    shortTitle: "夏祭りの暑さ対策テントの選び方",
    description:
      "夏祭り・地域イベントの暑さ対策の要となるテント（日除け）の選び方を、用途・サイズ別の比較表つきで解説。受付・屋台・休憩所・救護所に合うサイズの選び方、遮熱・風対策のポイント、さらに送風機・スポットクーラー・冷却ベスト・冷感グッズ・WBGT計まで、会場全体の熱中症対策を網羅しました。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/tent/eyecatch.webp",
    date: "2026-08-03",
    readTime: "約20分",
    available: true,
    path: "/articles/summer-festival-heat-tent",
  },
  {
    slug: "color-cone-types-sizes",
    title:
      "カラーコーンの種類とサイズを徹底解説｜700mm・反射・伸縮式・ヘビーの違いと選び方【2026年版】",
    shortTitle: "カラーコーンの種類とサイズを徹底解説",
    description:
      "カラーコーンの種類とサイズを、700mm標準、反射、ヘビー、伸縮式、LED、小型まで分かりやすく解説。用途別の選び方と関連資材まで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/color-cone-types-sizes/color-cone-types-hero.webp",
    date: "2026-08-03",
    readTime: "約18分",
    available: true,
    path: "/articles/color-cone-types-sizes",
  },
  {
    slug: "parking-lot-curve-mirror-installation-standards",
    title:
      "駐車場カーブミラーの設置基準は？位置・高さ・サイズ・一面鏡/二面鏡の選び方【2026年版】",
    shortTitle: "駐車場カーブミラーの設置基準は？",
    description:
      "駐車場カーブミラーの設置基準を、私有地と公道の違い、位置・高さ・角度、300〜1000mmのサイズ、一面鏡・二面鏡、素材、許可、点検まで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/parking-lot-curve-mirror-installation-standards/parking-lot-curve-mirror-hero.webp",
    date: "2026-08-03",
    readTime: "約20分",
    available: true,
    path: "/articles/parking-lot-curve-mirror-installation-standards",
  },
  {
    slug: "simple-toilet-stock-quantity",
    title:
      "簡易トイレの備蓄必要数は？人数・日数別の目安と非常用トイレの選び方【2026年版】",
    shortTitle: "簡易トイレの備蓄必要数は？",
    description:
      "簡易トイレの備蓄必要数を、人数×1日5回×日数で分かりやすく解説。3日・7日分の早見表、本体付きと回数セットの違い、家庭・オフィス・現場向けの選び方まで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/simple-toilet-stock-quantity/simple-toilet-stock-quantity-hero.webp",
    date: "2026-08-03",
    readTime: "約18分",
    available: true,
    path: "/articles/simple-toilet-stock-quantity",
  },
  {
    slug: "commercial-cart-selection-guide",
    title:
      "運搬台車の業務用の選び方｜用途別のおすすめタイプと失敗しないポイント",
    shortTitle: "運搬台車の業務用の選び方",
    description:
      "業務用の運搬台車の選び方を用途別に解説。営業車への積み込みが多いなら折りたたみ、板ものなら平台車、静かに運ぶなら樹脂の静音タイプなど、運ぶ物・現場に合わせた最適な選び方と、耐荷重・キャスター・材質のチェックポイントを網羅しました。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/carts/eyecatch.webp",
    date: "2026-08-03",
    readTime: "約18分",
    available: true,
    path: "/articles/commercial-cart-selection-guide",
  },
  {
    slug: "deicer-parking-howto",
    title: "駐車場の凍結防止剤はいつまく？散布量と融雪剤の発注袋数を計算",
    shortTitle: "駐車場の凍結防止剤と発注袋数の計算",
    updated: "2026-12-26",
    description: "駐車場の凍結防止剤の使い方とまくタイミングを解説。製品の指定量、面積、回数、在庫から納品先別の発注数と重量を計算できます。塩化カルシウム25kgの例、塩害対策、粒状と液体の違い、分納時の注意点も紹介。",
    category: "howto",
    categoryLabel: "使い方ガイド",
    thumbnail: "/products/1137100100.jpg",
    date: "2026-08-03",
    readTime: "約15分",
    available: true,
    path: "/articles/deicer-parking-howto",
  },
  {
    slug: "pipe-protector-parking-column-guard",
    title:
      "パイププロテクターとは？駐車場の柱ガード・安全対策アイテムを徹底解説【サイズ選び・設置方法】",
    shortTitle: "パイププロテクターとは？駐車場柱ガード",
    description:
      "パイププロテクター（柱ガード）の役割・サイズの選び方（Φ60.5〜Φ120）・設置方法を解説。駐車場の柱と車両を守る安全対策アイテムから、駐車禁止看板・車止めシール・EV充電案内まで必要なグッズを網羅しました。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/pipe-protector-parking-column-guard/hero.jpg",
    date: "2026-08-02",
    readTime: "約18分",
    available: true,
    path: "/articles/pipe-protector-parking-column-guard",
  },
  {
    slug: "wbgt-work-rest-time-guideline",
    title:
      "WBGTと作業時間の目安｜暑さ指数別の休憩時間早見表と現場の熱中症対策【2026年版】",
    shortTitle: "WBGTと作業時間の目安",
    description:
      "WBGT（暑さ指数）別の作業時間・休憩時間の目安を早見表で解説。作業強度別の基準値、義務化対応、現場を冷やす対策まで。",
    category: "guide",
    categoryLabel: "熱中症・暑さ対策",
    thumbnail: "/articles/wbgt-work-time/hero.jpg",
    date: "2026-07-31",
    readTime: "約22分",
    available: true,
    path: "/articles/wbgt-work-rest-time-guideline",
  },
  {
    slug: "trusco-kozou-stacker-lifter-selection-guide",
    title:
      "コゾウスタッカーとは？コゾウリフターとの違い・選び方を徹底解説【トラスコ／2026年版】",
    shortTitle: "コゾウスタッカーとは？選び方ガイド",
    description:
      "トラスコ中山のコゾウスタッカー（TPAH-L-1016）を徹底解説。コゾウリフターとの違い、フォーク式・テーブル式・手動・電動の選び方、荷重・揚高の見方を全バリエーション比較表つきで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/kozou-stacker/hero.jpg",
    date: "2026-07-31",
    readTime: "約20分",
    available: true,
    path: "/articles/trusco-kozou-stacker-lifter-selection-guide",
  },
  {
    slug: "digital-clamp-meter-selection",
    title:
      "デジタルクランプメーターの選び方｜AC/DC・漏れ電流・真の実効値の違い【2026年版】",
    shortTitle: "デジタルクランプメーターの選び方",
    description:
      "デジタルクランプメーターの選び方を、負荷電流用・漏れ電流用、AC専用・AC/DC両用、平均値・真の実効値、最大電流、クランプ径で比較。分電盤、空調設備、モーター、EV、漏電調査に合う代表機種を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/digital-clamp-meter-selection/digital-clamp-meter-selection-hero.webp",
    date: "2026-07-31",
    readTime: "約20分",
    available: true,
    path: "/articles/digital-clamp-meter-selection",
  },
  {
    slug: "factory-window-insect-control",
    title:
      "工場の窓から虫が入る原因は？防虫フィルム・照明・開口部対策の選び方【2026年版】",
    shortTitle: "工場の窓から虫が入る原因と対策",
    description:
      "工場の窓から虫が入る原因を、光漏れ・隙間・開放・搬入口に分けて解説。オプトロンなど防虫ガラスフィルムの選び方、出入口用防虫ファン・間仕切りとの使い分け、点検チェックリストまで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/factory-window-insect-control/factory-window-insect-control-hero.webp",
    date: "2026-07-31",
    readTime: "約18分",
    available: true,
    path: "/articles/factory-window-insect-control",
  },
  {
    slug: "sl-standing-sign-board-selection-guide",
    title: "SL看板とは？サイズは何cm？｜標準幅55cmとハーフ275の違い・貸出品番",
    shortTitle: "SL看板のサイズと反射仕様の違い",
    description: "SL立看板の標準幅550mmとスリム看板の幅275mmを比較。板面と脚の寸法、全面反射・高輝度・蓄光の違い、工事中や片側交互通行の品番例、レンタル料金を確認する際の要点をまとめました。",
    category: "guide",
    categoryLabel: "道路工事の看板",
    thumbnail: "/articles/sl-sign-board/hero.jpg",
    date: "2026-07-31",
    updated: "2027-01-01",
    readTime: "約6分",
    available: true,
    path: "/articles/sl-standing-sign-board-selection-guide",
  },
  {
    slug: "fan-jacket-heatstroke-counterproductive",
    title:
      "空調服を着ていても熱中症になる？逆効果と誤解される条件・正しい対策【2026年版】",
    shortTitle: "空調服を着ていても熱中症になる？",
    description:
      "空調服を着ていても熱中症になる可能性はあります。ただし35℃を超えたら一律に逆効果という断定は正確ではありません。2026年の厚生労働省ガイドラインをもとに、継続・併用・切替・作業中止の判断を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/fan-jacket-heatstroke-counterproductive/fan-jacket-heatstroke-counterproductive-hero.webp",
    date: "2026-07-31",
    readTime: "約22分",
    available: true,
    path: "/articles/fan-jacket-heatstroke-counterproductive",
  },
  {
    slug: "black-globe-wbgt-meter-selection-guide",
    title:
      "黒球式熱中症指数計とは？選び方・使い方・義務化対応の完全ガイド【2026年版】",
    shortTitle: "黒球式熱中症指数計の選び方",
    description:
      "黒球式熱中症指数計（WBGT計）の仕組み・温度計との違い・JIS B 7922:2023・義務化対応・現場での配備台数まで、現場担当者向けに解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/black-globe-wbgt/hero.jpg",
    date: "2026-07-31",
    readTime: "約25分",
    available: true,
    path: "/articles/black-globe-wbgt-meter-selection-guide",
  },
  {
    slug: "business-disaster-stockpile-checklist",
    title:
      "事業所の防災備蓄チェックリスト｜72時間・帰宅困難者対策・BCP対応の完全ガイド【2026年】",
    shortTitle: "事業所の防災備蓄チェックリスト",
    description:
      "事業所の防災備蓄を3日分×8カテゴリで整理。食料・水・防災セット・トイレ・電源・テント・熱中症対策の必要量目安と選び方・保管・管理まで法人向けに解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/bosai/hero.jpg",
    date: "2026-07-31",
    readTime: "約28分",
    available: true,
    path: "/articles/business-disaster-stockpile-checklist",
  },
  {
    slug: "trusco-steel-cart-selection-guide",
    title:
      "トラスコ 鋼鉄製運搬車の選び方｜SH・OH・PH型の違い、天板サイズ・キャスター・Lストッパーで失敗しない【2026年】",
    shortTitle: "トラスコ 鋼鉄製運搬車の選び方",
    description:
      "TRUSCO鋼鉄製運搬車を天板サイズ→均等荷重→キャスター→ハンドル/ストッパー→特殊タイプの5ステップで解説。品番記号（SS/R/E/AC/NU）の読み方も紹介。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/trusco-cart/hero.jpg",
    date: "2026-07-30",
    readTime: "約25分",
    available: true,
    path: "/articles/trusco-steel-cart-selection-guide",
  },
  {
    slug: "milwaukee-packout-selection-guide",
    title:
      "Milwaukee PACKOUTの選び方｜どれから買う？組み合わせ・連結・おすすめ構成を徹底ガイド【2026年】",
    shortTitle: "Milwaukee PACKOUTの選び方",
    description:
      "PACKOUTの選び方を土台→収納モジュール→固定/移動の3ステップで解説。ボックス・オーガナイザー・引き出し・バッグ・カートの組み合わせと連結方法を紹介。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/packout/hero.jpg",
    date: "2026-07-30",
    readTime: "約22分",
    available: true,
    path: "/articles/milwaukee-packout-selection-guide",
  },
  {
    slug: "foglas-selection-guide",
    title:
      "フォグラスの選び方｜すりガラス調 目隠しフィルムの種類・見え方・貼り方・外貼りまで徹底解説【2026年】",
    shortTitle: "フォグラスの選び方",
    description:
      "中川ケミカル「フォグラス」の見え方（C-16/C-718/C-714）、外貼りGタイプ、切売り/ロール、貼り方、セーフティコントロールまで解説。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/articles/foglas/hero.jpg",
    date: "2026-07-30",
    readTime: "約25分",
    available: true,
    path: "/articles/foglas-selection-guide",
  },
  {
    slug: "pelican-case-size-selection",
    title:
      "ペリカンケースのサイズ選び｜内寸・フォームあり/なし・Airとの違いを比較【2026年版】",
    shortTitle: "ペリカンケースのサイズ選び",
    description:
      "精密機器・工具・長尺物に合うペリカンケースを、内寸・フォーム・重量・シリーズで比較。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/pelican-case-size-selection/pelican-case-equipment-selection-hero.webp",
    date: "2026-07-29",
    readTime: "約22分",
    available: true,
    path: "/articles/pelican-case-size-selection",
  },
  {
    slug: "office-air-purifier-room-size",
    title:
      "事務所の空気清浄機は何畳用？広さ・台数・置き場所・加湿機能の選び方【2026年版】",
    shortTitle: "事務所の空気清浄機は何畳用？",
    description:
      "事務所用空気清浄機の適用床面積、台数、置き場所、加湿機能を10〜38畳の商品例で解説。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/office-air-purifier-room-size/office-air-purifier-room-size-hero.webp",
    date: "2026-07-29",
    readTime: "約18分",
    available: true,
    path: "/articles/office-air-purifier-room-size",
  },
  {
    slug: "workshop-odor-control-deodorizer",
    title:
      "作業場の臭い対策｜塗料・接着剤・薬品臭に業務用脱臭機を選ぶ方法【2026年版】",
    shortTitle: "作業場の臭い対策・業務用脱臭機の選び方",
    description:
      "作業場にこもる塗料・接着剤・シンナー・薬品などの臭い対策を、発生源対策、換気、業務用脱臭機の順で解説。中型可搬式Magic Box-Mと小型Cube PROの違い、必要風量、フィルター、設置場所、導入前チェックまで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/workshop-odor-control-deodorizer/workshop-odor-control-hero.jpg",
    date: "2026-07-27",
    readTime: "約20分",
    available: true,
    path: "/articles/workshop-odor-control-deodorizer",
  },
  {
    slug: "construction-site-safety-checklist",
    title:
      "建設現場の安全対策チェックリスト｜朝礼前・作業中・片付けまで確認すべき項目",
    shortTitle: "建設現場の安全対策チェックリスト",
    description:
      "建設現場の安全対策チェックリストを、朝礼前・作業前・作業中・片付けまでの流れで整理。保護具、暑熱対策、荷役・搬送、仮置き、計量まで実務で確認したい項目と関連用品の比較を掲載しています。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/construction-site-safety-checklist/construction-safety-checklist-hero.jpg",
    date: "2026-07-27",
    updated: "2026-12-31",
    readTime: "約30分",
    available: true,
    path: "/articles/construction-site-safety-checklist",
  },
  {
    slug: "laser-level-line-count-selection",
    title:
      "レーザー墨出器は何ライン必要？ライン数・色・受光器・三脚の選び方【2026年版】",
    shortTitle: "レーザー墨出器のライン数の選び方",
    description:
      "レーザー墨出器は何ライン必要なのか、2ライン・矩十字・4〜5ライン・フルラインを工種別に比較。グリーンとレッド、電子整準とジンバル、受光器・三脚・自動追尾まで商品サムネ付きで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/laser-level-line-count-selection/laser-level-line-count-hero.jpg",
    date: "2026-07-27",
    readTime: "約28分",
    available: true,
    path: "/articles/laser-level-line-count-selection",
  },
  {
    slug: "jobsite-cooler-box-comparison",
    title:
      "現場用クーラーボックス比較｜工事・倉庫・屋外作業で失敗しない容量・保冷方式の選び方【2026年】",
    shortTitle: "現場用クーラーボックス比較",
    description:
      "現場用クーラーボックスを比較。工事・倉庫・屋外作業での容量選び、氷の確保方法、日陰・送風との組み合わせまで分かります。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail:
      "/images/jobsite-cooler-box-comparison/jobsite-cooler-box-hero.jpg",
    date: "2026-07-26",
    readTime: "約25分",
    available: true,
    path: "/articles/jobsite-cooler-box-comparison",
  },
  {
    slug: "100v-commercial-pressure-washer-selection",
    title:
      "業務用高圧洗浄機は100Vで足りる？小型機の選び方と50Hz・60Hz・自吸の違い",
    shortTitle: "100V業務用高圧洗浄機の選び方",
    description:
      "工場・車両・ビルメン向け100V業務用高圧洗浄機を比較。50Hz・60Hzの誤発注防止、自吸、水量、圧力、連続時間、排水、KARCHER HD 4/8 ClassicとTRUSCO HPWMの違いを解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/100v-commercial-pressure-washer-selection/commercial-pressure-washer-factory-hero.jpg",
    date: "2026-07-23",
    readTime: "約30分",
    available: true,
    path: "/articles/100v-commercial-pressure-washer-selection",
  },
  {
    slug: "hardened-weed-control-sand-bags-installation",
    title:
      "固まる防草砂は何袋必要？厚さ・施工方法・ひび割れ対策【工事現場・駐車場】",
    shortTitle: "固まる防草砂の必要袋数と施工方法",
    description:
      "固まる防草砂は1㎡に何袋必要かを商品別に計算。IRIS C15-BR 15kg、10Lイエロー・オレンジの違い、厚さ、施工方法、駐車場、ひび割れ、排水、工事現場周辺での使い方を解説します。",
    category: "howto",
    categoryLabel: "使い方・施工",
    thumbnail:
      "/images/hardened-weed-control-sand-bags-installation/hardened-weed-control-sand-hero.jpg",
    date: "2026-07-23",
    readTime: "約25分",
    available: true,
    path: "/articles/hardened-weed-control-sand-bags-installation",
  },
  {
    slug: "electric-wire-upper-selection-guide",
    title:
      "電動ワイヤーアッパーの選び方｜UE40CWを主軸に他リフトとの違いも解説【2026年版】",
    shortTitle: "電動ワイヤーアッパーの選び方",
    description:
      "電動ワイヤーアッパー UE40CW を主役に、用途、選び方、ハンドリフター・コゾウリフター・テーブルリフトとの違い、関連商品まで分かりやすく解説。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/products/290230.jpg",
    date: "2026-07-23",
    readTime: "約25分",
    available: true,
    path: "/articles/electric-wire-upper-selection-guide",
  },
  {
    slug: "factory-breakroom-locker-room-odor-control",
    title:
      "工場の休憩室・更衣室・トイレの臭い対策｜汗・靴・衣類・便槽を原因別に改善",
    shortTitle: "工場の休憩室・更衣室・トイレの臭い対策",
    description:
      "工場の休憩室・更衣室・ロッカー・トイレの臭い対策を、汗、作業着、安全靴、飲食物、便槽、排水、空気のこもり別に解説。換気・乾燥・清掃の手順、脱臭機・消臭剤・気化式送風機・使い捨て保護服19商品を比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/factory-breakroom-locker-room-odor-control/factory-staff-space-odor-control-hero.jpg",
    date: "2026-07-23",
    readTime: "約30分",
    available: true,
    path: "/articles/factory-breakroom-locker-room-odor-control",
  },
  {
    slug: "magnetic-kitchen-panel-size-selection",
    title:
      "マグネットがつくキッチンパネルの選び方｜ホーロー・マグピタボードの違いとサイズ表",
    shortTitle: "マグネットがつくキッチンパネルの選び方",
    description:
      "マグネットがつくキッチン壁材をJFEホーローキッチンパネルとマグピタボードで比較。3×6・3×8・4×6・4×8の寸法、色、1枚・2枚の違い、必要枚数、施工・搬入の注意点を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/magnetic-kitchen-panel-size-selection/magnetic-kitchen-panel-hero.jpg",
    date: "2026-07-23",
    readTime: "約30分",
    available: true,
    path: "/articles/magnetic-kitchen-panel-size-selection",
  },
  {
    slug: "portable-refrigerator-vs-cooler-box-worksite",
    title:
      "ポータブル冷蔵庫とクーラーボックスの違い｜現場・車載・長時間保冷の選び方",
    shortTitle: "ポータブル冷蔵庫とクーラーボックスの違い",
    description:
      "ポータブル冷蔵庫とクーラーボックスの違いを、冷却方式・電源・時間・容量・運搬性で比較。現場やサービスカーでの選び方、エンゲル14〜40L、真空断熱・折りたたみクーラー、保冷剤運用まで解説します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail:
      "/images/portable-refrigerator-vs-cooler-box-worksite/portable-refrigerator-vs-cooler-box-hero.jpg",
    date: "2026-07-22",
    readTime: "約30分",
    available: true,
    path: "/articles/portable-refrigerator-vs-cooler-box-worksite",
  },
  {
    slug: "air-blow-automation-chip-mist-control",
    title:
      "エアブロー作業を自動化するには？切粉・切削油の飛散防止と後付けユニットの選び方",
    shortTitle: "エアブロー自動化と飛散防止",
    description:
      "エアブロー作業をセンサーで自動化し、切粉・切削油の飛散と無駄な圧縮空気を抑える方法を解説。20J-AU・40J-AUの違い、YMS本体への適合、圧力・時間・ノズル設定、導入前チェックまでまとめます。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/air-blow-automation-chip-mist-control/air-blow-automation-chip-mist-control-hero.jpg",
    date: "2026-07-22",
    readTime: "約30分",
    available: true,
    path: "/articles/air-blow-automation-chip-mist-control",
  },
  {
    slug: "explosion-proof-tools-selection",
    title:
      "防爆工具はどう選ぶ？材質・種類・用途と現場別の使い分け",
    shortTitle: "防爆工具の選び方",
    description:
      "防爆工具を材質、使用場所、作業内容から選ぶ方法を解説。スパナ、メガネレンチ、モンキー、パイプレンチ、ハンマー、タガネ、ショベルなどを比較し、誤使用を防ぐ点検・管理までまとめます。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/explosion-proof-tools-selection/explosion-proof-tools-selection-hero.jpg",
    date: "2026-07-22",
    readTime: "約30分",
    available: true,
    path: "/articles/explosion-proof-tools-selection",
  },
  {
    slug: "commercial-hand-soap-bulk-selection",
    title:
      "業務用ハンドソープを箱買いする前に｜18L・20L・薬用・油汚れ用の選び方",
    shortTitle: "業務用ハンドソープの箱買い選び方",
    description:
      "業務用ハンドソープを工場・法人で箱買いする際の選び方を解説。18L・20L・17kg BIB、泡・液体・スクラブ・固形、油・インキ・塗料汚れの違い、本体と詰替、使用量計算まで比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/commercial-hand-soap-bulk-selection/commercial-hand-soap-bulk-hero.jpg",
    date: "2026-07-22",
    readTime: "約25分",
    available: true,
    path: "/articles/commercial-hand-soap-bulk-selection",
  },
  {
    slug: "pipe-welding-rotator-weld-roller-selection",
    title:
      "パイプ溶接の回転治具の選び方｜ウェルドローラーとポジショナーの違い",
    shortTitle: "パイプ溶接の回転治具の選び方",
    description:
      "パイプの円周溶接で使う回転治具を、ウェルドローラー・ポジショナー・ターニングロールに分けて解説。管径・重量・周速・アース・長尺支持の確認手順と、育良ISK-WR125Eが向く現場、誤発注を防ぐチェック項目を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/pipe-welding-rotator-weld-roller-selection/pipe-welding-rotator-selection-hero.jpg",
    date: "2026-07-22",
    readTime: "約25分",
    available: true,
    path: "/articles/pipe-welding-rotator-weld-roller-selection",
  },
  {
    slug: "cable-cutter-cutting-capacity",
    title:
      "ケーブルカッターの切断能力の見方｜sq・φ・銅線専用・CVT対応を確認",
    shortTitle: "ケーブルカッターの切断能力の見方",
    description:
      "ケーブルカッターの切断能力を、sq・仕上外径φ・線種・導体材質・単芯／多芯から読み解きます。銅線専用、ラチェット式、充電式、1000V絶縁、通信ケーブル用の違いと誤発注防止を解説。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/cable-cutter-cutting-capacity/cable-cutter-capacity-guide-hero.jpg",
    date: "2026-07-22",
    readTime: "約25分",
    available: true,
    path: "/articles/cable-cutter-cutting-capacity",
  },
  {
    slug: "anchor-tensile-tester-selection",
    title:
      "アンカー引張試験機の選び方｜簡易型・非破壊型・付着力試験機の違い",
    shortTitle: "アンカー引張試験機の選び方",
    description:
      "アンカー引張試験機を、簡易型KT-6、非破壊型AT-10DⅡ、付着力用RTシリーズ、吊りボルト向けAPC-10Bに分けて比較。最大荷重、対象、治具、校正、誤発注防止まで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/anchor-tensile-tester-selection/anchor-tensile-tester-selection-hero.jpg",
    date: "2026-07-20",
    readTime: "約25分",
    available: true,
    path: "/articles/anchor-tensile-tester-selection",
  },
  {
    slug: "socket-12kaku-6kaku-sashikomikaku",
    title:
      "12角ソケットと6角の違い｜なめやすい？差込角6.35・9.5・12.7・19mmの選び方",
    shortTitle: "12角ソケットと6角の違い",
    description:
      "12角ソケットと6角の違い、12角はなめやすいのかに冒頭で即答。差込角6.35・9.5・12.7・19.0mmの選び方、手動用とインパクト用の区別、12角ソケットセット、大型単品、防爆・非磁性、総合工具セットと収納までを判断フローで解説します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail:
      "/images/articles/six-point-twelve-point-socket-selection-hero.jpg",
    date: "2026-07-20",
    readTime: "約20分",
    available: true,
    path: "/articles/socket-12kaku-6kaku-sashikomikaku",
  },
  {
    slug: "whiteboard-size-1200-1800-2400",
    title:
      "脚付きホワイトボードのサイズ選び｜1200・1800・2400mmの違い",
    shortTitle: "脚付きホワイトボードのサイズ選び",
    description:
      "脚付きホワイトボードは1200・1800・2400mmのどれを選ぶかを冒頭で即答。人数だけでなく筆記量で選ぶ考え方、板面サイズと本体外寸の違い、搬入経路、ホーローとスチール、片面と両面、無地・暗線・月予定表までを実務フローで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/mobile-whiteboard-size-selection-hero.jpg",
    date: "2026-07-20",
    readTime: "約20分",
    available: true,
    path: "/articles/whiteboard-size-1200-1800-2400",
  },
  {
    slug: "hose-reel-20m-30m-50m-chigai",
    title:
      "ホースリール20m・30m・50mの違い｜業務用の長さ・内径・材質の選び方",
    shortTitle: "ホースリール20m・30m・50mの違い",
    description:
      "ホースリールは20m・30m・50mのどれを選ぶかを冒頭で即答。必要長さの測り方、ホース内径と水量、長さと水圧の関係、樹脂・金属・ステンレス、フルカバーとオープンドラム、ホース付きと本体のみ、手巻き・自動巻きまでを実務フローで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/industrial-hose-reel-length-selection-hero.jpg",
    date: "2026-07-20",
    readTime: "約18分",
    available: true,
    path: "/articles/hose-reel-20m-30m-50m-chigai",
  },
  {
    slug: "shujinki-bojin-mask-heiyou",
    title:
      "集塵機があれば防じんマスクはいらない？工場の粉じん対策と併用方法",
    shortTitle: "集塵機と防じんマスクの併用",
    description:
      "集塵機があれば防じんマスクは不要かを冒頭で即答。集塵機・局所排気・空気清浄機の違い、集塵機で取り切れない理由、DS2・RL3・PAPRの選び方、P-PAPRとG-PAPR、作業別集塵機、フィット・保管までを実務フローで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/dust-collector-respirator-combined-control-hero.jpg",
    date: "2026-07-20",
    readTime: "約20分",
    available: true,
    path: "/articles/shujinki-bojin-mask-heiyou",
  },
  {
    slug: "drainage-pipe-leak-test-method",
    title:
      "排水管の漏れ試験とは？満水試験・空圧試験の違いと記録方法を解説",
    shortTitle: "排水管の漏れ試験の方法",
    description:
      "排水管の漏れ試験について、満水試験と空圧試験の違い、現場条件に応じた選び方、試験前の準備、測定値・周囲温度・写真の記録方法を解説。排水管試験を自動計測・グラフ化できる試験器も紹介します。",
    category: "howto",
    categoryLabel: "設備・測定機器",
    thumbnail: "/images/articles/drainage-pipe-leak-test-hero.jpg",
    date: "2026-07-20",
    readTime: "約14分",
    available: true,
    path: "/articles/drainage-pipe-leak-test-method",
  },
  {
    slug: "welding-shade-glass-number-selection",
    title:
      "溶接の遮光ガラスは何番？#7〜#13の選び方と電流別の目安",
    shortTitle: "溶接の遮光ガラスは何番？",
    description:
      "溶接の遮光ガラスは何番を使えばよいかを冒頭で即答。#7〜#13を溶接方法・電流別に比較し、遮光ガラスと素ガラスの違い、溶接面のタイプ、交換の目安、周辺作業者の遮光まで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/welding-shade-glass-number-selection-hero.jpg",
    date: "2026-07-17",
    readTime: "約18分",
    available: true,
    path: "/articles/welding-shade-glass-number-selection",
  },
  {
    slug: "long-distance-measuring-tools-selection",
    title:
      "長い距離を測る道具の選び方｜ウォーキングメジャー・巻尺の使い分け",
    shortTitle: "長い距離を測る道具の選び方",
    description:
      "現場で長い距離を測る道具の選び方を解説。ウォーキングメジャー、ロードメジャー、デジタルカウントメジャー、30m・50m巻尺、セッティングメジャーの違いを、道路・駐車場・工場・倉庫など用途別に比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/long-distance-measuring-tools-hero.jpg",
    date: "2026-07-14",
    updated: "2027-01-01",
    readTime: "約16分",
    available: true,
    path: "/articles/long-distance-measuring-tools-selection",
  },
  {
    slug: "grand-cart-box-trolley-selection",
    title:
      "ボックス付き台車の選び方｜蓋付き・保冷・静音・折りたたみタイプの違いを解説",
    shortTitle: "ボックス付き台車の選び方",
    description:
      "ボックス付き台車の選び方を、蓋付き・蓋なし・保冷・静音・サイドハンドル・折りたたみタイプ別に解説。工場、倉庫、清掃、施設管理、食品、イベント現場での小物運搬・荷崩れ防止・保冷品運搬に向くグランカートの選び方を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/grand-cart-box-trolley-selection-hero.jpg",
    date: "2026-07-14",
    readTime: "約14分",
    available: true,
    path: "/articles/grand-cart-box-trolley-selection",
  },
  {
    slug: "digital-manifold-selection",
    title:
      "デジタルマニホールドの選び方｜エアコン修理・冷媒充填・真空引きで確認したい機能を解説",
    shortTitle: "デジタルマニホールドの選び方",
    description:
      "デジタルマニホールドの選び方を、エアコン修理・空調設備点検・冷媒充填・真空引きの作業別に解説。アナログマニホールドとの違い、testo 550s・557s・560i自動充填セットの使い分け、整備用工具・運搬台車・安全靴など関連用品も紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/digital-manifold-hvac-service-hero.jpg",
    date: "2026-07-14",
    readTime: "約14分",
    available: true,
    path: "/articles/digital-manifold-selection",
  },
  {
    slug: "container-bag-selection",
    title:
      "コンテナバッグの選び方｜容量・耐荷重・排出口あり/なし・水切り・漏れ防止タイプの違いを解説",
    shortTitle: "コンテナバッグの選び方",
    description:
      "コンテナバッグの選び方を、容量・耐荷重・丸型/角型・排出口あり/なし・水切り・漏れ防止・耐候性・内袋入り・自立型・全開排出の違いから解説。土砂・粉体・廃棄物・枝葉など内容物別の最適タイプ、法人向け発注前チェックリスト、フレコン・ハンドパレット等の関連商品まで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/container-bag-selection-hero.jpg",
    date: "2026-07-13",
    readTime: "約12分",
    available: true,
    path: "/articles/container-bag-selection",
  },
  {
    slug: "wet-towel-heatstroke-worksite",
    title:
      "熱中症対策に濡れタオルは使える？現場での正しい使い方と冷却タオル・瞬間冷却グッズの選び方",
    shortTitle: "熱中症対策と濡れタオルの選び方",
    description:
      "熱中症対策に濡れタオルは使えるのか、正しい使い方・冷やす場所・現場での注意点を解説。冷却タオル、瞬間冷却パック、ネッククーラー、冷却ジェル、製氷機など、工場・倉庫・建設現場・農作業で備えたい冷却用品も比較します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/wet-towel-heatstroke-worksite-hero.jpg",
    date: "2026-07-13",
    readTime: "約16分",
    available: true,
    path: "/articles/wet-towel-heatstroke-worksite",
  },
  {
    slug: "chemical-protective-clothing-selection",
    title:
      "化学防護服の選び方｜薬品・洗浄・消毒作業で確認したい防護服・手袋・マスクの組み合わせ",
    shortTitle: "化学防護服の選び方",
    description:
      "化学防護服の選び方を、薬品作業・洗浄作業・消毒作業・廃棄物処理など現場別に解説。防護服だけでなく化学防護手袋・防じんマスク・防毒マスク・保護具の組み合わせ、選定時の注意点、法人向けチェックリストまで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/chemical-protective-clothing-worksite-hero.jpg",
    date: "2026-07-13",
    readTime: "約15分",
    available: true,
    path: "/articles/chemical-protective-clothing-selection",
  },
  {
    slug: "worktable-antistatic-measures",
    title:
      "作業台の静電気対策に必要なもの｜静電防止剤・導電マット・リストストラップの選び方",
    shortTitle: "作業台の静電気対策に必要なもの",
    description:
      "作業台の静電気対策に必要な用品を解説。静電防止剤、導電マット、リストストラップ、静電気除去シート、除電ブラシ、帯電防止バッグなど、工場・作業場・樹脂板加工・電子部品作業で使う静電気対策用品の選び方を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/workbench-static-control-supplies-hero.jpg",
    date: "2026-07-07",
    readTime: "約15分",
    available: true,
    path: "/articles/worktable-antistatic-measures",
  },
  {
    slug: "safety-walkway-setup",
    title: "工場の安全通路の幅は何cm？｜80cmの適用範囲と歩車分離・床表示の実例",
    shortTitle: "工場・倉庫の安全通路と歩車分離",
    description: "工場の安全通路の幅は80cmでよい？機械間の通路と屋内通路の規定、フォークリフトの交差点、歩行者通路の床表示やコーンカバーの使い分け、工事現場での仮通路の注意点を解説します。",
    category: "guide",
    categoryLabel: "工場・倉庫の安全通路",
    thumbnail: "/images/articles/worksite-safety-walkway-cone-cover-hero.jpg",
    date: "2026-07-06",
    updated: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/safety-walkway-setup",
  },
  {
    slug: "farm-forest-bear-safety",
    title:
      "農作業・山林作業の熊対策用品｜鈴・ホイッスル・スプレー・電気柵の備え",
    shortTitle: "農作業・山林作業の熊対策用品",
    description:
      "農作業・山林作業・現場巡回で備えたい熊対策用品を解説。熊よけ鈴、電子ホイッスル、強力ライト、熊よけスプレー、忌避剤、電気柵、防獣機器まで、遭遇リスクを下げる備品と現場ルールを法人向けに整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/farm-forest-work-bear-safety-supplies-hero.jpg",
    date: "2026-07-06",
    readTime: "約15分",
    available: true,
    path: "/articles/farm-forest-bear-safety",
  },
  {
    slug: "worksite-rest-area-heat",
    title:
      "現場休憩所の暑さ対策｜屋外作業でそろえたい日よけ・工場扇・冷却用品",
    shortTitle: "現場休憩所の暑さ対策",
    description:
      "現場休憩所の暑さ対策を、屋外作業向けに解説。日よけテント、工場扇、ポータブル電源、冷温庫、クーラーボックス、製氷機、アイススラリー、応急セットまで、建設現場・イベント・学校行事でそろえたい備品と運用ポイントを紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/worksite-rest-area-heat-prevention-hero.jpg",
    date: "2026-07-06",
    readTime: "約14分",
    available: true,
    path: "/articles/worksite-rest-area-heat",
  },
  {
    slug: "outdoor-worksite-portable-power",
    title:
      "屋外現場で使うポータブル電源の選び方｜工場扇・冷温庫・工具・災害時電源に使える業務用電源とは",
    shortTitle: "屋外現場のポータブル電源の選び方",
    description:
      "屋外現場で使うポータブル電源の選び方を解説。工場扇・冷温庫・照明・工具・災害時電源に必要な容量、出力、防水・防塵性能を比較し、蓄電丸・MEIHOポータブルパワーステーション・冷温庫・ポータブルトランスの使い分けを紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/outdoor-worksite-portable-power-supply-hero.jpg",
    date: "2026-07-07",
    readTime: "約14分",
    available: true,
    path: "/articles/outdoor-worksite-portable-power",
  },
  {
    slug: "commercial-insect-control-selection",
    title:
      "業務用殺虫器・捕虫器の選び方｜屋内・屋外・食品工場・店舗の虫対策に使う機器を比較",
    shortTitle: "業務用殺虫器・捕虫器の選び方",
    description:
      "業務用殺虫器・捕虫器の選び方を、電撃式・粘着式・薬剤蒸散タイプ・噴霧器の違いから解説。食品工場、店舗、倉庫、屋外作業場、現場休憩所など設置場所別に、虫対策用品の選定ポイントと注意点を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/commercial-insect-control-devices-hero.jpg",
    date: "2026-07-08",
    readTime: "約15分",
    available: true,
    path: "/articles/commercial-insect-control-selection",
  },
  {
    slug: "work-light-selection",
    title:
      "作業用ライトの選び方｜ヘッドライト・懐中電灯・ワークランタン・防爆ライトの使い分け",
    shortTitle: "作業用ライトの選び方",
    description:
      "作業用ライトの選び方を、ヘッドライト・懐中電灯・ワークランタン・防爆ライトの違いから解説。夜間作業、設備点検、倉庫、工事現場、防災備蓄など現場別に、明るさ・点灯時間・防水防塵・充電方式の確認ポイントを紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/work-lights-selection-hero.jpg",
    date: "2026-07-08",
    readTime: "約14分",
    available: true,
    path: "/articles/work-light-selection",
  },
  {
    slug: "cable-cutter-selection",
    title:
      "ケーブルカッターの選び方｜充電式・油圧式・ラチェット式と圧着工具の使い分け",
    shortTitle: "ケーブルカッターの選び方",
    description:
      "ケーブルカッターの選び方を、充電式・油圧式・AC100Vコード式・ラチェット式の違いから解説。CV線・CVT線・IV線などの切断能力、レースウェイカッター、ケーブルラックカッター、圧着工具の使い分け、法人購買時のチェックリストまで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/electrical-cable-cutter-tools-hero.jpg",
    date: "2026-07-08",
    readTime: "約15分",
    available: true,
    path: "/articles/cable-cutter-selection",
  },
  {
    slug: "solar-pv-tool-set-selection",
    title:
      "太陽光発電用工具セットの選び方｜MC4コネクタ施工・PVケーブル加工に必要なKNIPEX工具",
    shortTitle: "太陽光発電用工具セットの選び方",
    description:
      "太陽光発電用工具セットの選び方を、MC4コネクタ施工とPVケーブル加工の工程から解説。KNIPEX 979101・979104V01・979101LEの違い、圧着ダイス・ロケーター・絶縁工具・ツールケース、法人での工具準備チェックリストまで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/solar-pv-tool-set-hero.jpg",
    date: "2026-07-09",
    readTime: "約15分",
    available: true,
    path: "/articles/solar-pv-tool-set-selection",
  },
  {
    slug: "grease-lubricator-selection",
    title:
      "グリースルブリケーターの選び方｜手動式・エア式・電動式と容量・ホース長さの確認ポイント",
    shortTitle: "グリースルブリケーターの選び方",
    description:
      "グリースルブリケーターの選び方を、手動式・エア式・電動式・ポータブル式の違いから解説。8L/20L、16kg缶、グリースちょう度、吐出圧力、ホース長さ、設備保全・建機整備・車両整備での使い分けまで紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/grease-lubricator-maintenance-tools-hero.jpg",
    date: "2026-07-09",
    readTime: "約15分",
    available: true,
    path: "/articles/grease-lubricator-selection",
  },
  {
    slug: "bicycle-maintenance-tool-set-selection",
    title:
      "自転車メンテナンス工具セットの選び方｜携帯用・トルク管理・チェーン整備・空気入れまで解説",
    shortTitle: "自転車メンテナンス工具セットの選び方",
    description:
      "自転車メンテナンス工具セットの選び方を、携帯用工具、作業場用工具、トルクレンチ、チェーンカッター、タイヤレバー、電動空気入れ、ネジ外し工具まで用途別に解説。自転車店・レンタサイクル・施設管理の法人備品にも使える工具リストを紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/bicycle-maintenance-tool-set-hero.jpg",
    date: "2026-07-09",
    readTime: "約15分",
    available: true,
    path: "/articles/bicycle-maintenance-tool-set-selection",
  },
  {
    slug: "insulated-tool-set-selection",
    title:
      "絶縁工具セットの選び方｜電気工事・制御盤作業・EV整備で必要な工具一覧",
    shortTitle: "絶縁工具セットの選び方",
    description:
      "絶縁工具セットの選び方を、電気工事・制御盤作業・設備保全・EV整備などの現場別に解説。1000V対応、IEC60900、ドライバー・ペンチ・レンチ・圧着工具の使い分け、購入前の確認ポイント、法人向け備品チェックリストまで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/insulated-tool-set-electrical-work-hero.jpg",
    date: "2026-07-09",
    readTime: "約15分",
    available: true,
    path: "/articles/insulated-tool-set-selection",
  },
  {
    slug: "insulated-tool-basics",
    title:
      "絶縁工具とは？普通の工具との違い・1000V表示の意味・使うべき作業を解説",
    shortTitle: "絶縁工具とは？",
    description:
      "絶縁工具とは何かを、普通の工具やゴムグリップ付き工具との違い、1000V表示・VDE・IEC 60900の意味、必要になりやすい作業、単品工具とセットの使い分け、使用時の注意点まで基礎からわかりやすく解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/insulated-tools-basic-guide-hero.jpg",
    date: "2026-07-10",
    readTime: "約15分",
    available: true,
    path: "/articles/insulated-tool-basics",
  },
  {
    slug: "insulated-tool-service-life",
    title:
      "絶縁工具に使用期限はある？交換時期・点検基準・買い替え判断をわかりやすく解説",
    shortTitle: "絶縁工具の使用期限・交換時期",
    description:
      "絶縁工具の使用期限は一律の年数だけで判断せず、メーカー情報・社内規定・使用頻度・保管環境・傷やひび割れ・被覆剥がれ・表示消えなどの点検結果で交換を判断します。点検基準、管理台帳、単品交換とセット更新の使い分けまで解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/insulated-tools-expiration-inspection-hero.jpg",
    date: "2026-07-10",
    readTime: "約15分",
    available: true,
    path: "/articles/insulated-tool-service-life",
  },
  {
    slug: "mechanic-heatstroke-prevention",
    title:
      "整備士の熱中症対策｜自動車整備工場で暑さを防ぐ作業環境・服装・冷却用品・工具選び",
    shortTitle: "整備士の熱中症対策",
    description:
      "整備士の熱中症対策を、自動車整備工場ならではの暑さ・作業内容に合わせて解説。冷感インナー、冷却ベスト、工場扇、スポットクーラー、アイススラリー、応急セットに加え、夏場の作業時間短縮につながる車輌整備用工具・整備用工具セットの選び方も紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/mechanic-heatstroke-prevention-hero.jpg",
    date: "2026-07-10",
    readTime: "約18分",
    available: true,
    path: "/articles/mechanic-heatstroke-prevention",
  },
  {
    slug: "magnetic-wall-diy",
    title:
      "マグネットがつく壁を作るには？スチールペーパー・粘着付きマグネットシート・掲示板シートの使い分け",
    shortTitle: "マグネットがつく壁の作り方",
    description:
      "壁にマグネットを付けたいときは、スチールペーパーや掲示板シートを使ってマグネット対応面を作る方法があります。スチールペーパー、粘着付きマグネットシート、強力マグネットシート、車両用・ホワイトボード用・掲示板用の使い分けを法人向けに解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/magnetic-wall-steel-paper-installation-hero.jpg",
    date: "2026-07-06",
    readTime: "約14分",
    available: true,
    path: "/articles/magnetic-wall-diy",
  },
  {
    slug: "side-handle-cart-guide",
    title:
      "サイドハンドル台車とは？長尺物・箱物を運びやすいグランカート・板物搬送台車の選び方",
    shortTitle: "サイドハンドル台車の選び方",
    description:
      "サイドハンドル台車とは、台車の横側にハンドルが付いた長尺物・箱物の運搬に便利な台車です。グランカートのサイレントタイプ・通常タイプ、板物搬送台車イタチ、カルティオやバーディワゴンとの使い分けを現場別に解説します。",
    category: "guide",
    categoryLabel: "倉庫・物流",
    thumbnail: "/images/articles/side-handle-cart-guide/hero.jpg",
    date: "2026-07-04",
    updated: "2027-01-01",
    readTime: "約13分",
    available: true,
    path: "/articles/side-handle-cart-guide",
  },
  {
    slug: "large-bag-for-construction-waste",
    title:
      "廃材を入れる大きい袋の選び方｜ガラ袋・トン袋・大型土のう・フレコンバッグの使い分け",
    shortTitle: "廃材を入れる大きい袋の選び方",
    description:
      "廃材や土砂を入れる大きい袋の名前は、現場ではフレコンバッグ・トン袋・大型土のう袋などと呼ばれます。ガラ袋との違い、排出口あり・なし、耐候性タイプ、ハンドパレット・台車・作業台との組み合わせまで、現場別にわかりやすく解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/large-bag-for-construction-waste/hero.jpg",
    date: "2026-07-04",
    updated: "2027-01-01",
    readTime: "約14分",
    available: true,
    path: "/articles/large-bag-for-construction-waste",
  },
  {
    slug: "kartio-folding-fixed-selection",
    title:
      "カルティオは折りたたみ・固定どっちを選ぶ？ストッパー付き・ビッグ・ミニの使い分け",
    shortTitle: "カルティオ 折りたたみ・固定の選び方",
    description:
      "カルティオの折りたたみハンドル・固定ハンドル・ストッパー付きの違いを解説。通常カルティオ、カルティオビッグ、カルティオミニweego、オフロード仕様の使い分けを、倉庫・工場・店舗バックヤード・施設管理など現場別にわかりやすく紹介します。",
    category: "guide",
    categoryLabel: "倉庫・物流",
    thumbnail: "/images/articles/kartio-folding-fixed-selection/hero.jpg",
    date: "2026-07-04",
    readTime: "約14分",
    available: true,
    path: "/articles/kartio-folding-fixed-selection",
  },
  {
    slug: "hand-lifter-vs-hand-pallet",
    title:
      "ハンドリフターとハンドパレットの違いは？手動・電動・高揚程タイプの種類と用途別の使い分け",
    shortTitle: "ハンドリフターとハンドパレットの違い",
    description:
      "ハンドリフターとハンドパレットの違いを解説。パレットを水平運搬するハンドパレットトラックと、荷物を高く上げるハンドリフター（高揚程型）の違い、手動・電動の使い分け、積載重量や用途別の選び分けを、トラスコ（TRUSCO）製品とあわせて紹介します。",
    category: "compare",
    categoryLabel: "倉庫・物流",
    thumbnail: "/images/articles/hand-lifter-vs-hand-pallet/hero.jpg",
    date: "2026-07-04",
    readTime: "約12分",
    available: true,
    path: "/articles/hand-lifter-vs-hand-pallet",
  },
  {
    slug: "outdoor-shade-net-selection",
    title:
      "屋外作業場の日よけに使う遮光ネットの選び方｜ハトメ付きネットの固定方法と遮光率を解説",
    shortTitle: "屋外作業場の日よけ遮光ネット",
    description:
      "屋外作業場・資材置き場・仮設ヤードの日よけに使う遮光ネットの選び方を解説。遮光率約95％、85〜90％、80〜85％、65〜75％の違い、黒・シルバーの使い分け、ハトメ付き遮光ネットの固定方法、大判サイズの選び方を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/outdoor-shade-net-selection/outdoor-shade-net-hero.jpg",
    date: "2026-07-03",
    readTime: "約14分",
    available: true,
    path: "/articles/outdoor-shade-net-selection",
  },
  {
    slug: "barn-floor-rubber-mat",
    title:
      "牛舎の床の底冷え・滑り対策に使うゴムマットの選び方｜酪農用マットの厚みを比較",
    shortTitle: "牛舎の床の底冷え・滑り対策",
    description:
      "牛舎の床の底冷え・滑り対策に使う酪農用ゴムマットの選び方を解説。15mm・20mm・25mm・30mmの厚み別の違い、牛舎・馬房で確認したい床状態、重量・設置・清掃時の注意点、農作業用ゴムマットや足腰マットとの使い分けも紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/barn-floor-rubber-mat/barn-floor-rubber-mat-hero.jpg",
    date: "2026-07-03",
    readTime: "約14分",
    available: true,
    path: "/articles/barn-floor-rubber-mat",
  },
  {
    slug: "greenhouse-entrance-mud-control",
    title:
      "ビニールハウス入口のぬかるみ対策｜農作業用ゴムマットで歩きやすい通路を作る方法",
    shortTitle: "ビニールハウス入口のぬかるみ対策",
    description:
      "ビニールハウス入口のぬかるみ対策を解説。雨上がりや梅雨・霜の時期に歩きにくいハウス前通路へ、農作業用ゴムマットを敷くメリット、幅350mm・500mm・700mm、厚み5mm・7mm・10mmの選び方、敷き方の注意点を紹介します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/greenhouse-entrance-mud-control/greenhouse-entrance-mud-rubber-mat-hero.jpg",
    date: "2026-07-03",
    readTime: "約14分",
    available: true,
    path: "/articles/greenhouse-entrance-mud-control",
  },
  {
    slug: "construction-portable-power-selection",
    title:
      "工事現場のポータブル電源の選び方｜工具・照明・冷温庫・非常用電源に使える容量と出力の目安",
    shortTitle: "工事現場のポータブル電源の選び方",
    description:
      "工事現場や屋外作業でポータブル電源を選ぶときは、使いたい機器の消費電力、起動電力、容量Wh、定格出力W、充電時間、重量、安全性を確認することが重要です。MEIHO MPS1500・MPS2000・MPS3000の違いや、冷温庫・工具・照明・非常用電源としての使い方を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/construction-portable-power-selection/portable-power-station-construction-site-hero.jpg",
    date: "2026-07-01",
    readTime: "約12分",
    available: true,
    path: "/articles/construction-portable-power-selection",
  },
  {
    slug: "line-work-tool-wagon-selection",
    title:
      "ライン作業の工具置き台に使えるワゴンの選び方｜部品の仮置き・移動作業を効率化",
    shortTitle: "ライン作業の工具置き台ワゴンの選び方",
    description:
      "ライン作業やピッキング作業では、工具・部品・測定具・商品を作業場所の近くに仮置きできるワゴンがあると、移動時間や作業台上の散らかりを減らしやすくなります。工場内運搬や工具置き台に使えるツールワゴンの選び方と、TRUSCOバーディワゴンのサイズ・高さ・段数の選び方を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/line-work-tool-wagon-selection/line-work-tool-wagon-hero.jpg",
    date: "2026-06-30",
    readTime: "約14分",
    available: true,
    path: "/articles/line-work-tool-wagon-selection",
  },
  {
    slug: "tool-cabinet-moisture-control",
    title:
      "工具箱・保管庫の湿気対策｜繰り返し使える除湿石HYPERCUBEと除湿機の使い分け",
    shortTitle: "工具箱・保管庫の湿気対策",
    description:
      "工具箱や保管庫、工具キャビネットの湿気対策には、電源不要で繰り返し使える除湿剤が役立つ場合があります。SILENTDRY除湿石HYPERCUBE 800g・1000gの特徴、使い分け、除湿機やスポットエアコンとの違いを、工場・倉庫・精密機器保管向けに解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/tool-cabinet-moisture-control-hero.jpg",
    date: "2026-06-30",
    readTime: "約12分",
    available: true,
    path: "/articles/tool-cabinet-moisture-control",
  },
  {
    slug: "high-precision-platform-scale-selection",
    title:
      "高精度電子台はかりの選び方｜0.1g計量・防水・工場用途に向くVIBRA FMA33K0.1Tを解説",
    shortTitle: "高精度電子台はかりの選び方",
    description:
      "高精度電子台はかりを選ぶときは、ひょう量、最小表示、防塵・防水、清掃性、振動への強さ、風袋引き、外部出力を確認することが重要です。食品工場・化学・粉体・品質管理向けに、VIBRA FMA33K0.1Tの特徴や用途、選び方を解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail:
      "/images/articles/high-precision-platform-scale-factory-hero.jpg",
    date: "2026-06-30",
    readTime: "約14分",
    available: true,
    path: "/articles/high-precision-platform-scale-selection",
  },
  {
    slug: "standing-work-anti-fatigue-mat",
    title:
      "立ち仕事の疲労軽減マットの選び方｜工場・レジ・作業場で足腰の負担を減らすには",
    shortTitle: "立ち仕事の疲労軽減マットの選び方",
    description:
      "立ち仕事で足腰が疲れやすい工場、レジ、作業台、製造ラインでは、足元に疲労軽減マットを敷くことで体重負担の分散や底冷え対策に役立つ場合があります。TRUSCO足腰マット、帯電防止タイプ、エラストマットESD-II・STD-IIの違いと選び方を解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/standing-work-anti-fatigue-mat-hero.jpg",
    date: "2026-06-27",
    readTime: "約14分",
    available: true,
    path: "/articles/standing-work-anti-fatigue-mat",
  },
  {
    slug: "workwear-heat-protection-clothing",
    title:
      "現場の暑さ対策は服装から｜冷感インナー・空調服・冷却ベストの選び方",
    shortTitle: "現場の暑さ対策は服装から",
    description:
      "現場の暑さ対策は、空調服や冷却ベストだけでなく、作業着の下に着る冷感インナー、アームカバー、ロングタイツ、クールインソールまで組み合わせて考えることが大切です。工事現場・工場・倉庫・屋外作業向けに、熱中症対策衣服の選び方を解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/workwear-heat-protection-clothing-hero.jpg",
    date: "2026-06-27",
    readTime: "約14分",
    available: true,
    path: "/articles/workwear-heat-protection-clothing",
  },
  {
    slug: "office-disaster-prevention-supplies",
    title:
      "会社の防災用品リスト｜オフィス・店舗・現場で備えたい備蓄品と選び方",
    shortTitle: "会社の防災用品リスト",
    description:
      "会社や店舗、現場で備える防災用品は、水・食料だけでなく、停電対策、照明、非常用電源、災害用トイレ、持ち出しリュック、備蓄品箱、工具、誘導灯、防犯用品まで用途別に整理することが大切です。総務・購買担当者向けに、職場で必要な防災用品リストと選び方を解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/office-disaster-prevention-supplies-hero.jpg",
    date: "2026-06-27",
    readTime: "約14分",
    available: true,
    path: "/articles/office-disaster-prevention-supplies",
  },
  {
    slug: "magnet-sheet-selection",
    title:
      "マグネットシートの選び方｜強力・車両用・印刷用・粘着付き・掲示板用の用途別比較",
    shortTitle: "マグネットシートの選び方",
    description:
      "マグネットシートは、車両表示、店舗POP、工場・倉庫の棚表示、掲示板、ホワイトボード、黒板、反射表示など用途によって選ぶ種類が変わります。強力タイプ、等方性・異方性、印刷用、粘着付き、スチールペーパーの違いと選び方をわかりやすく解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/magnet-sheet-selection-hero.jpg",
    date: "2026-06-27",
    readTime: "約13分",
    available: true,
    path: "/articles/magnet-sheet-selection",
  },
  {
    slug: "steel-composite-board-whiteboard",
    title:
      "ホワイトボードに使える板材の選び方｜スチール複合板とアルミ複合板の違いを解説",
    shortTitle: "ホワイトボード板材の選び方",
    description:
      "ホワイトボードや黒板を作る板材を探している方へ、スチール複合板の特徴と選び方を解説します。マグネットが使える理由、CKホワイトボード・ブラックボード・グリーンボードの違い、アルミ複合板との使い分け、オリジナルホワイトボード制作の相談先まで紹介します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/steel-composite-board-whiteboard-hero.jpg",
    date: "2026-06-27",
    readTime: "約13分",
    available: true,
    path: "/articles/steel-composite-board-whiteboard",
  },
  {
    slug: "flexible-container-bag-selection",
    title:
      "フレコンバッグの選び方｜排出口あり・なし、耐候性、用途別の使い分けを解説",
    shortTitle: "フレコンバッグの選び方",
    description:
      "フレコンバッグの選び方を、排出口あり・なし、耐候性、用途別に解説します。大型土のう、ガラ袋、屋外保管、工場・倉庫の資材保管で失敗しないための確認ポイントと、ハンドパレット・運搬台車・作業台など関連用品の選び方も紹介します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/flexible-container-bag-worksite-hero.jpg",
    date: "2026-06-27",
    readTime: "約13分",
    available: true,
    path: "/articles/flexible-container-bag-selection",
  },
  {
    slug: "spot-cooler-rest-area",
    title:
      "スポットクーラーで休憩所を涼しくするには？クーラーテント・工場扇・空調服の使い分け",
    shortTitle: "スポットクーラーで休憩所を涼しく",
    description:
      "スポットクーラーで休憩所を涼しくするには、冷風を逃がさない空間づくりが重要です。クーラーテント、工場扇、冷却ベスト、空調服、らくらくテントの使い分けを、工場・倉庫・現場休憩所向けに解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/cooler-tent-spot-cooler-rest-area.jpg",
    date: "2026-06-25",
    readTime: "約13分",
    available: true,
    path: "/articles/spot-cooler-rest-area",
  },
  {
    slug: "outdoor-work-heat-clothing",
    title:
      "屋外作業の暑さ対策は服装から｜冷感インナー・UVカット・遮熱ウェアの選び方",
    shortTitle: "屋外作業の暑さ対策は服装から",
    description:
      "屋外作業の暑さ対策は、冷感インナー・UVカット・遮熱ウェア・冷却ベスト・ヘルメット・インソールなど、身につける用品を作業環境に合わせて選ぶことが大切です。工事現場・倉庫・警備・イベント設営などで使いやすい服装選びと法人導入のポイントを解説します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/outdoor-work-heat-clothing-hero.jpg",
    date: "2026-06-25",
    readTime: "約14分",
    available: true,
    path: "/articles/outdoor-work-heat-clothing",
  },
  {
    slug: "sign-lighting-retrofit",
    title:
      "看板照明を後付けしたいときの選び方｜屋外用LEDライト・投光器の注意点",
    shortTitle: "看板照明の後付け",
    description:
      "看板照明を後付けしたい方向けに、屋外用LEDライト・LED投光器・外照式看板灯の選び方を解説。看板サイズ、明るさ、色温度、広角・狭角、出幅、防水性能、設置場所、越境リスク、ビューフラッド・ビュートロン・アドビュー・ポラックスの使い分けまで紹介します。",
    category: "guide",
    categoryLabel: "看板照明ガイド",
    thumbnail: "/images/articles/sign-lighting-retrofit-hero.jpg",
    date: "2026-06-25",
    readTime: "約13分",
    available: true,
    path: "/articles/sign-lighting-retrofit",
  },
  {
    slug: "floodlight-lumen-guide",
    title: "投光器のルーメン目安｜屋外で2500lm・6500lmはどれくらい明るい？",
    shortTitle: "投光器のルーメン目安",
    description: "屋外作業や駐車場の投光器を選ぶときの明るさの目安を、20W・50Wの実例と面積別の計算で比較。ルクスとの違い、照射角度、設置高さ、まぶしさ、夜間工事のレンタルと看板照明の選び方も紹介します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/floodlight-lumen-guide-hero.jpg",
    date: "2026-06-25",
    updated: "2026-12-26",
    readTime: "約7分",
    available: true,
    path: "/articles/floodlight-lumen-guide",
  },
  {
    slug: "led-floodlight-selection",
    title: "LED投光器の選び方｜現場・倉庫の作業灯から看板照明まで",
    shortTitle: "LED投光器の選び方",
    description:
      "現場・倉庫・夜間作業のLED投光器（作業灯）の選び方を、明るさ（W・ルーメン）・配光角・設置タイプ（スタンド/三脚/バイス）・防水IP・電源で解説。TRUSCO DELKUROから外照式看板照明ビューフラッドまで、用途別に紹介します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/night-work-lighting-hero.jpg",
    date: "2026-06-25",
    readTime: "約10分",
    available: true,
    path: "/articles/led-floodlight-selection",
  },
  {
    slug: "board-material-transport-cart",
    title: "板物の運搬に便利な台車とは？アルミ複合板・長尺材を安全に運ぶ選び方",
    shortTitle: "板物の運搬に便利な台車",
    description:
      "アルミ複合板・看板板材・合板・パネル・アルミパイプなどの板物・長尺材を安全に運ぶ方法を解説。板物搬送台車イタチとグランカート サイドハンドルの使い分け、選び方、傷・転倒・腰痛対策、関連するアルミ建材・安全靴まで紹介します。",
    category: "compare",
    categoryLabel: "比較",
    thumbnail: "/images/articles/board-material-transport-cart-hero.jpg",
    date: "2026-06-25",
    readTime: "約9分",
    available: true,
    path: "/articles/board-material-transport-cart",
  },
  {
    slug: "heavy-duty-workbench-guide",
    title:
      "頑丈な作業台の選び方｜業務用で失敗しない耐荷重・天板・用途別の比較ガイド",
    shortTitle: "頑丈な作業台の選び方",
    description:
      "頑丈な作業台を選ぶなら、耐荷重だけでなく軽量・中量・重量の違い、天板材質、バイス作業への対応、固定式・移動式、搬入や運搬動線まで確認することが大切です。工場・倉庫・整備場向けに業務用作業台の選び方と、TRUSCO作業台・ハンドパレット・台車の活用を解説します。",
    category: "guide",
    categoryLabel: "作業台・什器",
    thumbnail: "/記事画像/heavy-duty-workbench-hero.jpg",
    date: "2026-06-21",
    readTime: "約13分",
    available: true,
    path: "/articles/heavy-duty-workbench-guide",
  },
  {
    slug: "helmet-heatstroke-risk",
    title:
      "ヘルメットの熱中症リスクとは？屋外作業・工事現場で外せない保護具の暑さ対策と選び方",
    shortTitle: "ヘルメットの熱中症リスク",
    description:
      "ヘルメットは屋外作業や工事現場で欠かせない保護具ですが、夏場は頭部のムレや熱こもりによる熱中症リスクに注意が必要です。通気孔付き・遮熱・軽量ヘルメットの選び方、防暑タレやインナー、保護メガネ、手袋、冷却ベスト、工場扇との組み合わせまで現場目線で解説します。",
    category: "guide",
    categoryLabel: "保護具・安全衛生",
    thumbnail: "/記事画像/helmet-heatstroke-risk-hero.jpg",
    date: "2026-06-21",
    readTime: "約13分",
    available: true,
    path: "/articles/helmet-heatstroke-risk",
  },
  {
    slug: "warehouse-safety-shoes",
    title:
      "倉庫作業に向く安全靴の選び方｜疲れにくい・滑りにくい・台車作業で安心な靴を解説",
    shortTitle: "倉庫作業の安全靴の選び方",
    description:
      "倉庫作業に安全靴は必要？ピッキング・検品・梱包・入出荷・台車作業など作業内容別に、安全靴・プロテクティブスニーカーの選び方を解説。疲れにくさ・滑りにくさ・先芯・軽量性・法人導入のポイントと、ニューバランス安全靴・TRUSCO製品も紹介します。",
    category: "guide",
    categoryLabel: "保護具・安全衛生",
    thumbnail: "/記事画像/warehouse-safety-shoes-hero.jpg",
    date: "2026-06-21",
    updated: "2026-12-31",
    readTime: "約13分",
    available: true,
    path: "/articles/warehouse-safety-shoes",
  },
  {
    slug: "outdoor-work-heat-countermeasure-goods",
    title:
      "建設現場の暑さ対策グッズとは？空調服だけでは足りない酷暑現場の冷却設備と休憩所づくり",
    shortTitle: "建設現場の暑さ対策グッズ",
    description:
      "建設現場や屋外イベントの暑さ対策では、空調服や工場扇だけでなく休憩所を涼しくする設備づくりも重要です。作業中・休憩中・万が一の備えに分けて、空調ウェア・冷却ベスト・工場扇・スポットクーラー・1人用クールダウン設備・応急セットの選び方を解説します。",
    category: "guide",
    categoryLabel: "熱中症・暑さ対策",
    thumbnail: "/記事画像/dohiemon-box-hero.jpg",
    date: "2026-06-21",
    readTime: "約13分",
    available: true,
    path: "/articles/outdoor-work-heat-countermeasure-goods",
  },
  {
    slug: "antistatic-agent-hishicoat-coatron",
    title:
      "ヒシコート・コートロンとは？静電防止剤でホコリ付着・油脂汚れを抑える使い方と選び方",
    shortTitle: "ヒシコート・コートロンと静電防止剤",
    description:
      "ヒシコートA・コートロンなどの静電防止剤の用途・使い方・注意点を看板製作・樹脂板加工の現場向けに解説。ホコリ付着や油脂汚れによる仕上がり不良を防ぐ前処理、まとめ買い、導電マット・リストストラップなど関連する静電気対策用品も紹介します。",
    category: "compare",
    categoryLabel: "看板資材ガイド",
    thumbnail: "/images/articles/antistatic-agent-hishicoat-coatron-hero.jpg",
    date: "2026-06-21",
    readTime: "約13分",
    available: true,
    path: "/articles/antistatic-agent-hishicoat-coatron",
  },
  {
    slug: "hand-lift-precautions",
    title:
      "ハンドリフトの注意点｜事故を防ぐ使い方とハンドパレット・ハンドリフターの選び分け",
    shortTitle: "ハンドリフトの注意点",
    description:
      "ハンドリフト使用時の注意点を、荷崩れ・過積載・足元事故・坂道・段差・急操作など現場目線で解説。ハンドパレットとハンドリフターの違い、台車との使い分け、法人導入時のチェックリストまで整理します。",
    category: "guide",
    categoryLabel: "倉庫・物流",
    thumbnail: "/記事画像/hand-lift-safety-hero.jpg",
    date: "2026-06-21",
    updated: "2026-12-31",
    readTime: "約12分",
    available: true,
    path: "/articles/hand-lift-precautions",
  },
  {
    slug: "safety-shoes-replacement",
    title:
      "安全靴の交換時期はいつ？靴底・先芯・破れの見分け方と買い替え目安",
    shortTitle: "安全靴の交換時期",
    description:
      "安全靴の交換時期を、靴底の摩耗・先芯の露出・破れ・靴底の剥がれ・強い衝撃などのチェックポイントから解説。現場責任者・購買担当者向けに、点検チェックリスト、交換ルール、買い替え候補、台車活用による負担軽減まで整理します。",
    category: "guide",
    categoryLabel: "安全靴・作業靴",
    thumbnail: "/images/articles/safety-shoes-replacement-hero.jpg",
    date: "2026-06-18",
    readTime: "15分",
    available: true,
    path: "/articles/safety-shoes-replacement",
  },
  {
    slug: "plastic-chain-vs-cone-bar",
    title:
      "プラチェーンとコーンバーの違い｜駐車場・通路・立入禁止エリアの区画用品はどっちが良い？",
    shortTitle: "プラチェーンとコーンバーの違い",
    description:
      "プラチェーンとコーンバーの違いを、駐車場・通路・工事現場・イベント・立入禁止エリアの用途別に解説。直線区画に向くコーンバー、長距離や曲線導線に向くプラチェーンの選び方、色・長さ・ジョイント・コーンリングの注意点まで法人向けに整理します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/images/articles/plastic-chain-cone-bar-selection-hero.jpg",
    date: "2026-06-18",
    readTime: "13分",
    available: true,
    path: "/articles/plastic-chain-vs-cone-bar",
  },
  {
    slug: "construction-work-platform",
    title:
      "建築現場の作業台はどう選ぶ？足場台・踏台・ペケ台・工具置き台の使い分け",
    shortTitle: "建築現場の作業台の選び方",
    description:
      "建築現場で使う作業台の選び方を、足場台・作業用踏台・ペケ台・工具置き台・台車まで整理。人が乗る作業台と材料を置く作業台の違い、高さ・天板寸法・段差対応・収納性のチェックポイントを法人・現場向けに解説します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/images/articles/construction-site-work-platform-hero.jpg",
    date: "2026-06-18",
    readTime: "13分",
    available: true,
    path: "/articles/construction-work-platform",
  },
  {
    slug: "color-cone-selection",
    title: "カラーコーンの種類と色の意味｜駐車場での選び方と本数の数え方",
    shortTitle: "カラーコーンの選び方",
    description: "赤・黄・緑・青のカラーコーンはどう使い分ける？ 駐車場での表示例と、工事現場での色分け、三角コーンの数え方や単位、コーンバーとチェーンの違いを解説。写真から貸出品番と重りの要否を確認できます。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/images/articles/color-cone-selection-hero.jpg",
    date: "2026-06-18",
    updated: "2027-01-01",
    readTime: "約7分",
    available: true,
    path: "/articles/color-cone-selection",
  },
  {
    slug: "aluminum-composite-panel-cut",
    title:
      "アルミ複合板のカット販売とは？指定寸法・角R・穴あけ加工を依頼する前のチェックポイント",
    shortTitle: "アルミ複合板のカット販売",
    description:
      "アルミ複合板を指定寸法でカット販売してほしい方向けに、依頼前に決めるべきサイズ・厚み・色・角R・穴あけ位置・取付方法・枚数・屋内外用途・図面データの有無を解説。看板板材やプレート看板用のアルミ複合板を失敗なく注文するためのチェックリスト付き。",
    category: "guide",
    categoryLabel: "看板資材ガイド",
    thumbnail: "/images/articles/aluminum-composite-panel-cut-hero.jpg",
    date: "2026-06-18",
    readTime: "14分",
    available: true,
    path: "/articles/aluminum-composite-panel-cut",
  },
  {
    slug: "workbench-tool-organization",
    title:
      "作業台まわりの工具整理術｜工具を探す時間を減らすツールワゴン・収納用品の選び方",
    shortTitle: "作業台まわりの工具整理術",
    description:
      "作業台まわりに工具が散らかる、必要な工具を探す時間が長い、使った工具が戻らない。そんな工場・倉庫・メンテナンス現場向けに、工具整理の考え方、ツールワゴン・パーツケース・工具箱の使い分け、法人導入時のチェックポイントを解説します。",
    category: "guide",
    categoryLabel: "現場ガイド",
    thumbnail: "/images/articles/workbench-tool-organization-hero.jpg",
    date: "2026-06-18",
    updated: "2027-01-01",
    readTime: "14分",
    available: true,
    path: "/articles/workbench-tool-organization",
  },
  {
    slug: "toolbag-backpack-selection",
    title:
      "ツールバッグとバックパックどっちが良い？工具の持ち運びを軽くする選び方",
    shortTitle: "ツールバッグの選び方",
    description:
      "ツールバッグと工具用バックパックの違いを、電工・設備点検・屋外作業・イベント設営・出張作業向けに解説。工具の重量、移動距離、両手を空けたいか、出し入れのしやすさ、防水性、キャスター付きの必要性まで、法人現場向けの選び方チェックリスト付きで紹介します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/toolbag-backpack-selection-hero.jpg",
    date: "2026-06-18",
    readTime: "13分",
    available: true,
    path: "/articles/toolbag-backpack-selection",
  },
  {
    slug: "parts-case-selection",
    title:
      "パーツケースの選び方｜小物・ネジの整理に効く仕切り・引き出し・連結タイプの使い分け",
    shortTitle: "パーツケースの選び方",
    description:
      "パーツケースの選び方を、ネジ・ビス・ナット・端子・小物部品の整理に悩む現場担当者向けに解説。仕切り付き、引き出し式、卓上タイプ、連結・スタンドタイプ、工具箱型の違いから、屋外現場・イベント・倉庫・車載作業で探し物を減らす収納チェックリストまで紹介します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/images/articles/parts-case-selection-hero.jpg",
    date: "2026-06-18",
    readTime: "13分",
    available: true,
    path: "/articles/parts-case-selection",
  },
  {
    slug: "ladder-stepladder-difference",
    title: "脚立と踏み台の違いは？はしごとの使い分けと天板に乗れる条件",
    shortTitle: "脚立・踏み台・はしごの違い",
    description: "脚立と踏み台の違いは高さだけで判断できる？ 天板に立てる製品の見分け方、はしごと脚立の用途、手すり付き作業台やトラック荷台用ステップの選び分け、JIS・SGマークの見方を解説します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/ladder-stepladder-difference-hero.jpg",
    date: "2026-06-18",
    updated: "2026-12-31",
    readTime: "13分",
    available: true,
    path: "/articles/ladder-stepladder-difference",
  },
  {
    slug: "warehouse-summer-workwear",
    title:
      "倉庫作業の夏服装はどう選ぶ？動きやすい作業着・冷却ベスト・空調服と効率化用品の選び方",
    shortTitle: "倉庫作業の夏服装",
    description:
      "夏の倉庫作業では、涼しさだけでなく動きやすさ・安全性・汗処理・作業効率を考えた服装選びが重要です。冷感インナー、空調服、冷却ベスト、空調つなぎの使い分けから、台車・ハンドパレット・作業台による負担軽減まで、法人担当者向けに実務チェックリスト付きで解説します。",
    category: "compare",
    categoryLabel: "比較・選び方",
    thumbnail: "/images/articles/warehouse-summer-workwear-hero.jpg",
    date: "2026-06-17",
    readTime: "12分",
    available: true,
    path: "/articles/warehouse-summer-workwear",
  },
  {
    slug: "outdoor-work-heatstroke-measures",
    title:
      "外仕事の熱中症対策｜現場・イベント・屋外倉庫で使える暑さ対策グッズと実務チェックリスト",
    shortTitle: "外仕事の熱中症対策",
    description:
      "外仕事・屋外作業の熱中症対策を、現場・イベント・屋外倉庫向けに解説。WBGT測定、日陰・休憩所づくり、水分・塩分補給、腕時計型アラート、応急セットまで、法人現場で使えるチェックリスト付きで整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/outdoor-work-heatstroke-measures-hero.jpg",
    date: "2026-06-17",
    readTime: "約12分",
    available: true,
    path: "/articles/outdoor-work-heatstroke-measures",
  },
  {
    slug: "stepladder-height-law",
    title:
      "脚立は2mまで？高所作業の法律と現場で選ぶべき足場台・踏み台の違い",
    shortTitle: "脚立・高所作業の法律",
    description:
      "脚立は2m以上だと法律で禁止？労働安全衛生規則518条の考え方をもとに、脚立・踏み台・作業用踏台・足場台・手すり付き踏台の違いと、法人現場での安全な選び方をわかりやすく解説します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/stepladder-height-law-hero.jpg",
    date: "2026-06-12",
    readTime: "約12分",
    available: true,
    path: "/articles/stepladder-height-law",
  },
  {
    slug: "steel-shelf-erabikata",
    title:
      "スチール棚の選び方｜軽量・中量・重量ラックの耐荷重区分と使い分け",
    shortTitle: "スチール棚の選び方",
    description:
      "スチール棚の選び方を軽量・軽中量・中量・重量棚の耐荷重区分から解説。80〜1000kg/段の違い、1段あたり耐荷重と最大積載量の違い、集中荷重の注意、単体型・連結型、現場別の使い分けまで法人向けに整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/steel-shelf-selection-hero.jpg",
    date: "2026-06-12",
    updated: "2026-12-31",
    readTime: "約12分",
    available: true,
    path: "/articles/steel-shelf-erabikata",
  },
  {
    slug: "workbench-erabikata",
    title:
      "軽量作業台と重量作業台の違い｜耐荷重と天板素材で選ぶ用途別ガイド",
    shortTitle: "作業台の選び方",
    description:
      "軽量・中量・重荷重作業台の違いを、耐荷重・天板素材（ポリ化粧/ダップ化粧）・作業内容から整理。現場別早見表・導入失敗例・チェックリストで、自社に合う業務用作業台の選び方を解説します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail: "/images/articles/workbench-load-capacity-hero.jpg",
    date: "2026-06-12",
    readTime: "約11分",
    available: true,
    path: "/articles/workbench-erabikata",
  },
  {
    slug: "warehouse-heatstroke-taisaku",
    title:
      "倉庫作業の熱中症対策｜工場扇・スポットクーラー・冷却ベストで現場を守る方法",
    shortTitle: "倉庫作業の熱中症対策",
    description:
      "倉庫作業の熱中症対策を、WBGT測定・工場扇・スポットクーラー・冷却ベスト・休憩所整備・2025年義務化対応の観点で解説。ローディングドック・ピッキング・梱包・出荷などエリア別に、法人が準備すべき暑さ対策用品と運用チェックリストを整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/warehouse-heatstroke-prevention-hero.jpg",
    date: "2026-06-12",
    readTime: "約13分",
    available: true,
    path: "/articles/warehouse-heatstroke-taisaku",
  },
  {
    slug: "kartio-big-offroad",
    title:
      "カルティオビッグ・オフロードとは？悪路・段差に強い大型樹脂台車の使いどころ",
    shortTitle: "カルティオビッグ オフロード",
    description:
      "カルティオビッグ オフロードは悪路・段差に強い大型樹脂台車。ただし均等荷重100kgで、通常のカルティオビッグ400kgとは役割が違います。標準カルティオとの違い、路面別・シチュエーション別の選び方、選定ミス防止まで実務解説。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail: "/images/articles/kartio-big-offroad-hero.jpg",
    date: "2026-06-12",
    readTime: "約10分",
    available: true,
    path: "/articles/kartio-big-offroad",
  },
  {
    slug: "kartio-load-capacity",
    title:
      "カルティオは何kgまで載せられる？均等荷重200kgの正しい意味と過積載のリスク",
    shortTitle: "カルティオの耐荷重",
    description:
      "カルティオの耐荷重は均等荷重200kg。その正しい読み方と、過積載だけでなく偏荷重・高積み・斜面使用といった見落としがちなリスクを実務解説。足りない場合のカルティオビッグ・weegoとの耐荷重比較、導入前チェックリスト付き。",
    category: "howto",
    categoryLabel: "使い方・コツ",
    thumbnail: "/images/articles/kartio-load-capacity-hero.jpg",
    date: "2026-06-12",
    readTime: "約9分",
    available: true,
    path: "/articles/kartio-load-capacity",
  },
  {
    slug: "trusco-hand-pallet-erabikata",
    title:
      "トラスコのハンドパレット（ハンドリフト）の選び方｜フォーク長・能力・低床の違い",
    shortTitle: "ハンドパレットの選び方",
    description:
      "ハンドパレットの選び方を、パレット寸法→フォーク長→能力(1t/1.5t/2t/3t)→低床式→手動/電動→ハンドリフターとの違いの順で実務解説。現場別早見表・選定ミス防止・導入前チェックリスト付き。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/trusco-hand-pallet-hero.jpg",
    date: "2026-06-12",
    readTime: "約11分",
    available: true,
    path: "/articles/trusco-hand-pallet-erabikata",
  },
  {
    slug: "safety-shoes-jis-jsaa",
    title:
      "安全靴・プロテクティブスニーカーの違い｜JIS T8101とJSAA規格の見方",
    shortTitle: "安全靴・プロスニーカーの違い",
    description:
      "安全靴(JIS T8101)とプロテクティブスニーカー(JSAA認定)の違いを、規格の見方・現場別早見表・法人導入チェックリストで整理。A種B種の違い、選定ミスの防ぎ方まで、現場で使える作業靴の選び方を解説します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail: "/images/articles/safety-shoes-jis-jsaa-hero.jpg",
    date: "2026-06-12",
    readTime: "約10分",
    available: true,
    path: "/articles/safety-shoes-jis-jsaa",
  },
  {
    slug: "caritio-720-780-compare",
    title:
      "カルティオ MPK-720とMPK-780の違いは？新旧サイズ早見表で選ぶ軽量台車",
    shortTitle: "カルティオ MPK-720/780 の違い",
    description:
      "カルティオMPK-720とMPK-780の違いを新旧比較表で整理。サイズ・荷重は同じで本質は「軽さ」。用途別早見表・選び方表・導入前チェックリストで、現場に合う軽量台車の選定を支援します。",
    category: "compare",
    categoryLabel: "比較・違い",
    thumbnail: "/images/articles/kartio-mpk720-mpk780-hero.jpg",
    date: "2026-06-12",
    readTime: "約8分",
    available: true,
    path: "/articles/caritio-720-780-compare",
  },
  {
    slug: "carutio-cart-guide",
    title:
      "軽量樹脂台車カルティオの選び方｜サイズ・耐荷重・静音・ストッパーの違い",
    shortTitle: "カルティオ台車の選び方｜サイズ・耐荷重・静音の違い",
    description:
      "トラスコ中山の軽量樹脂台車「カルティオ」を、工場・倉庫・建設現場の担当者向けに解説。サイズ・耐荷重・静音キャスター・ストッパーなど、現場で迷いやすい選定ポイントを整理します。",
    category: "guide",
    categoryLabel: "選び方ガイド",
    thumbnail: "/images/articles/kartio-lightweight-benefit.jpg",
    date: "2026-06-10",
    readTime: "約10分",
    available: true,
    path: "/articles/carutio-cart-guide",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getAvailableArticles(): Article[] {
  return ARTICLES.filter((article) => article.available);
}
