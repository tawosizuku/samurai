import { useState } from "react";
import SiteNav, { NAV_ITEMS } from "../components/SiteNav";

export default function InquiryPage({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("送信に失敗しました");
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-inquiry">
      {/* ── ヒーロー（メインビジュアル） ── */}
      <section className="p-inquiry_mv">
        <div className="p-inquiry_mvPhoto" />
        <div className="p-inquiry_mvOverlay" />

        <SiteNav setPage={setPage} />

        <div className="p-inquiry_mvTitle">
          <span className="p-inquiry_mvTitleJa">お問い合わせ</span>
          <span className="p-inquiry_mvTitleEn">inquiry</span>
        </div>
      </section>

      {/* ── フォーム ── */}
      <section className="p-inquiry_body">
        <p className="p-inquiry_lead">
          旅行に関しての疑問点の他、道場向けのご相談も受付しております
        </p>
        <p className="p-inquiry_leadEn">
          In addition to travel-related questions, we also accept inquiries for
          dojos.
        </p>

        {sent ? (
          <div className="p-inquiry_done">
            <div className="p-inquiry_doneIcon">✓</div>
            <p className="p-inquiry_doneTitle">送信完了</p>
            <p className="p-inquiry_doneText">
              お問い合わせありがとうございます。
              <br />
              内容を確認の上、折り返しご連絡いたします。
            </p>
            <button
              className="p-inquiry_submitBtn"
              onClick={() => setPage("top")}
            >
              トップへ戻る
            </button>
          </div>
        ) : (
          <form className="p-inquiry_form" onSubmit={handleSubmit}>
            <div className="p-inquiry_formRow">
              <label className="p-inquiry_formGroup">
                <span className="p-inquiry_formLabel">
                  お名前/Full name
                </span>
                <input
                  className="p-inquiry_formInput"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="p-inquiry_formGroup">
                <span className="p-inquiry_formLabel">
                  メールアドレス/email address
                </span>
                <input
                  className="p-inquiry_formInput"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="p-inquiry_formGroup">
              <span className="p-inquiry_formLabel">電話番号/Phone</span>
              <input
                className="p-inquiry_formInput"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label className="p-inquiry_formGroup">
              <span className="p-inquiry_formLabel">
                お問い合わせ内容/inquiry details
              </span>
              <textarea
                className="p-inquiry_formTextarea"
                name="details"
                rows="12"
                value={form.details}
                onChange={handleChange}
                required
              />
            </label>

            <div className="p-inquiry_formActions">
              <button
                className="p-inquiry_submitBtn"
                type="submit"
                disabled={sending}
              >
                {sending ? "送信中..." : "送信/send"}
              </button>
            </div>
            {error && <p className="p-inquiry_error">{error}</p>}
          </form>
        )}
      </section>

      {/* ── ページフッター ── */}
      <footer className="p-topFooter">
        <div className="p-topFooter_inner">
          <div className="p-topFooter_logoWrap">
            <div className="p-topFooter_icon">
              <img
                className="p-mv_iconImg"
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="SAMURAI SPIRIT"
              />
            </div>
          </div>

          <nav className="p-topFooter_nav">
            {NAV_ITEMS.map((item) => (
              <a
                className="p-topFooter_navItem"
                key={item.en}
                href={item.page ? undefined : `#${item.en}`}
                onClick={
                  item.page
                    ? (e) => {
                        e.preventDefault();
                        setPage(item.page);
                      }
                    : undefined
                }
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
    </div>
  );
}
