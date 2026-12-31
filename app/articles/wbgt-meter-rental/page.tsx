import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { wbgtGuide as guide } from "@/lib/wbgt-rental";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T11:30:00+09:00";
const crumbs = [
  { name: "ホーム", item: site },
  { name: "記事一覧", item: site + "/articles" },
  { name: guide.shortTitle, item: url },
];
const schema = [
  {
    "@context": "https://schema.org", "@type": "Article", headline: guide.title,
    description: guide.description, mainEntityOfPage: url, inLanguage: "ja-JP",
    datePublished: published, dateModified: published, image: site + guide.thumbnail,
    author: { "@type": "Organization", name: "作業用品ナビ編集部", url: site + "/about" },
    publisher: { "@type": "Organization", name: "株式会社トレード", url: "https://trade-sign.jp/" },
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  },
];

export const metadata: Metadata = {
  title: { absolute: guide.title + "｜作業用品ナビ" },
  description: guide.description, alternates: { canonical: url },
  openGraph: {
    type: "article", title: guide.title, description: guide.description, url, locale: "ja_JP",
    siteName: "作業用品ナビ", publishedTime: published, images: [guide.thumbnail],
  },
  twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [guide.thumbnail] },
};

const base = "/images/articles/" + guide.slug + "/";
const recordFile = guide.path + "/wbgt-log";
const sections = [
  ["cost", "1か月のレンタル料金例と総額の見方"],
  ["plan", "工区ごとの測定場所と台数の決め方"],
  ["models", "黒球式・大型表示・CSV保存の選び方"],
  ["quote", "測定と表示の台数を比べる"],
  ["record", "測定記録表をダウンロードする"],
  ["faq", "設置義務・校正証明書などの疑問"],
];

function HeatLink({ placement, anchor, className, children }: {
  placement: string;
  anchor?: "meter" | "environment" | "cooling-supplies";
  className?: string;
  children: React.ReactNode;
}) {
  return <SafetyGuideLink article={guide.slug} destination={guide.destination + (anchor ? "#" + anchor : "")}
    placement={placement} className={className}>{children}</SafetyGuideLink>;
}

const accessories = [
  { code: "gc-300", image: base + "11741.jpg", anchor: "meter", name: ["簡易推定値", "気象計"], model: "GC型・直径300mm", text: "朝礼場所で温湿度から求めた参考値を共有。作業位置での黒球式の実測とは区別します。", action: "測定器と比べる" },
  { code: "geb-49", image: base + "6483.jpg", anchor: "environment", name: ["WBGT値", "チェック表"], model: "GEB-49", text: "高さ600×幅900mmの掲示板。朝礼などで暑さ指数の見方を伝えるときに使えます。", action: "掲示用品を見る" },
  { code: "heart-watch-plus", image: base + "11743.jpg", anchor: "meter", name: ["ハートウォッチ", "PLUS"], model: "手首に着ける警報器", text: "表皮温度からリスクを推定し、本人に知らせます。作業場所の暑さ指数を測る機器は別に用意します。", action: "警報器を確認" },
  { code: "1153010401", image: "/images/articles/construction-spot-cooler-rental/tent-light.webp", anchor: "cooling-supplies", name: ["イージーアップ", "テント"], model: "ドリーム 3×3m", text: "日陰で休める場所をつくるときに。固定できる場所と、午後に日陰が移る方向を確認します。", action: "日よけを選ぶ" },
] as const;

function AccessoryGrid() {
  return <div className="wb-products" data-heat-links="">
    {accessories.map(item => <div key={item.code}>
      <HeatLink placement={item.code + "-photo"} anchor={item.anchor} className="wb-photo">
        <Image src={item.image} alt={item.name.join("") + " " + item.model + "の関連商品を見る"} width={420} height={420} sizes="(max-width:799px) 42vw, 245px" />
      </HeatLink>
      <h3>{item.name[0]}<wbr />{item.name[1]}<small>{item.model}</small></h3>
      <p>{item.text}</p>
      <HeatLink placement={item.code + "-link"} anchor={item.anchor} className="rental-button rental-button-dark">{item.action} ↗</HeatLink>
    </div>)}
  </div>;
}

const faq = [
  ["工事現場ではWBGT測定器の設置が義務ですか？", "労働安全衛生規則の熱中症対策に関する改正で、すべての工事現場に一律の台数や機種が指定されたわけではありません。対象作業では報告体制の整備、重篤化を防ぐための対応手順の作成、関係者への周知が必要です。直射日光の下などでは厚生労働省のガイドラインに沿って実測し、発注者の仕様も確認してください。"],
  ["現場に近い観測地点の暑さ指数で代用できますか？", "地域の予測値は前日の工程調整などに役立ちます。通風のよい屋外で予報等から対象作業に当たるかを判断できる場合もありますが、個別の工区の日射や熱源の影響までは反映しません。実測が必要な場所では現地で測り、記録上も予測値と区別します。"],
  ["校正証明書付きの暑さ指数計を借りられますか？", "発行の可否、追加費用、必要日数は貸出元や機種で異なります。発注者が求める書類名、校正日の条件、提出期限を見積もり時に伝えます。納品時に測定器の製造番号と書類の番号が一致するか確認しましょう。JISの適合表示と個々の機器の校正履歴は別の確認項目です。"],
  ["何分おきにWBGTを測って記録すればよいですか？", "厚生労働省のガイドラインでは、場所や時刻による変化を考慮した随時の把握が基本です。始業前に測ったままにせず、日なたに移るとき、設備が動き始めるときなどにも確認します。自動記録の場合は、発注者の指定や現場の管理方法に合う記録間隔を選べるか確認してください。"],
  ["三脚や電池はレンタル料金に含まれますか？", "機種と貸出セットによります。三脚、取付金具、センサー用ケーブル、ACアダプター、電池の内訳を見積書に記載してもらいます。屋外では雨や粉じんへの対応と、機器を固定できる方法も確認しましょう。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide wb-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="wb-hero" data-heat-links="">
          <div>
            <p className="rental-eyebrow">建設・土木の暑さ対策　／　測定記録表付き</p>
            <h1><small>工事現場の</small>WBGT測定器レンタル<span>暑さ指数計は何台必要？<wbr />1か月の料金例も紹介</span></h1>
            <p>「舗装中の路面と資材置き場で測り、朝礼場所に表示したい」ときは、<strong>実測2地点、表示1か所</strong>で見積もりを依頼します。測定器・表示器・記録機能を分けて伝えると、必要な機材と費用が分かります。</p>
            <HeatLink placement="hero-rental" className="rental-button">グリーンクロスにレンタルを相談 ↗</HeatLink>
            <div className="wb-shortcuts"><a href="#record">記録表を入手する ↓</a><a href="#quote">測定と表示の台数を見る ↓</a></div>
          </div>
          <HeatLink placement="hero-meter" anchor="meter" className="wb-cover">
            <Image src={guide.thumbnail} alt="工事現場の作業位置で黒球の付いたWBGT測定器を確認するイメージ" width={1000} height={625} sizes="(max-width:900px) 94vw, 580px" preload />
            <span>黒球式の暑さ指数計と表示用品を見る ↗</span>
          </HeatLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの熱中症対策用品・レンタル相談窓口をご紹介します。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>確認したい項目から読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i + 1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="cost">
          <h2>暑さ指数計のレンタル料金は1か月いくら？</h2>
          <p>担当者が持ち歩いて数値を記録する場合と、測定結果を離れた事務所で確認したい場合とでは、見積もりに入る機材が変わります。料金を比べるときは、まず<strong>どこで測り、誰が確認し、どんな記録を残すか</strong>をそろえましょう。</p>
          <aside className="wb-price" data-nosnippet="">
            <h3>遠隔監視対応の機器を1台、1か月借りる例</h3>
            <p>他社の公開例として、吉田東光の「WBGT-302 Plus」は5月から10月の期間限定で、1か月以上の利用が条件です。</p>
            <dl>
              <div><dt>月額・通信費込み</dt><dd>15,000円〜</dd></div>
              <div><dt>往復送料</dt><dd>2,000円</dd></div>
              <div><dt>1か月の合計（税別）</dt><dd>17,000円〜</dd></div>
            </dl>
            <small>グリーンクロスの料金ではありません。金額は税別で、離島など一部地域は追加費用がかかる場合があります。<a href="#sources">料金の出典 ↓</a></small>
          </aside>
          <h3>同じ工期で「携帯型」と「自動記録付き」の2案を取る</h3>
          <p>例えば7月の舗装工事なら、6月末に納品して動作を確認し、8月の初めにデータを回収してから返却する、と希望日を伝えます。使用するのは7月だけでも、料金の起算日や返却日の扱いで総額が変わるためです。</p>
          <p>手書きで足りる場合は、黒球式の本体・三脚・電池を含めた見積もりを依頼します。夜間も含めて記録を続けたい場合は、自動保存に対応した機種で、電源、取付部材、通信契約、データ出力の費用も確認します。工期が延びた場合の追加料金も比較しておきましょう。</p>
          <div data-heat-links=""><HeatLink placement="cost-rental" className="rental-button">工期に合わせて機種と費用を相談する ↗</HeatLink></div>
        </section>

        <section className="rental-section" id="plan">
          <h2>工事現場では何台必要？ 測定場所を決める3つの例</h2>
          <p>WBGT（暑さ指数）は、気温、湿度、日射や周囲からの放射熱などの影響を反映する指標です。同じ敷地でも、日なたの舗装面と日陰の資材置き場では値が違うことがあります。配置図を広げ、作業員が実際にいる場所に印を付けます。</p>
          <div className="wb-cases">
            <div><span>道路舗装</span><h3>2つの工区が同時に動く</h3><p>舗装する班と資材を積み下ろす班が離れているなら、それぞれの場所で同時に測る構成を相談します。朝礼場所で共有したい場合は、どちらの値か分かる表示にします。</p><strong>実測2地点・表示1か所を想定</strong></div>
            <div><span>建築・外装工事</span><h3>午前と午後で作業面が変わる</h3><p>1班が東面から西面へ移るなら、携帯型を持って移動する方法があります。両側で作業が重なる時間や、移設中も記録が必要な区画があるなら増設を検討します。</p><strong>同時作業と記録の空白を確認</strong></div>
            <div><span>屋内の設備工事</span><h3>熱源の近くと搬入口で作業する</h3><p>機械が動く時間と、シャッターを開閉する時間を確認します。風通しのよい搬入口の数値だけでは、奥の設備のそばで受ける熱を把握できません。</p><strong>熱源が稼働する時間に現地で確認</strong></div>
          </div>
          <p>この例の地点数は、見積もりを依頼するときの目安です。測定器を移動させた直後は、移動前の環境の影響が残ります。測定位置や表示が安定するまでの時間は機種の説明書に従い、必要な時間帯に測定が途切れない構成を選びます。</p>
          <aside className="rental-note-box">
            <h3>日陰の現場事務所の数値だけで判断しない</h3>
            <p>厚生労働省のガイドラインでは、JIS Z 8504またはJIS B 7922に適合するWBGT指数計を準備・点検し、随時把握することを基本としています。直射日光の下、炉などの熱源の近く、冷房がなく風通しの悪い屋内では実測が必要です。<a href="#sources">ガイドラインの出典を見る</a></p>
          </aside>
        </section>

        <section className="rental-section" id="models">
          <h2>黒球式の測定器、大型表示器、データ保存機能の選び方</h2>
          <p>グリーンクロスでは、WBGT計に加え、HeatSignや環境表示器などのレンタルを相談できます。下の写真は取扱例です。貸し出せる機種やセンサーの組み合わせは、期間と納品先に合わせて確認してください。</p>
          <div className="wb-machines" data-heat-links="">
            <div>
              <HeatLink anchor="meter" placement="tc-300-photo" className="wb-photo">
                <Image src={base + "11161.jpg"} width={460} height={460} sizes="(max-width:799px) 36vw, 190px" alt="タニタの黒球式熱中症指数計 TC-300を確認する" />
              </HeatLink>
              <div><span>作業場所で測る</span><h3>黒球式<wbr />熱中症指数計<small>タニタ TC-300の例</small></h3></div>
              <p>上部の黒球で、日射や熱源から受ける熱の影響も捉えます。携帯して巡回する場合や三脚に固定する場合の候補です。使用する機器の型式とJISの適合区分を確認します。</p>
              <HeatLink anchor="meter" placement="tc-300-lineup" className="rental-button rental-button-dark">黒球式と簡易推定式を比較する ↗</HeatLink>
            </div>
            <div>
              <HeatLink placement="display-10888-photo" className="wb-photo">
                <Image src={base + "10888.jpg"} width={460} height={460} sizes="(max-width:799px) 36vw, 190px" alt="脚部やソーラーパネルを組み合わせた環境表示器の構成例" />
              </HeatLink>
              <div><span>朝礼場所で共有する</span><h3>環境表示器<small>脚部・電源を含む構成例</small></h3></div>
              <p>表示器だけでは現地の暑さを測れない構成もあります。対応センサー、接続できる地点数、配線できる距離、電源と固定方法をセットで相談します。</p>
              <HeatLink placement="display-10888-rental" className="rental-button rental-button-dark">表示器とセンサーをまとめて相談 ↗</HeatLink>
            </div>
          </div>
          <h3>CSVで回収できる機種なら、事務所からも見られる？</h3>
          <p>現場でデータを取り出す機能と、離れた場所からリアルタイムで見る機能は別です。例えばHeatSignには、近くのスマートフォンなどから本体にWi-Fiで接続し、期間を指定してCSVを取り出す方式があります。</p>
          <div className="wb-asks">
            <div><b>日報に添付したい</b><p>「日時、測定地点、WBGTの列が入った出力例を見せてもらえますか。記録間隔と、何日分保存できるかも知りたいです」</p></div>
            <div><b>離れた事務所で確認したい</b><p>「現場に固定回線はありません。事務所から現在値を見て、担当者へ通知できますか。必要な契約と通信費も教えてください」</p></div>
          </div>
          <p>通信できない時間帯も本体に値が残るか、返却後も記録を参照できるかは機種や契約で変わります。受け取り時に時計を合わせ、試しにデータを出力して、時刻と測定地点を識別できるか確かめます。</p>
        </section>

        <section className="rental-section" id="quote" data-heat-links="">
          <h2>WBGT測定器と大型表示器の台数を分けて考える</h2>
          <p>東西の工区を同時に実測し、朝礼場で結果を共有する例では、測る場所は2か所、表示したい場所は1か所です。大型表示器が本体とどうつながるか、測定値を保存できるかを比べます。</p>
          <SafetyGuideLink article={guide.slug} destination={guide.destination} placement="equipment-detail" className="rental-button">暑さ指数計と大型表示器を見る ↗</SafetyGuideLink>
        </section>

        <section className="rental-section" id="record">
          <h2>WBGT測定記録表をダウンロード（Excel・PDF）</h2>
          <p>測定値に「西側の荷下ろし場」「午後から日なた」のような短いメモを添えると、翌日も同じ場所で注意が必要な時間帯を申し送れます。日報への転記にはExcel版、現場のバインダーに挟んで使う場合はA4のPDF版が便利です。</p>
          <div className="wb-files" data-heat-links="">
            <a href={recordFile + ".xlsx"} download><span>Excel</span><b>測定記録表を編集する</b><small>100件分の日付・時刻・測定値・対策欄</small><strong>Excel版を保存 ↓</strong></a>
            <a href={recordFile + ".pdf"} download><span>PDF</span><b>手書き用の記録表を印刷する</b><small>A4横1枚・測定10回分と引き継ぎ欄</small><strong>PDF版を保存 ↓</strong></a>
          </div>
          <p className="rental-note">作業用品ナビ編集部が作成した任意の様式です。発注者の指定書式や社内ルールがある場合は、必要な項目を照合してください。</p>
          <h3>記入例　日なたに変わった荷下ろし場</h3>
          <div className="wb-log">
            <div>
              <dl>
                <div><dt>測定時刻・機器</dt><dd>7月15日 13時10分 ／ 02号機</dd></div>
                <div><dt>場所・作業</dt><dd>西側搬入口。日なたでの資材の荷下ろし</dd></div>
                <div><dt>測定値</dt><dd>WBGT 29.1℃ ／ 気温 32.6℃</dd></div>
                <div><dt>対応・共有</dt><dd>荷下ろしを中断し、日陰の休憩所へ移動。13時12分に職長と次の搬入班へ連絡</dd></div>
                <div><dt>引き継ぎ</dt><dd>午後の搬入時刻を調整。再測定値とその後の対応を別の行に記録</dd></div>
              </dl>
              <small>数値と状況は記入方法を示す仮の例です。作業の開始・中断・再開を決める一律の基準ではありません。</small>
            </div>
            <Image src="/images/articles/warehouse-wbgt-monitoring-check.jpg" width={1000} height={625} sizes="(max-width:799px) 92vw, 435px" alt="屋内の作業エリアで測定値を記録するイメージ" />
          </div>
          <p>自動で数値が残る場合も、誰に伝え、どの作業を変更したかは別途書き残します。返却前に、測定器の時計、機器番号と設置場所の対応、必要な期間のデータが開けることを確認しておくと、後から日報と照合できます。</p>
          <h3>測定器を置く前に、報告先と対応手順を共有する</h3>
          <p>労働安全衛生規則第612条の2の対象となるのは、<strong>WBGTが28℃以上または気温が31℃以上</strong>の場所で、継続して1時間以上、または1日当たり4時間を超えて行われることが見込まれる作業です。対象作業では、熱中症が疑われる人を把握するための報告体制を整え、重篤化を防ぐ手順を定めて、関係者に周知します。</p>
          <p>これらの数値を下回っても、作業の負荷や服装、体調によってリスクは変わります。異変があれば記録よりも対応を優先します。連絡先や搬送先は<Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書</Link>にまとめて、協力会社にも共有してください。</p>
        </section>

        <section className="rental-section" id="supplies">
          <h2>測った暑さを現場で知らせる用品と、休憩場所の備え</h2>
          <p>測定値を確認する人、外で作業する班、朝礼で説明する職長では、必要な道具が違います。グリーンクロスでは、測定器と一緒に掲示用品や日よけ、ミストファンなどの手配を相談できます。</p>
          <AccessoryGrid />
          <p className="rental-note">写真とボタンからグリーンクロスの関連商品欄を開けます。購入品を含む取扱例です。貸出の可否と納期は品目ごとにご確認ください。</p>
        </section>

        <section className="rental-section rental-faq" id="faq">
          <h2>WBGT測定器・暑さ指数計のレンタルでよくある質問</h2>
          {faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <aside className="rental-cta" data-heat-links="">
          <div>
            <p className="rental-eyebrow">グリーンクロスの熱中症対策用品</p>
            <h2>測定器の選定から、休憩所の備品や工事看板の手配まで</h2>
            <p>全国の営業拠点と物流網を通じて、暑さ指数計や表示器、安全保安用品の納品、レンタル品の回収まで一つの窓口で相談できます。工期と納品先、作業場所の様子をお知らせください。</p>
          </div>
          <HeatLink placement="end-rental" className="rental-button">貸出機種と納期を相談する ↗</HeatLink>
        </aside>
        <nav className="rental-related" aria-label="暑さ指数と現場の熱中症対策の関連記事">
          <h2>現場での測定と暑さ対策を詳しく知る</h2>
          <Link href="/articles/industrial-fan-rental">作業場所と休憩所で使う工場扇のレンタルと電力の試算 →</Link>
          <Link href="/articles/black-globe-wbgt-meter-selection-guide">黒球式WBGT計の仕組みと温度計との違い →</Link>
          <Link href="/articles/wbgt-work-rest-time-guideline">作業の負荷に応じた休憩と作業時間の考え方 →</Link>
          <Link href="/articles/worksite-shade-tent-rental">休憩所の日よけテントのレンタル料金例と必要数の試算 →</Link>
          <Link href="/articles/mist-fan-rental">屋外の休憩所に置くミストファンの台数と給水量 →</Link>
          <Link href="/articles/construction-spot-cooler-rental">スポットクーラーのレンタル料金と仮設電源の確認 →</Link>
        </nav>
        <section className="rental-sources" id="sources">
          <h2>出典と確認先</h2>
          <p>2026年12月20日確認。商品写真はグリーンクロスの掲載画像です。作業場の写真は使用場面のイメージです。貸出機の仕様は型式・付属品と実際の取扱説明書でご確認ください。</p>
          <ul>
            <li><a href="https://jsite.mhlw.go.jp/kyoto-roudoukyoku/content/contents/002604006.pdf#page=2">厚生労働省｜職場における熱中症防止のためのガイドライン（第2・2、PDF）</a></li>
            <li><a href="https://www.mhlw.go.jp/web/t_doc?dataId=00tc9174&dataType=1">厚生労働省｜労働安全衛生規則の施行通知・対象作業と報告体制</a></li>
            <li><a href="https://www.wbgt.env.go.jp/doc_observation.php">環境省｜暑さ指数（WBGT）の測定方法</a></li>
            <li><a href="https://www.tanita.co.jp/product/business/hygrometer/24461/">タニタ｜黒球式熱中症指数計 TC-300／300N</a></li>
            <li><a href="https://www.kict.co.jp/rental/survey/catalog/heatsign.pdf#page=2">WBGT指数管理モニター HeatSign｜Wi-Fi接続とCSV出力の仕様例（PDF）</a></li>
            <li><a href="https://mimamorukun.com/lps/wbgt_302plus2/">吉田東光｜WBGT-302 Plusの月額・通信費・送料の例</a></li>
            <li><HeatLink placement="source-lineup">グリーンクロス｜測定器と現場の熱中症対策用品の手配</HeatLink></li>
            <li><SafetyGuideLink article={guide.slug} destination="https://gc-anzen.com/articles/wbgt-keisokuki-rental" placement="source-rental">グリーンクロス｜WBGT計・環境表示器のレンタルと構成</SafetyGuideLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
