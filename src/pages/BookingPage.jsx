import { useState } from "react";
import { TOURS, SIM_PLANS } from "../data/constants";
import { createBooking, formatDate } from "../utils/availability";
import Calendar from "../components/Calendar";
import SiteNav, { NAV_ITEMS } from "../components/SiteNav";

export default function BookingPage({ setPage }) {
  // フォーム状態
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [guestCount, setGuests] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [selectedSim, setSelectedSim] = useState("none");
  const [step, setStep] = useState("form"); // "form" → "confirm" → "done"
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");


  // 料金計算
  const simPrice = selectedSim === "none" ? 0 : SIM_PLANS.find((s) => s.name === selectedSim)?.price || 0;
  const totalPrice = selectedTour ? selectedTour.price * guestCount + simPrice * guestCount : 0;
  const dateString = formatDate(selectedDate);

  // バリデーション
  const canSubmit = selectedTour && selectedDate && form.name && form.email;

  // バリデーションメッセージ
  const getValidationMessage = () => {
    if (!selectedTour) return "コースを選択してください";
    if (!selectedDate) return "開始日を選択してください";
    if (!form.name) return "お名前を入力してください";
    return "メールアドレスを入力してください";
  };

  // フォーム更新ヘルパー
  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // ツアー選択時のリセット
  const handleTourSelect = (tour) => {
    setSelectedTour(tour);
    setSelectedDate(null);
    setSelectedTime("");
    setGuests(1);
  };

  // 確認画面へ遷移
  const handleConfirm = () => {
    if (!canSubmit) return;
    window.scrollTo(0, 0);
    setStep("confirm");
  };

  // 送信処理
  const handleSubmit = async () => {
    if (!canSubmit || isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError("");

    // 日付を YYYY-MM-DD 形式に変換
    const y = selectedDate.getFullYear();
    const m = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const d = String(selectedDate.getDate()).padStart(2, "0");
    const dateStr = `${y}-${m}-${d}`;

    try {
      await createBooking({
        courseId: selectedTour.id,
        date: dateStr,
        name: form.name,
        email: form.email,
        guests: guestCount,
        phone: form.phone || undefined,
        note: form.note || undefined,
        sim: selectedSim !== "none" ? selectedSim : undefined,
      });
      setStep("done");
    } catch (err) {
      setSubmitError(err.message || "予約に失敗しました。もう一度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  };

  // フォームリセット
  const resetForm = () => {
    setStep("form");
    setSelectedTour(null);
    setSelectedDate(null);
    setSelectedTime("");
    setGuests(1);
    setForm({ name: "", email: "", phone: "", note: "" });
    setSelectedSim("none");
  };

  // コース画像取得
  const getTourImg = (tour) =>
    tour.budoImg || `${import.meta.env.BASE_URL}images/booking/bookingImg_座学1.webp`;

  // ── 共通フッター ──
  const bookingFooter = (
    <footer className="p-topFooter">
      <div className="p-topFooter_inner">
        <div className="p-topFooter_logoWrap">
          <div className="p-topFooter_icon">
            <img className="p-mv_iconImg" src={`${import.meta.env.BASE_URL}images/logo.png`} alt="SAMURAI SPIRIT" />
          </div>
        </div>

        <nav className="p-topFooter_nav">
          {NAV_ITEMS.map((item) => (
            <a
              className="p-topFooter_navItem"
              key={item.en}
              href={item.page ? undefined : `#${item.en}`}
              onClick={item.page ? (e) => { e.preventDefault(); setPage(item.page); } : undefined}
            >
              <span className="p-topFooter_navItemJa">{item.ja}</span>
              <span className="p-topFooter_navItemLine" />
              <span className="p-topFooter_navItemEn">{item.en}</span>
            </a>
          ))}
        </nav>

        <p className="p-topFooter_copy">&copy;2026 SAMURAI SPIRIT</p>
      </div>

      <div className="p-topFooter_bgIcon" />
    </footer>
  );

  // ─── 確認画面 ───
  if (step === "confirm") {
    return (
      <div className="p-booking">
        <div className="p-booking_wrap">
          <div className="p-booking_complete">
            <div className="p-booking_completeIcon" style={{ background: "var(--c-copper, #c4753b)" }}>!</div>
            <h2 className="p-booking_completeTitle">予約内容の確認</h2>
            <p className="p-booking_completeEmail">以下の内容でよろしければ「予約を確定する」を押してください。</p>

            <div className="p-booking_completeSummary">
              {[
                ["コース", selectedTour.title],
                ["日程", `${dateString}〜（${selectedTour.duration}）`],
                ["人数", `${guestCount}名`],
                ["お名前", form.name],
                ["メール", form.email],
              ].map(([label, value]) => (
                <div key={label} className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">{label}</span>
                  <span className="p-booking_sidebarRowValue">{value}</span>
                </div>
              ))}
              {form.phone && (
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">電話番号</span>
                  <span className="p-booking_sidebarRowValue">{form.phone}</span>
                </div>
              )}
              {selectedSim !== "none" && (
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">eSIM</span>
                  <span className="p-booking_sidebarRowValue">{selectedSim} x{guestCount}</span>
                </div>
              )}
              {form.note && (
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">備考</span>
                  <span className="p-booking_sidebarRowValue">{form.note}</span>
                </div>
              )}
              <div className="c-priceBox_total">
                <span style={{ fontWeight: 700 }}>合計</span>
                <span className="c-priceBox_totalAmount">¥{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            {submitError && (
              <p style={{ color: "#e74c3c", fontSize: "0.85rem", marginTop: "1rem" }}>{submitError}</p>
            )}

            <div className="p-booking_completeActions">
              <button className="c-btn --outline" onClick={() => { setStep("form"); setSubmitError(""); }}>戻る</button>
              <button className="c-btn --primary" disabled={isSubmitting} onClick={handleSubmit}>
                {isSubmitting ? "送信中..." : "予約を確定する"}
              </button>
            </div>
          </div>
        </div>

        {bookingFooter}
      </div>
    );
  }

  // ─── 完了画面 ───
  if (step === "done") {
    return (
      <div className="p-booking">
        <div className="p-booking_wrap">
          <div className="p-booking_complete">
            <div className="p-booking_completeIcon">✓</div>
            <h2 className="p-booking_completeTitle">ご予約が完了しました</h2>
            <p className="p-booking_completeEmail">確認メールを {form.email} にお送りしました。</p>
            <div className="p-booking_completeId">SS-{Date.now().toString(36).toUpperCase()}</div>

            <div className="p-booking_completeSummary">
              {[
                ["コース", selectedTour.title],
                ["日程", `${dateString}〜（${selectedTour.duration}）`],
                ["人数", `${guestCount}名`],
                ["お名前", form.name],
                ["メール", form.email],
              ].map(([label, value]) => (
                <div key={label} className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">{label}</span>
                  <span className="p-booking_sidebarRowValue">{value}</span>
                </div>
              ))}
              {form.phone && (
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">電話</span>
                  <span className="p-booking_sidebarRowValue">{form.phone}</span>
                </div>
              )}
              {selectedSim !== "none" && (
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">eSIM</span>
                  <span className="p-booking_sidebarRowValue">{selectedSim} x{guestCount}</span>
                </div>
              )}
              <div className="c-priceBox_total">
                <span style={{ fontWeight: 700 }}>合計</span>
                <span className="c-priceBox_totalAmount">¥{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-booking_completeActions">
              <button className="c-btn --primary" onClick={() => setPage("top")}>トップへ</button>
              <button className="c-btn --outline" onClick={resetForm}>別の体験を予約</button>
            </div>
          </div>
        </div>

        {bookingFooter}
      </div>
    );
  }

  // ─── 予約フォーム ───
  return (
    <div className="p-booking">
      {/* ── ヒーロー（メインビジュアル） ── */}
      <section className="p-booking_mv">
        <SiteNav setPage={setPage} />

        <div className="p-booking_mvHeading">
          <span className="p-booking_mvHeadingJa">予約フォーム</span>
          <span className="p-booking_mvHeadingEn">Reservation form</span>
          <span className="p-booking_mvHeadingLine" />
        </div>
      </section>

      <div className="p-booking_wrap">
        <div className="p-booking_layout">
          {/* ── 左カラム：メインフォーム ── */}
          <div className="p-booking_main">

            {/* ステップ1: 体験コース選択 */}
            <div className="p-booking_section">
              <header className="p-booking_sectionHeader">
                <span className="p-booking_sectionTitleJa">1.体験コースを選択</span>
                <span className="p-booking_sectionTitleEn">Select trial course</span>
                <span className="p-booking_sectionTitleLine" />
              </header>

              <p className="p-booking_sectionNote">体験を選択して、内容要項をご記入ください</p>

              <div className="p-tourSelectGrid">
                {TOURS.map((tour) => (
                  <div
                    key={tour.id}
                    className={`p-tourSelectItem${selectedTour?.id === tour.id ? " --selected" : ""}`}
                    onClick={() => handleTourSelect(tour)}
                  >
                    <img className="p-tourSelectItem_icon" src={getTourImg(tour)} alt={tour.title} />
                    <div className="p-tourSelectItem_body">
                      <h4 className="p-tourSelectItem_title">{tour.title}</h4>
                      <p className="p-tourSelectItem_titleEn">{tour.titleEn}</p>
                      <div className="p-tourSelectItem_info">
                        <div className="p-tourSelectItem_infoItem">
                          <span>📍<span className="p-tourSelectItem_infoText">{tour.location}</span></span>
                          <span className="p-tourSelectItem_infoEn">{tour.locationEn}</span>
                        </div>
                        <div className="p-tourSelectItem_infoItem">
                          <span>⏱<span className="p-tourSelectItem_infoText">{tour.duration}</span></span>
                          <span className="p-tourSelectItem_infoEn">{tour.durationEn}</span>
                        </div>
                      </div>
                      <div className="p-tourSelectItem_price">
                        <span className="p-tourSelectItem_priceNum">¥{tour.price.toLocaleString()}</span>
                        <span className="p-tourSelectItem_unit">/人</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 選択コースのスケジュール表示 */}
              {selectedTour && (
                <div className="p-courseSchedule">
                  <h4 className="p-courseSchedule_title">コース概要</h4>
                  <p className="p-courseSchedule_desc">{selectedTour.desc}</p>
                  <h4 className="p-courseSchedule_title">タイムスケジュール</h4>
                  {selectedTour.schedule.map((dayBlock) => (
                    <div className="p-courseSchedule_day" key={dayBlock.day}>
                      <h5 className="p-courseSchedule_dayLabel">{dayBlock.day}</h5>
                      <ul className="p-courseSchedule_list">
                        {dayBlock.items.map((item, i) => (
                          <li className="p-courseSchedule_item" key={i}>
                            {item.time && <span className="p-courseSchedule_time">{item.time}</span>}
                            <span className="p-courseSchedule_label">{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ステップ2: 開始日の設定 */}
            <div className="p-booking_section">
              <header className="p-booking_sectionHeader">
                <span className="p-booking_sectionTitleJa">2.開始日の設定</span>
                <span className="p-booking_sectionTitleEn">Select start date</span>
                <span className="p-booking_sectionTitleLine" />
              </header>

              {selectedTour ? (
                <div className="p-fadeUp">
                  <Calendar
                    tourId={selectedTour.id}
                    selectedDate={selectedDate}
                    onSelect={(date) => { setSelectedDate(date); }}
                  />
                </div>
              ) : (
                <p className="p-booking_sidebarEmpty">まずコースを選択してください。</p>
              )}
            </div>

            {/* ステップ3: お客様情報 */}
            <div className="p-booking_section">
              <header className="p-booking_sectionHeader">
                <span className="p-booking_sectionTitleJa">3.お客様情報</span>
                <span className="p-booking_sectionTitleEn">Customer information</span>
                <span className="p-booking_sectionTitleLine" />
              </header>

              {/* 人数選択 */}
              <div className="c-formField">
                <label className="c-formLabel">人数 / Number of Guests</label>
                <div className="c-guestSelector">
                  <button className="c-guestSelector_btn" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guestCount <= 1}>−</button>
                  <div className="c-guestSelector_display">{guestCount}</div>
                  <button className="c-guestSelector_btn" onClick={() => setGuests((g) => Math.min(selectedTour?.capacity || 10, g + 1))} disabled={guestCount >= (selectedTour?.capacity || 10)}>+</button>
                  <span className="c-guestSelector_max">最大{selectedTour?.capacity || "—"}名</span>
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
                <div className="c-simGrid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
                  <div className={`c-simOption${selectedSim === "none" ? " --selected" : ""}`} onClick={() => setSelectedSim("none")}>
                    <div className="c-simOption_name">なし</div>
                    <div className="c-simOption_detail">eSIM不要</div>
                  </div>
                  {SIM_PLANS.map((plan) => (
                    <div key={plan.name} className={`c-simOption${selectedSim === plan.name ? " --selected" : ""}`} onClick={() => setSelectedSim(plan.name)}>
                      <div className="c-simOption_name">{plan.name}</div>
                      <div className="c-simOption_detail">{plan.days}日間 / {plan.data}</div>
                      <div className="c-simOption_price" style={{ fontSize: ".9rem" }}>¥{plan.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 備考 */}
              <div className="c-formField">
                <label className="c-formLabel">備考 / Notes</label>
                <textarea className="c-formTextarea" placeholder="アレルギー、質問、ご要望など" value={form.note} onChange={(e) => updateForm("note", e.target.value)} />
              </div>
            </div>
          </div>

          {/* ── 右カラム：サイドバー ── */}
          <div className="p-booking_sidebar">
            <div className="p-booking_sidebarTitleWrap">
              <span className="p-booking_sidebarTitleJa">予約内容</span>
              <span className="p-booking_sidebarTitleEn">Summary</span>
            </div>

            {selectedTour ? (
              <>
                {/* 選択中のコース情報 */}
                <div className="p-booking_sidebarTour">
                  <img className="p-booking_sidebarTourIcon" src={getTourImg(selectedTour)} alt={selectedTour.title} />
                  <div>
                    <div className="p-booking_sidebarTourTitle">{selectedTour.title}</div>
                    <div className="p-booking_sidebarTourMeta">⏱{selectedTour.duration}</div>
                  </div>
                </div>

                {/* 選択内容 */}
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">開始日</span>
                  <span className="p-booking_sidebarRowValue">{dateString || "未選択"}</span>
                </div>
                <div className="p-booking_sidebarRow">
                  <span className="p-booking_sidebarRowLabel">人数</span>
                  <span className="p-booking_sidebarRowValue">{guestCount}名</span>
                </div>
                {form.name && (
                  <div className="p-booking_sidebarRow">
                    <span className="p-booking_sidebarRowLabel">お名前</span>
                    <span className="p-booking_sidebarRowValue">{form.name}</span>
                  </div>
                )}
                {selectedSim !== "none" && (
                  <div className="p-booking_sidebarRow">
                    <span className="p-booking_sidebarRowLabel">eSIM</span>
                    <span className="p-booking_sidebarRowValue">{selectedSim} x{guestCount}</span>
                  </div>
                )}

                {/* 料金明細 */}
                <div className="c-priceBox" style={{ marginTop: "1rem" }}>
                  <div className="c-priceBox_row">
                    <span className="c-priceBox_rowLabel">体験料</span>
                    <span>¥{selectedTour.price.toLocaleString()} x {guestCount}</span>
                  </div>
                  {selectedSim !== "none" && (
                    <div className="c-priceBox_row">
                      <span className="c-priceBox_rowLabel">eSIM</span>
                      <span>¥{simPrice.toLocaleString()} x {guestCount}</span>
                    </div>
                  )}
                  <div className="c-priceBox_total" style={{ borderColor: "rgba(255, 255, 255, 0.2)" }}>
                    <span style={{ fontWeight: 700 }}>合計</span>
                    <span className="c-priceBox_totalAmount">¥{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </>
            ) : (
              <p className="p-booking_sidebarEmpty">
                体験を選択すると<br />ここに予約内容が表示されます。
              </p>
            )}

            {/* 送信ボタン */}
            <button className="p-booking_submitBtn" disabled={!canSubmit} onClick={handleConfirm}>
              予約確認
            </button>

            {submitError && (
              <p className="p-booking_validation" style={{ color: "#e74c3c" }}>{submitError}</p>
            )}
            {!canSubmit && !submitError && (
              <p className="p-booking_validation">{getValidationMessage()}</p>
            )}
          </div>
        </div>
      </div>

      {bookingFooter}
    </div>
  );
}
