import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "hose-connector-inner-outer-diameter";
export const metadata = planningMetadata(slug);
const standard = "https://store.shopping.yahoo.co.jp/signcity-yshop/232895.html";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="外径・止水機能の違い" heroAlt="内径12〜15mm用ホースコネクタ THC-1215"
    lead={<> <strong>「内径15mm」だけではコネクターは決まりません。</strong>例えばトラスコのTHCシリーズでは、内径15mmでも外径20mmならTHC-1215、外径25mmならTHC-1518が候補です。ホースに入らないのか、蛇口側で外れるのかによっても交換する部品が変わります。</>}
    action={{href:standard,label:"内径12〜15mm・外径20mm用を見る",shop:true}}
    sections={[
      {id:"check",heading:"どこが合わない？ 蛇口からノズルまでを切り分ける",body:<>
        <p>蛇口とホースの間には通常、蛇口に固定するニップル（プラグ）と、ホースの先に付けるコネクターがあります。コネクターには、ホースを締める側と、プラグを抜き差しする側があります。まず水栓を閉じてホース内の圧を抜き、どこで止まるかを見てください。</p>
        <figure className="rounded-xl bg-emerald-50 p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-2 text-center text-sm sm:grid-cols-4">
            {[["① 蛇口","吐水口の形・外径"],["② ニップル","差し込み口の規格"],["③ コネクター","ホースをつかむ部分"],["④ ホース","内径と外径"]].map(([part,note]) => <div key={part} className="rounded-lg bg-white p-3"><strong className="block text-emerald-900">{part}</strong>{note}</div>)}
          </div>
          <figcaption className="mt-3 text-sm">蛇口側から順に並べた接続例。リールの先端でノズルを外す場合にも、もう一つ接続部があります。</figcaption>
        </figure>
        <Compare columns={["症状","見る場所","交換前の確認"]} rows={[
          ["ナットが通らない","ホースの外側","肉厚や糸入りの違いで外径が大きくないか"],
          ["奥まで入らない","ホースの内側","内径と差し込み部の適合、端の変形や硬化"],
          ["カチッとはまらない","ニップルとコネクター","両者の適合型番とロック部の傷み"],
          ["蛇口で漏れる","蛇口の先端","蛇口の形状、プラグとパッキンの状態"],
        ]}/>
        <p>例えばリールを買い替えた直後に蛇口側でつながらない場合、古いニップルだけが蛇口に残っていることがあります。新しいリールの付属品と適合表を見比べると、ホース本体の買い直しを避けられます。</p>
      </>},
      {id:"size",heading:"内径15mmが2種類の適合範囲に入るとき",body:<>
        <p>ホースの印字に「15×20mm」とあれば、カタログで内径×外径の順かを確かめます。外径はホースの肉厚を両側に含めた直径です。印字が薄い場合は型番の仕様を調べ、端がつぶれていない部分で断面も確かめます。</p>
        <Example><p><strong>内径15mm、外径20mmの例</strong></p><p>片側の肉厚は（20−15）÷2で約2.5mmです。同じ内径で外径25mmなら約5mm。水の通り道が同じ太さでも、外からホースを締める部品が受ける太さは5mm違います。</p></Example>
        <StockCards slug={slug} folder="site-parts" items={[
          ["232897","細いホース用","THC-759","内径7.5〜9mm、外径12mm。"],
          ["232895","内径12〜15mm","THC-1215","外径20mm。内径15mmでも外側を確認。"],
          ["232896","内径15〜18mm","THC-1518","外径25mm。太いホースをつなぐ候補。"],
          ["232902","外径16〜20mm","TH-HC","内径12〜15mm。適合プラグはTH-JP。"],
        ]}/>
        <p>外径の表示が「20mm」の商品と「16〜20mm」の商品では、読み取れる適合条件が違います。外径18mmを使うなら範囲を明記したTH-HCから調べます。外径22mmのように記載のない寸法は、大きい方なら締められると判断せず、適合する製品を確認してください。</p>
        <NextGuide slug="caliper-bore-hole-pitch">ノギスで外径と内径を測るときの注意点</NextGuide>
      </>},
      {id:"detail-choice",heading:"外径20mmのホースに、ホースバンドを追加する場合",body:<>
        <p>ワンタッチ式ではコネクター付属のナットなどでホースを固定します。まず説明書で固定方法を確認しましょう。一方、ホースニップルに差し込んでバンドで固定する方式なら、バンドが掛かる位置の外径が必要です。</p>
        <Example><p>差し込む前が20mm、差し込んだ後が22mmなら、最大径20mmのバンドは候補から外れます。13〜27mmのバンドなら22mmを含みます。さらに、バンド幅が指定の位置に収まるかも確認します。</p></Example>
        <Call slug={slug} placement="detail-10" action={{href:"https://search.rakuten.co.jp/search/mall/%E3%83%9B%E3%83%BC%E3%82%B9%E3%83%90%E3%83%B3%E3%83%89/?sid=431961",label:"楽天市場のサインシティ店でホースバンドを探す",shop:true}}/>
        <NextGuide slug="hose-band-size-range">外径を入力してホースバンド16品番の範囲を調べる</NextGuide>
      </>},
      {id:"stop",heading:"ストップ付きはどちらに付ける？ 蛇口プラグとの違い",body:<>
        <p>ホースの先で散水ノズルと洗車ブラシを取り替えるなら、外した瞬間にホースから水が出続けると困ります。THCSシリーズのようなストップ付きは、ニップルを接続すると水が通り、外すとコネクター側で水を止める仕組みです。使う場所は水が来る向きから考えます。</p>
        <Example><p><strong>蛇口からホースを抜く場合は別</strong></p><p>蛇口に残るのが普通のニップルなら、ホース側にストップ機能があっても蛇口の水までは止まりません。取り外しや使用終了時には元の水栓を閉じます。</p></Example>
        <StockCards slug={slug} folder="site-parts" items={[
          ["232900","細径・ストップ付","THCS-759","内径7.5〜9mm、外径12mm。"],
          ["232898","ストップ付","THCS-1215","内径12〜15mm、外径20mm。抜くと止水。"],
          ["232904","蛇口側も交換","TH-JPC","蛇口外径15〜18mm。ホースは内径12〜15、外径16〜20mm。"],
          ["233064","ノズル側を交換","TNZ-01","4水形のワイドタイプ。THR型リールの純正交換品。"],
        ]}/>
        <p>TH-JPCの「15〜18mm」は蛇口の外径です。上のTHC-1518にある同じ数字はホースの内径です。数字が同じでも見る場所が違うので、蛇口の形状とホースの寸法を別々に確認します。</p>
        <Call slug={slug} placement="joint" action={{href:"https://search.rakuten.co.jp/search/mall/%E3%83%9B%E3%83%BC%E3%82%B9%E3%82%B3%E3%83%8D%E3%82%AF%E3%82%BF/?sid=431961",shop:true,label:"楽天市場店でホースコネクタを比較する"}}/>
      </>},
      {id:"nozzle",heading:"交換したいのが散水ノズルなら、レバーと水形で比べる",body:<>
        <p>ホースがつながっても、ノズルのレバーが戻らない、水形を切り替えられない場合は、先端側を調べます。コネクター付きの商品なら、いまの部品を残すか、付属部品ごと交換するかで確認箇所が変わります。</p>
        <StockCards slug={slug} folder="site-parts" items={[
          ["233065","親指で流量調整","TNZ-02","2水形。全長200mm、高さ235mm。"],
          ["233067","握って切り替え","TNZ-04","直射・広拡散の2水形。全長169mm。"],
          ["233066","7水形の樹脂製","TNZ-03","高さ210mm、重量274g。広さに合わせて水形を変更。"],
          ["233068","7水形のメタルガン","TNZ-05","高さ230mm、重量569g。金属製を選びたい場合に。"],
        ]}/>
        <p>TNZ-03とTNZ-05は水形数が同じでも、重さの差は295gあります。長く手に持つ作業では、本体の重さに加えてホースを引く負担も考えます。TNZ-04は商品説明と規格欄で外径の記載が異なるため、購入前に使用するホースへの適合をご確認ください。</p>
        <Call slug={slug} placement="nozzle" action={{href:"https://search.rakuten.co.jp/search/mall/%E6%95%A3%E6%B0%B4%E3%83%8E%E3%82%BA%E3%83%AB/?sid=431961",shop:true,label:"楽天市場店で散水ノズルを見る"}}/>
        <NextGuide slug="hose-reel-20m-30m-50m-chigai">ホースの長さも変えるなら20m・30m・50mを比較する</NextGuide>
      </>},
    ]}
    faq={[
      {q:"ワンタッチコネクターの水漏れにはバンドを足せばよいですか？",a:"まず止水し残圧を抜いてから、パッキン、ホースの切り口、差し込みを確認します。指定外のバンドを付けず、接続方式に合った部品を使ってください。"},
      {q:"内径は同じで外径が違うホースに使い回せますか？",a:"両方のホースが製品の適合内径・外径に収まるかを確かめます。内径だけが一致しても外側を十分に保持できるとは限りません。"},
      {q:"違うメーカーのニップルでもつながりますか？",a:"ワンタッチという名称だけでは判断できません。接続する両方のメーカーが示す適合型番を確認し、不明なら組み合わせが明記されたセットを検討します。"},
      {q:"ストップ付きなら水栓を開けたまま保管できますか？",a:"作業を終えたら水栓を閉じてホース内の圧を抜きます。コネクターの着脱時に水を止める機能は、元の水栓の代わりにはなりません。"},
    ]}
    sources={[
      {href:"https://faq.takagi.co.jp/%E3%83%9B%E3%83%BC%E3%82%B9%E7%94%A8%E3%82%B3%E3%83%8D%E3%82%AF%E3%82%BF%E3%83%BC%E3%81%AE%E9%81%B8%E3%81%B3%E6%96%B9%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-6a9639c078a6a3d23ff1b40e",label:"タカギ｜ホース用コネクターの選び方"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=THC1215+++++++++++++++++++++++3100",label:"トラスコ中山｜THC-1215"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=THC1518+++++++++++++++++++++++3100",label:"トラスコ中山｜THC-1518"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=THHC++++++++++++++++++++++++++3100",label:"トラスコ中山｜TH-HC"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=THCS1215++++++++++++++++++++++3100",label:"トラスコ中山｜ストップ付きTHCS-1215"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=THJPC+++++++++++++++++++++++++3100",label:"トラスコ中山｜蛇口プラグセットTH-JPC"},
    ]}/>;
}
