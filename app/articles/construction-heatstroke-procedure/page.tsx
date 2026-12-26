import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { GuideTable } from "@/components/article/safety-guide";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { heatGuide as guide } from "@/lib/construction-heatstroke";
import { safetyGuideUrl } from "@/lib/safety-guides";
import { EmergencyFlow, ProcedureSheet } from "./procedure-sheet";
import "./procedure.css";

const base = "https://www.sagyou-navi.com";
const url = base + guide.path;
const published = guide.date + "T19:00:00+09:00";
const sources = {
  law: "https://www.mhlw.go.jp/web/t_doc?dataId=00tc9174&dataType=1&pageNo=1",
  guideline: "https://www.mhlw.go.jp/stf/newpage_71721.html",
  pamphlet: "https://neccyusho.mhlw.go.jp/pdf/2026/necchusho2026_pamphlet.pdf",
  firstAid: "https://www.wbgt.env.go.jp/sp/heatillness_three_points.php",
};
const ec = "https://www.gc-select.com/collections/安全機材用品-熱中症対策";
const malls = [
  ["楽天市場店で見る", "https://item.rakuten.co.jp/signcity2024/c/0000000100/?l-id=shoptop_shopmenu_categorypage_4_2ndlevel_1", "rakuten"],
  ["Yahoo!ショッピング店で見る", "https://store.shopping.yahoo.co.jp/signcity-yshop/eab32ec7ce6.html", "yahoo"],
] as const;
const products = [
  { id: "11161", use: "作業位置で測る", name: "黒球式熱中症計 TC-300", text: "舗装班と誘導班など、日差しや照り返しが異なる測定地点を伝えると、台数と配置を相談できます。" },
  { id: "6483", use: "測定値を知らせる", name: "WBGT値チェック表 GEB-49", text: "測った暑さ指数を班に知らせる掲示板です。朝礼場所と離れた工区にも伝わるよう、掲示場所と更新担当を決めます。" },
  { id: "11108", use: "休憩場所を冷やす", name: "ミストファン SFC-109", text: "置き場所の風通し、給水と電源、床がぬれてもよいかを確認。湿度や排熱の条件も伝え、スポットクーラーと比較できます。" },
  { id: "11736", use: "作業中に身につける", name: "ICE ARMOR専用ビブス・特殊保冷剤セット", text: "着用人数と交代班を確認。作業着・保護具と干渉しないか、保冷剤を交換して冷やし直せるかを確かめます。" },
];
const crumbs = [
  { name: "ホーム", item: base },
  { name: "記事一覧", item: base + "/articles" },
  { name: guide.shortTitle, item: url },
];
const structured = [
  { "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, image: base + guide.thumbnail, datePublished: published, dateModified: published, inLanguage: "ja-JP", mainEntityOfPage: url, author: { "@type": "Organization", name: "作業用品ナビ編集部", url: base + "/about" }, publisher: { "@type": "Organization", name: "株式会社トレード", url: "https://trade-sign.jp/" } },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })) },
];
export const metadata: Metadata = {
  title: { absolute: guide.title + "｜作業用品ナビ" }, description: guide.description,
  alternates: { canonical: url },
  openGraph: { type: "article", url, title: guide.title, description: guide.description, publishedTime: published, locale: "ja_JP", siteName: "作業用品ナビ", images: [guide.thumbnail] },
  twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [guide.thumbnail] },
};

function ServiceLink({ placement, destination = guide.destination, className, children }: { placement: string; destination?: string; className?: string; children: ReactNode }) {
  return <SafetyGuideLink article={guide.slug} placement={placement} destination={destination} className={className}>{children}</SafetyGuideLink>;
}

export default function Page() {
  return <><SiteHeader /><main className="rental-guide heat-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
    <nav className="rental-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}</nav>
    <article>
      <header className="rental-hero">
        <div className="rental-hero-copy">
          <p className="rental-eyebrow">現場代理人・職長のための実務ガイド</p>
          <h1>建設業の熱中症対策手順書<span>現場で使えるひな形・記入例と緊急時の対応</span></h1>
          <p className="rental-hero-lead">作業員から「少しふらつく」と無線が入ったとき、誰がそばに付き、誰が救急車を入口で迎えますか。現場の名前と連絡先を入れて、明日の朝礼で共有できる手順書を用意しました。</p>
          <div className="heat-actions"><a href="#template" className="rental-button rental-button-dark">手順書を記入・印刷する ↓</a>
            <ServiceLink placement="hero" className="heat-secondary">対策用品をまとめて相談 ↗</ServiceLink></div>
          <p className="rental-meta"><time dateTime={guide.date}>2026年12月3日</time> 更新　／　<Link href="/about">作業用品ナビ編集部</Link></p>
        </div>
        <figure className="rental-hero-photo"><Image src={guide.thumbnail} alt="夏の屋外工事現場で熱中症対策に取り組む作業員のイメージ" fill preload sizes="(max-width: 767px) 100vw, 560px" /></figure>
      </header>
      <p className="rental-disclosure">株式会社トレード（グリーンクロスグループ）が運営しています。記事内ではグループの相談窓口と販売店を紹介しています。</p>
      <nav className="heat-jumps" aria-label="記事内の目次">
        <a href="#template">手順書ひな形</a><a href="#example">舗装工事の記入例</a><a href="#duty">義務化の対象</a>
        <a href="#daily">測定・朝礼</a><a href="#emergency">緊急時の対応</a><a href="#supplies">対策用品の手配</a>
      </nav>

      <section className="rental-section" id="template"><h2>現場名と連絡先を入れて使う手順書ひな形</h2>
        <p>現場代理人と各社の職長で、報告先・冷やせる場所・救急車の入口を現地で確かめてから記入します。印刷すると、記入欄と緊急時の対応だけが出ます。発注者や元請の指定様式がある場合は、必要な項目を転記してください。</p>
        <ProcedureSheet />
      </section>

      <section className="rental-section" id="example"><h2>記入例｜工区が移動する道路舗装工事の場合</h2>
        <p>以下は日中の舗装打替えを想定した架空の例です。作業区間が移ると、詰所までの距離も救急車が入れる交差点も変わります。「いつもの詰所」「現場入口」で済ませず、その日の班員が同じ場所を指せる書き方にします。</p>
        <GuideTable caption="朝の打ち合わせで埋める項目と書き方の例" headers={["項目", "舗装班の記入例"]} rows={[
          ["本人・発見者の報告先", "東工区・舗装班長へ無線2ch。応答がなければ現場代理人へ直接電話する。配布版には当番の氏名・実番号を記入。"],
          ["測る位置と判断者", "職長が舗装面付近と交差点の誘導位置で作業前・昼休み後に測る。日陰が消えたときや工程変更時にも測り、結果を無線で共有。負荷に応じ交代・短縮・中止を判断する。"],
          ["冷却・付き添い", "東側資材置場の冷房付き詰所を使用。発見者が付き添い、応援者が冷却用品を運ぶ。作業帯を移す前に次の休憩場所を確認する。"],
          ["通報・入口誘導", "応援者が119番し、誘導担当が東交差点の搬入口で待つ。配布版には所在地・交差点の実名・通行可能方向と、当日の医療機関の連絡先を記入。"],
          ["周知を受ける人", "舗装班・交通誘導員・応援の協力会社に朝礼で説明。遅れて入場する人は職長から説明を受けてから配置につく。"],
        ]} />
      </section>

      <section className="rental-section" id="duty"><h2>どの作業が義務化の対象か。手順書には何を決めるか</h2>
        <p>2025年6月1日施行の労働安全衛生規則第612条の2では、対象作業を行う事業者に、本人や発見者が報告できる体制の整備と、作業場ごとの重症化防止措置・実施手順の策定を求めています。いずれも作業前に整え、関係する作業者に知らせます。</p>
        <div className="heat-threshold"><div><strong>WBGT 28℃以上 または 気温31℃以上</strong><span>作業する場所の暑さ</span></div><b>かつ</b><div><strong>連続1時間以上 または 1日合計4時間超</strong><span>その場所で見込まれる作業時間</span></div></div>
        <p>例えば、暑熱条件に該当する場所で連続90分の舗装作業を予定すれば対象です。午後からの応援作業にも同じ考え方を用います。この数値は制度の対象を判断する目安です。重量物運搬、通気性の低い保護服、暑さに慣れていない人などでは、これより低い値でも作業方法を見直します。</p>
        <p>元請・協力会社が混在する現場では、それぞれの事業者が自社の作業者に伝わる体制を整えます。共通の連絡網を使う場合も、協力会社の職長がその場を離れたときの報告先まで決めます。朝礼で一人に「誰に、どう知らせるか」を言ってもらうと、伝え漏れが分かります。 <a href={sources.law}>厚生労働省の施行通達を確認する</a></p>
      </section>

      <section className="rental-section" id="daily"><h2>着工前・朝礼・作業中に、誰が何をするか</h2>
        <div className="heat-scenes">
          <figure><Image src="/images/articles/outdoor-wbgt-measurement-worksite.jpg" alt="屋外の作業位置で暑さ指数を確認するイメージ" width={1000} height={625} sizes="(max-width: 680px) 100vw, 560px" /><figcaption><strong>測る場所</strong>　舗装面や屋上など、作業者が実際に暑さにさらされる位置を選びます。</figcaption></figure>
          <figure><Image src="/images/articles/outdoor-heatstroke-rest-station.jpg" alt="屋外作業の休憩・給水場所のイメージ" width={1000} height={563} sizes="(max-width: 680px) 100vw, 560px" /><figcaption><strong>休める場所</strong>　いちばん遠い持ち場から、交代して涼しい場所に移れるかを確かめます。</figcaption></figure>
        </div>
        <h3>着工前｜現場代理人は、図面を持って救急車の入口まで歩く</h3>
        <p>現場住所だけでは、広い造成地のどのゲートか伝わりません。進入口、目印、施錠時の開け方、誘導員が待つ位置を図面に記し、搬送先候補の所在地・電話番号も手順書へ。連絡が取りにくい場所では、無線が通じるかを班員と試します。冷房のある休憩場所、飲料と氷の補充先も決めておきます。</p>
        <h3>当日の朝礼｜職長は、今日の場所と名前を伝える</h3>
        <p>新規入場者や長い休み明けの人には、暑さに慣れるまで作業負荷を段階的に上げます。体調を個別に申し出られる相手を指定し、単独作業は巡視・連絡時刻と、応答がない場合に誰が確認に向かうかを決めます。外国語を主に使う班には、入口と休憩所を図で示し、無線で使う短い言葉を一緒に確認します。</p>
        <div className="rental-note-box"><h3>朝礼の読み上げ例</h3><p>「今日は東工区です。めまいがする、隣の人の返事がいつもと違うと思ったら、手を止めて無線2番で班長を呼んでください。休憩所は東側の冷房付き詰所です。付き添いはその場を離れず、救急車は東交差点の搬入口で迎えます」</p></div>
        <h3>作業中｜測った値から、その場で変えることを決める</h3>
        <p>暑さ指数（WBGT）は気温に加え、湿度や日射・照り返しによる熱の影響を捉えます。現場で黒球付きの指数計を使い、時刻・場所・作業内容と併せて記録します。防護服などの着衣補正、作業の重さ、暑さへの慣れを踏まえて基準値と比べ、休憩の追加、時間帯の変更、軽い作業への切替え、中止を判断します。</p>
        <p>給水は休憩まで待たず、定期的に水分・塩分を取れるよう準備します。日陰が移ったとき、風が止まったとき、資材運搬に切り替えたときも再評価します。班を交代するときは、次に測る人と時刻を引き継ぎましょう。 <Link href="/articles/wbgt-work-rest-time-guideline">WBGTと作業・休憩時間の考え方を詳しく読む</Link></p>
      </section>

      <section className="rental-section" id="emergency"><h2>熱中症が疑われるときの緊急対応フロー</h2>
        <p>めまい、ふらつき、こむら返り、普段と違う受け答えに気づいたら、測定値を確認する前に作業を止めます。複数人がいれば、通報と冷却を同時に進めます。</p>
        <EmergencyFlow />
        <p>通報では「工事現場で熱中症が疑われます」と伝え、住所、進入口、本人の反応と呼吸の様子を続けます。意識がなく普段どおりの呼吸がない、または判断できない場合は、119番の指示に従い胸骨圧迫とAEDの手配を進めます。</p>
        <p>症状が治まっても、その場で一人にしたり、本人に車を運転させたりしないでください。帰宅後に悪化することもあります。帰宅時の付き添いや連絡方法を確かめ、作業再開の判断は責任者が医療機関の指示等を踏まえて行います。 <a href={sources.firstAid}>環境省の応急処置を確認する</a></p>
      </section>

      <section className="rental-section" id="supplies"><h2>手順を決めたら、現場に足りない熱中症対策用品をそろえる</h2>
        <p>「WBGTを測る」「冷房のある場所へ移す」と書いたら、各班がその手順を実行できるかを点検します。たとえば舗装班と誘導員が離れて働く現場では、測定器の台数に加え、交代要員と休憩所までの移動時間も確認します。</p>
        <div className="heat-products">{products.map(product =>
          <ServiceLink key={product.id} placement={"catalog-" + product.id} destination={guide.destination + "#lineup"} className="heat-product">
            <Image src={"/images/articles/" + guide.slug + "/" + product.id + ".jpg"} alt={product.name} width={460} height={460} sizes="(max-width: 680px) 90vw, (max-width: 900px) 45vw, 260px" />
            <div><small>{product.use}</small><h3>{product.name}</h3><p>{product.text}</p><strong>取扱用品の一覧を見る ↗</strong></div>
          </ServiceLink>)}</div>
        <p className="rental-note">商品写真はグリーンクロスの取扱例です。機種の仕様、貸出可否、在庫、納期は現場条件と合わせてご確認ください。</p>
        <aside className="rental-cta"><div><p className="rental-eyebrow">グリーンクロスの法人向け相談窓口</p><h2>工期と現場図から、休憩所と各班の用品をまとめて相談</h2>
          <p>スポットクーラー、冷却作業着、注意喚起の工事看板まで、全国の営業拠点と物流網で手配・納品を支援します。工期限定のレンタルや終了時の回収も、同じ窓口に相談できます。</p></div>
          <ServiceLink placement="equipment-brief" className="rental-button">熱中症対策用品を相談する ↗</ServiceLink></aside>
        <p><strong>相談時にあると話が早いもの</strong>は、現場の市区町村、使用期間、班ごとの人数、休憩所の位置、使える電源と水道、納品車の進入口です。たとえば「舗装工事で3週間、2班が別工区、電源は詰所だけ」まで分かれば、台数や購入・レンタルの使い分けから相談できます。</p>
        <div className="heat-options"><div><h3>工期中だけ借りたい</h3><p>搬入・回収の希望日と荷下ろし場所を伝え、配送費や延長条件を含めて見積もります。</p><ServiceLink destination="https://gc-anzen.com/rental" placement="rental">全国のレンタル・回収を相談する ↗</ServiceLink></div>
          <div><h3>ほかの保安用品も一緒に手配したい</h3><p>土木・建設工事の現場やイベント会場など、用途に合わせて必要な用品を確認できます。</p><ServiceLink destination="https://gc-anzen.com/cases" placement="cases">工種別の現場安全対策を見る ↗</ServiceLink></div></div>
        <div className="heat-shop"><h3>品物が決まっている方は、オンラインでも購入できます</h3>
          <ServiceLink destination={ec} placement="shop-collection" className="heat-secondary">GCセレクトで熱中症対策用品を選ぶ ↗</ServiceLink>
          <p>普段お使いのモールでも取り扱っています。 {malls.map(([label, href, code]) => <a key={code} href={safetyGuideUrl(href, guide.slug, code)}>{label} ↗</a>)}</p></div>
      </section>
      <nav className="rental-related" aria-label="関連する準備ガイド"><h2>夏の現場の準備に</h2>
        <Link href="/articles/worksite-shade-tent-rental">工事現場の休憩所テントのレンタルと下見シート →</Link>
        <Link href="/articles/wbgt-meter-rental">工事現場のWBGT測定器レンタルと測定記録表（Excel・PDF）→</Link>
        <Link href="/articles/mist-fan-rental">屋外休憩所のミストファンレンタルと給水計画シート →</Link>
        <Link href="/articles/construction-spot-cooler-rental">スポットクーラーのレンタル料金例と工事現場の下見シート →</Link>
        <Link href="/articles/construction-site-aed-rental">工事現場のAEDレンタルと設置場所・日常点検表 →</Link>
        <Link href="/articles/construction-safety-supplies-order-checklist">工事現場の安全用品を一括手配するチェックリスト →</Link>
        <Link href="/articles/outdoor-work-heatstroke-measures">屋外作業の熱中症対策を詳しく読む →</Link></nav>
      <section className="rental-sources"><h2>法令・応急処置の出典</h2>
        <p>2026年12月3日確認。手順書と舗装工事の記入例は、以下の公的資料を基に編集部が現場記入用に作成しました。</p>
        <ul><li><a href={sources.law}>厚生労働省「労働安全衛生規則の一部を改正する省令の施行等について」</a></li>
          <li><a href={sources.guideline}>厚生労働省「職場における熱中症防止のためのガイドライン」</a></li>
          <li><a href={sources.pamphlet}>厚生労働省「職場での熱中症防止対策のポイント」（PDF）</a></li>
          <li><a href={sources.firstAid}>環境省「あなたの熱中症対策 本当に大丈夫ですか？」応急処置</a></li></ul>
      </section>
    </article>
  </main><SiteFooter /></>;
}
