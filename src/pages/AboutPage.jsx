import { TOURS } from "../data/constants";
import TourCard from "../components/TourCard";

// 継承問題タイムラインデータ
const CRISIS_ITEMS = [
  { title: "需要の減少",       desc: "若年層の武道離れが加速。" },
  { title: "高齢化",           desc: "指導者の引退相次ぐ。" },
  { title: "後継者不足",       desc: "全国で道場閉鎖が進行。" },
  { title: "日本らしさの危機", desc: "精神文化の喪失。" },
];

export default function AboutPage() {
  const lectureTours = TOURS.filter((tour) => tour.type === "lecture");

  return (
    <div style={{ paddingTop: 80 }} className="p-pageIn">
      {/* 武士道と武道 */}
      <div className="l-section">
        <div className="c-sectionLabel">Philosophy</div>
        <div className="c-sectionTitle">武士道と武道</div>
        <p className="c-sectionDesc">「武士道」と「武道」は同じものではありません。</p>

        <div style={{ textAlign: "center", margin: "2.5rem 0" }}>
          <div style={{ fontFamily: "var(--f-serif)", fontSize: "3rem", fontWeight: 700, color: "var(--c-copper)" }}>
            武士道 ≠ 武道
          </div>
          <p style={{ fontSize: ".82rem", color: "#888", marginTop: ".4rem" }}>
            似ているようで異なる二つの概念。
          </p>
        </div>

        <div className="p-philGrid">
          <div className="p-philCard">
            <h3 className="p-philCard_title">
              武士道
              <small className="p-philCard_titleSub">Bushidō — The Way of the Warrior</small>
            </h3>
            <p className="p-philCard_desc">
              戦国〜江戸時代の武士の倫理観・道徳体系。「義」「勇」「仁」「礼」「誠」「名誉」「忠義」の七徳が核。愛国精神と自己犠牲が根底にあります。
            </p>
          </div>
          <div className="p-philCard">
            <h3 className="p-philCard_title">
              武道
              <small className="p-philCard_titleSub">Budō — The Martial Way</small>
            </h3>
            <p className="p-philCard_desc">
              武士道の精神に「自己確立」と「平和への道」を加えた現代の実践体系。心身の鍛錬で人格を磨き、礼法・精神修養を重視します。
            </p>
          </div>
        </div>
      </div>

      {/* 継承問題 */}
      <div className="l-section --warm" style={{ padding: "5rem 2.5rem" }}>
        <div className="l-wrap">
          <div className="c-sectionLabel">Succession Crisis</div>
          <div className="c-sectionTitle">武道の継承問題</div>

          <div className="p-timeline">
            {CRISIS_ITEMS.map((item, i) => (
              <div className="p-timeline_item" key={i}>
                <h4 className="p-timeline_title">{item.title}</h4>
                <p className="p-timeline_desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ソリューション */}
      <div className="l-section" style={{ textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
        <div className="c-sectionLabel">Solution</div>
        <div className="c-sectionTitle">武道の継承 = インバウンド対策</div>
        <p className="c-sectionDesc" style={{ margin: "0 auto" }}>
          外国人観光客への本格体験が道場の収益となり継承を支える。
        </p>
      </div>

      {/* 座学ツアー */}
      <div className="l-section --dark" style={{ padding: "5rem 2.5rem" }}>
        <div className="l-wrap">
          <div className="c-sectionLabel">Lecture Tours</div>
          <div className="c-sectionTitle" style={{ color: "#fff" }}>座学ツアー</div>
          <p className="c-sectionDesc" style={{ marginBottom: "2rem" }}>
            武士道と武道の哲学を専門家から学ぶプログラム。
          </p>

          <div className="c-tourGrid">
            {lectureTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} onClick={() => {}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
