import { Call, Compare, Example, NextGuide, PlanningPage, planningMetadata } from "@/components/article/field-planning";
import { Products } from "@/components/article/workplace-products";

const slug = "socket-holder-rail";
const shop = "https://store.shopping.yahoo.co.jp/signcity-yshop/search.html?p=ソケットホルダー";
const tools = "/products/kogu-kanamono#g1";
export const metadata = planningMetadata(slug);

export default function Page() {
  return <PlanningPage slug={slug} wrapBefore="マグネット付き" heroAlt="トラスコの青い9.5mm差込角用アルミソケットホルダー"
    lead={<><strong>「10mmのソケットをしまいたい」とき、ホルダー選びで見るのは裏側の四角い穴です。</strong> 10mmはナットを回す側の寸法。同じ10mmでも、ラチェットにつなぐ差込角が違えば、収納に使うクリップも変わります。手元のソケットを裏返してみてください。</>}
    action={{href:shop,shop:true,contain:false,label:"ソケットホルダーの写真と価格を見る"}}
    sections={[
      {id:"drive",heading:"1/4・3/8・1/2インチは何mm？ 差込角の見分け方",body:<>
        <p>いつも使っているラチェットの品番が分かれば、その仕様欄にある「差込角」や「sq.」を確認します。途中に変換アダプターが付いている場合は、ソケットと直接つながる側の寸法を見ます。</p>
        <div data-field-panel="" className="grid grid-cols-2 gap-3 rounded-2xl bg-stone-100 p-4 text-center text-sm leading-6 sm:p-6 sm:text-base">
          {["ナット側","ホルダー側"].map((name,i)=><div key={name}>
            <svg viewBox="0 0 140 90" aria-hidden className="mx-auto mb-2 w-full max-w-48">
              <circle cx="70" cy="45" r="42" fill="#97aba5"/><circle cx="70" cy="45" r="37" fill="white"/>
              {i ? <rect x="50" y="25" width="40" height="40" rx="3" fill="#105342"/> : <path d="M42 45 56 21H84L98 45 84 69H56Z" fill="#58686c"/>}
            </svg>
            <strong>{name}</strong><br/>{i ? "四角い穴が9.5mmの例" : "六角の二面幅が10mmの例"}
          </div>)}
          <p className="col-span-2 text-xs leading-5">同じソケットを両側から見た模式図です。穴の形に注目してください。</p>
        </div>
        <Compare columns={["インチ表記","差込角の呼び方","掲載するトラスコの標準型"]} rows={[
          ["1/4","6.35mm（6.3sq.）","TASH-210／赤"],
          ["3/8","9.5mm（9.5sq.）","TASH-310／青"],
          ["1/2","12.7mm（12.7sq.）","TASH-410／黒"],
        ]}/>
        <p>色はここで比較するシリーズの目印です。他社のレールや、クリップを交換した中古品は色だけでは判別できません。工具箱に「10」と刻印されたものが二つあれば、まず差込角別に分け、その中で二面幅の小さい順に並べます。</p>
        <NextGuide slug="socket-12kaku-6kaku-sashikomikaku">6角と12角の使い分けや、差込角の表記を調べる</NextGuide>
      </>},
      {id:"rails",heading:"引き出しに入る？ 全長340mm・10個用の標準レール",body:<>
        <p>トラスコのTASHシリーズの標準型3本です。クリップが回るので、ソケットの刻印を手前にそろえられます。引き出しに寝かせる場合は、内幅と奥行きのどちらに長さ340mmを取れるか測ります。</p>
        <Products slug={slug} group="rails"/>
        <Example><strong>内幅355mm、奥行き315mmの引き出しなら</strong>
          <p>横向きならレールの両端に残るのは合計15mm。奥行き方向では25mm足りません。引き出しの外寸や工具箱のカタログ幅だけで決めると、内側の仕切りや角の丸みに当たることがあります。</p>
        </Example>
        <p>次は高さです。いちばん長いディープソケットをクリップに装着した状態で、底から先端までの高さを確認します。閉める途中で上の段に当たらないか、滑り止めシートの厚みや引き出し口の縁も含めて比べましょう。</p>
      </>},
      {id:"magnet",heading:"マグネット付きはどこで便利？ 標準型との違い",body:<>
        <p>鋼製の工具ワゴンで、引き出しを開けるたびにレールが滑るなら、末尾にMが付くタイプが候補です。磁石が働くのはレールと置き面の間。ソケットを保持するのは上側のクリップです。</p>
        <Products slug={slug} group="magnetic"/>
        <p>アルミ製のケース、樹脂トレー、厚いマットを敷いた棚などでは期待通りに固定できないことがあります。収納したまま持ち運ぶ場合や、落下のおそれがある向きで使う場合は、メーカーが認める取り付け方を確認してください。</p>
        <Call slug={slug} action={{href:"https://search.rakuten.co.jp/search/mall/ソケットホルダー/?sid=431961",shop:true,label:"サインシティ楽天市場店で品番を探す"}} placement="rakuten-range"/>
      </>},
      {id:"clips",heading:"クリップを買い足す前に、収納したい本数と外径を確認",body:<>
        <p>差込数10でも、太いソケットを10個並べられるとは限りません。使う順で机に並べ、ソケット同士をつまめる隙間をあけた状態で端から端まで測ってください。レールの端部やクリップ自体にも幅があります。</p>
        <p>例えば標準ソケット8個とディープソケット6個なら計14個。10個用1本に予備クリップを足す前に、標準とディープで1本ずつに分けた場合も比べます。10mmのように両方で使うサイズの取り違えも防ぎやすくなります。</p>
        <h3>交換用の専用アダプタは各5個入り</h3>
        <Products slug={slug} group="clips"/>
        <p>ここでいうアダプタは、収納レールに付ける部品です。ラチェットの差込角を変える工具とは用途が違います。レールが手元にあるなら、本体の型番と商品詳細の「適合機種」を照合しましょう。</p>
      </>},
      {id:"supplement",heading:"同じ10mmのソケットとスパナ、いっしょに置くならどう分ける？",body:<>
        <p>ボルトに合うサイズが同じでも、ソケットは差込角、スパナは頭や柄の形で収納する金具が違います。10mmのソケットを2種類のラチェットで使い分ける作業台なら、6.35mmと9.5mmのレールを上下に分け、同じ列に10mmの表示を付けると見分けやすくなります。</p>
        <p>横にスパナも掛ける場合は、取り出すときに下のソケットと手がぶつからない位置を選びます。壁から30mm出る立吊りフックと148mm出るスパナフックでは、すぐ下の引き出しの上で使える空間が変わります。パネルの穴と固定具が適合するかも確認してください。</p>
        <NextGuide slug="punching-panel-tool-hooks">スパナの立吊り・横置きと、フックの奥行きを比較する</NextGuide>
        <Call slug={slug} placement="rail-hooks-234708" action={{href:"https://store.shopping.yahoo.co.jp/signcity-yshop/234708.html",shop:true,label:"立吊りスパナフック SF-SFFの寸法を見る"}}/>
      </>},
      {id:"fit-choice",heading:"六角ビットソケットとL形六角レンチの収納を分ける",body:<>
        <p>「六角の5mmを戻す場所」とだけ書くと、L形の棒レンチと、ラチェットに付ける六角ビットソケットが混じります。どちらもねじ側は5mmでも、工具を保持する部分が違います。</p>
        <Example><p>先端5mm・差込角9.5mmのビットソケットは、9.5mm用のクリップに戻します。隣に同じ5mmの棒レンチを置くなら、差込角のない工具なので棒レンチ専用の掛け場所を設けます。</p></Example>
        <p>同じ数字が並ぶ作業台なら、先に「差込角9.5」「L形・ミリ」など工具の形で区切り、その中でサイズ順にします。先端交換式の短いビット単体は、軸の形に合うビットホルダーで分けます。</p>
        <Call slug={slug} placement="fit-10" action={{href:"https://item.rakuten.co.jp/signcity2024/221258/",label:"楽天市場店でL形レンチ用の収納具を見る",shop:true}}/>
        <NextGuide slug="hex-key-holder-sizes">L形レンチのサイズを見分けて補充する</NextGuide>
      </>},
      {id:"sets",heading:"ソケットをこれからそろえるなら、ホルダー付き6点セットも比較",body:<>
        <p>下の3組は6角ソケットとホルダーのセットです。どれも6点ですが、いちばん小さいサイズと大きいサイズが違います。たとえば17mmが必要なら、掲載した6.35mmのセットには含まれません。手持ちのハンドルに合う差込角を先に選んでください。</p>
        <Products slug={slug} group="sets"/>
        <p>複数の整備台を同じ並びにする場合は、レールの端に差込角、その下に二面幅の順番を示します。空いたクリップの下に「12」とあれば、次の人にも何が戻っていないか分かります。</p>
        <Call slug={slug} placement="tools" action={{href:tools,label:"グリーンクロスで整備用の手工具を見る"}}/>
        <NextGuide slug="workbench-tool-organization">作業台の上に置く工具と、ワゴンにしまう工具を分ける</NextGuide>
      </>},
    ]}
    faq={[
      {q:"六角レンチの5mmはソケットの差込角ですか？",a:"5mmは六角部の向かい合う面の距離を示します。ビットソケットをレールに収納するときはラチェット側の四角い差込部の寸法を使います。"},
      {q:"10mmソケットなら9.5mmのホルダーでいいですか？",a:"10mmという表示だけでは決まりません。ラチェットに接続する角穴が9.5mmなら9.5mm用が候補です。二面幅10mmで差込角6.35mmの製品もあります。"},
      {q:"他社のソケットでも収納できますか？",a:"最初に差込角を合わせます。クリップへのはまり方、隣の工具との干渉、特殊形状の可否は製品ごとに確認し、まとめ買いの前に手持ちの1個で試すと確実です。"},
      {q:"ソケットホルダーにソケットも付いてきますか？",a:"掲載品ではTASHのレール本体、交換アダプタ、TSから始まるソケットセットを分けています。ソケットも必要なら、セット内容に希望の二面幅が入っているか確認してください。"},
    ]}
    sources={[{href:"https://ktc.jp/kiso/lesson/socket.html",label:"京都機械工具（KTC）「ソケットレンチ［ソケット編］」"},{href:tools,label:"グリーンクロス「工具・資材・金物」"}]}/>;
}
