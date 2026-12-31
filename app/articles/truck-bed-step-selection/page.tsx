import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { StockCards } from "@/components/article/stock-cards";
const slug = "truck-bed-step-selection";
export const metadata = planningMetadata(slug);
const steps = "/products/kogu-kanamono/aluminum-truck-step";
const rules = "/articles/truck-nidai-shoukou-setsubi";

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="1段・2段と手すりの選び方" heroAlt="平ボディのあおりに掛けたアルミトラックステップ"
    lead={<><strong>トラックの荷台はしごを選ぶときは、あおりを上げて使うか、下ろして使うかを最初に決めます。</strong> 次に、フックが掛かる部分の厚さと、地面から最初の踏み板までの高さを確認。車載スペースを抑える1段と、手すりのある2段では、足と手を置ける場所が変わります。</>}
    action={{href:steps+"#specs",label:"1段と2段の仕様を見る",contain:true}}
    sections={[
      {id:"measure",heading:"あおりに掛けるトラックステップはどこを測る？",body:<>
        <p>平ボディの荷台を囲む板が「あおり」です。後ろを開けて荷物を降ろす車でも、運転者は横から乗り降りすることがあります。いつもの荷下ろし場所を思い浮かべ、乗り込む側に金具や工具箱がないか見てください。</p>
        <Compare columns={["測る場所","確認する寸法","見落としやすい点"]} rows={[
          ["フックの掛かり口","保護材や折り返しを含む厚さ","板の中央だけ測ると、上端の出っ張りが抜ける"],
          ["あおりの上端と地面","実際に掛ける姿勢での高さ","上げた状態と下ろした状態で基準の位置が違う"],
          ["地面から荷台まで","最初の一歩と最後の一歩の段差","本体の全長がそのまま対応する荷台高とは限らない"],
          ["車体の外側と収納場所","乗り降りする空間と収納寸法","扉の開閉、壁、隣の車や通行者との干渉"],
        ]}/>
        <Example><strong>板の中央が45mm、上端の保護材を含めると55mmの場合</strong>
          <p>フックが上端に当たるなら、有効幅50mmの製品を「板は45mmだから」とは選べません。上端だけ細くても、下側の当て面が金具に乗り上げれば不安定です。取付位置を正面と真横から確認し、車両と製品の両方の取扱説明書で照合します。</p>
        </Example>
        <p>乗り降りの位置が荷物でふさがれる日は、積み付けを決める段階で昇降スペースも確保します。雨よけシートのゴムや荷締めベルトを手掛かりにはできません。</p>
        <NextGuide slug="ratchet-belt-end-fittings">荷台に使うベルトの金具と長さを確認する</NextGuide>
      </>},
      {id:"compare",heading:"1段の折りたたみ式と手すり付き2段。高さ4段階とは？",body:<>
        <p>グリーンクロスのアルミトラックステップは踏み板が1枚。高さを4段階から選べる構造です。ワイドPROは足を置く段が二つあり、伸縮する手すりが付いています。</p>
        <Options slug={slug} items={[
          {code:"1153500001",image:"/images/vehicle-tour/alumi.webp",name:"アルミトラックステップ",detail:"1153-5000-01。1段、約2kg。収納時の幅は110mm。",path:steps+"#truck-11425",label:"1段を見る"},
          {code:"1153500002",image:"/images/vehicle-tour/wide.webp",name:"荷台はしごワイドPRO",detail:"1153-5000-02。手すり付き2段、約3.5kg。使用時の幅450mm。",path:steps+"#truck-11426",label:"2段を見る"},
        ]}/>
        <Compare columns={["仕様","1段","ワイドPRO"]} rows={[
          ["外形の高さ","520mm（取付部を除く）","800〜1,440mm"],
          ["あおりに関する表示","有効幅50mmまで","引っ掛け幅は約52mm"],
          ["耐荷重","100kg","100kg"],
        ]}/>
        <p>約52mmはフックの寸法です。厚さ52mmのあおりすべてに適合するという表示ではありません。手すりの有無に加え、地面に立ったときに支えを確保できるか、荷台へ移るときに持ち替える場所があるかを確認します。</p>
        <Call slug={slug} placement="fleet" action={{href:steps,label:"車両に合うステップをグリーンクロスに相談する"}}/>
      </>},
      {id:"ts",heading:"トラックステッパーの幅20cmと40cm、型番の違い",body:<>
        <p>長谷川工業のTSシリーズは、メーカーの表にある「アオリからの高さ」と「ステップ幅」を組み合わせて見ます。下の28〜43cmや74cmは地面から測った寸法ではありません。</p>
        <StockCards slug={slug} folder="vehicle-tour" items={[
          ["6300044364","幅20cm・調整式","TS-500D","28・33・38・43cm。質量1.3kg。"],
          ["6300044366","幅40cm・調整式","TS-540DW","高さは同じ4段階。質量2kg。"],
          ["6300044365","幅20cm・74cm","TS-800D","アオリからの高さ74cm。質量1.8kg。"],
          ["6300044367","幅40cm・74cm","TS-840DW","同じ高さで幅の広いタイプ。質量2.8kg。"],
        ]}/>
        <p>厚生労働省は、両足を置ける幅や滑り止めのある踏面などを推奨しています。現場の靴で足を置ける広さを確認し、フックの向きや使えるあおりの状態は各型式の説明書で判断します。幅が同じでも取り付け条件まで同じとは限りません。</p>
      </>},
      {id:"ground",heading:"荷受け場で使う場合は天板の高さと設置奥行きも比較",body:<>
        <p>車載の軽いタイプを各車に積む方法のほか、納入先で地面に脚を置くタイプを用意する方法があります。ピカのDXF-14は天板の高さ1.02〜1.45m、設置奥行き723〜855mm。DXF-18では高さ1.47〜1.90m、奥行き859〜990mmです。足元の平たんさと、人が手前に立つ余裕も必要です。</p>
        <StockCards slug={slug} folder="vehicle-tour" items={[
          ["1153500001","車載の1段","1153500001","あおり掛け。折りたたんで積むタイプ。"],
          ["6300044301","天板高1.02〜1.45m","DXF-14","4段。収納時の長さ1,095mm。"],
          ["6300044302","天板高1.47〜1.90m","DXF-18","6段。収納時の長さ1,555mm。"],
          ["157610","手すり付き","DXF-14TEA","DXF-14と品番が異なる手すり付き仕様。"],
        ]}/>
        <p>例えば必要な天板高が1.46mなら、上記のDXF-14とDXF-18のどちらの範囲にも入りません。段差を端材で埋めるような調整を避け、使用条件に合う別の型式を確認してください。</p>
        <Call slug={slug} placement="models" action={{href:"https://www.gc-select.com/search?q=トラックステップ",label:"GCセレクトでトラックステップを探す",shop:true}}/>
      </>},
      {id:"law",heading:"2tトラックの昇降設備は義務？ 判断するのは最大積載量",body:<>
        <p>労働安全衛生規則第151条の67では、最大積載量が2トン以上の貨物自動車で荷を積み卸す作業を行うとき、事業者に安全に昇降できる設備の設置を求めています。その日の荷物が軽くても、対象かどうかは車検証などの最大積載量で判断します。</p>
        <p>床面から荷台へ上がる場合に加え、荷の上へ昇降する場合も確認します。車両に備え付けのステップや可搬式の設備も対象になり得ます。厚生労働省が挙げる段差50cm以内などは推奨事項で、数字一つで個別の製品の適否は決まりません。</p>
        <Call slug={slug} placement="requirements" action={{href:rules+"#sec-1",label:"車種別に昇降設備と保護帽の対象を確認する"}}/>
        <NextGuide slug="ladder-stepladder-difference">はしご・脚立・踏み台の用途の違いを読む</NextGuide>
      </>},
    ]}
    faq={[
      {q:"軽トラでも荷台用はしごは必要？",a:"最大積載量2トン未満なら上記の条文の対象範囲とは異なります。荷台からの転落リスクは残るので、現場のルールと車両の仕様を確認し、無理な飛び乗りや飛び降りを避けます。"},
      {q:"あおりを下ろした状態で使える？",a:"あおりの状態で掛かる部分の厚さや高さが変わります。下ろした状態での使用が明記され、実際の取付部に適合する製品を選びます。"},
      {q:"1台のステップを何台かのトラックで共用できる？",a:"全車で適合を確認でき、必要な時刻に使えることが前提です。納入時間が重なる場所や現地から直行する車があれば、共用設備だけで足りるか確認してください。"},
    ]}
    sources={[
      {href:steps,label:"グリーンクロス　アルミトラックステップとワイドPRO"},
      {href:"https://anzeninfo.mhlw.go.jp/yougo/yougo105_1.html",label:"厚生労働省　貨物自動車に係る昇降設備"},
      {href:"https://www.mhlw.go.jp/web/t_doc?dataId=00tc7608&dataType=1&pageNo=1",label:"厚生労働省　荷役作業時の墜落・転落防止対策に係る通達"},
      {href:"https://www.hasegawa-kogyo.co.jp/product/TS",label:"長谷川工業　トラックステッパー TS"},
      {href:"https://www.pica-corp.jp/products-05/dxf-14-2/",label:"ピカコーポレイション　DXF-14・DXF-18の仕様表"},
    ]}/>;
}
