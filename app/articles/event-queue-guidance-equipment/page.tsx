import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { StockCards, stands } from "@/components/article/stock-cards";
import { Call, NextGuide, Options } from "@/components/article/field-planning";
import Link from "next/link";
import { SafetyGuide, GuideSection, GuideTable, GuideCta, safetyGuideMetadata } from "@/components/article/safety-guide";

export const metadata = safetyGuideMetadata("queue");
const sections = [["flow", "列の前後を含めた動線"], ["signs", "最後尾・受付の案内文"], ["supplies", "区画用品の使い分け"], ["overflow", "列が伸びたときの対応"], ["brief", "開場前に歩いて確かめること"], ["faq", "よくある質問"]] as const;
const crowdSource = "https://www.bousai.city.nagaoka.niigata.jp/news/2024/2024-1202-1025-8.html";

export default function Page() {
  return <SafetyGuide guideKey="queue" sections={sections}
    summary={["列の入口・待つ場所・受付・受付後の出口を、一般通路と合わせて確認する。", "最後尾看板には、何の列かが分かる名称を入れ、移動する最後尾に合わせて案内する。", "列を伸ばせないときの受付方法と連絡先を先に決め、用品だけで混雑を解決しようとしない。"]}
    sources={[
      { title: "グリーンクロス：待機列・行列整理用品", url: "https://gc-anzen.com/events/queue-management" },
      { title: "グリーンクロス：イベントフェンス", url: "https://gc-anzen.com/events/fence-rental" },
      { title: "長岡市危機管理防災本部：雑踏事故に気をつけましょう", url: crowdSource },
      { title: "警察庁：令和8年警察白書 第6章・警備実施（雑踏警備）", url: "https://www.npa.go.jp/hakusyo/r08/honbun/html/cc6613000.html" },
    ]}
    faq={[
      { q: "待機列は何人まで、何メートルの幅で作ればよいですか？", a: "来場者数だけで一律に決めることはできません。会場の収容条件、通路・避難経路、利用者、受付方法、混雑の見込みを踏まえ、会場管理者・警備担当と確認してください。この記事では安全な収容人数や通路幅を計算する基準は示していません。" },
      { q: "最後尾看板だけ用意すれば、列は整理できますか？", a: "何の列か、どこで受け付けるか、受付後はどちらへ進むかも必要です。最後尾が動くときの持ち場や、列が想定範囲を超えたときの連絡方法も合わせて準備しましょう。" },
      { q: "屋内の催事でもコーンやフェンスを使えますか？", a: "採用品と施設の条件によります。脚の張り出し、床の保護、見た目、ベビーカーや車いすの通行、避難経路を確認します。施設指定の用品やテープの使用ルールがあれば、それを優先して手配してください。" },
    ]}
    related={[
      { title: "フェンスの種類・枚数・レンタル費用を整理する", href: "/articles/event-fence-rental-planning" },
      { title: "駐車場から会場までの案内用品を準備する", href: "/articles/temporary-parking-guidance-signs" },
      { title: "マラソン大会の受付・コース・ゴール周辺の備品", href: "/articles/marathon-event-safety-equipment" },
      { title: "給水の列と休憩席を分けて日よけテントを手配する", href: "/articles/worksite-shade-tent-rental#event" },
      { title: "夏祭りの休憩場所・暑さ対策テントを考える", href: "/articles/summer-festival-heat-tent" },
    ]}>
    <GuideSection id="flow" number="01 / 人の動き" title="列の形より先に、入口と出口を決める">
      <p>待機列を考えるときは、柵で折り返しを作る前に、来場者がどこから来て、受付後にどこへ向かうかを会場図で確認します。買い物をしない人、隣のブースへ行く人、施設を普段どおり利用する人の通路も同じ図に入れましょう。</p>
      <ol className="safety-guide-flow"><li><strong>1. 列を見つける</strong>行き先と最後尾が分かる案内を用意。</li><li><strong>2. 待つ</strong>一般通路と区別し、途中退出の方法を確認。</li><li><strong>3. 受付を済ませる</strong>事前予約・当日受付・受取などを区別。</li><li><strong>4. 次へ進む</strong>退出先や次の会場を案内し、列との交差を確認。</li></ol>
      <p>例えば物販なら、商品を見る人、注文する人、会計する人、商品を受け取る人がいます。どの工程に時間がかかりそうかを確認し、列を分けるか、同じ窓口で順に対応するかを運営側で決めます。分けた場合は、案内表示も「物販」だけで済ませず、「注文・会計」「商品受取」など役割に合わせます。</p>
      <p>臨時駐車場から受付へ向かう人には、駐車場を出る時点で列の行き先を知らせます。<Link href="/articles/temporary-parking-guidance-signs">駐車場の入口・満車時の看板</Link>と受付の表示で同じ会場名を使い、夕方まで誘導する場合は<Link href="/articles/traffic-baton-battery-guide">係員用の誘導棒と予備電池</Link>も持ち場ごとに用意します。</p>
      <h3>一般通路と避難経路は、列の余り場所にしない</h3>
      <p>空いて見える場所でも、施設の通行や緊急時に必要な場所があります。使用できる範囲を会場管理者に確認し、列を延ばせる場所、延ばしてはいけない場所を図面上で区別してください。車いすやベビーカーの利用、列を途中で離れたい人への対応も、通路とスタッフの案内を含めて検討します。</p>
      <p className="rental-note">このページは用品手配の準備ガイドです。収容人数・通路幅・警備員の配置数は、会場条件と安全計画に基づいて関係者が決めます。</p>
    </GuideSection>
    <GuideSection id="signs" number="02 / 案内文" title="「最後尾」だけでなく、何の列かを伝える">
      <p>複数の催事や受付が並ぶ会場では、「最後尾はこちら」だけでは別の列に並んでしまうことがあります。イベント名や受付内容を入れ、現場スタッフが使う呼び方もそろえると案内しやすくなります。</p>
      <GuideTable caption="待機列で使う案内文の例" headers={["表示する場所", "案内文の例", "運用で確認すること"]} rows={[
        ["列の最後尾", "○○イベント／当日受付 最後尾", "列が動いたときに、看板を持つ人・移す人を決める"],
        ["受付の分岐", "事前予約の方 → ／ 当日受付の方 ←", "実際の受付方法と矢印を照合。変更時は両方更新する"],
        ["物販と受取", "ご注文・お会計はこちら／商品受取はこちら", "注文前・会計後の人が混ざらない呼び方にする"],
        ["列が分かれる場所", "○○の待機列は、この先へ続きます", "続く先にも表示と案内担当を配置する計画にする"],
        ["受付終了時", "本日の当日受付は終了しました", "予約済みの人など、受付できる対象が残るか確認する"],
      ]} />
      <h3>工場見学や時間指定の受付は「今、並ぶ人」を伝える</h3>
      <p>予約者全員が同じ列に並ぶと、今から出発する班が後ろで待ち、次の班が受付前をふさいでしまいます。10時出発の班だけを呼ぶなら、受付台より手前で時間を案内します。</p>
      <GuideTable caption="見学会の時刻別案内の文例" headers={["場所","案内文","切り替えるとき"]} rows={[
        ["入口","10時の回は受付へ。10時30分の回は待合室でお待ちください","待合室の空きと、次に呼べる時刻を確認"],
        ["受付前","10時の回　代表者の方のみお並びください","個別に本人確認が必要なら全員受付の案内に変更"],
        ["受付の先","受付済みの方は青い旗のA班集合場所へ","班名と目印を同時に表示し、色だけに頼らない"],
      ]}/>
      <p>代表者だけで受け付けられる見学会の例です。団体のほかの人が待つ場所も決めておきます。呼び出しの際は入口と受付で同時に表示を替え、旧時刻の案内が片側だけに残らないようにします。</p>
      <Call slug="event-queue-guidance-equipment" placement="tour" action={{href:"https://gc-sign.com/guide/factory-tour-sign#tool",label:"工場見学で使う工程説明パネルの見本を見る"}}/>
      <NextGuide slug="factory-tour-signage">見学窓に班が重ならない出発間隔と、工程パネルの作り方</NextGuide>
      <h3>列が動く場所には手持ち、行き先が変わらない場所には自立式</h3>
      <p>物販の最後尾が壁沿いから通路側に移ると、最初の位置に置いたままの案内板が割り込みを招くことがあります。動く最後尾は担当者が持つ看板、受付の分岐は自立式、受付台には手続きの説明、と読む場所で分けます。</p>
      <p>例えば事前予約と当日券の2列を同時に運用するなら、最後尾は各列に1枚ずつ。入口の分岐に左右の案内を1面、各窓口に名称を1面ずつ出すと、合計5面です。さらに当日券だけ先に終了する場合は、「当日券は終了・予約の方は右へ」に替える面も必要です。</p>
      <SafetyGuideLink article="event-queue-guidance-equipment" placement="queue-lineup" destination="https://gc-anzen.com/events/queue-management#products" className="rental-button">待機列を区切る柵とバーの寸法を見る ↗</SafetyGuideLink>
      <h3>最後尾が移動するときは、案内係の背中にも役割を表示する</h3>
      <p>「ここが最後尾ですか」と何度も聞かれるときは、初めて来た人の位置から列を見てみましょう。手持ち看板を掲げた人が列の中を向くと、後ろからはどの列の係か分かりません。前後に紙を入れられるベストなら、振り返らなくても担当が伝わります。</p>
      <GuideTable caption="予約と当日券の2列を案内する場合" headers={["場面","来場者に見せるもの","交代のときに引き継ぐもの"]} rows={[
        ["受付開始","分岐の看板に「予約」「当日券」と矢印","各窓口が開いたかどうか"],
        ["最後尾が移動","係の背中に「予約列案内」、手持ち看板に「予約 最後尾」","最後尾の位置と、次の折り返し場所"],
        ["当日券が終了","分岐で終了を表示し、当日券の最後尾看板を下げる","担当を替える人はベストの前後の紙も交換"],
      ]}/>
      <p>最後尾に各1人、分岐に1人を置く例なら、同時に着るのは3人です。前後に1枚ずつ表示すれば中紙は6枚。分岐の係だけが途中で会場案内に替わるなら、新しい役割の紙をさらに2枚用意します。交代時に両方の係が同時に立つ時間があれば、その分のベストも数えます。</p>
      <Call slug="event-queue-guidance-equipment" placement="staff" action={{href:"/products/safety-gear/anzen-vest#vest-list",label:"前後に表示できるベストの仕様を見る"}}/>
      <NextGuide slug="event-staff-vest-insert">受付・誘導用のA4差し込みベストと腕章を写真で比べる</NextGuide>
      <h3>屋内の受付で紙を差し替える場合</h3>
      <p>以下は常磐精工のA3用案内板です。受付の分岐に置くときは、列の手前から表示が見えるか確認します。手持ちの最後尾札や、風雨にさらされる屋外に使う製品とは用途が異なります。</p>
      <StockCards slug="event-queue-guidance-equipment" items={stands.a3}/>
      <p><Link href="/articles/reception-sign-stand">A3とA4の高さを8機種で比較</Link>できます。展示会で受付台も置く場合は、<Link href="/articles/exhibition-booth-sign-size">1小間の間口と看板配置の例</Link>もご覧ください。</p>
      <p>矢印は、設置場所に立って来場者の向きから確認します。同じ原稿を表裏に使った結果、裏側では矢印が逆に見える、といったことがないよう、両面表示は面ごとに確認しましょう。会場図にも看板番号を付けておくと、設営時の置き間違いを減らせます。</p>
      <div className="safety-guide-example"><h3>待ち時間を表示するなら、更新方法も用意する</h3><p>待ち時間や受付再開時刻を案内する場合は、誰が確認し、どこへ連絡し、誰が表示を変えるかを決めます。状況を確認できないまま、古い時間を掲示し続けないための準備です。変更しやすい表示面にするかも、製作時の相談内容になります。</p></div>
    </GuideSection>
    <GuideSection id="supplies" number="03 / 用品選び" title="区画・表示・スタッフ連絡を組み合わせる">
      <p>列の形が変わる入口では移しやすさが、長く同じ形を保つ通路では区画の見え方が大切です。グリーンクロスの取扱例から、区画を示す用品と表示板を比べます。人の圧力や車の進入を止める性能が必要な場合は、会場の警備計画に沿って別に確認してください。</p>
      <Options slug="event-queue-guidance-equipment" items={[
        {code:"1104-8101-01",image:"/images/floor-signs/1491.jpg",name:"プラフェンス S-1",detail:"幅1,000×高さ1,180mm。待つ場所と通路の境界に。",path:"/products/barricade#code-1104-8101-01",label:"フェンスの仕様"},
        {code:"1105-2101-12",image:"1105-2101-12.jpg",name:"ヘビーコーン",detail:"高さ700mm。赤白の反射帯付きで境界を示す。",path:"/products/color-cone#code-1105-2101-12",label:"コーンの仕様"},
        {code:"1105-0507-10",image:"1105-0507-10.jpg",name:"アルミグリーンバー",detail:"直径34mm、長さ2m。コーンの間をつなぐ。",path:"/products/color-cone#code-1105-0507-10",label:"バーの仕様"},
        {code:"1105-0701-04",image:"/images/floor-signs/1105-0701-04.jpg",name:"歩行者通路",detail:"GKS-4。別売の取付部材が必要かも確認。",path:"/products/color-cone#code-1105-0701-04",label:"表示板の仕様"},
      ]}/>
      <GuideTable caption="待機列の用品と確認点" headers={["役割", "用品の候補", "手配前に確認"]} rows={[
        ["境界を見せる", "コーン・バー、プラフェンス等", "設置面、脚部、対応する重し・連結部材、開口"],
        ["案内を伝える", "最後尾札、受付案内、方向表示", "名称、見る向き、手持ちか据置きか、雨風への対応"],
        ["スタッフが連絡する", "連絡用機器、必要な拡声用品", "持ち場、使用範囲、会場の音量ルール、充電"],
        ["待つ環境を整える", "休憩場所の案内、必要に応じた日陰・照明", "天候、使用時間、電源、休憩や救護への案内"],
      ]} />
      <p>夏の屋外で入場待ちが続く場合は、<Link href="/articles/mist-fan-rental#event">待機列にミストファンを置くときの配置と給水計画</Link>も確認しておきましょう。受付機器や通行する人に霧が流れないよう、風下まで確認します。</p>
      <p>屋外用と屋内用では、風雨への対応と床面の保護などの条件が違います。受付用の机やテント、電源ケーブルを使う場合は、その設置によって通路が狭くならないかも確認します。フェンスの比較は、<Link href="/articles/event-fence-rental-planning">イベント用フェンスのレンタル準備</Link>にまとめています。</p>
      <p>グリーンクロスでは、待機列の区画用品と案内表示を扱っています。人の集中が見込まれる場所は、用品の選定と並行して警備担当との計画を進め、一般的な区画用品に人の圧力を止める役割を持たせないでください。</p>
      <GuideCta guideKey="queue" placement="supplies" title="受付まわりの用品と表示を、まとめて確認する">会場図に列・一般通路・受付・出口を記し、区画とサインの相談に使いましょう。数量未定の場所も伝えられます。</GuideCta>
    </GuideSection>
    <GuideSection id="overflow" number="04 / 混雑時" title="列が伸びる前に、運営の切替を決めておく">
      <p>予定した範囲に収まらなくなってから、空いている通路へ列を伸ばす対応は避けます。受付の進み方と来場の集中に合わせ、時間指定や整理券、受付の一時停止など、どの方法を採るかを事前に運営・警備担当と検討してください。</p>
      <ul className="rental-list"><li><strong>判断する人：</strong>受付担当が困ったときに、誰へ連絡するか。</li><li><strong>連絡のきっかけ：</strong>列が計画した範囲を超えそうな場合、通路を塞ぎそうな場合など、会場ごとに確認する。</li><li><strong>表示の切替：</strong>受付中・受付休止・終了の案内を、現場と告知でそろえる。</li><li><strong>再案内：</strong>列を移す場合の移動先、誘導担当、取り残される人への案内を決める。</li></ul>
      <p><a href={crowdSource}>長岡市の雑踏事故防止の案内</a>では、主催者・施設管理者に対して、混雑する場所の整理員や放送設備を使った誘導などを呼びかけています。用品だけで対応を完結させず、人員と連絡手順を一緒に用意することが大切です。</p>
      <p>受付から最後尾が見えない会場では、現地の担当者からの連絡を補うため、運営本部で列の様子を確認できると便利です。<Link href="/articles/event-security-camera-rental">待機列の撮影範囲と本部での確認方法</Link>を決めておくと、必要な機材を絞れます。</p>
      <SafetyGuideLink article="event-queue-guidance-equipment" destination="https://gc-anzen.com/events/camera-rental#compare" placement="overflow-camera" className="rental-button">グリーンクロスで会場向けのレンタルカメラを比較する ↗</SafetyGuideLink>
      <p>屋外では、雨や暑さで待機場所を変える可能性もあります。移動先が一般通路や避難場所を兼ねていないか、変更後も受付と出口を案内できるかを確認しましょう。</p>
    </GuideSection>
    <GuideSection id="brief" number="05 / 当日の準備" title="設営後は、初めて来た人の動きで確かめる">
      <p>開場前に、スタッフが来場経路から受付まで歩いてみます。最後尾が見つかるか、案内の言葉が一致しているか、受付後に列へ戻ってしまわないか。途中退出する場合や、受付が混んだ場合も想定して確認します。</p>
    </GuideSection>
  </SafetyGuide>;
}
