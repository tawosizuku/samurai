import { useState } from "react";
import { TOURS } from "../data/constants";
import TourCard from "../components/TourCard";

// フィルター選択肢
const FILTER_OPTIONS = [
  { key: "all",           label: "すべて" },
  { key: "experience",    label: "体験" },
  { key: "lecture",       label: "座学" },
  { key: "accommodation", label: "宿泊" },
];

export default function ExperiencesPage({ setBooking }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTours =
    activeFilter === "all"
      ? TOURS
      : TOURS.filter((tour) => tour.type === activeFilter);

  return (
    <div style={{ paddingTop: 80 }} className="p-pageIn">
      <div className="l-section">
        <div className="c-sectionLabel">Experiences</div>
        <div className="c-sectionTitle">体験を選んで予約</div>
        <p className="c-sectionDesc" style={{ marginBottom: "2rem" }}>
          カードをクリックするとカレンダーで予約できます。
        </p>

        {/* フィルター */}
        <div className="c-filter">
          {FILTER_OPTIONS.map(({ key, label }) => (
            <button
              key={key}
              className={`c-filter_btn${activeFilter === key ? " --active" : ""}`}
              onClick={() => setActiveFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ツアー一覧 */}
        <div className="c-tourGrid">
          {filteredTours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onClick={() => setBooking(tour)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
