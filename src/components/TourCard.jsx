import { BUDO_LIST } from "../data/constants";

// ツアー種別の日本語ラベルと色
const TYPE_CONFIG = {
  lecture:       { label: "座学", color: "#5a5a7a" },
  accommodation: { label: "宿泊", color: "#a07850" },
  experience:    { label: "体験", color: "#5a7247" },
};

export default function TourCard({ tour, onClick }) {
  const typeConfig = TYPE_CONFIG[tour.type] || TYPE_CONFIG.experience;
  const budoData = BUDO_LIST.find((b) => b.id === tour.budo);
  const budoImg = tour.budoImg || budoData?.img || `${import.meta.env.BASE_URL}images/booking/bookingImg_座学1.webp`;

  return (
    <div className="c-tourCard" onClick={onClick}>
      {/* カード画像エリア */}
      <div
        className="c-tourCard_image"
        style={{ background: `linear-gradient(135deg, ${tour.img}, ${tour.img}dd)` }}
      >
        <img className="c-tourCard_imageIcon" src={budoImg} alt={budoData?.jp || ""} />
        <div className="c-tourCard_imageOverlay" />

        {tour.tag && (
          <span className="c-tourCard_tag">{tour.tag}</span>
        )}

        <span className="c-tourCard_location">📍 {tour.location}</span>

        <span
          className="c-tourCard_type"
          style={{ background: typeConfig.color }}
        >
          {typeConfig.label}
        </span>
      </div>

      {/* カード本文 */}
      <div className="c-tourCard_body">
        <div className="c-tourCard_title">{tour.title}</div>
        <div className="c-tourCard_titleEn">{tour.titleEn}</div>
        <p className="c-tourCard_desc">{tour.desc}</p>

        <div className="c-tourCard_footer">
          <div className="c-tourCard_price">
            ¥{tour.price.toLocaleString()}
            <small className="c-tourCard_priceUnit"> / 人</small>
          </div>
          <div className="c-tourCard_duration">⏱ {tour.duration}</div>
        </div>
      </div>
    </div>
  );
}
