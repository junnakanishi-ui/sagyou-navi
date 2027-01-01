import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "hex-key-holder-sizes";
export const metadata = planningMetadata(slug);
const hanger = "https://store.shopping.yahoo.co.jp/signcity-yshop/221258.html";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="単品補充のコツ" heroAlt="トラスコのマグネット六角棒レンチハンガー KBZ-6K"
    lead={<> <strong>手持ちの六角レンチを並べたいなら、収納できる本数より先に、使うサイズが全部そろうかを見ます。</strong>例えばKBZ-6Kは9サイズ用ですが、7mmや9mmの指定位置はありません。1本だけ足りないときは、空いた場所と刻印を照らし合わせましょう。</>}
    action={{href:hanger,label:"Yahoo!店でKBZ-6Kの仕様・価格を見る",shop:true}}
    sections={[
      {id:"sizes",heading:"マグネット式ホルダー KBZ-6Kで収納できる9サイズ",body:<>
        <p>トラスコの「コバンザメ」KBZ-6Kは、作業台の横など磁石が付く面に取り付ける六角棒レンチ用ハンガーです。磁石で固定するのはホルダー本体。棒レンチを一本ずつ掛けて使います。工具が付属するセットとは区別してください。</p>
        <figure className="rounded-xl bg-emerald-950 p-4 text-white sm:p-6">
          <figcaption className="mb-4 font-bold">KBZ-6Kの対応寸法一覧（二面幅・mm）</figcaption>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-9">
            {[1.5,2,2.5,3,4,5,6,8,10].map(n => <span key={n} className="mx-auto grid aspect-square w-full max-w-16 place-items-center bg-emerald-50 text-xl font-bold text-emerald-950" style={{clipPath:"polygon(25% 7%,75% 7%,100% 50%,75% 93%,25% 93%,0 50%)"}}>{n}</span>)}
          </div>
          <p className="mt-4 text-sm">小さい順に並べた対応表です。六角形は実寸や実際の差し込み口の形状を示すものではありません。</p>
        </figure>
        <p>外寸は幅198×奥行18.4×高さ64.5mmです。幅200mmの空きがあっても、その真上に棚があれば長いレンチを抜けないことがあります。一番長い1本を使って、手でつかみ、持ち上げて外すまでの空間も確かめてください。</p>
        <p>仕様にある吸着力7kgと最大積載量1kgは別の数値です。収納物の重さを比べるのは最大積載量のほうです。取り付ける鋼板の厚みや表面の状態も確認します。</p>
        <div className="flex flex-wrap gap-3">
          <Call slug={slug} placement="yahoo-221258" action={{href:hanger,label:"Yahoo!店でハンガーを見る",shop:true}}/>
          <Call slug={slug} placement="rakuten-221258" action={{href:"https://item.rakuten.co.jp/signcity2024/221258/",label:"楽天市場店でKBZ-6Kを見る",shop:true}}/>
        </div>
      </>},
      {id:"single",heading:"1本だけ補充する前に、空き位置と二面幅を照合",body:<>
        <p>昨日まであったはずの4mmが見当たらない。こんなとき、3mmと5mmの間が空いていても、誰かが別の位置に戻しているかもしれません。最初に手元に残ったレンチを机に広げ、刻印を読んでサイズ順に並べ直します。</p>
        <Example><p><strong>手元に1.5、2、2.5、3、5、6、8、10mmがある場合</strong></p><p>上の9サイズを一式として管理していたなら、足りないのは4mmです。元の組み合わせが不明なら、よく使う機械の指定工具や元のセット品番でも確認しましょう。</p></Example>
        <h3>サイズの刻印が消えたら、どこを測る？</h3>
        <p>六角形の向かい合う平らな面の間を測ります。これが二面幅です。角から角までの距離はそれより長くなります。ボールポイントの丸い先端や面取り部分を避け、摩耗の少ないまっすぐな部分にノギスを当てます。</p>
        <p>ねじの「M6」はねじの呼び径です。六角穴に必要なレンチが6mmという意味ではありません。ねじの種類によって穴の寸法が変わるので、部品図や取扱説明書にある六角穴の二面幅を探してください。</p>
        <NextGuide slug="caliper-bore-hole-pitch">ノギスの測定面の当て方と読み方を見る</NextGuide>
        <Call slug={slug} placement="single" action={{href:"https://search.rakuten.co.jp/search/mall/%E5%85%AD%E8%A7%92%E6%A3%92%E3%83%AC%E3%83%B3%E3%83%81/?sid=431961",shop:true,label:"サインシティ楽天市場店で六角棒レンチを探す"}}/>
      </>},
      {id:"inch",heading:"4mmと5/32インチは同じ？ 混ぜて保管しない理由",body:<>
        <p>輸入設備の付属工具に分数の刻印があれば、インチ規格を疑います。1インチを25.4mmとして換算すると、見た目にはそっくりでも寸法が違うことがわかります。</p>
        <Compare columns={["呼び","mmに換算","似て見えるミリ工具との差"]} rows={[
          ["5/32″","3.96875mm","4mmより0.03125mm小さい"],
          ["3/16″","4.7625mm","5mmより0.2375mm小さい"],
          ["1/4″","6.35mm","6mmより0.35mm大きい"],
        ]}/>
        <p>特に5/32インチと4mmは、工具の摩耗や測定誤差を考えると、手持ちのノギスの表示だけで区別するのが難しい組み合わせです。差し込めても代用品とは判断せず、刻印や購入履歴と機械の指定を優先します。ミリとインチはホルダーを分け、棚の見出しにも単位を残すと混在を防げます。</p>
      </>},
      {id:"sets",heading:"定位置に戻すハンガーか、持ち出せるレンチセットか",body:<>
        <p>作業台の前で毎回同じサイズを使うなら、戻す場所が見えるハンガーが便利です。設備を巡回するなら、持ち歩く途中でばらけにくいリング付きも候補です。ここからは収納具ではなく、レンチ本体を含むセットです。</p>
        <StockCards slug={slug} folder="site-parts" items={[
          ["6300059322","L型ロング","6300059322","9本組。奥のねじまで届く長さを確認。"],
          ["6300059323","リング付き 8PC","6300059323","巡回用にまとめて持ち出す候補。"],
          ["6300059324","リング付き 10PC","6300059324","8本組とのサイズ構成の違いを確認。"],
          ["6300059325","ボールポイント","6300059325","7本組。斜めからねじに近づく場面に。"],
        ]}/>
        <p>9本組でも上のハンガーの9サイズと一致するとは限りません。各セットの内訳、短い側と長い側の寸法、先端形状を比べます。長さが違う同じ4mmを2本置くなら、片方には別の定位置を用意します。</p>
        <Call slug={slug} placement="all" action={{href:"https://www.gc-select.com/search?q=六角レンチ",label:"GCセレクトで六角レンチを比較する",shop:true}}/>
        <NextGuide slug="magnetic-tool-hooks-kobanzame">ドライバーやスパナもまとめて整理する</NextGuide>
      </>},
    ]}
    faq={[
      {q:"六角レンチのホルダーだけ買えますか？",a:"KBZ-6Kは六角棒レンチを掛けるための収納具です。手持ちの寸法と取り付ける鋼板の状態を確かめて選べます。"},
      {q:"7mmも一緒に収納するには？",a:"KBZ-6Kの対応表には7mmがありません。7mm対応の別ホルダーや、サイズ表示を付けた別の置き場を用意します。"},
      {q:"六角ビットや六角ソケットの収納と共用できますか？",a:"L形の棒レンチを掛ける製品と、ビットの軸やソケットの差込角で保持する製品は構造が違います。保持する部分の形に合う専用品を選びます。"},
    ]}
    sources={[
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZ6K+++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-6Kの収納寸法・最大積載量"},
      {href:"https://ktc.jp/kiso/lesson/hex_wrench.html",label:"京都機械工具｜工具の基礎知識・六角棒レンチ類"},
    ]}/>;
}
