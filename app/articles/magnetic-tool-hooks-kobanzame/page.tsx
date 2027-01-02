import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";

const slug = "magnetic-tool-hooks-kobanzame";
export const metadata = planningMetadata(slug);
const store = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=コバンザメ";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="耐荷重と寸法を比較" heroAlt="作業台の側面に付けるフックハンガーKBZ-1"
    lead={<> <strong>工具を掛けるときは、磁石の「吸着力」と「最大積載量」を見分けます。</strong> 例えばトラスコのKBZ-MFとKBZ-MF2は、ともに吸着力の表示が8kg。掛けられる重さの上限は1本爪で2kg、2本爪で1kgと異なります。</>}
    action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/221256.html",label:"Yahoo!店でKBZ-1を見る",shop:true}}
    sections={[
      {id:"hook",heading:"1本爪と2本爪の違い。工具のどの部分を掛ける？",body:<>
        <p>工具箱の側面が空いていれば、よく使う物だけを外に出せます。まず手に取って、工具の穴に爪を通すのか、左右の爪で受けるのか、軸をリングに差すのかを決めます。下の4品は幅だけでなく、工具を持ち上げて外すときに必要な空間も違います。</p>
        <StockCards slug={slug} folder="site-layout" items={[
          ["221271","1本爪","KBZ-MF","爪径5mm、幅41mm。最大積載量2kg。"],
          ["221272","2本爪","KBZ-MF2","爪径5mm、幅45mm。1個で最大1kg。"],
          ["221291","リング小","KBZ-RF-S","内寸14×12mm、奥行51mm。最大2kg。"],
          ["221290","リング大","KBZ-RF-L","内寸47×37mm、奥行68mm。最大1kg。"],
        ]}/>
        <Example><p><strong>直径13mmの丸い柄をリングに通したい場合</strong></p>
        <p>小サイズは長い側が14mmでも、短い側は12mmなので通りません。大サイズは通りますが、柄の端や工具の肩まで通り抜けてしまえば引っ掛かりません。差し込む部分と、そこで止める部分の両方を測ります。</p></Example>
        <p>爪の本数やリングの大きさと積載量は比例しません。KBZ-MF2の1kgは2本合わせての上限です。爪ごとに1kgずつ掛けられるという意味ではありません。</p>
      </>},
      {id:"load",heading:"マグネットフックがずり落ちるとき、どの数値を見る？",body:<>
        <p>磁石を取付面からまっすぐ離すときと、壁に沿って下へ引くときでは力の向きが変わります。別の製品で「垂直耐荷重」「平行耐荷重」の両方が書かれていれば、どの面を基準にした数値かを製品図で確認します。ここで比較するコバンザメは、各品番の<strong>最大積載量（kg／個）</strong>を見てください。</p>
        <Compare columns={["品番","仕様表の吸着力","最大積載量"]} rows={[["KBZ-MF","8kg","2kg"],["KBZ-MF2","8kg","1kg"],["KBZ-1","10kg","6kg"],["KBZ-2","16kg","7kg"]]}/>
        <p>ずれたら工具を外し、磁石の面が棚の折り返しやビスに乗っていないか、鉄粉、油、塗膜の浮きがないかを確認します。磁石が一部しか接しない場所や、薄板、振動のある機械でカタログ値どおりに使えるとは限りません。落ちると人に当たる位置や運転中の機械には掛けず、固定式の収納も検討します。</p>
        <p>KBZ-1・2には磁気に弱い機器やカードを近づけないよう注意があります。植込み型の医療用電子機器を装着している方は、メーカーの使用禁止の注意に従ってください。</p>
      </>},
      {id:"bar",heading:"作業台の側面にまとめるなら、KBZ-1とKBZ-2のどちら？",body:<>
        <p>KBZ-1は幅250mmに角穴8個で付属フックは3個、KBZ-2は幅500mmに角穴16個で付属フックは4個。穴は位置を変えるためにも使います。幅を倍にしても、付属するフックも積載量も倍にはなりません。</p>
        <StockCards slug={slug} folder="site-layout" items={[
          ["221256","幅250mm","KBZ-1","角穴8個、TUR-FLが3個付属。全体で最大6kg。"],
          ["221257","幅500mm","KBZ-2","角穴16個、TUR-FLが4個付属。全体で最大7kg。"],
          ["221275","角穴パネル","KBZ-MPP","460×460mm。角穴10mm、17列×17列。最大5kg。"],
          ["221276","小物ボックス","KBZ-MPS","内寸53×56.5×98.5mm。ペンなどに。最大1kg。"],
        ]}/>
        <p>側板の端から端まで520mmでも、左に取っ手が45mm、右に段差が25mmあれば、連続した平面は450mmです。500mmのハンガーは平面内に収まりません。幅250mmなら、残り200mmに工具の持ち手や引き出しが干渉しないかを確かめられます。</p>
        <NextGuide slug="punching-panel-tool-hooks">角穴のピッチを測って、スパナやペンチの専用フックを選ぶ</NextGuide>
      </>},
      {id:"shape",heading:"ホースや電動ドライバーは、奥行きと受け幅で選ぶ",body:<>
        <p>ホースを巻いた束の厚さが70mmなら、KBZ-HFSのストレート部55.7mmには収まりません。長さ97.7mmのKBZ-HFLなら寸法上の候補ですが、上限はSより0.5kg小さくなります。先端の曲がりに乗せず、継手まで含めた総重量も比べます。</p>
        <StockCards slug={slug} folder="site-layout" items={[
          ["221268","ホース用・短","KBZ-HFS","直線部55.7mm、奥行99.6mm。最大2kg。"],
          ["221267","ホース用・長","KBZ-HFL","直線部97.7mm、奥行141.6mm。最大1.5kg。"],
          ["221266","ドライバー用","KBZ-DR","フック間84mm。幅135mm、最大2.5kg。"],
          ["221265","コード巻き兼用","KBZ-CR","幅80×高さ250mm。2本のフックで最大1kg。"],
        ]}/>
        <p>電動ドライバーは工具本体に加えて、収納時に付いている部品の重量や出っ張りも見ます。トリガーがフックに当たる組み合わせは避け、電源やバッテリーの扱いは工具の取扱説明書に従います。コード巻きは使用後の整理用です。</p>
        <NextGuide slug="magnetic-parts-tray-selection">外したネジを左右で分けるマグネットトレーのサイズ</NextGuide>
      </>},
      {id:"fit-choice",heading:"六角棒レンチはフックに束ねる？ サイズごとに掛ける？",body:<>
        <p>工具整理の目的が「一式を持ち出せること」ならリングごとフックへ。「4mmが戻っていないとわかること」なら、サイズ別のハンガーに分ける方法が向きます。空き位置を見れば、使った人が戻し忘れたときにも気づけます。</p>
        <Example><p>コバンザメ KBZ-6Kは幅198mmで、1.5〜10mmのうち指定の9サイズ用です。7mmと9mmは含まれず、同じ4mmを標準とロングで2本持っている場合も別の場所が必要です。</p></Example>
        <p>設置場所は、横幅に加えて長い側の脚が引き出しに当たらないか、抜くときに上の棚に当たらないかで決めます。カタログの最大積載量は1kgです。</p>
        <Call slug={slug} placement="fit-9" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/221258.html",label:"Yahoo!店で六角棒レンチハンガーを見る",shop:true}}/>
        <NextGuide slug="hex-key-holder-sizes">対応9サイズとインチ工具との違いを見る</NextGuide>
      </>},
      {id:"detail-choice",heading:"工具台車のスプレー缶が転がる。直径80mmまでの1本用を例に",body:<>
        <p>作業台の上で缶を寝かせると、ほかの工具を取るたびに転がります。定位置を作るなら、缶の容量よりもまず外径を測ります。底の巻き締め部が胴より太ければ、そこも含めて確認します。</p>
        <p>トラスコの樹脂マグネット缶ホルダーTPMH-88BKは、直径80mmまでの缶を1本収納する製品です。本体は幅90×奥行100×高さ120mm。引き出しを開けたときや、缶を真上に抜くときの空間を確かめます。</p>
        <div className="sm:flex sm:items-center sm:gap-6" data-field-panel="">
          <SafetyGuideLink article={slug} sponsored placement="image-yahoo-244086" destination="https://store.shopping.yahoo.co.jp/signcity-yshop/244086.html" className="mx-auto block w-48 shrink-0">
            <Image src="/images/site-fit/244086.jpg" width={240} height={240} alt="樹脂マグネット缶ホルダー黒 TPMH-88BKをYahoo!店で見る" className="aspect-square object-contain"/>
          </SafetyGuideLink>
          <div><p><strong>TPMH-88BK　黒・1本用</strong></p>
            <Call slug={slug} placement="detail-17-yahoo" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/244086.html",label:"Yahoo!店で缶ホルダーを見る",shop:true}}/>
          </div>
        </div>
        <p>最大荷重3.5kgは台車の段差越えや振動を含めた保持保証ではありません。取付面の材質と状態を確かめ、移動時は缶を取り外します。スプレー缶は製品の保管条件を守り、高温になる所や直射日光が当たる所を避けてください。</p>
        <Call slug={slug} placement="detail-17" action={{href:"https://item.rakuten.co.jp/signcity2024/244086/",label:"楽天市場店でTPMH-88BKの寸法を見る",shop:true}}/>
        <NextGuide slug="caliper-bore-hole-pitch">ノギスで外径を測るときに数字が変わる理由</NextGuide>
      </>},
      {id:"shop",heading:"手持ちの工具に合う品番を店舗で確認",body:<>
        <p>単品フックなら爪の径と奥行き、ハンガーなら付属フックの数、パネルなら取り付けるフックの適合を確認します。ワゴンに付けたまま移動すると、停止時と違う力が掛かります。移動前に工具を外して、引き出しなど落下しにくい場所へ戻しましょう。</p>
        <div className="flex flex-wrap gap-3">
          <Call slug={slug} placement="range" action={{href:store,shop:true,label:"Yahoo!店のコバンザメ一覧"}}/>
          <Call slug={slug} placement="rakuten" action={{href:"https://search.rakuten.co.jp/search/mall/コバンザメ/?sid=431961",shop:true,label:"楽天市場店のコバンザメ一覧"}}/>
        </div>
      </>},
    ]}
    faq={[
      {q:"スプレー缶の容量からホルダーのサイズは選べますか？",a:"同じ容量でも外径や高さが違います。ホルダーに入る部分の最大外径と、上から出し入れする余裕を実測してください。"},
      {q:"六角レンチ9本ならKBZ-6Kに全部掛けられますか？",a:"9本という本数だけでは決まりません。指定サイズとの一致、同じ寸法の重複、脚の長さと周囲の空間を確認します。"},
      {q:"コバンザメをステンレスの壁に付けられますか？",a:"ステンレスの種類によって磁石が付くものと付かないものがあります。取り付け可能な材質や厚み、接触面積を確認できない場合は、固定式や置き型の収納も検討してください。"},
      {q:"2個並べれば耐荷重は2倍ですか？",a:"荷重が片側に偏ることがあり、単純に倍とはいえません。長い工具や重い工具は、対象の形と重量に対応する専用ホルダーを選びます。"},
      {q:"角穴が10mmならどのフックも合いますか？",a:"爪の本数と間隔、板厚、裏の空きも関係します。KBZ-1とKBZ-2の付属品はTUR-FLです。追加するときは対象品番と適合表を確認します。"},
    ]}
    sources={[
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=TPMH88BK++++++++++++++++++++++4500",label:"トラスコ中山｜TPMH-88BKの寸法・最大荷重・収納数"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZMF+++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-MFの仕様・注意事項"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZMF2++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-MF2の仕様・注意事項"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZ1++++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-1の仕様・注意事項"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZ2++++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-2の仕様・注意事項"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZHFS++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-HFSの仕様・注意事項"},
      {href:"https://www.orange-book.com/ja/c/products/index.html?itemCd=KBZHFL++++++++++++++++++++++++8000",label:"トラスコ中山｜KBZ-HFLの仕様・注意事項"},
    ]}/>;
}
