export const cases = [
  { id: "261729", model: "T-L1S5", name: "標準 6段", width: 264, depth: 327, height: 327, mass: 7.5, note: "固定仕切りで2列。浅型5段と深型1段。" },
  { id: "219995", model: "DT-L1S5", name: "ワイド 6段", width: 384, depth: 327, height: 327, mass: 10.9, note: "固定仕切りで3列。標準と同じ高さで1列増やせます。" },
  { id: "261728", model: "T-L1S3", name: "標準 4段", width: 264, depth: 327, height: 243, mass: 5.7, note: "浅型3段と深型1段。6段より84 mm低く、上棚のある作業台で比較したい型です。" },
  { id: "261730", model: "T-L1S8", name: "標準 9段", width: 264, depth: 327, height: 453, mass: 10.8, note: "浅型8段と深型1段。幅264 mmのまま、6段より浅い引き出しを3段増やせます。" },
  { id: "219996", model: "DT-L1S8", name: "ワイド 9段", width: 384, depth: 327, height: 453, mass: 15.1, note: "各段3列。浅型8段を工程や部品の種類ごとに使い分け、深型1段に厚みのある物を分けられます。" },
  { id: "228756", model: "PT-36CN", name: "3段・ボックス付き", width: 233, depth: 410, height: 222, mass: 7.33, note: "小32個、中16個、大8個の計56個。引き出しごとに箱のサイズが変わります。" },
  { id: "228758", model: "PT-36EN", name: "5段・ボックス付き", width: 233, depth: 410, height: 348, mass: 11.3, note: "小32個、中32個、大16個の計80個。3段と同じ幅で中・大の箱が増えます。" },
  { id: "228760", model: "PT-43EN", name: "5段・ボックス付き", width: 333, depth: 410, height: 348, mass: 14.1, note: "小48個、中48個、大24個の計120個。PT-36ENより幅が100 mm広い型です。" },
  { id: "228757", model: "PT-36CNS", name: "3段・ボックスなし", width: 233, depth: 410, height: 222, mass: 5.47, note: "高さ222 mm。PT-36CNと同じ外寸で、付属の小箱が不要な場合に。" },
  { id: "228759", model: "PT-36ENS", name: "5段・ボックスなし", width: 233, depth: 410, height: 348, mass: 8.34, note: "幅は3段と同じ233 mm。手持ちのトレーを使うなら、引き出しの内寸を確認しましょう。" },
  { id: "228761", model: "PT-43ENS", name: "5段・ボックスなし", width: 333, depth: 410, height: 348, mass: 9.66, note: "PT-43ENと同じ外寸。プラボックスの有無を見分けるには末尾のSまで確認を。" },
];

export type DeskCase = typeof cases[number];
