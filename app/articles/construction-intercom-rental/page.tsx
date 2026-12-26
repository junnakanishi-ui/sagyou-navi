import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/work/site-header";
import { SiteFooter } from "@/components/work/site-footer";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { IntercomLinks } from "@/components/article/intercom-links";
import { intercomGuide as guide, intercomRental, intercomShop } from "@/lib/intercom";
import { CrewPlanner } from "./crew-planner";
import "@/app/articles/safety-supplies-rental-guide/rental-guide.css";
import "./guide.css";

const site = "https://www.sagyou-navi.com";
const url = site + guide.path;
const published = guide.date + "T01:30:00+09:00";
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
const maker = "https://bbtalkin.jp/features-cs2/";
const ms = "https://bbtalkin.jp/features-ms/";

const contents = [
  ["method", "交互通話と同時通話の使い分け"],
  ["crew", "レンタル台数の試算・依頼文作成"],
  ["test", "地下や騒音のある現場での確認方法"],
  ["cost", "レンタル料金と購入費の比べ方"],
  ["shop", "CS2とMSの通販12セット比較"],
  ["faq", "通信距離や増設のよくある質問"],
];

const rentalItems = [
  ["bb-kit", "CS2 本体1個セット", "B198810", "貸出 4128-0405-01", "本体は約25g。幅51×高さ28×奥行12mm。ケースと充電用品の付属を確認します。"],
  ["bb-headset", "業務用ヘッドセット", "B199110a", "貸出 4128-0405-02", "口元にマイクを合わせます。ヘルメットとあごひも、眼鏡を着けたまま試します。"],
  ["bb-mic", "喉マイクイヤホン", "B199012", "販売 1128-0405-03", "周囲の音をマイクが拾うときの候補です。首元の装着感や貸出の可否はご相談ください。"],
];

function RentalItems() {
  return <ul className="ic-rent-items" data-intercom-links="">
    {rentalItems.map(([image, title, model, code, info]) => <li key={model}>
      <SafetyGuideLink article={guide.slug} destination={intercomRental + "#compare"} placement={"rental-" + model}>
        <Image src={base + image + ".webp"} width={420} height={245} alt={title} />
        <strong>{title}</strong><small>{model}　{code}</small>
        <p>{info}</p><b>見積もり候補を見る ↗</b>
      </SafetyGuideLink>
    </li>)}
  </ul>;
}

const bundles = [
  { title: "CS2 本体1台", detail: "同じグループで最大6人。1人分ずつ手配。", codes: ["6300033780", "6300033781", "6300033782"] },
  { title: "MS 2人用", detail: "スタンダード2台。マスターは付属しません。", codes: ["6300093256", "6300093261", "6300093266"] },
  { title: "MS 3人用", detail: "マスター1台とスタンダード2台の組み合わせ。", codes: ["6300093257", "6300093262", "6300093267"] },
  { title: "MS 4人用", detail: "マスター1台とスタンダード3台の組み合わせ。", codes: ["6300093258", "6300093263", "6300093268"] },
];

function ShopItems() {
  const urlFor = (code: string) => "https://www.gc-select.com/products/" + code;
  return <ul className="ic-shop" data-intercom-links="">
    {bundles.map(({ title, detail, codes }) => <li key={title}>
      <SafetyGuideLink article={guide.slug} destination={urlFor(codes[0])} placement={"photo-" + codes[0]}>
        <Image src={base + codes[0] + ".jpg"} alt={title + "の本体。A標準セットの商品ページへ"} width={480} height={480} sizes="(max-width:859px) 42vw, 250px" />
        <strong>{title}</strong>
      </SafetyGuideLink>
      <p>{detail}</p>
      <div>{codes.map((code, i) => <SafetyGuideLink key={code} article={guide.slug} destination={urlFor(code)} placement={"set-" + code}>
        <b>{["A 標準", "B 騒音", "C 防滴"][i]} ↗</b><small>{code}</small>
      </SafetyGuideLink>)}</div>
    </li>)}
  </ul>;
}

const faq = [
  ["6人で1,600m離れても話せますか？", "CS2の最大1,600mは、開けた場所で2台を使ったときの値です。メーカーは参加人数が増えると通信距離が短くなると案内しています。6人で使うなら、2台だけの試験に加え、6人が実際の持ち場に分かれた状態でも確かめます。"],
  ["7人以上なら、インカムを買い足せば全員で話せますか？", "CS2は1グループ最大6人です。本部が聞くだけでも、同じ通話に端末を接続すればその分を数えます。全員の会話が必要か、班ごとに独立できるか、責任者からの案内が届けばよいかを伝えて機種を選びます。"],
  ["ヘルメット用ならどの形にも付きますか？", "ヘルメットの縁や溝、装着済みのライトなどで取り付け条件が変わります。ヘルメットの型番と側面の写真を用意し、対応する取付具と併用できる保護具を確認してください。"],
  ["手持ちのBluetooth機器と一緒に使えますか？", "Bluetooth対応という表示だけでは、別の機器が同じグループ通話に参加できるか判断できません。メーカー名、型番、台数を控え、既存機と追加機のどの組み合わせで会話したいかを相談してください。"],
  ["1日だけの工事でもレンタルできますか？", "希望日の在庫、最低貸出期間、配送先によって条件が変わります。使用日が1日でも前日に試験をする場合は、受け取り希望日と返却可能日を分けて伝え、料金の対象期間を確認してください。"],
];

export default function Page() {
  return <><SiteHeader />
    <main className="rental-guide ic-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="rental-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link> / <Link href="/articles">記事一覧</Link> / {guide.shortTitle}
      </nav>
      <article>
        <header className="ic-hero" data-intercom-links="">
          <div>
            <p className="rental-eyebrow">現場の連絡用品　／　機種選びとレンタル</p>
            <h1>工事現場のインカムの選び方<span>同時通話は何人？ 何台借りる？</span></h1>
            <p>搬入口から「次の車が着きました」と伝えて返事を待てるなら、交互通話が候補です。<strong>両手を使う作業中に、相手が話している途中でも声を返したいなら、ハンズフリーの同時通話</strong>を選びましょう。</p>
            <SafetyGuideLink article={guide.slug} destination={intercomRental} placement="hero-rental" className="rental-button">現場インカムのレンタルを相談する ↗</SafetyGuideLink>
            <a href="#crew">必要台数を計算する ↓</a>
          </div>
          <SafetyGuideLink article={guide.slug} destination={intercomRental + "#compare"} placement="hero-b198810" className="ic-feature">
            <Image src={guide.thumbnail} alt="黄色いBb TALKIN’ CS2の本体と防水ケースの装着例" width={600} height={430} sizes="(max-width:859px) 82vw, 480px" preload />
            <span>Bb TALKIN’ CS2　最大6人で同時通話 ↗</span>
          </SafetyGuideLink>
        </header>
        <p className="rental-disclosure">2026年12月20日公開　作業用品ナビ編集部　｜　グリーンクロスのレンタル・販売窓口と直営通販をご案内します。</p>
        <nav className="rental-toc" aria-label="目次">
          <p>知りたいことから読む</p>
          <ol>{contents.map(([id, name], i) => <li key={id}><a href={"#" + id}><span>0{i+1}</span>{name}<span aria-hidden="true">↓</span></a></li>)}</ol>
        </nav>
        <section className="rental-section" id="method">
          <h2>工事現場でインカムとトランシーバー、どちらを選ぶ？</h2>
          <p>トランシーバーにも同時通話できる機種があります。商品名だけで決めず、普段のやり取りを一つ思い浮かべてみてください。判断の分かれ目は、<strong>一人が話し終えるまで、もう一人が待てるか</strong>です。</p>
          <div className="rental-compare">
            <div><span>搬入口から事務所へ</span><h3>交互通話で順に伝える</h3>
              <p>「午後の資材便が到着しました」<br />「了解。受け取りに向かいます」</p>
              <p>一人ずつ交代で話します。送信ボタンを押すタイプなら、手袋を着けて操作できるか、マイクをどこに留めるかも確かめます。</p></div>
            <div><span>離れた位置から寸法を確認</span><h3>同時通話で聞き返す</h3>
              <p>「開口部の内側から測って……」<br />「右端までですか？」</p>
              <p>相手の説明の途中でも質問できます。両手で測定器や図面を持つなら、発言のたびにボタンを押さずに済む機種が便利です。</p></div>
          </div>
          <p>例えば、入口2人と荷下ろし場2人に加えて、現場監督も同じ会話に入るなら5人です。グリーンクロスが扱う<strong>Bb TALKIN’ CS2（ビービートーキン）</strong>は1グループ最大6人で同時通話できます。ただし、通信距離の最大1,600mは見通しのよい場所で2台を使う場合の値です。5人で使うときは、それぞれの持ち場の間に建物や重機が入るかどうかも確認します。</p>
          <h3>レンタルの見積もりは、本体とマイクを一緒に確認</h3>
          <RentalItems />
          <p>グリーンクロスでは、本体と業務用ヘッドセットの貸出品番が異なります。見積書に「本体5台」とあっても、耳元で使う機器が5人分そろうかは明細で確認してください。</p>
        </section>
        <section className="rental-section" id="crew">
          <h2>現場インカムのレンタルは何台？ 役割別に試算</h2>
          <p>一番多くの人が同時に使う時間帯を想定して、1人1台で数えます。誘導を兼ねる作業員は、どちらか一方にだけ数えます。最初の例は使用者5人、故障や電池切れに備える予備1台です。</p>
          <CrewPlanner />
          <h3>交代の30分だけ、何人が重なるか</h3>
          <p>日勤3人、夜勤3人で、本体を順番に渡せるなら必要な本体は3台です。引き継ぎの30分だけ日勤の職長が残り、夜勤3人と全員で通話するなら、その時間は4台必要です。予備1台を確保するなら、借りるのは計5台になります。</p>
          <p>一方、耳や口に触れる装着品を個人別に用意する場合は、日勤と夜勤を合わせて6人分です。予備機に手持ちのマイクを付け替えられるか、予備の装着品も必要かを確認します。</p>
        </section>
        <section className="rental-section" id="test">
          <h2>重機の陰や地下で聞こえないとき、何を確かめる？</h2>
          <p>平面図で50mしか離れていなくても、途中に鉄筋コンクリートの床や金属の壁があれば、屋外での通信距離はそのまま当てはまりません。見積もりでは「距離50m」に加えて、例えば「地上の搬入口から地下1階の資材置き場まで。途中に曲がり角が二つ」と伝えます。</p>
          <h3>試験通話は、場所と聞こえ方を分けて記録する</h3>
          <p>試用できる場合は、作業に支障のない安全な位置で、実際に使う人数と装備をそろえます。短い確認文を決めて、双方から数字と場所を言い直せるかを確かめます。次の表は、原因を切り分けるための記入例です。</p>
          <div className="ic-tests">
            <div><h3>建物の角で途切れる</h3><p>入口と荷下ろし場の間で、角を曲がる前後の違いを記録します。相手の声が消える地点を図面に印して相談します。</p></div>
            <div><h3>機械音で数字が紛れる</h3><p>同じ場所で、機械の稼働時と停止時を比べます。「15番」と「25番」のような聞き違いがあれば、マイクの位置や種類も見直します。</p></div>
            <div><h3>片方にだけ声が届かない</h3><p>誰から誰への音声かを記録します。接続と装着を確認し、同じ位置で端末やマイクを替えたときに症状が移るかを調べます。</p></div>
          </div>
          <h3>騒音・雨・ヘルメットに合わせるマイクの選び方</h3>
          <p>機械の音が相手に大きく伝わる場合は、喉元の振動を拾う喉マイクが候補です。自分が相手の声を聞き取れない場合は、まず耳元の装着状態と周囲の音を確認します。送る側と聞く側のどちらに問題があるかで、試したい部品が変わります。</p>
          <p>雨天の屋外作業では、本体の防水ケース、マイク、接続端子を分けて確認します。CS2のケースの防水性能を、装着品すべてに当てはめることはできません。ヘルメットや耳栓など、現場で必要な保護具を着けた状態で聞こえ方を試してください。</p>
          <div className="rental-note-box">
            <h3>地上と地下をつなぐ場合は、階ごとの人数を伝える</h3>
            <p>Bb TALKIN’ MSには、地上と地下のマスター機をケーブルで結ぶ構成があります。このときマスター2台は通話者用に使えず、各側のスタンダード機は最大3台です。例えば地上2人・地下3人なら、通話用5台に中継用のマスター2台と対応ケーブルが必要です。</p>
            <p>同じ5人でも地上1人・地下4人では、地下側が3台を超えます。人数の内訳、ケーブルを通せる経路、作業員が移動する範囲を伝えて、対応できる構成を確認してください。下記の通販の人数別セットだけで地上と地下がつながるわけではありません。</p>
          </div>
          <p className="rental-note">現場で定めた合図や連絡手順に従い、通信が途切れた場合の作業中断・再確認の方法も事前に共有してください。通話できる範囲は現場の状態で変わります。</p>
          <aside className="rental-cta" data-intercom-links="">
            <div><p className="rental-eyebrow">グリーンクロス　現場用インカム</p>
              <h2>機種が決まっていなくても、持ち場と人数から相談できます</h2>
              <p>「搬入口と荷下ろし場が建物の両側にある」「ヘルメットと防音保護具を併用する」など、通信や装着で気になる点を相談欄に記入できます。</p></div>
            <SafetyGuideLink article={guide.slug} destination={intercomRental + "#planner"} placement="site-conditions" className="rental-button">現場の条件を伝えて相談する ↗</SafetyGuideLink>
          </aside>
        </section>

        <section className="rental-section" id="cost">
          <h2>現場インカムのレンタル料金と購入費を比べるには</h2>
          <p>比較するのは、必要な人数が初日から通話できる状態までの総額です。例えば金曜の夜だけ使う工事でも、木曜に受け取って試験をし、土曜に発送、月曜に返却先へ到着する場合があります。どの日からどの日まで料金が発生するかで見積額は変わります。</p>
          <div className="rental-compare">
            <div><span>短期工事や一時的な増員</span><h3>借りる場合の明細</h3>
              <ul><li>本体・ヘッドセットの数量と最低貸出期間</li><li>予備機、充電用品、交換用のマイクスポンジ</li><li>往復の送料、雨天順延の延長料、破損時の負担</li></ul></div>
            <div><span>同じ班で繰り返し使用</span><h3>購入する場合の明細</h3>
              <ul><li>必要人数分のセットと予備品の代金</li><li>追加の装着品、充電設備、保管・点検費用</li><li>現場間の移送、故障時の修理や代替機の費用</li></ul></div>
          </div>
          <p>毎月のように稼働する常設班と、繁忙期だけの応援班があるなら、常設分を購入し、追加分だけ借りる方法もあります。手持ち機と貸出機が同じ通話に入れるかを先に確かめましょう。</p>
          <SafetyGuideLink article={guide.slug} destination={intercomRental + "#planner"} placement="cost-quote" className="rental-button">レンタルと購入の両方を見積もる ↗</SafetyGuideLink>
        </section>
        <section className="rental-section" id="shop">
          <h2>購入する場合は、CS2・MSの12セットを人数とマイクで比較</h2>
          <p>グリーンクロスの直営通販では、CS2は本体1台と装着品の組み合わせ、MSは2〜4人用のセットを選べます。例えば3人で使うなら、CS2は1台入りを3セット、MSは3人用を1セット選びます。</p>
          <p>MSのマスター1台にスタンダードを2台つなぐと、メーカーが示すマスターの連続通話時間は8時間、3台なら6時間です。終日使う場合は充電時間も含めて比較してください。CS2の双方向通話は約15時間、充電は約2.5時間が目安です。</p>
          <dl className="ic-types">
            <div><dt>A 標準</dt><dd>業務用ヘッドセット。口元のマイクで通話したい場合。</dd></div>
            <div><dt>B 騒音</dt><dd>喉マイクイヤフォン。周囲の機械音が相手に伝わる場合。</dd></div>
            <div><dt>C 防滴</dt><dd>防滴ワイヤーマイクロフォン。雨や水しぶきが気になる場合。</dd></div>
          </dl>
          <p className="rental-note">同じ本体構成では写真が共通です。写真を押すとA標準、下の品番ボタンを押すと各セットの価格と付属品を確認できます。</p>
          <ShopItems />
          <SafetyGuideLink article={guide.slug} destination={intercomShop} placement="catalog-all" className="rental-button rental-button-dark">通販でインカム本体・関連品をすべて見る ↗</SafetyGuideLink>
        </section>
        <section className="rental-section rental-faq" id="faq">
          <h2>工事現場のインカム選びでよくある質問</h2>
          {faq.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">＋</span></summary><p>{a}</p></details>)}
        </section>
        <IntercomLinks placement="end" />
        <nav className="rental-related" aria-label="工事現場の関連記事">
          <h2>現場の連絡用品と一緒に準備するもの</h2>
          <Link href="/articles/safety-walkway-setup">搬入口や作業場所での安全通路の作り方 →</Link>
          <Link href="/articles/construction-safety-supplies-order-checklist">着工前に安全用品を一括で手配するチェックリスト →</Link>
          <Link href="/articles/safety-supplies-rental-guide">安全用品のレンタルと購入を比べる方法 →</Link>
        </nav>
        <section className="rental-sources">
          <h2>仕様・取扱品の確認先</h2>
          <p>2026年12月20日確認。写真はグリーンクロスおよびGREEN CROSS-selectの掲載画像です。試算例は機種の動作やレンタル在庫を保証するものではありません。最新の貸出条件・販売価格は各窓口でご確認ください。</p>
          <ul>
            <li><a href={maker}>Bb TALKIN’公式｜CS2の通信距離・通話人数・充電時間</a></li>
            <li><a href={ms}>Bb TALKIN’公式｜MSの地上・地下接続とマスターの稼働時間</a></li>
            <li><a href="https://alinco-denshi.com/wp/wp-content/uploads/2025/01/DJ-P300_doukon_torisetu.pdf#page=27">アルインコ｜DJ-P300取扱説明書・交互通話と同時通話（PDF）</a></li>
            <li><SafetyGuideLink article={guide.slug} destination={intercomRental} placement="source-rental">グリーンクロス｜現場用インカムの貸出品番と販売品番</SafetyGuideLink></li>
            <li><SafetyGuideLink article={guide.slug} destination={intercomShop} placement="source-shop">GREEN CROSS-select｜インカムの販売セット一覧</SafetyGuideLink></li>
          </ul>
        </section>
      </article>
    </main><SiteFooter /></>;
}
