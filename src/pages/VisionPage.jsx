import { TOURS } from "../data/constants";
import TourCard from "../components/TourCard";

// ビジョン特徴データ
const VISION_FEATURES = [
  { icon: "🏘️", title: "空き家リノベーション", desc: "地方の空き家を体験拠点に再生。" },
  { icon: "🥋", title: "複数武道体験",         desc: "滞在中に複数の武道を体験。" },
  { icon: "🤝", title: "宿泊交流",             desc: "地域住民との交流プログラム。" },
];

// ロードマップデータ
const ROADMAP_ITEMS = [
  { title: "Phase 1 — OTA企業スタート",  desc: "予約プラットフォーム構築・道場連携開始。" },
  { title: "Phase 2 — 事業拡大",         desc: "対応武道・地域拡大。オプション充実。" },
  { title: "Phase 3 — 武道村構想始動",   desc: "空き家リノベ着手。宿泊プログラム展開。" },
  { title: "Phase 4 — 武道村完成",       desc: "複数武道一括体験エコシステム構築。" },
];

export default function VisionPage() {
  const accommodationTours = TOURS.filter((tour) => tour.type === "accommodation");

  return (
    <div style={{ paddingTop: 80 }} className="p-pageIn">
      {/* ビジョンヒーロー */}
      <div className="l-section --dark" style={{ padding: "6rem 2.5rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--f-mincho)",
          fontSize: "clamp(4rem, 12vw, 9rem)",
          color: "rgba(255, 255, 255, 0.025)",
          whiteSpace: "nowrap",
        }}>
          武道村
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: 700, margin: "0 auto" }}>
          <div className="c-sectionLabel">Future Vision</div>
          <div className="c-sectionTitle" style={{ color: "#fff", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            武道村 — Budō Village
          </div>
          <p className="c-sectionDesc" style={{ margin: "0 auto 2rem", textAlign: "center" }}>
            空き家を活用した宿泊型武道体験コミュニティ。
          </p>

          <div className="p-visFeats">
            {VISION_FEATURES.map((feat, i) => (
              <div className="p-visFeat" key={i}>
                <div className="p-visFeat_icon">{feat.icon}</div>
                <div className="p-visFeat_title">{feat.title}</div>
                <p className="p-visFeat_desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ロードマップ */}
      <div className="l-section">
        <div className="c-sectionLabel">Roadmap</div>
        <div className="c-sectionTitle">ロードマップ</div>

        <div className="p-timeline">
          {ROADMAP_ITEMS.map((item, i) => (
            <div className="p-timeline_item" key={i}>
              <h4 className="p-timeline_title">{item.title}</h4>
              <p className="p-timeline_desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 武道村プレビュー体験 */}
      <div className="l-section --warm" style={{ padding: "5rem 2.5rem" }}>
        <div className="l-wrap">
          <div className="c-sectionLabel">Now Available</div>
          <div className="c-sectionTitle">武道村プレビュー体験</div>

          <div className="c-tourGrid">
            {accommodationTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} onClick={() => {}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
