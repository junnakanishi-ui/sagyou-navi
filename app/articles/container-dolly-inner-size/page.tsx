import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "container-dolly-inner-size";
export const metadata = planningMetadata(slug);
const store = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=%E4%BC%B8%E7%B8%AE%E5%BC%8F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E5%8F%B0%E8%BB%8A";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="4輪と6輪の違い" heroAlt="箱の四隅を支えるストッパー付きの伸縮式コンテナ台車 FCD-3050-S"
    lead={<> <strong>オリコンに合う台車を探すときは、箱の底の外寸と台車の枠の内寸を、縦横それぞれで比べます。</strong>例えば、トラスコのFCD-3050-Sは商品名に「300〜400」とあっても、仕様表の枠内幅は295〜395mm。底の幅が400mmある箱は入りません。</>}
    action={{href:store,label:"Yahoo!店でサイズ別に台車を見る",shop:true}}
    sections={[
      {id:"bottom",heading:"50Lのオリコンでもサイズが合わないのはなぜ？",body:<>
        <p>「50L」は箱の容量です。底がどのくらい広いか、台車の四隅にきちんと載るかは容量だけでは分かりません。同じ折りたたみコンテナでも、上の縁が外へ張り出しているものや、底に補強の出っ張りがあるものがあります。</p>
        <figure className="rounded-2xl bg-stone-100 p-3 sm:p-6">
         <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white px-2 py-3">
           <h3 className="!mt-0 text-center !text-base">箱は底の外側を測る</h3>
           <svg viewBox="0 0 316 186" className="mx-auto w-full max-w-sm" aria-hidden="true">
            <path d="M34 45H282L267 142H49Z" fill="#d6e9ec" stroke="#417681" strokeWidth="2"/>
            <path d="M25 35H291V50H25ZM42 127H274V145H42Z" fill="#316776"/>
            {[0,1,2,3,4,5].map(n=><rect key={n} x={56+n*35} y="62" width="29" height="55" rx="3" fill="white"/>)}
            <path d="M25 28V18H291V28" stroke="#62716e" strokeDasharray="3 3" fill="none"/>
            <path d="M42 149V162M42 156H274M274 149V162" stroke="#ae3e16" strokeWidth="2"/>
            <g fontWeight="bold" textAnchor="middle" fontSize="13"><text x="158" y="13" fill="#45535a">上の縁は底より広い場合も</text><text x="158" y="178" fill="#9f3314">底のいちばん外側から外側まで</text></g>
           </svg>
          </div>
          <div className="rounded-xl bg-white px-2 py-3">
           <h3 className="!mt-0 text-center !text-base">台車は枠の内側を測る</h3>
           <svg viewBox="0 0 316 186" className="mx-auto w-full max-w-sm" aria-hidden="true">
            <path d="M48 35H268V151H48Z" stroke="#b4c2c3" strokeWidth="15" fill="none"/>
            {[0,1,2,3].map(n=><g key={n} transform={"translate("+(n%2?286:30)+" "+(n>1?170:16)+") scale("+(n%2?-1:1)+" "+(n>1?-1:1)+")"}>
             <rect width="61" height="51" rx="4" fill="#c4e7d9"/><path d="M0 51V0H61V8H8V51Z" fill="#165849"/>
            </g>)}
            <g fill="none" stroke="#ae3e16" strokeWidth="2"><path d="M38 43H278M38 37V49M278 37V49M60 24V162M54 24H66M54 162H66"/></g>
            <g fill="#9f3314" fontSize="13" fontWeight="bold"><text x="131" y="34">枠内長さ</text><text x="69" y="98">枠内幅</text></g>
            <path d="M181 120L245 135" stroke="#165849"/><text x="159" y="114" fontSize="13" fill="#165849">四隅の受け</text>
           </svg>
          </div>
         </div>
         <figcaption className="mt-3 text-sm leading-6">箱を横から見た図と、台車を上から見た図です。箱の縁が枠に当たる高さまで、突起を含めて確認します。</figcaption>
        </figure>
        <p>空の箱を平らな場所に置き、台車の枠に入る部分の長い辺と短い辺を測ります。角に脚やリブがある場合は、そこが台車の受けに乗るかも確認します。箱の仕様表にある「有効内寸」は中に入る荷物の寸法を考えるときに使います。</p>
        <NextGuide slug="tape-measure-width-selection">外寸と内寸で変わるメジャーの爪の当て方</NextGuide>
      </>},
      {id:"size",heading:"FCD-3050-Sに底面530×365mmの箱は載る？",body:<>
        <p>トラスコのFCD-3050-Sを例にすると、商品名には「内寸300-400×500-600」とあります。オレンジブックの仕様欄にある<strong>枠内寸法は長さ495〜595mm、幅295〜395mm</strong>です。数字の並びも違うので、まず長い辺同士を比べます。</p>
        <Compare columns={["箱の底の例","長い辺と短い辺を比較","この段階での判断"]} rows={[
         ["530×365mm","530は495〜595、365は295〜395に入る","候補に残す。10mm刻みの調整と角の形を確認"],
         ["530×400mm","短い辺が最大幅395mmを5mm超える","この枠には入らない。幅の広いタイプを探す"],
         ["600×370mm","長い辺が最大長595mmを5mm超える","長さ595〜695mmの3060型などと比較"],
         ["480×350mm","長い辺が最小長495mmより15mm短い","最小まで縮めても隙間が残る。小さい枠も確認"],
        ]}/>
        <Example><p><strong>10mm刻みは、ぴったり530mmに合わせられるという意味？</strong></p><p>長さ495mmから10mmごとに調整するなら、530mmの前後は525mmと535mmです。525mmでは底が入らず、535mmでは合計5mmの差が出ます。この差を許容できるかは、実際に四隅が安定して載るか、横に動かないかを見て判断します。</p></Example>
        <p>どの台車も商品名の数字から5mm引けばよいわけではありません。使うメーカー・品番の「枠内寸法」と調整間隔を確認しましょう。</p>
      </>},
      {id:"compare",heading:"同じ枠内寸法の4機種。ストッパー・省音・ステンレスの違い",body:<>
        <p>長さ495〜595mm、幅295〜395mmで探しているなら、次に比べるのは車輪と金具です。下の4機種はすべて4輪で、均等荷重は300kg。移動先で止める機会が多いか、音が気になる場所を通るかで比較できます。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["160279","標準の4輪","FCD-3050","ナイロン車輪。自在キャスター4個。"],
          ["213533","ストッパー付き","FCD-3050-S","ナイロン車輪。4輪のうち2輪にストッパー。"],
          ["213532","走行音に配慮","FCD-3050-ALG-S","ゴム車輪の省音タイプ。ストッパー付き。"],
          ["213534","ステンレス仕様","FCD-3050SUS-S","連結バーとキャスター金具にSUS304を使用。"],
        ]}/>
        <p>オフィスに隣接する倉庫では、床の継ぎ目を通るときの音も気になります。省音タイプでも、箱の中身が動く音までは消えません。ステンレス仕様も、四隅の受けは樹脂製です。水を使う作業場や低温倉庫では、金属部分に加えて樹脂や車輪の使用条件を確認してください。</p>
        <Call slug={slug} placement="r-list" action={{href:"https://search.rakuten.co.jp/search/mall/%E4%BC%B8%E7%B8%AE%E5%BC%8F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E5%8F%B0%E8%BB%8A/?sid=431961",shop:true,label:"楽天市場のサインシティ店で伸縮式台車を探す"}}/>
      </>},
      {id:"ranges",heading:"箱の形から探すサイズ早見表。長方形と正方形の8品番",body:<>
        <p>以下の写真には、仕様表にある枠の内側の長さと幅をmmで示しました。台車の外形や荷物を入れる箱の内寸とは違います。</p>
        <h3>長い辺が400〜600mm台の長方形</h3>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["213530","小さな長方形","FCD-3040-S","長さ395〜495mm、幅295〜395mm。4輪。"],
          ["213536","細長い箱","FCD-3060-S","長さ595〜695mm、幅295〜395mm。4輪。"],
          ["213545","幅400mm台","FCD-4060","長さ595〜695mm、幅395〜495mm。4輪。"],
          ["213561","幅500mm台","FCD-5060-S","長さ595〜695mm、幅495〜595mm。4輪。"],
        ]}/>
        <h3>縦と横の調整範囲が同じタイプ</h3>
        <p>例えば底が450×440mmなら、両辺が395〜495mmに収まる4040型が候補です。正方形に近い箱でも、長い辺が上限を超えたら、長方形用も候補に入れます。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["213527","3030型","FCD-3030-S","縦横とも295〜395mm。4輪。"],
          ["213540","4040型","FCD-4040-S","縦横とも395〜495mm。4輪。"],
          ["213552","5050型","FCD-5050","縦横とも495〜595mm。4輪。"],
          ["214593","6060型","FCD6-6060-S","縦横とも595〜695mm。固定輪を含む6輪。"],
        ]}/>
      </>},
      {id:"wheels",heading:"4輪と6輪はどちらがいい？ 同じ箱が載る場合の比べ方",body:<>
        <p>例えば、FCD-3060-SとFCD6-3060-Sは枠内寸法が同じです。4輪型は4輪すべてが自在に向きを変えられます。6輪型は自在4輪に固定2輪が加わり、同じように真横に寄せられるとは限りません。棚の間で向きを変えるのか、直線を長く移動するのかも見て選びます。</p>
        <StockCards slug={slug} folder="bay-guides" items={[
          ["214568","6輪・3060型","FCD6-3060-S","長さ595〜695mm、幅295〜395mm。"],
          ["214569","6輪・3070型","FCD6-3070-S","長さ695〜795mm、幅295〜395mm。"],
          ["214576","6輪・4060型","FCD6-4060-S","長さ595〜695mm、幅395〜495mm。"],
          ["214587","6輪・5080型","FCD6-5080-S","長さ795〜895mm、幅495〜595mm。"],
        ]}/>
        <p>今回の6輪型は均等荷重400kgです。均等荷重は重さが均一にかかる条件での値です。重い金物を箱の片隅に集めるような使い方では、総重量だけで判断できません。コンテナ自体の許容荷重や積み重ね条件も確認してください。</p>
        <p>複数台をまとめて入れ替えるときは、普段使う箱で底が浮かないか、枠内で大きくずれないかを先に確認します。壁際に収納するなら、キャスターが向きを変えたときの張り出しも含めて、置き場所に収まるかを確かめます。</p>
        <Call slug={slug} placement="y-list" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/25a53a5fa3b.html?view=grid&prom=1",shop:true,label:"Yahoo!店でコンテナ台車と専用ドーリーを比べる"}}/>
        <NextGuide slug="commercial-cart-selection-guide">箱以外の荷物も運ぶなら、平台車やハンドル付き台車も比較</NextGuide>
      </>},
      {id:"parts-12",heading:"6輪台車の真ん中の車輪だけ傷んだとき",body:<>
        <p>6輪の台車には、向きを変えられる車輪と、向きが固定された車輪を組み合わせるものがあります。まず本体の品番と不調がある位置を控え、車輪だけを交換できるか、金具ごとの部品になるかを確かめます。</p>
        <p>箱を載せる枠の内寸が同じでも、交換部品まで同じとは限りません。フレームの変形や荷台のがたつきがあるときは、使用を止めて本体の点検を依頼します。</p>
        <Call slug={slug} placement="parts-12" action={{"href":"https://store.shopping.yahoo.co.jp/signcity-yshop/3aa25e5a5da.html?view=grid&prom=1","label":"Yahoo!店で取付金具の形を見比べる","shop":true}}/>
        <NextGuide slug="cart-caster-hole-pitch">取付穴ピッチと取付高の測り方を確認する</NextGuide>
      </>},
    ]}
    faq={[
      {q:"キャスターを替えるときも枠内寸法を測りますか？",a:"箱との適合には枠内寸法を使います。車輪の交換では本体品番を起点に、取付方法や取付高を確認します。"},
      {q:"オリコンの底が幅400mmなら「300〜400」の台車を買えますか？",a:"品名にその表記があるFCD-3050-Sの枠内幅は最大395mmです。別の品番も含め、枠の内側に底の出っ張りまで入るかを確かめます。"},
      {q:"専用ドーリーと伸縮式コンテナ台車の違いは？",a:"使う箱の品番が決まっていて対応する専用品があれば、適合表から選べます。大きさの違う箱を扱う場合は、伸縮式の調整範囲と変更に必要な作業も比較します。"},
      {q:"ストッパー付きなら坂道に置けますか？",a:"傾斜地での保持を前提にせず、平らで安定した場所で使います。積み下ろしをする場所と、保管する場所の両方を確認してください。"},
      {q:"内寸の範囲内でも台車に載らないのはなぜ？",a:"調整の刻み、箱の底の脚やリブ、枠の角の丸みなどが影響します。角が浮く、受けから外れる、ぐらつく場合は使用を見合わせ、対応する台車を確認してください。"},
    ]}
    sources={[
      {href:"https://image.trusco-sterra2.com/pdf/torisetsu/FCD64070S_8000__TS.pdf",label:"トラスコ中山｜FCD型伸縮式コンテナ台車の取扱説明書（PDF）"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=FCD3050S++++++++++++++++++++++8000",label:"オレンジブック｜FCD-3050-Sの枠内寸法と均等荷重"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=FCD3050ALGS+++++++++++++++++++8000",label:"オレンジブック｜FCD-3050-ALG-Sの省音キャスター"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=FCD3050SUSS+++++++++++++++++++8000",label:"オレンジブック｜FCD-3050SUS-Sの材質"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=FCD3060S++++++++++++++++++++++8000",label:"オレンジブック｜4輪 FCD-3060-S"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=FCD63060S+++++++++++++++++++++8000",label:"オレンジブック｜6輪 FCD6-3060-S"},
    ]}/>;
}
