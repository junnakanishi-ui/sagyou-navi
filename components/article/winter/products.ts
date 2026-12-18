export type Pole = { id: string; model: string; name: string; unit: string; detail: string; note: string };
export type Tool = { id: string; model: string; name: string; width: number; blade: number; length: number; weight: number; note: string };

export const poles: Pole[] = [
  { id: "1113700105", model: "APZ-200", name: "アルミ製ポール", unit: "1本", detail: "全長 2 m", note: "単品で2 mを探す方に。赤・緑・青・黄から色を選べます。" },
  { id: "1113700104", model: "APZ-300", name: "アルミ製ポール", unit: "1本", detail: "全長 3 m", note: "直径38 mm。幅300 mmの反射シートが3段に分かれています。" },
  { id: "1113700106", model: "APZ-400", name: "アルミ製ポール", unit: "1本", detail: "全長 4 m", note: "反射シートは4段。搬入経路とオフシーズンの保管場所も確認を。" },
  { id: "6300036541", model: "40-1YK", name: "PPスノーポール", unit: "10本", detail: "全長 3 m", note: "黄3枚と黒2枚の組み合わせ。剣先なしのセットです。" },
  { id: "6300036534", model: "N40-3", name: "PPスノーポール", unit: "10本", detail: "剣先付き", note: "反射タイプのN40-3型。既存品を補充する際は末尾の数字も照合します。" },
  { id: "6300036532", model: "N40-1", name: "PPスノーポール", unit: "10本", detail: "剣先付き", note: "長さ3 m、反射シート3枚。複数の区画で同じ仕様をそろえるときに。" },
  { id: "6300036533", model: "N40-2", name: "PPスノーポール", unit: "5本", detail: "剣先付き", note: "同じN40シリーズでもこちらは5本単位。見積り時は本数に注意。" },
  { id: "6300036544", model: "40-1YR", name: "PPスノーポール", unit: "10本", detail: "剣先なし", note: "長さ3 m。赤3枚と黄2枚の反射シートで、黄黒の型と区別できます。" },
  { id: "6300036576", model: "P40-1", name: "ピカヘッド", unit: "5本", detail: "片面反射", note: "シート3枚、剣先なし。頭部をどちらに向けるか確認します。" },
  { id: "6300036579", model: "P40-1", name: "ピカヘッド", unit: "5本", detail: "両面反射", note: "片面と同じ型名でシート3枚。両面の品番は6300036579です。" },
  { id: "6300036581", model: "P40-3", name: "ピカヘッド", unit: "5本", detail: "両面反射", note: "シート2枚、剣先なし。P40-1型とシートの枚数が異なります。" },
  { id: "6300036580", model: "P40-2", name: "ピカヘッド", unit: "5本", detail: "両面反射", note: "シート4枚、剣先なし。型名の「2」はシートの枚数を示しません。" },
  { id: "6300036584", model: "40-1SH", name: "サイン・スノーポール", unit: "5本", detail: "片面表示", note: "黄色の表示部はノーマーク。シート3枚、剣先なしです。" },
  { id: "6300036563", model: "40-3V", name: "V型スノーポール", unit: "5本", detail: "V型", note: "シート2枚、剣先なし。形状を写真で確認できます。" },
  { id: "6300075509", model: "40型用", name: "土中埋め込み用アンカー", unit: "10個", detail: "固定用部品", note: "土中に設置するための部品。ポールの適合型式を照合してください。" },
  { id: "6300036583", model: "40型用", name: "アンカーキャップ", unit: "10個", detail: "キャップ", note: "アンカー用のキャップです。既設アンカーの規格を先に確認します。" },
];

export const tools: Tool[] = [
  { id: "187084", model: "D-485", name: "JEJ ダンプ小", width: 485, blade: 555, length: 1120, weight: 3, note: "ポリエチレンの皿にステンレスの先金。掲載したダンプの中で最軽量です。" },
  { id: "187346", model: "N120", name: "アイリス ポリカブレード", width: 480, blade: 605, length: 1140, weight: 3.7, note: "赤い樹脂皿にポリカーボネートの先端。N130より全長が17 cm短い型です。" },
  { id: "186516", model: "122733", name: "金象 PCスノーカート S", width: 480, blade: 610, length: 1200, weight: 3.1, note: "深さ160 mm。N120と同じ刃先幅で、重さは600 g軽くなります。" },
  { id: "187085", model: "D-590", name: "JEJ ダンプ大", width: 590, blade: 720, length: 1130, weight: 4.9, note: "ダンプ小と全長は1 cm差。刃先幅と皿の長さは大きく変わります。" },
  { id: "187347", model: "N130", name: "アイリス ポリカブレード", width: 580, blade: 725, length: 1310, weight: 4.5, note: "先端はポリカーボネート。全長が長いので収納場所の奥行きも確認を。" },
  { id: "187593", model: "YSD-S", name: "吉鉄 スノーダンプ 小", width: 540, blade: 540, length: 1160, weight: 6, note: "先端を二重に補強したスチール製。刃先幅と刃先長が同じ寸法です。" },
  { id: "187592", model: "YSD-M", name: "吉鉄 スノーダンプ 中", width: 540, blade: 645, length: 1240, weight: 7, note: "小と同じ幅のまま、刃先長が105 mm長くなります。皿も柄も鉄製です。" },
  { id: "187591", model: "YSD-L", name: "吉鉄 スノーダンプ 大", width: 540, blade: 720, length: 1265, weight: 7.5, note: "小より刃先長が180 mm長く、本体だけで1.5 kg重くなります。" },
  { id: "186475", model: "029581", name: "アルミ角スコ 中", width: 245, blade: 300, length: 800, weight: 1, note: "全長80 cmの短いタイプ。車の荷室や玄関収納の内寸と比べられます。" },
  { id: "186441", model: "007879", name: "アルミ雪スコ 角型", width: 250, blade: 300, length: 980, weight: 1.2, note: "角スコ中より全長は18 cm長く、刃先幅の差はわずか5 mmです。" },
  { id: "186442", model: "007886", name: "アルミ雪スコ 炭スコ型", width: 290, blade: 400, length: 1080, weight: 1.4, note: "角型より刃先が幅広で、奥行きもあります。湿った雪は少量ずつ。" },
  { id: "186464", model: "029147", name: "ダブル・プースコ", width: 350, blade: 215, length: 1080, weight: 0.8, note: "樹脂皿にステンレスの先端。雪押しとすくい作業を1本で兼ねます。" },
];
