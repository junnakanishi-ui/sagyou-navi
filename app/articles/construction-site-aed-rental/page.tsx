import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { AedLinks } from "@/components/article/aed-links";
import { aedGuide as guide, aedRental, aedShop } from "@/lib/aed";
import { SignCards } from "./signs";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T02:00:00+09:00";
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
const inspection = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/aed/index.html";
const guideline = "https://qqzaidan.jp/wp-content/uploads/2020/05/11_aed_guidelines_2020.pdf#page=7";
const rules = "https://www.mhlw.go.jp/web/t_doc?dataId=74003000&dataType=0";
const notice = "https://www.mhlw.go.jp/web/t_doc?dataId=00tc6313&dataType=1&pageNo=1";
const sheet = guide.path + "/aed-daily-check.pdf";

const sections = [
  ["cost", "短期・長期の料金と延長条件"],
  ["bundle", "現場別にまとめて手配できる用品"],
  ["quote", "貸出条件を確認する"],
  ["placement", "設置義務と置き場所の決め方"],
  ["check", "日常点検表をダウンロード"],
  ["signs", "AED看板・標識12点の比較"],
];

const packageItems = [
  ["zoll-aed-plus.jpg", "救急対応", "AED標準セット", "搬入初日から撤収日まで。設置候補と夜間の利用条件を伝えます。"],
  ["cones-with-bar.webp", "区画・誘導", "コーンとバー", "搬入口や仮設通路の区画に。救急車の進入経路も図面に残します。"],
  ["work-sign.jpg", "現場表示", "工事看板・案内板", "工事看板に加えて、門からAEDまでの案内表示も相談できます。"],
  ["super-eco-mist-sfc109.jpg", "夏の休憩所", "ミストファン", "暑い時期だけ必要な場合は、電源・給水条件と希望月を伝えます。"],
];

const faq = [
  ["工事現場でAEDを1日だけ、または1か月だけ借りられますか？", "短期の貸し出し条件は地域・日程・在庫によって変わります。グリーンクロスの商品ページには最低貸出期間や一律の料金は掲載されていません。前日納品の要否と回収できる日を添えて、希望期間での可否と総額を確認してください。"],
  ["工期が延びたら、そのまま使い続けてよいですか？", "延長が決まる前に貸出元へ連絡し、延長の期限と追加料金を確認します。パッドやバッテリーの交換予定日が延長期間に入る場合は、交換品を誰がいつ届け、誰が交換するかも決めておきます。"],
  ["工事現場にはAEDが何台必要ですか？", "作業員の人数や敷地面積だけでは判断できません。遠い工区、別棟、上層階からの経路を実際に確認し、夜間の施錠や仮囲いの変更で取りに行けない区画があれば、設置場所の変更や増設を検討します。"],
  ["近くの公共施設にAEDがあれば足りますか？", "施設が開いている時間、入館方法、借りに行く経路と所要時間を確認します。地図上では隣でも、夜間に閉まる門や線路を迂回する場合があります。施設側に利用条件を確認し、利用できない時間帯の備えも決めます。"],
  ["地域のイベントで子どもも参加する場合は？", "掲載の標準セットに記載されているのは成人用パッドです。未就学児も参加する場合は、対象年齢に合う対応品の有無を貸出元に確認し、主催者と救護担当者で必要な機材と救護体制を決めてください。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide aed-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="aed-hero" data-aed-links="">
          <div>
            <p className="rental-eyebrow">工事・土木・イベントの救急用品</p>
            <h1>工事現場のAEDレンタル<span>料金の見方と設置場所の決め方</span></h1>
            <p>工事現場でAEDを借りるなら、まず<strong>いつから必要か、どこに置くか、夜間も取り出せるか</strong>を確認します。グリーンクロスでは、全国の拠点を通じて、AEDと安全保安用品、熱中症対策品を一つの窓口で相談できます。</p>
            <SafetyGuideLink article={guide.slug} destination={aedRental} placement="hero-rental" className="rental-button">AEDレンタルの料金・納期を相談 ↗</SafetyGuideLink>
            <div className="aed-shortcuts"><a href="#quote">貸出条件を確認する ↓</a><a href="#check">日常点検表を見る ↓</a></div>
          </div>
          <SafetyGuideLink article={guide.slug} destination={aedRental} placement="hero-4134051001" className="aed-feature">
            <Image src={guide.thumbnail} width={800} height={800} alt="グリーンクロスのレンタル対応品 ZOLL AED Plus 本体" sizes="(max-width:859px) 72vw, 350px" preload />
            <span>ZOLL AED Plus 標準セットを見る ↗</span>
          </SafetyGuideLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスの販売・レンタル窓口と直営通販をご紹介します。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>確認したいことから読む</p>
          <ol>{sections.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i+1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>

        <section className="rental-section" id="cost">
          <h2>AEDのレンタル料金はいくら？ 工期と貸出期間を分けて見積もる</h2>
          <p>グリーンクロスの<strong>ZOLL AED Plus 標準セットは個別見積もり</strong>です。希望台数と納品先に加え、受け取り希望日と返却予定日を伝えます。比較するときは、月額に含まれるものと、送料・延長料・使用後の費用を分けて見ましょう。</p>
          <div className="aed-spec" data-aed-links="">
            <div>
              <p className="rental-eyebrow">レンタル対応　／　商品コード 4134-0510-01</p>
              <h3>ZOLL AED Plus 標準セット</h3>
              <p>サイズ 133×241×292mm、重量 3.1kg</p>
              <p>掲載されている付属品は本体、成人用パッド、リチウムバッテリー10本パック、ソフトケース、救急セットです。</p>
            </div>
            <SafetyGuideLink article={guide.slug} destination={aedRental} placement="spec-4134051001" className="rental-button rental-button-dark">セットの仕様と見積もりを確認 ↗</SafetyGuideLink>
          </div>
          <p>現場で使う収納ボックスや案内看板は、標準セットの付属品欄に記載がありません。屋外での設置を考えている場合は、設置環境に合う収納方法と費用も確認してください。</p>
          <div className="rental-compare">
            <div><span>短期の例　／　週末のイベント</span><h3>土日だけ使う場合</h3>
              <p>金曜に受け取り、土日に使用し、月曜に回収してもらうと、手元に置く期間は4日間です。料金が使用した日数と借りている日数のどちらで決まるか、最低料金や返送費があるかを確認します。</p></div>
            <div><span>長期の例　／　建築工事</span><h3>4月から9月まで借りる場合</h3>
              <p>当初の6か月分と、10月末まで1か月延長した場合の総額を聞いておきます。返却日がずれたときの日割り・月単位の扱いや、延長の申し出期限も確認しておくと安心です。</p></div>
          </div>
          <h3>見積書を受け取ったら、この4項目を照合</h3>
          <ol className="aed-checklist">
            <li><strong>本体と付属品</strong>必要台数、パッドの種類、ソフトケース、収納用品はどこまで含まれるか。</li>
            <li><strong>納品と回収</strong>現場事務所まで届けてもらえるか。現場の閉鎖後はどこで引き渡すか。</li>
            <li><strong>使用後・異常時</strong>交換用パッドや代替機の費用、連絡先、再び使用できるまでの対応はどうなるか。</li>
            <li><strong>工期変更</strong>延長・短縮・移設の連絡期限と料金、期間中に期限を迎える消耗品の扱いはどうなるか。</li>
          </ol>
        </section>

        <section className="rental-section" id="bundle">
          <h2>AEDと安全保安用品、熱中症対策品を一緒に手配するには</h2>
          <p>例えば、春に着工して秋に終わる道路工事なら、AEDは着工時から、コーンやバーは規制の開始日から、休憩所の冷房機器は暑くなる前から必要です。<strong>窓口は一つにまとめ、使い始める日と返す日は品目ごとに分ける</strong>と、見積もりの過不足を見つけやすくなります。</p>
          <ul className="aed-pack" data-aed-links="">
            {packageItems.map(([image, purpose, title, info], i) => <li key={image}>
              <SafetyGuideLink article={guide.slug} destination={aedRental + "#together"} placement={"bundle-" + image.split(".")[0]}>
                <Image src={base + image} width={360} height={280} alt={title} sizes="(max-width:859px) 42vw, 245px" />
                <small>{purpose}</small><strong>{title}</strong>
                <p>{info}</p><b>{i === 0 ? "一括見積もりへ" : "AEDと一緒に相談"} ↗</b>
              </SafetyGuideLink>
            </li>)}
          </ul>
          <p>グリーンクロスは全国の営業拠点と物流網を通じて、安全用品の販売・レンタル、看板製作、現場への納品や貸出品の回収まで相談に応じています。複数の現場がある場合は、現場ごとに住所・搬入口・受け取り可能な時間を伝えてください。手配できる品目や配送・回収の条件は地域や日程によって変わります。</p>
          <aside className="rental-cta" data-aed-links="">
            <div><p className="rental-eyebrow">全国の工事現場・イベント会場へ</p>
              <h2>AEDを起点に、必要な用品をまとめて見積もり</h2>
              <p>商品ページでAEDとコーン、バー、誘導灯、案内板などを選べます。暑さ指数計やスポットクーラーなど、ほかの用品を一緒に借りられるかも確認できます。</p></div>
            <SafetyGuideLink article={guide.slug} destination={aedRental + "#together"} placement="bundle-main" className="rental-button">AEDと安全用品を一括見積もり ↗</SafetyGuideLink>
          </aside>
        </section>

        <section className="rental-section" id="quote">
          <h2>AEDの貸出条件と利用期間を確認する</h2>
          <p>現場の休工日や夜間も含め、どの時間帯にどこから取り出せるかを確認します。返却日が変わる可能性があれば、延長時の費用や連絡期限も比べておきましょう。</p>
          <SafetyGuideLink article={guide.slug} destination={aedRental} placement="equipment-detail" className="rental-button">AEDのレンタル内容を見る ↗</SafetyGuideLink>
        </section>

        <section className="rental-section" id="placement">
          <h2>工事現場にAEDの設置義務はある？ 置き場所はどう決める？</h2>
          <p><strong>労働安全衛生規則第633条は、すべての工事現場にAEDを一律に備えるよう指定していません。</strong>事業者には、負傷者の手当に必要な救急用具や材料を備え、その場所と使い方を労働者に知らせる義務があります。</p>
          <p><a href={notice}>厚生労働省の施行通知</a>では、事業場ごとに負傷や疾病の状況が異なることから、一律に備える品目の規定を削除した経緯が説明されています。個別の現場では、所在地の条例、発注者の特記仕様書、元請の安全基準も確認してください。</p>
          <h3>一番遠い作業場所からAEDまで、実際に歩いて確認</h3>
          <p><a href={guideline}>日本救急医療財団の適正配置ガイドライン</a>は、心停止から5分以内の電気ショックを目指し、施設内でAEDまで片道1分以内を配置の目安に挙げています。これは現場ごとの配置を検討する参考値です。直線距離だけで判断せず、通れる経路で時間を測りましょう。</p>
          <figure className="aed-route">
            <figcaption>夜間に通用門が閉まる現場の例</figcaption>
            <div><b>日中</b><span>作業場所</span><i aria-hidden="true">→</i><span>開いている通用門</span><i aria-hidden="true">→</i><span>事務所のAED</span></div>
            <div><b>夜間</b><span>作業場所</span><i aria-hidden="true">→</i><span>通用門が施錠</span><i aria-hidden="true">×</i><span>取りに行けない</span></div>
            <p>夜勤者が利用できる場所への移設や追加配置を検討します。変更後は門の案内、配置図、夜勤者への引き継ぎも更新します。</p>
          </figure>
          <h3>現場の種類で変わる確認ポイント</h3>
          <dl className="aed-scenes">
            <div><dt>道路・河川工事</dt><dd>作業帯が移動するたびに、最も遠い地点からの経路を確認。車線を横断せずに取りに行けるか、仮囲いが通路を塞いでいないかを見ます。</dd></div>
            <div><dt>多層階の建築・改修</dt><dd>上層階や地下から、使える階段を通って確認します。工事用エレベーターが止まる時間帯や、立入制限のある階にも注意します。</dd></div>
            <div><dt>工場の定期修繕</dt><dd>既設AEDがあっても、協力会社の作業員が入館証なしで取りに行けるか、休日に守衛室が開いているかを確認します。</dd></div>
            <div><dt>大会・屋外イベント</dt><dd>来場者の列やフェンスで経路が変わります。主催者と救護担当が、準備・開催・撤収の各時間帯で配置と連絡方法を確認します。</dd></div>
          </dl>
          <p>新しく入った作業員に「AEDはどこですか」と聞き、迷わず場所を答えられるかも確認してみてください。「正門の右手、休憩所の入口」まで伝われば、事務所や休憩所が複数あっても行き先が分かります。</p>
        </section>

        <section className="rental-section" id="check">
          <h2>レンタル中のAEDは誰が点検する？ 日常点検表付き</h2>
          <p>レンタルでも、現場での点検担当者を決めておきます。<a href={inspection}>厚生労働省の案内</a>では、本体が使用可能な状態かを示すインジケータの確認と記録、パッドやバッテリーの交換時期の管理を求めています。担当者が休みの日に誰が代わるかも決めましょう。</p>
          <div className="aed-sheet" data-aed-links="">
            <div><p className="rental-eyebrow">印刷用PDF　／　A4縦・1台につき1か月分</p>
              <h3>AED日常点検表</h3>
              <p>現場名、設置場所、機器の管理番号、交換予定日、毎日の確認結果と異常時の対応を1枚に記録できます。編集部作成の任意様式です。</p>
            </div>
            <a className="rental-button rental-button-dark" href={sheet} download="aed-daily-check.pdf">点検表をダウンロード ↓</a>
          </div>
          <ol className="aed-checklist">
            <li><strong>受け取り時</strong>本体と付属品、取扱説明書、交換時期の表示ラベル、異常時の連絡先を確認します。高温・低温や風雨を避け、機器の設置条件に合う場所を選びます。</li>
            <li><strong>毎日の点検</strong>取扱説明書と照らしてインジケータの状態を確認し、結果を記録します。資材で隠れていないか、通路を確保できているかも見ます。</li>
            <li><strong>異常時・使用後</strong>異常表示があれば取扱説明書に従い、貸出元へ速やかに連絡します。使用後はパッド交換や機器の確認、代替機の手配など、再び使える状態に戻すまでの対応を確認します。</li>
            <li><strong>移設・返却時</strong>朝礼や引き継ぎで変更を知らせます。撤去後に古い看板だけが残らないようにし、設置情報を登録している場合は変更・撤去の連絡方法も貸出元と確認します。</li>
          </ol>
          <p>夏の工事では、AEDの手配と並行して、暑さ指数の確認、休憩場所の確保、体調不良時の報告・対応手順も整えます。現場ごとの連絡先を記入する際は、<Link href="/articles/construction-heatstroke-procedure">建設業の熱中症対策手順書と記入例</Link>もご活用ください。</p>
        </section>

        <section className="rental-section" id="signs">
          <h2>AEDの設置場所を知らせる看板・標識12点を比較</h2>
          <p>門で「この現場にはAEDがある」と知らせ、分かれ道で行き先を示し、本体のそばで「ここにある」と分かるようにします。入口の看板だけでは場所が伝わらない場合は、建物名や階、矢印を入れた案内も用意してください。</p>
          <p className="rental-note">以下はGREEN CROSS-selectで購入できる表示用品です。AED本体のレンタルは<SafetyGuideLink article={guide.slug} destination={aedRental} placement="signs-rental">グリーンクロスのAED標準セット</SafetyGuideLink>からご相談ください。</p>
          <h3>正門や出入口に置く自立式のAED看板</h3>
          <p>看板全体の幅は560mmと280mmの2種類です。横幅に加えて、脚を開いた奥行きや通行に必要なスペースも確認します。紹介する4点は無反射タイプです。</p>
          <SignCards group="gate" />
          <h3>現場事務所の扉や休憩所に掲示する標識</h3>
          <p>横長の壁面にはヨコ型、柱の脇にはタテ型が候補です。磁石が付く扉で、工区の移動に合わせて付け替えたい場合はマグネット式も比較できます。</p>
          <SignCards group="wall" />
          <h3>会場の目印にするのぼり、夜間の案内に使うLEDサイン</h3>
          <p>のぼりはポールや台の手配と風への対応を、充電式の表示は利用時間と充電の担当者を確認します。夜間に見えやすいかは、実際の照明の下で確かめましょう。</p>
          <SignCards group="event" />
          <SafetyGuideLink article={guide.slug} destination={aedShop} placement="shop-all" className="rental-button rental-button-dark">通販でAED看板・標識をもっと見る ↗</SafetyGuideLink>
        </section>
        <section className="rental-section rental-faq" id="faq">
          <h2>AEDのレンタルと工事現場への設置でよくある質問</h2>
          {faq.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <AedLinks placement="end" />
        <nav className="rental-related" aria-label="現場の安全対策に関する関連記事">
          <h2>着工前・開催前の準備に</h2>
          <Link href="/articles/construction-safety-supplies-order-checklist">工事現場の安全用品を一括手配するチェックリスト →</Link>
          <Link href="/articles/safety-supplies-rental-guide">安全用品のレンタルと購入の比べ方 →</Link>
          <Link href="/articles/marathon-event-safety-equipment">マラソン大会の安全保安用品と会場の区画計画 →</Link>
        </nav>
        <section className="rental-sources">
          <h2>出典と確認先</h2>
          <p>2026年12月20日確認。設置・管理については実際に貸し出される機器の取扱説明書と貸出元の指示を確認してください。写真はグリーンクロスとGREEN CROSS-selectの掲載画像を使用しています。</p>
          <ul>
            <li><a href={rules}>厚生労働省｜労働安全衛生規則 第633条（救急用具）</a></li>
            <li><a href={notice}>厚生労働省｜救急用具に関する規定の改正と施行通知</a></li>
            <li><a href={guideline}>日本救急医療財団｜AEDの適正配置に関するガイドライン 表3（PDF）</a></li>
            <li><a href={inspection}>厚生労働省｜AEDを点検しましょう！</a></li>
            <li><SafetyGuideLink article={guide.slug} destination={aedRental} placement="source-aed">グリーンクロス｜ZOLL AED Plus 標準セットの仕様と付属品</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} destination="https://gc-anzen.com/articles/rental-haisou-kaishuu" placement="source-delivery">グリーンクロス｜安全用品の配送・回収と見積もり条件</SafetyGuideLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
