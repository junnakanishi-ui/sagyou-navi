function Plan({ split }: { split: boolean }) {
  const zones = split ? [0, 146] : [0];
  return <figure>
    <figcaption>{split ? "B　左右の作業台に分ける案" : "A　片側から送る案"}</figcaption>
    <svg viewBox="0 0 360 228" role="img" aria-label={split ? "棚の左右に工場扇を1台ずつ置き、両側の作業位置で風を確認する" : "棚の左側に工場扇が1台。右側に風が届くかは未確認"}>
      <rect x="10" y="9" width="340" height="183" rx="9" fill="#fff" stroke="#b3cdd2"/>
      <rect x="161" y="9" width="38" height="176" rx="3" fill="#536776" />
      {[44,79,114,149].map(y => <path key={y} d={"M162 " + y + "h36"} stroke="#8199a5" strokeWidth="2" />)}
      <text x="180" y="102" fontSize="16" textAnchor="middle" fontWeight="bold" fill="white">棚</text>
      {zones.map(dx => <g key={dx} transform={"translate("+ dx +" 0)"}>
        <path d="M92 149L60 56H154L121 149Z" fill="#d8f1f4" />
        {[83,107,131].map(x => <g key={x}>
          <path d={"M107 135L"+x+" 69"} stroke="#087693" strokeWidth="2.5"/>
          <path d={"M"+(x-5)+" 73l5 -10 5 10Z"} fill="#087693"/>
        </g>)}
        <circle cx="107" cy="154" r="17" fill="#0f5365"/>
        {[0,120,240].map(angle => <path key={angle} transform={"rotate("+angle+" 107 154)"} fill="#fff" d="M107 154Q90 140 107 141Q117 141 107 154"/>)}
        <circle cx="107" cy="154" r="3" fill="#9adfe4" />
      </g>)}
      {[0,146].map(dx => <g key={dx} transform={"translate("+dx+" 0)"}>
        <rect x="54" y="20" width="106" height="35" rx="4" fill="#ffe3a2"/>
        <text x="107" y="43" fill="#393023" fontSize="15" fontWeight="bold" textAnchor="middle">作業台{dx ? "②" : "①"}</text>
      </g>)}
      {!split && <g fontWeight="bold" textAnchor="middle" fill="#8a4508">
        <text x="263" y="102" fontSize="15">棚の裏まで</text>
        <text x="263" y="124" fontSize="15">届く？</text>
      </g>}
      <text x="180" y="216" fill="#284959" fontSize="14" textAnchor="middle">通路を空ける</text>
    </svg>
  </figure>;
}

export function FanLayout() {
  return <div className="fan-plan">
    <Plan split={false} /><Plan split />
  </div>;
}
