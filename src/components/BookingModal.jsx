import { useState, useEffect } from "react";
import { SIM_PLANS } from "../data/constants";
import { getAvailability, createBooking, formatDate } from "../utils/availability";
import Calendar from "./Calendar";

// ステップ表示のクラス名を返す
function getStepClasses(stepIndex, currentStep) {
  if (stepIndex === currentStep) return { num: "--current", label: "--current", line: "--current" };
  if (stepIndex < currentStep) return { num: "--done", label: "--done", line: "--done" };
  return { num: "", label: "", line: "" };
}

export default function BookingModal({ tour, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [guestCount, setGuests] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [selectedSim, setSelectedSim] = useState("none");
  const [availability, setAvailability] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // 選択日が変わったら空き状況を取得
  useEffect(() => {
    if (!selectedDate) return;
    let cancelled = false;
    getAvailability(tour.id, selectedDate.getFullYear(), selectedDate.getMonth())
      .then((data) => { if (!cancelled) setAvailability(data); })
      .catch(() => { if (!cancelled) setAvailability({}); });
    return () => { cancelled = true; };
  }, [tour.id, selectedDate]);

  const stepLabels = ["日時選択", "お客様情報", "確認・決済"];

  // 料金計算
  const simPrice = selectedSim === "none" ? 0 : SIM_PLANS.find((s) => s.name === selectedSim)?.price || 0;
  const totalPrice = tour.price * guestCount + simPrice * guestCount;
  const dateString = formatDate(selectedDate);

  // バリデーション
  const canProceed = () => {
    if (currentStep === 0) return selectedDate && selectedTime;
    if (currentStep === 1) return form.name && form.email;
    return true;
  };

  // フォーム更新ヘルパー
  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // ─── 完了画面（ステップ3）───
  if (currentStep === 3) {
    return (
      <div className="c-modal" onClick={onClose}>
        <div className="c-modal_content --narrow" onClick={(e) => e.stopPropagation()}>
          <button className="c-modal_close" onClick={onClose}>×</button>

          <div className="c-complete">
            <div className="c-complete_icon">✓</div>
            <h2 className="c-complete_title">ご予約が完了しました</h2>
            <p className="c-complete_email">確認メールを {form.email} にお送りしました。</p>
            <div className="c-complete_id">SS-{Date.now().toString(36).toUpperCase()}</div>

            <div className="c-summary">
              {[
                ["体験", tour.title],
                ["日時", `${dateString} ${selectedTime}`],
                ["場所", tour.location],
                ["人数", `${guestCount}名`],
                ["お名前", form.name],
              ].map(([label, value]) => (
                <div key={label} className="c-summary_row">
                  <span className="c-summary_label">{label}</span>
                  <span className="c-summary_value">{value}</span>
                </div>
              ))}

              {selectedSim !== "none" && (
                <div className="c-summary_row">
                  <span className="c-summary_label">eSIM</span>
                  <span className="c-summary_value">{selectedSim} x{guestCount}</span>
                </div>
              )}

              <div className="c-priceBox_total">
                <span>合計</span>
                <span className="c-priceBox_totalAmount">¥{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button className="c-btn --primary" onClick={onClose} style={{ marginTop: "1.5rem" }}>
              閉じる
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── メインモーダル ───
  return (
    <div className="c-modal" onClick={onClose}>
      <div className="c-modal_content" onClick={(e) => e.stopPropagation()}>
        <button className="c-modal_close" onClick={onClose}>×</button>

        {/* ヘッダー */}
        <div className="c-modal_header">
          <h2 className="c-modal_headerTitle">{tour.title}</h2>
          <div className="c-modal_headerMeta">
            <span>📍 {tour.location}</span>
            <span>⏱ {tour.duration}</span>
            <span className="c-modal_headerPrice">¥{tour.price.toLocaleString()} / 人</span>
          </div>
        </div>

        {/* ステップインジケーター */}
        <div className="c-modal_steps">
          {stepLabels.map((label, index) => {
            const classes = getStepClasses(index, currentStep);
            return (
              <div key={index} className="c-modal_step">
                <div className={`c-modal_stepNum ${classes.num}`}>
                  {index < currentStep ? "✓" : index + 1}
                </div>
                <span className={`c-modal_stepLabel ${classes.label}`}>{label}</span>
                <div className={`c-modal_stepLine ${classes.line}`} />
              </div>
            );
          })}
        </div>

        {/* ステップ本文 */}
        <div className="c-modal_body">

          {/* ステップ0: 日時選択 */}
          {currentStep === 0 && (
            <div className="p-fadeUp">
              <Calendar
                tourId={tour.id}
                selectedDate={selectedDate}
                onSelect={(date) => { setSelectedDate(date); setSelectedTime(""); }}
              />

              {selectedDate && (
                <div className="c-timeSlots">
                  <h4 className="c-timeSlots_label">
                    時間を選択 — {dateString}
                    {availability[selectedDate.getDate()]?.status === "limited" && (
                      <span className="c-timeSlots_warning">⚠ 残りわずか</span>
                    )}
                  </h4>
                  <div className="c-timeSlots_list">
                    {tour.timeSlots.map((time) => (
                      <button
                        key={time}
                        className={`c-timeSlot${selectedTime === time ? " --selected" : ""}`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ステップ1: お客様情報 */}
          {currentStep === 1 && (
            <div className="p-fadeUp">
              {/* 人数選択 */}
              <div className="c-formField">
                <label className="c-formLabel">人数 / Number of Guests</label>
                <div className="c-guestSelector">
                  <button className="c-guestSelector_btn" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guestCount <= 1}>−</button>
                  <div className="c-guestSelector_display">{guestCount}</div>
                  <button className="c-guestSelector_btn" onClick={() => setGuests((g) => Math.min(tour.capacity, g + 1))} disabled={guestCount >= tour.capacity}>+</button>
                  <span className="c-guestSelector_max">最大{tour.capacity}名</span>
                </div>
              </div>

              {/* 名前・メール */}
              <div className="c-formRow">
                <div className="c-formField">
                  <label className="c-formLabel">お名前 / Full Name *</label>
                  <input className="c-formInput" placeholder="Taro Yamada" value={form.name} onChange={(e) => updateForm("name", e.target.value)} />
                </div>
                <div className="c-formField">
                  <label className="c-formLabel">メールアドレス / Email *</label>
                  <input className="c-formInput" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => updateForm("email", e.target.value)} />
                </div>
              </div>

              {/* 電話番号 */}
              <div className="c-formField">
                <label className="c-formLabel">電話番号 / Phone (任意)</label>
                <input className="c-formInput" placeholder="+81 90-1234-5678" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} />
              </div>

              {/* eSIMプラン */}
              <div className="c-formField">
                <label className="c-formLabel">eSIMプラン（オプション）</label>
                <div className="c-simGrid">
                  <div className={`c-simOption${selectedSim === "none" ? " --selected" : ""}`} onClick={() => setSelectedSim("none")}>
                    <div className="c-simOption_name">なし</div>
                    <div className="c-simOption_detail">eSIM不要</div>
                  </div>
                  {SIM_PLANS.map((plan) => (
                    <div key={plan.name} className={`c-simOption${selectedSim === plan.name ? " --selected" : ""}`} onClick={() => setSelectedSim(plan.name)}>
                      <div className="c-simOption_name">{plan.name}</div>
                      <div className="c-simOption_detail">{plan.days}日間 / {plan.data}</div>
                      <div className="c-simOption_price">¥{plan.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 備考 */}
              <div className="c-formField">
                <label className="c-formLabel">備考 / Notes</label>
                <textarea className="c-formTextarea" placeholder="アレルギー、質問など" value={form.note} onChange={(e) => updateForm("note", e.target.value)} />
              </div>
            </div>
          )}

          {/* ステップ2: 確認 */}
          {currentStep === 2 && (
            <div className="p-fadeUp">
              <p style={{ marginBottom: "1rem", fontSize: ".8rem", color: "#888" }}>
                以下の内容でよろしければ「予約を確定する」を押してください。
              </p>

              <div className="c-summary" style={{ marginBottom: "1.5rem" }}>
                {[
                  ["体験", tour.title],
                  ["日時", `${dateString}  ${selectedTime}`],
                  ["場所", tour.location],
                  ["人数", `${guestCount}名`],
                  ["お名前", form.name],
                  ["メール", form.email],
                ].map(([label, value]) => (
                  <div key={label} className="c-summary_row">
                    <span className="c-summary_label">{label}</span>
                    <span className="c-summary_value">{value}</span>
                  </div>
                ))}
                {form.phone && (
                  <div className="c-summary_row">
                    <span className="c-summary_label">電話</span>
                    <span className="c-summary_value">{form.phone}</span>
                  </div>
                )}
                {selectedSim !== "none" && (
                  <div className="c-summary_row">
                    <span className="c-summary_label">eSIM</span>
                    <span className="c-summary_value">{selectedSim} x{guestCount}名</span>
                  </div>
                )}
                {form.note && (
                  <div className="c-summary_row">
                    <span className="c-summary_label">備考</span>
                    <span className="c-summary_value">{form.note}</span>
                  </div>
                )}
              </div>

              <div className="c-priceBox">
                <div className="c-priceBox_row">
                  <span className="c-priceBox_rowLabel">体験料</span>
                  <span>¥{tour.price.toLocaleString()} × {guestCount}名</span>
                </div>
                {selectedSim !== "none" && (
                  <div className="c-priceBox_row">
                    <span className="c-priceBox_rowLabel">eSIM</span>
                    <span>¥{simPrice.toLocaleString()} × {guestCount}名</span>
                  </div>
                )}
                <div className="c-priceBox_total">
                  <span>合計</span>
                  <span className="c-priceBox_totalAmount">¥{totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* フッターナビ */}
        <div className="c-modal_footer">
          {currentStep > 0 ? (
            <button className="c-modal_backBtn" onClick={() => { setSubmitError(""); setCurrentStep((s) => s - 1); }}>← 戻る</button>
          ) : (
            <div />
          )}
          {submitError && (
            <p style={{ color: "#e74c3c", fontSize: ".8rem", margin: 0 }}>{submitError}</p>
          )}
          <button
            className="c-modal_nextBtn"
            disabled={!canProceed() || isSubmitting}
            onClick={async () => {
              if (currentStep === 2) {
                setIsSubmitting(true);
                setSubmitError("");
                const y = selectedDate.getFullYear();
                const m = String(selectedDate.getMonth() + 1).padStart(2, "0");
                const d = String(selectedDate.getDate()).padStart(2, "0");
                try {
                  await createBooking({
                    courseId: tour.id,
                    date: `${y}-${m}-${d}`,
                    name: form.name,
                    email: form.email,
                    guests: guestCount,
                    phone: form.phone || undefined,
                    note: form.note || undefined,
                    sim: selectedSim !== "none" ? selectedSim : undefined,
                  });
                  setCurrentStep(3);
                } catch (err) {
                  setSubmitError(err.message || "予約に失敗しました");
                } finally {
                  setIsSubmitting(false);
                }
              } else {
                setCurrentStep((s) => s + 1);
              }
            }}
          >
            {currentStep === 2 ? (isSubmitting ? "送信中..." : "予約を確定する") : "次へ →"}
          </button>
        </div>
      </div>
    </div>
  );
}
