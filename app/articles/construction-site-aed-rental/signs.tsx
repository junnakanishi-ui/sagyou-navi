import Image from "next/image";
import { SafetyGuideLink } from "@/components/article/safety-guide-link";
import { aedGuide } from "@/lib/aed";

const signs = {
  gate: [
    ["6300025701", "AED55-01", "幅560×高さ1,610mm", "イラスト入りの設置案内", "1台"],
    ["6300025702", "AED55-02", "幅560×高さ1,610mm", "「緊急時にはご利用下さい」と案内", "1台"],
    ["6300025709", "AED275-01", "幅280×高さ1,610mm", "「AED設置現場」と縦書きで表示", "1台"],
    ["6300025710", "AED275-02", "幅280×高さ1,610mm", "赤地で緊急時の利用を案内", "1台"],
  ],
  wall: [
    ["1146540104", "JHD-04P", "幅225×高さ300mm", "縦型のJIS安全標識。厚さ1mmのPET板", "1枚"],
    ["1146440104", "JWD-04P", "幅400×高さ200mm", "横型のJIS安全標識。厚さ1mmのPET板", "1枚"],
    ["1146120351", "GEM-51", "幅300×高さ600mm", "四隅に穴のある掲示用ボード。固定具は別売", "1枚"],
    ["6300005440", "GEM-M51", "幅300×高さ600mm", "マグネット式。磁石が付く面に掲示", "1枚"],
  ],
  event: [
    ["6300025714", "AEDN-01", "幅450×高さ1,800mm", "「AED設置現場」ののぼり", "1台"],
    ["6300028978", "GEM-51N", "幅450×高さ1,800mm", "AEDの設置場所を示すのぼり", "1枚"],
    ["6300008409", "JHD-04Y", "幅280×高さ536mm", "充電式LEDサイン。壁掛け・コーン用部品付き", "1台"],
    ["6300034865", "3Wayピクトサイン", "幅154×高さ154mm", "赤いアクリル製。側面・天井面・置き型に対応", "1個"],
  ],
};

export function SignCards({ group }: { group: keyof typeof signs }) {
  return <ul className="aed-signs" data-aed-links="">
    {signs[group].map(([code, name, size, detail, unit]) => {
      const url = "https://www.gc-select.com/products/" + code;
      return <li key={code}>
        <SafetyGuideLink article={aedGuide.slug} destination={url} placement={"photo-" + code}>
          <Image src={"/images/articles/" + aedGuide.slug + "/" + code + ".jpg"} width={480} height={480}
            alt={"AEDの案内表示 " + name} sizes="(max-width:859px) 42vw, 245px" />
          <strong>{name}</strong>
        </SafetyGuideLink>
        <small>{code} ／ {unit}</small>
        <b>{size}</b><p>{detail}</p>
        <SafetyGuideLink article={aedGuide.slug} destination={url} placement={"price-" + code} className="aed-price">
          通販で価格を見る ↗
        </SafetyGuideLink>
      </li>;
    })}
  </ul>;
}
