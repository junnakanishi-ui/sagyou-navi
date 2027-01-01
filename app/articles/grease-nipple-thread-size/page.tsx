import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "grease-nipple-thread-size";
export const metadata = planningMetadata(slug);
const yahoo = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=グリスニップル";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="R・G・M6の違い" heroAlt="グリスニップルの直線型 TGNA-R1/8。先端がノズル側、ねじ部が機械側"
    lead={<><strong>「グリスニップルの1/8を買ってきて」と言われたら、1/8の前の文字を確認してください。</strong> R1/8とG1/8は取り付けるねじが異なります。次に、機械の周りにグリスガンを差し込む空間があるかを見て、A・B・Cの形を確認します。</>}
    action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/209665.html",label:"A型・R1/8のねじと形を写真で確認する",shop:true}}
    sections={[
      {id:"shape",heading:"グリスニップルのA型・B型・C型は、何が違う？",body:<>
        <p>グリースニップルは、軸受などにグリースを送るための給脂口です。片側にはグリスガンのノズルを当てる頭があり、もう片側には機械に取り付けるねじがあります。この両端を分けて考えると、探す部品を絞れます。</p>
        <Compare columns={["掲載シリーズの形状","頭の向き","先に確認する空間"]} rows={[
          ["A型","まっすぐ","給脂口の正面にノズルを近づけられるか"],
          ["B型","斜め。掲載のTRUSCOでは67.5°タイプ","斜めから入るノズルと周囲のカバーが干渉しないか"],
          ["C型","直角に曲がる形","横からノズルを差し込み、外せるか"],
        ]}/>
        <h3>R1/8のまま、頭の形を写真で比べる</h3>
        <p>掲載時に両店で在庫を確認できたのは、先頭のTGNA-R1/8です。ほかの写真は形や品番の比較にお使いください。取り寄せや再入荷の状況は各店の商品ページでご確認ください。</p>
        <StockCards slug={slug} folder="site-fit" items={[
          ["209665","A型・R1/8","TGNA-R1/8","直線タイプ。5個入。"],
          ["209680","B型・R1/8","TGNB-R1/8","斜めに向くタイプ。5個入。"],
          ["209693","C型・R1/8","TGNC-R1/8","横から給脂する形。5個入。"],
          ["209670","SUS A型・R1/8","TGNAS-R1/8","ステンレス仕様。2個入。"],
        ]}/>
        <p>同じねじでも、頭の向きが変われば必要な空間が変わります。写真で周囲の余裕を確認するときは、頭だけを拡大した写真と、ガードや配管まで含めた写真の両方が役に立ちます。機械の指定部品を別の形に変えられるかは、設備メーカーに確認してください。</p>
      </>},
      {id:"thread",heading:"R1/8とG1/8の見分け方。PT・PFと書かれた古い部品表なら？",body:<>
        <p>今回の製品でRは管用テーパおねじ、Gは管用平行おねじです。トラスコ中山の接続口径欄にはR（PT）やG（PF）と併記されたものがあります。1/8は管の呼びで、定規で測った直径が1/8インチという意味ではありません。</p>
        <Example><strong>棚に「A 1/8」としか書かれていないとき</strong>
          <p>候補にはTGNA-R1/8とTGNA-G1/8があります。頭の形も入り数も同じです。機械の部品表、予備品の包装、過去の納品書でRかGまで読めれば品番が分かれます。判断できないときに、試しにねじ込んで確かめるのは避けます。</p>
        </Example>
        <h3>G1/8の形状別と、交換数が多い場合</h3>
        <StockCards slug={slug} folder="site-fit" items={[
          ["209658","A型・G1/8","TGNA-G1/8","平行ねじ、直線。5個入。"],
          ["209674","B型・G1/8","TGNB-G1/8","平行ねじ、斜め。5個入。"],
          ["209687","C型・G1/8","TGNC-G1/8","平行ねじ、横向き。5個入。"],
          ["209659","A型・G1/8 まとめ買い","TGNA-G1/8-50","同じ規格を複数台に使う場合。50個入。"],
        ]}/>
        <Call slug={slug} placement="all" action={{href:yahoo,label:"Yahoo!店でねじ規格と品番を見比べる",shop:true}}/>
      </>},
      {id:"pitch",heading:"M6はピッチ0.75と1.0を区別する",body:<>
        <p>M6の6はメートルねじの呼び径、続く数字は隣り合うねじ山の間隔です。M6×0.75とM6×1.0は径が同じでも山の間隔が違います。機械の図面にピッチの指定がない場合は、交換部品の型式で照合し、必要に応じて保全担当者にねじゲージでの確認を依頼します。</p>
        <StockCards slug={slug} folder="site-fit" items={[
          ["209676","B型・M6×0.75","TGNB-M6X0.75","ピッチ0.75mm。5個入。"],
          ["209677","B型・M6×1.0","TGNB-M6X1.0","同じB型でピッチ1mm。5個入。"],
          ["209662","A型・M6×1.0","TGNA-M6X1.0","直線タイプ。5個入。"],
          ["209668","SUS A型・M6×1.0","TGNAS-M6X1.0","ステンレス仕様。2個入。"],
        ]}/>
        <p>部品箱のラベルを「M6」だけにすると、次の交換時も見分けがつきません。「B型 M6×0.75」のように形とピッチを一緒に書き、現品の袋にある品番を残すと、同じ形の部品が混ざりにくくなります。</p>
      </>},
      {id:"quarter",heading:"1/4を指定された場合と、ステンレス製の補充",body:<>
        <Compare columns={["ねじと入数","A型の例","B型・C型の例"]} rows={[
          ["R1/4・3個","TGNA-R1/4","TGNB-R1/4・TGNC-R1/4"],
          ["G1/4・3個","TGNA-G1/4","TGNB-G1/4・TGNC-G1/4"],
          ["SUS・R1/8・2個","TGNAS-R1/8","TGNBS-R1/8・TGNCS-R1/8"],
        ]}/>
        <p>同じ規格を8個交換するなら、3個入は3パック、2個入は4パック必要です。単価を比較するときも、材質や形をそろえてから1パックの入数を確かめてください。</p>
      </>},
      {id:"gun",heading:"グリスガンが入らない。ニップルを注文する前の確認",body:<>
        <p>ノズルが頭に届かないのか、届くのに接続できないのか、接続できてもグリースが出ないのかで、確認箇所は別です。ノズルが合わないときに、機械側のねじだけを変えても解決しません。</p>
        <Call slug={slug} placement="supply" action={{href:"/products/kogu-kanamono",label:"工具・資材をまとめて手配する場合はグリーンクロスへ"}}/>
        <p>設備は所定の停止・安全確認を行い、給脂機器の取扱説明書に従います。圧力が残った状態で接続部を緩めたり、漏れを指で探したりせず、異常があれば使用を止めて保全担当者に確認してください。</p>
        <NextGuide slug="grease-gun-pump-guide">グリスガンの詰め方、ノズルと給脂口の組み合わせを確認する</NextGuide>
        <Call slug={slug} placement="guns" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=グリスガン",label:"グリスガン本体も一緒に探す",shop:true}}/>
      </>},
    ]}
    faq={[
      {q:"グリスニップルとグリースニップルは別物ですか？",a:"表記の違いで同じ給脂口を指すことがあります。商品名に加えて、頭の形、ねじ規格、材質、メーカー品番を照合してください。"},
      {q:"B型の角度は何度ですか？",a:"掲載したトラスコ中山のB型には67.5°タイプがあります。別メーカーを含めて選ぶときは、型名だけで決めず寸法図を照合します。"},
      {q:"R1/8の代わりにG1/8を付けられますか？",a:"Rはテーパ、Gは平行で、同じ呼びでもねじの形が異なります。設備の指定と接続部の仕様を確認し、自己判断で置き換えないでください。"},
    ]}
    sources={[{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TGNAG18+++++++++++++++++++++++3100",label:"トラスコ中山　A型 G1/8の接続口径と入数"},{href:"https://www.orange-book.com/ja/c/series/index.html?seriesCd=7002705",label:"トラスコ中山　グリスニップル67.5°タイプ"},{href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TGNCR18+++++++++++++++++++++++3100",label:"トラスコ中山　C型 R1/8の接続口径"},{href:"https://www.sanwametal.co.jp/products/grease-products/grease-nipple/products-314/",label:"三和金属工業　A型のねじ規格と寸法表"}]}/>;
}
