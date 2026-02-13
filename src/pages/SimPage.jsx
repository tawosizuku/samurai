import { SIM_PLANS } from "../data/constants";

export default function SimPage() {
  return (
    <div style={{ paddingTop: 80 }} className="p-pageIn">
      <div className="l-section">
        <div className="c-sectionLabel">Connectivity</div>
        <div className="c-sectionTitle">eSIMサービス</div>
        <p className="c-sectionDesc" style={{ marginBottom: "2.5rem" }}>
          体験予約時にオプション追加できます。
        </p>

        <div className="p-simGrid">
          {SIM_PLANS.map((plan, index) => (
            <div
              className={`p-simCard${index === 1 ? " --popular" : ""}`}
              key={plan.name}
            >
              <div className="p-simCard_name">{plan.name}</div>
              <div className="p-simCard_price">
                ¥{plan.price.toLocaleString()}
                <small className="p-simCard_priceSub"> / {plan.days}日間</small>
              </div>
              <div className="p-simCard_data">{plan.data}</div>

              <ul className="p-simCard_features">
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <button className="c-btn --primary" style={{ width: "100%", fontSize: ".7rem" }}>
                選択する
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
