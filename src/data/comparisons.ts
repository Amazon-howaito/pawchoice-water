import { productBySlug } from "@/data/products";
import type { WaterFountainProduct } from "@/types/product";

export type ProductComparison = {
  slug: string;
  productSlugs: readonly [string, string];
  title: string;
  description: string;
  conclusion: string;
  differences: { heading: string; paragraphs: string[] }[];
  suitability: { productSlug: string; heading: string; points: string[] }[];
  unverifiedNote: string;
};

export const comparisons: ProductComparison[] = [
  {
    slug: "elecom-pet-wd02wh-vs-wd03wh",
    productSlugs: ["elecom-pet-wd02wh", "elecom-pet-wd03wh"],
    title: "PET-WD02WHとPET-WD03WHの違い｜エレコム サイレントアクア2機種を仕様で比較",
    description: "エレコムの循環式ペット給水器 PET-WD02WH と PET-WD03WH を、電源方式、容量、サイズ、フィルター、停電時の挙動など確認済み仕様で1対1比較します。",
    conclusion: "PET-WD02WHとPET-WD03WHで迷ったら、常時給電・コンパクトな設置・水位低下の赤色ランプを重視するならPET-WD02WH、コンセントから離れた場所への設置や2.5Lの容量を重視するならWD03WHが候補になります。WD03WHは充電式で、満充電・タイミングモード使用時に最大約3か月運転できるとメーカーが案内していますが、実際の使用時間は運転モードや使用状況によって変わります。ただしPET-WD03WHは静音仕様・水位通知機能・洗浄可能部品が未確認のため、その点も踏まえて検討してください。",
    differences: [
      { heading: "電源方式と運転の違い", paragraphs: ["PET-WD02WHは給電ベースへUSB Type-Cで常時給電する方式で、水タンクを給電ベースに置いて給電します。タンク内のポンプはワイヤレスですが、本体は常時給電のため完全コードレスではありません。PET-WD03WHは充電式リチウムイオン電池（3.6V/5200mAh）を内蔵し、バッテリーで運転できる完全コードレスです。", "PET-WD02WHは水タンクと給電ベースが分かれる完全セパレート設計のため、補水のときに水タンクだけを持ち運べます。PET-WD03WHは給電ベースがなく、置き場所をコンセントの位置に縛られません。"] },
      { heading: "容量と設置サイズ", paragraphs: ["容量はPET-WD02WHが2L、PET-WD03WHが2.5Lです。本体サイズはPET-WD02WHが約177×177×144mm（給電ベース含む）、PET-WD03WHが約260×130×192mmで、PET-WD03WHは容量が大きい分、横幅が大きくなります。重量はPET-WD02WHが約690g、PET-WD03WHが約760gです。"] },
      { heading: "フィルターの型番", paragraphs: ["適合フィルターの型番は、PET-WD02WHがPET-WD02FT4、PET-WD03WHがPET-WD03FT5と異なります。交換品を買うときは、本体型番に合う型番を確認してください。フィルター交換目安は、両機種とも公式情報で確認できていません。"] },
      { heading: "停電・電池切れ時の挙動", paragraphs: ["PET-WD02WHは停電すると循環が止まりますが、トレイに溜まった水を利用できることを公式情報で確認しています（量は公式未記載です）。PET-WD03WHは満充電・タイミングモードで約3か月というメーカー条件値を確認しています。条件値は実使用時間を保証するものではなく、充電状態や運転モードによって変わります。"] },
      { heading: "静音仕様と水位通知の確認状況", paragraphs: ["PET-WD02WHは静音仕様として9dB以下（近距離で測定したメーカー公称値）と、水位低下を知らせる赤色ランプを確認しています。PET-WD03WHは静音仕様と水位通知機能が未確認です。半透明タンクで水位を目視できることは確認していますが、ランプや通知で知らせる機能があるかは確認できていません。WD02WHは近距離で9dB以下というメーカー公称値を確認しています。WD03WHは静音仕様の数値を確認できていないため、両機種の動作音を数値で比較・順位付けしていません。"] },
    ],
    suitability: [
      { productSlug: "elecom-pet-wd02wh", heading: "PET-WD02WHが候補になるケース", points: ["常時給電で充電切れを気にせず使いたい", "設置スペースを小さく収めたい", "補水や清掃のときに、水タンクだけを持ち運びたい", "水位低下を赤色ランプで知らせてほしい"] },
      { productSlug: "elecom-pet-wd03wh", heading: "PET-WD03WHが候補になるケース", points: ["コンセントから離れた場所に置きたい", "2.5Lの容量がほしい", "停電時も充電状態の範囲で運転を続けたい点を重視したい", "メーカー標準価格9,471円（税込）とPET-WD02WHの5,599円（税込）の価格差を許容できる"] },
    ],
    unverifiedNote: "フィルター交換目安と食洗機対応は、両機種とも公式情報で確認できていません。PET-WD03WHは静音仕様・水位通知機能・洗浄可能部品も未確認です。このページの比較と結論には使っていません。",
  },
  {
    slug: "elecom-pet-wd01wh-vs-wd02wh",
    productSlugs: ["elecom-pet-wd01wh", "elecom-pet-wd02wh"],
    title: "PET-WD01WHとPET-WD02WHの違い｜エレコム サイレントアクア2機種を仕様で比較",
    description: "エレコムの循環式ペット給水器 PET-WD01WH と PET-WD02WH を、ポンプ方式、給電、サイズ、フィルター、静音仕様など確認済み仕様で1対1比較します。",
    conclusion: "PET-WD01WHとPET-WD02WHで迷ったら、ワイヤレスポンプと給電ベースによる補水・清掃の扱いやすさと、設置のコンパクトさを重視するならPET-WD02WH、停電時にトレイへ残る水量が約100mLと公式に明示されている点を重視するならPET-WD01WHが候補になります。",
    differences: [
      { heading: "ポンプと給電の方式", paragraphs: ["PET-WD01WHは有線ポンプで、専用ACアダプターと専用給電ケーブルで給電します。PET-WD02WHはタンク内のポンプがワイヤレスで、水タンクを給電ベースに置いて給電する方式です（給電ベースへの接続はUSB Type-C）。どちらも本体は常時給電で、完全コードレスではありません。", "PET-WD02WHは水タンクと給電ベースが分かれる完全セパレート設計のため、補水のときに水タンクだけを持ち運べます。"] },
      { heading: "設置サイズ", paragraphs: ["本体サイズはPET-WD01WHが約204×191×154mm、PET-WD02WHが約177×177×144mm（給電ベース含む）で、設置面積はPET-WD02WHの方が小さく収まります。重量はPET-WD01WHが約0.6kg（本体のみ）、PET-WD02WHが約690gと、対象範囲の表記が異なるため、重さの単純比較はしません。"] },
      { heading: "静音仕様の公称値", paragraphs: ["メーカー公称値は、PET-WD01WHが16.6dB以下（本体から30cmで測定）、PET-WD02WHが9dB以下（近距離で測定）です。測定条件の表記が異なるため、この数値だけでどちらの動作音が静かかは断定しません。"] },
      { heading: "フィルターと水位の知らせ", paragraphs: ["適合フィルターの型番は、PET-WD01WHがPET-WD04FT、PET-WD02WHがPET-WD02FT4と異なります。交換品を買うときは、本体型番に合う型番を確認してください。水位が限界水量を下回ったときに赤色ランプで知らせる仕様は、両機種とも公式情報で確認しています。"] },
    ],
    suitability: [
      { productSlug: "elecom-pet-wd01wh", heading: "PET-WD01WHが候補になるケース", points: ["停電時にトレイへ残る水量（約100mL）が公式に明示されている点を重視したい", "専用ACアダプターと有線ポンプの構成で使いたい", "適合フィルター PET-WD04FT の買い置きがある"] },
      { productSlug: "elecom-pet-wd02wh", heading: "PET-WD02WHが候補になるケース", points: ["補水や清掃のときに、水タンクだけを持ち運びたい", "設置スペースを小さく収めたい", "タンク内にポンプのケーブルがない構造がよい"] },
    ],
    unverifiedNote: "フィルター交換目安と食洗機対応は、両機種とも公式情報で確認できていません。このページの比較と結論には使っていません。",
  },
];

export const comparisonBySlug = (slug: string) => comparisons.find((comparison) => comparison.slug === slug);
export const comparisonsForProduct = (productSlug: string) => comparisons.filter((comparison) => comparison.productSlugs.includes(productSlug));
export const comparisonProducts = (comparison: ProductComparison): [WaterFountainProduct, WaterFountainProduct] => {
  const [first, second] = comparison.productSlugs.map(productBySlug);
  if (!first || !second) throw new Error(`Comparison ${comparison.slug} references a missing product`);
  return [first, second];
};
