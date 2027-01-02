import { Call, NextGuide } from "@/components/article/field-planning";
import type { Metadata } from "next";
import { StockCards } from "@/components/article/stock-cards";
import {
  ArticleLayout,
  ArticleContent,
  Breadcrumb,
  ArticleHeader,
  HeroImage,
  ConclusionBox,
  ArticleCTA,
  RelatedArticles,
  Disclaimer,
  FaqSection,
  type RelatedArticle,
} from "@/components/article";
import { ARTICLES } from "@/lib/articles";

const SLUG = "carutio-cart-guide";

export const metadata: Metadata = {
  alternates: { canonical: "/articles/carutio-cart-guide" },
  title:
    "軽量樹脂台車カルティオの選び方｜サイズ・耐荷重・静音・ストッパーの違い",
  description:
    "トラスコのカルティオ台車を荷台寸法・耐荷重・キャスターで比較。MPK-780に後付けできる樹脂製とスチール製のストッパー、MPK-720との適合の違い、台車本体と部品の見分け方を解説します。",
  openGraph: {
    url: "/articles/carutio-cart-guide",
    images: ["/images/articles/kartio-lightweight-benefit.jpg"],
    title:
      "軽量樹脂台車カルティオの選び方｜サイズ・耐荷重・静音・ストッパーの違い",
    description:
      "カルティオ台車を選ぶときに確認すべきサイズ・耐荷重・キャスター・ストッパーのポイントを、現場担当者向けに解説。",
    type: "article",
  },
};

const faqItems = [
  {q:"カルティオの自在輪と固定輪は同じ品番ですか？",a:"径100mmの省音タイプには自在式のTYSFHG-100SELと固定式のTYSR-100SELがあります。台車の型番と該当する車輪の位置で適合を確かめます。"},
  {q: "同じオリコンを毎回運ぶなら、ハンドル付きの台車が必要ですか？",a: "箱の底を四隅で支える専用ドーリーや伸縮式のコンテナ台車も候補です。箱の適合と、安全に押せる高さや移動経路を確認して比較します。"},
  {
    q: "カルティオは金属製台車と何が違いますか？",
    a: "カルティオは樹脂製の軽量台車シリーズで、金属製と比べて本体が軽く、錆びにくいのが特徴として挙げられることが多いです。一方で、耐荷重や衝撃への強さはモデルにより異なるため、運搬する荷物の重量・サイズに合わせて選ぶ必要があります。",
  },
  {
    q: "耐荷重はどのくらいあれば足りますか？",
    a: "運搬する荷物の最大重量に、余裕を持たせた耐荷重を選ぶのが基本です。段ボール数箱程度なら100kg前後のモデルでも足りることが多い一方、機材や資材のまとめ運搬では150kg〜200kgクラスを検討するケースもあります。実際の耐荷重は商品ページの仕様を必ずご確認ください。",
  },
  {
    q: "静音キャスターは必要ですか？",
    a: "オフィス・店舗・病院など床を傷つけたくない場所や、騒音を抑えたい環境では静音・ノーマーキングタイプのキャスターが選ばれます。工場内のコンクリート床で騒音が気にならない場合は、標準キャスターでも問題ないことが多いです。",
  },
  {
    q: "ストッパーをかければ坂道にも停められますか？",
    a: "いいえ。台車が勝手に動かない平らで安定した場所で使います。カルティオ用スチールストッパーの取扱説明書では、ストッパーを使っても斜面や凹凸のある不安定な路面では使用しないよう案内されています。",
  },
  {
    q: "新型カルティオ用のストッパーはMPK-720にも付きますか？",
    a: "ここで比較した新型MPK-780シリーズ用の樹脂・スチールの後付け部品は、どちらもMPK-720シリーズには使用できません。",
  },
  {
    q: "サイズは何を基準に選べばよいですか？",
    a: "運搬する荷物の最大寸法（段ボール・機材ケース・資材のサイズ）に対して、台車の天板（荷台）が十分かを確認します。荷物がはみ出すと重心が不安定になり、転倒リスクが高まります。複数サイズを横並びで比較し、最も大きい荷物に合わせて選ぶのが安全です。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "軽量樹脂台車カルティオの選び方｜サイズ・耐荷重・静音・ストッパーの違い",
  description:
    "トラスコ中山の軽量樹脂台車「カルティオ」の選び方を、サイズ・耐荷重・静音キャスター・ストッパーの観点から解説。",
  datePublished: "2026-06-10",
  dateModified: "2027-01-02",
  image: "https://www.sagyou-navi.com/images/articles/kartio-lightweight-benefit.jpg",
  author: {
    "@type": "Organization",
    name: "株式会社トレード",
    url: "https://trade-sign.jp/",
  },
  publisher: {
    "@type": "Organization",
    name: "株式会社トレード",
    url: "https://trade-sign.jp/",
  },
};

const relatedArticles = ARTICLES.filter((a) => a.available && [
  "commercial-cart-selection-guide", "cart-handle-hand-pinch-prevention-guide", "side-handle-cart-guide",
].includes(a.slug));

const RELATED: RelatedArticle[] = relatedArticles.map((a) => ({
  href: a.path,
  label: a.shortTitle,
}));

export default function CarutioCartGuidePage() {
  return (
    <ArticleLayout faq={faqItems} articleJsonLd={articleJsonLd}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type":"ListItem", position:1, name:"トップ", item:"https://www.sagyou-navi.com/" },
          { "@type":"ListItem", position:2, name:"記事一覧", item:"https://www.sagyou-navi.com/articles" },
          { "@type":"ListItem", position:3, name:"カルティオ台車の選び方", item:"https://www.sagyou-navi.com/articles/carutio-cart-guide" },
        ],
      }) }} />
      <Breadcrumb current="カルティオ台車の選び方" />
      <ArticleHeader
        category="guide"
        readingTime={10}
        title="軽量樹脂台車カルティオの選び方"
        subtitle="｜サイズ・耐荷重・静音・ストッパーの違い"
      />
      <HeroImage
        src="/images/articles/kartio-lightweight-benefit.jpg"
        alt="軽量樹脂台車カルティオの選び方"
      />
      <ArticleContent>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          トラスコ中山の軽量樹脂台車「カルティオ」シリーズ（イメージ）<br/>2027年1月2日更新
        </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            工場・倉庫・店舗の現場では、段ボールや資材、機材の運搬に台車が欠かせません。トラスコ中山の軽量樹脂台車「カルティオ」は、樹脂製で軽量・錆びにくいという特徴から、多くの現場で採用されています。しかし、シリーズ内にもサイズ・耐荷重・キャスター・ストッパーなど複数のバリエーションがあり、「どれを選べばよいか分からない」と感じる方も少なくありません。
          </p>

          <ConclusionBox>
            <strong>結論：</strong>
            カルティオを選ぶときは、①運搬する荷物の最大サイズと重量、②床面（静音が必要か）、③ストッパーの要否の3点を先に整理すると、候補を絞り込みやすくなります。耐荷重・寸法の具体値はモデルごとに異なるため、最終判断は各商品ページの仕様でご確認ください。
          </ConclusionBox>

          {/* Section: Size */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">
              サイズの選び方
            </h2>
            <ConclusionBox>
              天板（荷台）の幅×奥行は、運搬する最大荷物の寸法以上を目安に選びます。はみ出しすぎると重心が不安定になり、転倒や荷崩れのリスクが高まります。
            </ConclusionBox>
            <p className="text-lg leading-relaxed text-muted-foreground">
              カルティオには、コンパクトな小型から、段ボールを複数積める大型まで、いくつかのサイズ展開があります。倉庫の通路幅やエレベーターのサイズ、積み下ろし場所のスペースも合わせて確認してください。
            </p>
            <h3 className="mt-8 text-xl font-bold text-foreground">
              サイズ選定のチェックポイント
            </h3>
            <ul className="mt-4 space-y-2 text-lg leading-relaxed text-muted-foreground">
              <li>・運搬する荷物の最大幅・奥行・高さ（積み重ねる場合は総高さも）</li>
              <li>・通路・ドア・エレベーターとのすき間</li>
              <li>・複数台車を並べて使う場合の収納スペース</li>
            </ul>
          </section>

          {/* Section: Load capacity */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">
              耐荷重の選び方
            </h2>
            <ConclusionBox>
              耐荷重は「普段運ぶ荷物の最大重量＋α」で選びます。ギリギリの耐荷重で使い続けると、キャスターや本体への負担が増えるため、余裕を持った選定がおすすめです。
            </ConclusionBox>
            <p className="text-lg leading-relaxed text-muted-foreground">
              軽量樹脂台車は金属製より本体が軽い反面、モデルによっては耐荷重に上限があります。段ボール数箱の日常運搬と、機材・資材のまとめ運搬では、必要な耐荷重が大きく変わります。
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="min-w-[640px] w-full border-collapse text-left text-base">
                <thead>
                  <tr className="bg-foreground text-brand">
                    <th className="px-4 py-3 font-bold">用途イメージ</th>
                    <th className="px-4 py-3 font-bold">荷物の目安</th>
                    <th className="px-4 py-3 font-bold">耐荷重の考え方</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">
                      オフィス・店舗の日常運搬
                    </td>
                    <td className="px-4 py-3">段ボール1〜3箱、書類・備品</td>
                    <td className="px-4 py-3">100kg前後でも足りることが多い（要確認）</td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">
                      倉庫・工場のピッキング
                    </td>
                    <td className="px-4 py-3">複数段ボール、部品箱</td>
                    <td className="px-4 py-3">150kgクラスを検討するケースあり</td>
                  </tr>
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">
                      資材・機材のまとめ運搬
                    </td>
                    <td className="px-4 py-3">重量物・大型梱包</td>
                    <td className="px-4 py-3">200kgクラスや金属製台車の併用も検討</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              ※上表は一般的な選定観点の整理です。実際の耐荷重・使用条件は各商品ページでご確認ください。
            </p>
          </section>

          {/* Section: Casters */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">
              静音キャスターと標準キャスターの違い
            </h2>
            <ConclusionBox>
              オフィス・店舗・病院など「音と床への傷」を気にする環境では静音・ノーマーキングキャスターが向きます。工場のコンクリート床で騒音が問題にならない場合は、標準タイプでも運用できることが多いです。
            </ConclusionBox>
            <p className="text-lg leading-relaxed text-muted-foreground">
              キャスターの材質や形状は、走行音・床への跡・耐久性に影響します。カルティオの一部モデルでは、静音タイプのキャスターが選べる場合があります。既存の床材（タイル・塩ビ・エポキシ等）に合わせて選ぶと、床のメンテナンス負担を抑えやすくなります。
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="min-w-[640px] w-full border-collapse text-left text-base">
                <thead>
                  <tr className="bg-foreground text-white">
                    <th className="px-4 py-3 font-bold">比較項目</th>
                    <th className="px-4 py-3 font-bold">標準キャスター</th>
                    <th className="px-4 py-3 font-bold">静音・ノーマーキング</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">走行音</td>
                    <td className="px-4 py-3">やや大きめになりやすい</td>
                    <td className="px-4 py-3">抑えめ</td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">床への跡</td>
                    <td className="px-4 py-3">床材によっては跡がつくことも</td>
                    <td className="px-4 py-3">ノーマーキング設計が多い</td>
                  </tr>
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">向いている現場</td>
                    <td className="px-4 py-3">工場・倉庫（コンクリート床）</td>
                    <td className="px-4 py-3">オフィス・店舗・病院・ホテル</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section: Stoppers */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">
              ストッパーを使える場所と、後付けできる台車の確認
            </h2>
            <ConclusionBox>
              <strong>ストッパーを使う場合も、台車が自然に動き出さない平らで安定した場所を選んでください。</strong>カルティオ用スチールストッパーの取扱説明書では、坂道や凹凸のある不安定な場所での使用を禁じています。搬入口が傾斜しているときは、荷物を積み下ろす場所を平坦な位置に移します。
            </ConclusionBox>
            <p className="text-lg leading-relaxed text-muted-foreground">
              ストッパーを買い足すときは、台車の品番を最初に見ます。例えば、新型のMPK-780シリーズには後付けの樹脂製とスチール製があります。台車のサイズや色が似ていても、MPK-720シリーズにこの2点は使えません。
            </p>
          </section>

          {/* Use case matrix */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">
              現場別の選定早見表
            </h2>
            <ConclusionBox>
              現場の床面・荷物・作業動線を先に書き出すと、サイズ・耐荷重・キャスター・ストッパーの優先順位が見えてきます。
            </ConclusionBox>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-[640px] w-full border-collapse text-left text-base">
                <thead>
                  <tr className="bg-foreground text-brand">
                    <th className="px-4 py-3 font-bold">現場</th>
                    <th className="px-4 py-3 font-bold">サイズ</th>
                    <th className="px-4 py-3 font-bold">キャスター</th>
                    <th className="px-4 py-3 font-bold">ストッパー</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">倉庫・物流</td>
                    <td className="px-4 py-3">中〜大型</td>
                    <td className="px-4 py-3">標準で可</td>
                    <td className="px-4 py-3">あると便利</td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">工場内</td>
                    <td className="px-4 py-3">荷物に合わせて</td>
                    <td className="px-4 py-3">標準で可</td>
                    <td className="px-4 py-3">積み下ろし多ければ推奨</td>
                  </tr>
                  <tr className="border-b border-border bg-card">
                    <td className="px-4 py-3 font-medium text-foreground">店舗・オフィス</td>
                    <td className="px-4 py-3">小型〜中型</td>
                    <td className="px-4 py-3">静音推奨</td>
                    <td className="px-4 py-3">任意</td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">建設現場（屋内）</td>
                    <td className="px-4 py-3">資材サイズに合わせる</td>
                    <td className="px-4 py-3">床面次第</td>
                    <td className="px-4 py-3">推奨</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="stopper" className="mt-12 space-y-5">
            <h2 className="text-2xl font-black text-foreground">カルティオのストッパーを後付けする？ 本体ごと買う？</h2>
            <p>台車が手元にあれば、まず後付け部品の2点から確認します。操作方法は樹脂製がレバーを左右に動かす方式、スチール製がペダルを踏んでロックする方式です。通路に置いたとき、足元に操作する空間が残るかも確かめます。</p>
            <p>台車ごと必要なら、下の「本体」と書いた2点を比較してください。品名の末尾が「ストッパー付」なら台車本体を含み、「用ストッパー」なら部品です。</p>
            <StockCards slug={SLUG} folder="site-fit" items={[
              ["167470","後付け・樹脂","MPK-780-JS","新型用。レバーを左右に操作。"],
              ["216702","後付け・スチール","MPK780SS","新型用。踏み込んでロックし、蹴り上げて解除。"],
              ["216701","本体・樹脂付き","MPK-780-OD-JS","折りたたみ式の台車。オリーブドラブ。"],
              ["190475","本体・スチール付き","MPK780BKSS","台車本体と一緒に選ぶ場合。ブラック。"],
            ]}/>
            <p className="text-sm leading-7">適合品番と使用上の注意はトラスコ中山の
              <a className="underline" href="https://www.orange-book.com/ja/c/products/index.html?itemCd=MPK780JS++++++++++++++++++++++8000">樹脂製の仕様</a>、
              <a className="underline" href="https://www.orange-book.com/ja/c/products/index.html?itemCd=MPK780SS++++++++++++++++++++++8000">スチール製の仕様</a>、
              <a className="underline" href="https://image.trusco-sterra2.com/pdf/torisetsu/MPK780SS_8000__TS.pdf">スチールストッパーの取扱説明書（PDF）</a>で確認できます。
            </p>
          </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">車輪が傷んだら、ストッパーと別に交換品番を確認</h2>
          <p>車輪のゴムが欠けた場合と、駐車用ストッパーが効かない場合は確認する部品が違います。異常があればいったん使用を止めて点検してください。車輪の外周が傷んでいれば、台車の型式をもとに該当するキャスターを調べます。</p>
          <p>例えばTYSFHG-100SELとTYSR-100SELは、どちらも取付高122mm、穴のピッチ82×40mmです。前者は金具の向きが変わる自在式、後者は固定式です。見た目が似ていても取り付ける位置を確認して選びましょう。</p>
          <Call slug={SLUG} placement="wheel" action={{"href":"https://store.shopping.yahoo.co.jp/signcity-yshop/159773.html","label":"Yahoo!店でカルティオ用の自在式を確認する","shop":true}}/>
          <NextGuide slug="cart-caster-hole-pitch">自在・固定の交換品を写真と寸法で比べる</NextGuide>
        </section>
        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">折りたたみコンテナだけを運ぶ場合は？</h2>
          <p>箱を床から台車に積み替える回数が多いなら、箱を載せたまま保管できるコンテナ台車も比較します。似た大きさの箱が混在する場合は、底の長辺と短辺、補強の出っ張りを箱ごとに測ります。</p>
          <p>同じ場所で梱包材や形の違う荷物も運ぶなら、平らな荷台と持ち手のあるカルティオのほうが積み替えやすいことがあります。箱を載せたときの持ち手の位置や前方の見通しも確認します。</p>
          <Call slug={SLUG} placement="read-12" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=%E4%BC%B8%E7%B8%AE%E5%BC%8F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E5%8F%B0%E8%BB%8A",shop:true,label:"Yahoo!店で箱に合わせられる台車を見る"}}/>
          <NextGuide slug="container-dolly-inner-size">オリコンの底と台車の枠内寸法を図で確認する</NextGuide>
        </section>

        <FaqSection faq={faqItems} />

          {/* Summary */}
          <section className="mt-12">
            <h2 className="text-3xl font-black text-foreground">まとめ</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              カルティオを選ぶときは、運搬する荷物のサイズと重量を起点に、耐荷重・キャスター（静音の要否）・ストッパーの順で確認するのが効率的です。樹脂製の軽量さは日常運搬の負担を減らす一方、用途を超えた重量物の運搬には向かない場合もあるため、荷物に合ったモデル選びが大切です。
            </p>
          </section>

        <ArticleCTA
          title="カルティオの台車と交換部品を探す"
          description="看板のサインシティYahoo!店で、品番別に台車本体と部品を確認できます。"
          buttonLabel="Yahoo!ショッピング"
          url="https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=カルティオ"
          slug={SLUG}
          utcSuffix="cta_yahoo"
        />

        <RelatedArticles items={RELATED} />

        <Disclaimer extra="耐荷重・サイズ・在庫などの具体仕様は、各商品ページでご確認ください。" />
      </ArticleContent>
    </ArticleLayout>
  );
}
