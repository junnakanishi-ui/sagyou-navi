import { Shelf, Stores, WinterArticle, winterMetadata } from "@/components/article/winter/layout";
import { ToolCompare } from "@/components/article/winter/controls";
import { tools } from "@/components/article/winter/products";

export const metadata = winterMetadata("tools");
const gear = "https://www.city.sapporo.jp/documents/158776/dougukurashi-siryou.pdf#page=2";
const safety = "https://www.city.sapporo.jp/documents/164222/r7_winter_chuo_1-4.pdf#page=3";

export default function Page() {
  return <WinterArticle topic="tools"
    lead={<>駐車場から雪置き場まで<strong>雪をまとめて運ぶならスノーダンプ</strong>、玄関の段差や車の周りで<strong>少しずつすくうなら雪スコ</strong>が便利です。ダンプの大きさは、運ぶ経路の一番狭い場所と曲がり角から考えましょう。</>}
    links={[["products","樹脂製ダンプ","187084"],["steel","鉄製ダンプ","187593"],["shovels","雪スコ4点","186441"],["compare","寸法を比較","187346"]]}
    faq={[
      ["スノーダンプとママさんダンプはどう違いますか？","販売店によって、雪を載せて押し運ぶ道具を「ママさんダンプ」と呼ぶことがあります。呼び方だけで大きさは分かりません。今の道具を買い替えるなら、皿の幅・奥行きとハンドルまでの全長を測っておくと近い型を探せます。"],
      ["雪かきスコップはアルミとプラスチックのどちらがいいですか？","玄関の端など狭い場所をすくうなら、今回のアルミ角型は刃先幅245〜250 mmです。新雪を押しながら集めたいなら、樹脂皿のダブル・プースコも候補です。床を傷つけたくない場合は皿の材質に加え、先端の金具と床材への適合を確認してください。"],
      ["重い雪には大きいダンプを選ぶべきですか？","水分を含んだ雪を多く載せると、発進や方向転換の負担も大きくなります。まず少量で無理なく動かせるか確認し、一度に運ぶ量を調整してください。幅が同じでも本体重量や皿の奥行きは違います。"],
      ["会社や店舗には何台用意すればよいですか？","同時に動く人数と作業場所で数えます。例えば、玄関の段差を担当する人と、駐車場の雪を運ぶ人が別なら、角型スコップとダンプを各1台ずつ用意する方法があります。交代で使う道具と、離れた出入口に常備する道具は分けて数えましょう。"],
    ]}
    sources={[["札幌市「雪学習参考資料② 現代の雪道具」スコップとダンプの役割（PDF）",gear],["札幌市「冬のくらしガイド」除雪作業時の事故に注意（PDF）",safety]]}>
    <section className="rental-section" id="products">
      <h2>スノーダンプの小型と大型、駐車場にはどちらが合う？</h2>
      <p>車を止めたまま除雪する朝を想像してみてください。雪置き場まで直線で進めるなら、皿の大きいダンプも候補です。車とフェンスの間を通り、最後に直角に曲がるなら、ハンドルを振る余地も必要になります。</p>
      <p>「小」と「大」で全長がほぼ同じ商品もあります。JEJアステージのD-485とD-590は全長がわずか10 mm違う一方で、<strong>刃先幅は105 mm、刃先長は165 mm、本体の重さは1.9 kg違います。</strong> 玄関脇に置けるかを全長で確かめたら、通り道と皿の寸法も比べましょう。</p>
      <Shelf items={tools.slice(0,4)} />
      <p className="rental-note">写真からはサインシティYahoo!店、店舗別のボタンからは同じ品番の各商品ページへ進めます。表示した重さは雪を載せる前の本体重量です。</p>
      <div className="rental-note-box">
        <h3>置き場所と通路で、測る箇所は変わります</h3>
        <p><strong>玄関や物置</strong>　床に置く場合は全長、立てて収納できる製品は必要な高さと奥行きを確認します。扉や避難経路に干渉しない場所を選びましょう。</p>
        <p><strong>通路と曲がり角</strong>　刃先幅は皿の先端の幅です。ハンドルを含む最大幅や、人が手袋を着けて握るスペースも必要です。寸法がぎりぎりなら販売店に外寸を問い合わせてください。</p>
      </div>
      <nav className="winter-pair"><a href="#compare">2商品の差を比べる ↓</a><a href="#shovels">雪スコを探す ↓</a></nav>
    </section>
    <section className="rental-section" id="steel">
      <h2>樹脂製と鉄製を比較。吉鉄の小・中・大は幅が同じ</h2>
      <p>吉鉄のスチール製3点は、すべて刃先幅540 mmで、先端が二重に補強されています。サイズによって変わるのは、主に皿の奥行きにあたる刃先長です。小は540 mm、中は645 mm、大は720 mm。大から小に替えても、刃先の幅は狭くなりません。</p>
      <p>一方、樹脂皿のN130は幅580 mmで、本体は4.5 kg。吉鉄の小よりも幅は40 mm広く、重さは1.5 kg軽くなります。物置から持ち出す負担と、雪をすくう部分の形状を分けて検討すると選びやすくなります。</p>
      <Shelf items={tools.slice(4,8)} />
      <Stores group="dump" placement="dump-list" />
    </section>
    <section className="rental-section" id="shovels">
      <h2>雪スコの選び方｜角型・炭スコ型・雪押し兼用の違い</h2>
      <p>玄関の階段やタイヤの近くなど、広い皿を差し込めない場所には、刃先が小さい雪かきスコップが便利です。平らなところで軽い雪を寄せる作業が多ければ、雪押しを兼ねる道具も選択肢に入ります。</p>
      <p>コンパルのアルミ雪スコは、角型から炭スコ型に変えると刃先幅が40 mm、刃先長が100 mm大きくなります。同じ全長108 cmの炭スコ型とダブル・プースコを比べると、後者の方が幅広で奥行きは浅くなっています。</p>
      <Shelf items={tools.slice(8)} />
      <Stores group="shovel" placement="shovel-list" />
      <p className="rental-note">上の4商品の楽天市場ボタンはサインシティ楽天市場店に直接つながります。「楽天市場全体で雪スコを探す」には他店の商品も含まれます。</p>
    </section>
    <section className="rental-section" id="compare">
      <h2>雪かき道具12点から2つを選んで、寸法と重さを比較</h2>
      <p>今使っている商品に近いものを左、買い替え候補を右に選んでください。「差」には数値の開きを表示します。刃先長は皿の先端から奥に向かう寸法で、道具全体の長さは「全長」です。</p>
      <ToolCompare tools={tools} />
      <p className="rental-note">皿には深さや傾斜があります。幅と長さだけでは、運べる雪の量や積載できる重さは決まりません。</p>
    </section>
    <section className="rental-section" id="parking">
      <h2>駐車場と玄関前で、雪かき道具をどう使い分ける？</h2>
      <p>例えば店舗の開店前なら、歩行者が通る入口と、車の出入りがある区画で作業を分けます。<a href={gear}>札幌市の雪道具の資料</a>でも、新雪を押す道具、締まった雪を崩すスコップ、まとめて運ぶダンプの用途を分けて紹介しています。</p>
      <div className="rental-answer"><ol>
        <li><strong>玄関や段差をすくう。</strong> 扉を開ける範囲や段差の端は、小回りの利く角型で少しずつ取り除きます。床材と金具の相性を確認しましょう。</li>
        <li><strong>平らな場所の新雪を寄せる。</strong> 空いている区画の軽い雪は、プッシャーや兼用タイプで集めます。硬く締まった部分には、対応するスコップを使います。</li>
        <li><strong>雪置き場まで運ぶ。</strong> 通る人と車を分け、無理なく動かせる量をダンプに載せます。出入口の見通しを遮る位置や道路上に雪を出さないようにします。</li>
      </ol></div>
      <p>屋根からの落雪や車の動きにも注意し、作業は複数人で行いましょう。連絡用の携帯電話を持ち、疲れているときは作業を控えてください。<a href={safety}>札幌市の除雪作業時の注意事項を見る</a></p>
    </section>
  </WinterArticle>;
}
