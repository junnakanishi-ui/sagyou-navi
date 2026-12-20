export function TentLayout() {
  return <figure className="shade-layout">
    <svg viewBox="0 0 360 375" role="img" aria-labelledby="shade-plan-title shade-plan-desc" lang="ja">
      <title id="shade-plan-title">3m角のテントを上から見た机と椅子の配置例</title>
      <desc id="shade-plan-desc">中央に幅180cm、奥行き45cmの机。長辺の両側に椅子が2脚ずつ。机の両端からテントの外周までは各60cmで、通路の有効幅とは異なる。</desc>
      <defs>
        <pattern id="shade-grid" width="50" height="50" x="30" y="44" patternUnits="userSpaceOnUse">
          <path fill="none" d="M50 0H0V50" stroke="#ccdbd8" strokeWidth="1.2" />
        </pattern>
        <g id="shade-chair">
          <rect x="-22" y="-22" width="44" height="44" rx="8" fill="#f9c966" stroke="#8f570f" strokeWidth="1.4" />
          <rect x="-22" y="-22" width="44" height="9" rx="4.5" fill="#b97620" />
          <path d="M-14 12H14" fill="none" stroke="#d79736" strokeWidth="1.5"/>
        </g>
      </defs>
      <rect x="30" y="44" width="300" height="300" fill="#fff" />
      <rect x="30" y="44" width="300" height="300" fill="url(#shade-grid)" stroke="#176354" strokeWidth="2"/>
      <g fill="#10463c">
        {[[30,44],[330,44],[30,344],[330,344]].map(([x,y]) => <circle key={x + "-" + y} cx={x} cy={y} r="6" />)}
      </g>
      <path d="M30 30V17M330 30V17M30 23H122M238 23H330" stroke="#156654" strokeWidth="1.4" />
      <use href="#shade-chair" transform="translate(135 125)" />
      <use href="#shade-chair" transform="translate(225 125)" />
      <use href="#shade-chair" transform="translate(135 263) rotate(180)" />
      <use href="#shade-chair" transform="translate(225 263) rotate(180)" />
      <rect x="90" y="171.5" width="180" height="45" rx="4" fill="#125949"/>
      <path d="M30 198H90M270 198H330M90 193V203M270 193V203" fill="none" stroke="#204a40" strokeWidth="1.5" />
      <g fontSize="14" fontWeight="700" textAnchor="middle" fill="#163f36">
        <text x="180" y="28" fontSize="17">3m × 3m</text>
        <text x="180" y="82">椅子 2脚</text>
        <text x="180" y="200" fill="#fff" fontSize="15">机 180 × 45cm</text>
        <text x="60" y="188">60cm</text>
        <text x="300" y="188">60cm</text>
        <text x="180" y="320">椅子 2脚</text>
        <text x="180" y="369" fontSize="13">1マス 50cm　／　上から見た図</text>
      </g>
    </svg>
    <figcaption>
      <span>3m角の配置例</span>
      <h3>机の両端に残るのは各60cm</h3>
      <p>幅180cmの長机を中央に置き、両側に2人ずつ座る例です。机の端からテントの端までは（300−180）÷2で、左右に60cmずつ残ります。</p>
      <p>この60cmは単なる寸法の差です。脚や固定具があり、人が椅子を引くので、そのまま通路として使えるとは限りません。椅子に人が座った状態で、出入りや車いすの通行に必要な空間を確保できるか確認しましょう。</p>
      <small>説明用の仮配置です。四隅の丸は支柱位置の目安です。固定具や張り綱、避難経路は省略しています。</small>
    </figcaption>
  </figure>;
}
