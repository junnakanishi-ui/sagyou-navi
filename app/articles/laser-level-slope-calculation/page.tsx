import { Call, Compare, Example, NextGuide, Options, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { SlopePlanner } from "@/components/article/measurement-planners";
import { staffs, survey, surveyQuote, surveySources, surveyTools } from "@/components/article/site-equipment";

const slug = "laser-level-slope-calculation";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="受光器の" heroAlt="外構の高さを複数の地点で測るイメージ"
    lead={<><strong>5m先を2％下げるなら、高低差は100mm。回転レーザーを水平に据えた場合、終点のスタッフ読みは始点より100mm大きくなります。</strong>途中の高さも、同じ関係を使って計算できます。</>}
    action={{ href: survey, label: "勾配の確認に使う測量用品を探す" }}
    sections={[
      { id: "calculator", heading: "水勾配の計算表｜距離と勾配からスタッフの目標読みを出す", body: <>
        <p>図面で決まっている勾配を、現場で測れる長さに直す計算です。始点は仕上がりの高さが決まっている点です。施工前の地面をそのまま始点にすると、仕上がり面との差だけ全体がずれるので注意してください。</p>
        <SlopePlanner />
        <p>計算した数値は、スタッフの下端を測る面に置き、受光器が水平なレーザー光の中心を捉えた位置を、下端から上へ増える目盛りで読む場合の値です。受光器が画面に表示する上下のずれとは区別します。</p>
        <Call slug={slug} placement="result" action={{ href: surveyQuote, label: "この条件で測量器具の手配を相談" }} />
      </> },
      { id: "formula", heading: "1％・2％・1/100の違いと高低差の早見表", body: <>
        <p><strong>高低差（mm）＝水平距離（m）× 勾配（％）× 10</strong>。1％は水平に100進んで高さが1変わる傾きで、1/100と同じです。2％は1/50です。図面の「2°」は角度なので、2％とは異なります。</p>
        <Compare columns={["水平距離", "1％（1/100）", "2％（1/50）"]} rows={[
          ["1m", "10mm", "20mm"], ["3m", "30mm", "60mm"], ["5m", "50mm", "100mm"], ["8m", "80mm", "160mm"], ["10m", "100mm", "200mm"],
        ]} />
        <p>逆に、水平距離6mで90mmの高低差を測ったなら、90÷6÷10で1.5％です。計算には平面図上の水平距離を使います。傾いた路面に沿って測った長さをそのまま入れないようにします。</p>
        <Example><strong>駐車場の入口から排水桝まで測る例</strong>
          <p>途中で勾配が変わるなら、変化点までと、そこから排水桝までを分けます。最初の3mが1％の下り、続く2mが2％の下りなら、30mmと40mmで計70mm下がります。途中の目標値は最初の3mで30mm下がった位置です。</p>
        </Example>
        <p>例の勾配は計算用です。実際の仕上がり高、排水の方向や許容差は設計図書と現場責任者の指示で確認してください。</p>
      </> },
      { id: "reading", heading: "レーザーレベルの使い方｜下りで読みが増える理由", body: <>
        <p>水平なレーザー面を動かさずに、スタッフを低い位置へ移すと、下端から光までの距離が長くなります。始点の読みが1,250mmなら、100mm下がった終点では1,350mmです。上りなら逆に1,150mmになります。</p>
        <figure className="rounded-2xl bg-stone-50 p-3 sm:p-6">
          <svg className="mx-auto w-full max-w-3xl" viewBox="0 0 360 198" role="img" aria-label="水平なレーザー面と、始点から終点へ100mm下がる面との距離を比較。始点1250mm、終点1350mm">
            <path d="M16 34H344" stroke="#087657" strokeWidth="3" strokeDasharray="7 3" />
            <path d="M20 117L340 157V166H20Z" fill="#dedad2" />
            <path d="M20 117L340 157" stroke="#374840" strokeWidth="3" />
            <path d="M48 34V120.5 M312 34V153.5" stroke="#a65610" strokeWidth="6" />
            <g fill="#163c32" fontSize="12" fontWeight="bold" textAnchor="middle">
              <text x="180" y="22">水平なレーザー面</text>
              <text x="92" y="72">1,250mm</text><text x="268" y="72">1,350mm</text>
              <text x="180" y="112">100mm 下がる →</text>
              <text x="48" y="185">始点</text><text x="180" y="185">水平距離 5m</text><text x="312" y="185">終点</text>
            </g>
          </svg>
          <figcaption className="text-center text-sm leading-6">高低差を強調した模式図です。茶色の線はスタッフ下端から受光位置までの距離です。</figcaption>
        </figure>
        <h3>途中の点を確認する手順</h3>
        <p>まず基準点で水平なレーザー面の高さを確かめます。次に始点の設計高から目標読みを出し、測る位置に印を付けます。5mを5等分して2％下げる例なら、1m進むごとに目標読みを20mmずつ増やします。</p>
        <p>始点から3m先の目標読みは1,310mm。実際に受光器を合わせた読みが1,325mmなら、今の面は目標より15mm低いと分かります。測っているのが砕石面か、仕上がり面かを記録し、同じ面の設計高と照合します。</p>
        <NextGuide slug="one-person-leveling-rotary-laser-guide">基準点から始点の読みを求める手順と受光器の合わせ方</NextGuide>
      </> },
      { id: "modes", heading: "水平のまま測る方法と、レーザー面に勾配を付ける方法", body: <>
        <Compare columns={["方法", "変えるもの", "使う場面"]} rows={[
          ["水平モード", "各点の目標読みを変える。上の計算表はこちら", "複数の勾配や段差を同じ基準から確認"],
          ["勾配モード", "レーザー面を設計面と平行にして、一定の読みで確認", "一定勾配の区間を繰り返し測る場合"],
        ]} />
        <p>例えばトプコンのRL-H5Aは、1軸の傾きを受光器の高さに合わせる方式です。STSのSLH-600には2軸の勾配を直接設定できる機能があります。機種によって対応する軸、数値入力の有無、傾ける向きが違います。</p>
        <p><strong>レーザー面を傾けたまま、上の表の分まで読みを増やすと勾配が二重にかかります。</strong>機種の取扱説明書に従って軸の向きと符号を確認し、既知の2点で意図した高低差になっているか別途検算します。三脚を傾けて勾配を作るのは避けます。</p>
      </> },
      {id:"detail-choice",heading:"勾配を付ける区間の途中でスタッフを伸ばす必要があるとき",body:<>
        <p>水平なレーザー面で、始点の読みが1.850m、延長12mで2％下りなら、終点の読みは2.090m。途中の6m地点では1.970mです。2mのスタッフでは途中まで測れても終点の目盛が足りません。</p>
        <p>手配前に始点と終点の読みを書き出すと、最大長の不足に気付けます。伸縮式なら途中で段を伸ばしたときに、ロックが掛かっているか、目盛が正しくつながっているか、受光器を留め直せるかも確認します。</p>
        <Call slug={slug} placement="detail-13" action={{href:"/products/sokuryo#g1",label:"測りたい高さに合うアルミスタッフを探す"}}/>
        <NextGuide slug="survey-staff-5m-selection">箱尺の長さ、段数と裏目盛の違いを見る</NextGuide>
      </>},
      { id: "equipment", heading: "測量器具を手配するときは、必要な高さと現場の広さを伝える", body: <>
        <p>スタッフは、最も高い点と最も低い点の両方で受光器を固定できるものを選びます。最長寸法だけで決めると、必要な位置に継ぎ目が来ることがあります。手持ちの受光器とホルダーの型番、固定できる幅を伝えてください。</p>
        <Options slug={slug} items={staffs} />
        <h3>丁張や短い範囲の確認に使う用品</h3>
        <p>長い区間の高低差を確認した後、短い範囲の傾きの確認や、丁張の表示に使う用品も分けてそろえます。ポール用の気泡管は適合する径を確認します。写真はシリーズで共通の場合があります。</p>
        <Options slug={slug} items={surveyTools} />
        <p>グリーンクロスでは、現場の所在地・使用期間・班数をもとに購入やレンタルを相談できます。希望する回転レーザーの型式、対応精度、付属品の構成は個別に取扱可否を確認してください。</p>
        <Call slug={slug} placement="tools" action={{ href: survey + "#catalog-sokuryo", label: "測量器具を種類別にまとめて確認" }} />
      </> },
    ]}
    faq={[
      {q:"途中でスタッフを伸ばしたら計算をやり直しますか？",a:"水平なレーザー面と基準が同じで、所定の位置まで伸ばして正しい目盛が読めるなら、目標読みは変わりません。本体を据え直した場合は基準点から確認し直します。"},
      { q: "2％勾配は1mで何cmですか？", a: "水平距離1mにつき2cm、つまり20mmです。進む向きが下りなら仕上がり面は20mm低くなり、水平レーザーの目標読みは20mm増えます。" },
      { q: "勾配設定がない回転レーザーでも使えますか？", a: "水平面を基準に測点ごとの読みを計算する方法が使えます。必要な範囲と精度が機器の仕様に収まることを確認します。" },
      { q: "デジタル受光器の0mmを始点の読みとして入力しますか？", a: "中央に合ったときの差が0mmでも、スタッフ下端から受光位置までの距離は別にあります。計算表にはスタッフの目盛りをmmに換算して入力します。" },
      { q: "水がたまる原因は始点と終点だけ測れば分かりますか？", a: "途中のくぼみや逆勾配は両端だけでは見落とします。勾配が変わる位置や排水口の手前、左右の端も測り、設計図と照合します。" },
    ]} sources={surveySources} />;
}
