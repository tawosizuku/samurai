import { useState, useEffect } from "react";

// ページコンポーネント
import TopPage from "./pages/TopPage";
import AboutPage from "./pages/AboutPage";
import ExperiencesPage from "./pages/ExperiencesPage";
import SimPage from "./pages/SimPage";
import VisionPage from "./pages/VisionPage";
import BookingPage from "./pages/BookingPage";
import BudoPage from "./pages/BudoPage";
import InquiryPage from "./pages/InquiryPage";
import TourPage from "./pages/TourPage";

// モーダル
import BookingModal from "./components/BookingModal";

// ナビゲーションリンク定義
const NAV_LINKS = [
  { key: "top",         label: "Top" },
  { key: "about",       label: "About" },
  { key: "experiences", label: "Experiences" },
  { key: "sim",         label: "eSIM" },
  { key: "vision",      label: "武道村" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("top");
  const [scrollTarget, setScrollTarget] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [bookingTour, setBookingTour] = useState(null);

  const setPage = (dest) => {
    if (dest.includes("#")) {
      const [page, hash] = dest.split("#");
      setCurrentPage(page);
      setScrollTarget(hash);
    } else {
      setCurrentPage(dest);
      setScrollTarget(null);
    }
  };

  // スクロール監視（ヘッダー表示切り替え用）
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ページ切り替え時にスクロール位置をリセット（またはターゲットへスクロール）
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    if (scrollTarget) {
      const timer = setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
        setScrollTarget(null);
      }, 500);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  // ヘッダーのクラス名を組み立てる
  const headerClassName =
    `l-header${isScrolled || currentPage !== "top" ? " --solid" : ""}`;

  // ヘッダーの文字色（トップページ未スクロール時は白）
  const headerTextColor =
    currentPage === "top" && !isScrolled ? "#fff" : "var(--c-ink)";

  const isTop = currentPage === "top";
  const isBooking = currentPage === "booking";
  const isBudo = currentPage === "budo";
  const isInquiry = currentPage === "inquiry";
  const isTour = currentPage === "tour";
  const showAppChrome = !isTop && !isBooking && !isBudo && !isInquiry && !isTour;

  return (
    <>
      {/* ── ヘッダー（トップ・予約ページでは非表示） ── */}
      {showAppChrome && (
        <nav className={headerClassName} style={{ color: headerTextColor }}>
          <div className="l-header_logo" onClick={() => setPage("top")}>
            SAMURAI SPIRIT
          </div>

          <div className="l-header_nav">
            {NAV_LINKS.map(({ key, label }) => (
              <button
                key={key}
                className={`l-header_navItem${currentPage === key ? " --active" : ""}`}
                onClick={() => setPage(key)}
              >
                {label}
              </button>
            ))}
            <button className="l-header_cta" onClick={() => setPage("booking")}>
              Book Now
            </button>
          </div>
        </nav>
      )}

      {/* ── メインコンテンツ ── */}
      <main>
        {currentPage === "top" && <TopPage setPage={setPage} />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "experiences" && <ExperiencesPage setBooking={setBookingTour} />}
        {currentPage === "sim" && <SimPage />}
        {currentPage === "vision" && <VisionPage />}
        {currentPage === "booking" && <BookingPage setPage={setPage} />}
        {currentPage === "budo" && <BudoPage setPage={setPage} />}
        {currentPage === "inquiry" && <InquiryPage setPage={setPage} />}
        {currentPage === "tour" && <TourPage setPage={setPage} />}
      </main>

      {/* ── 予約モーダル（体験ページからの起動用） ── */}
      {bookingTour && (
        <BookingModal tour={bookingTour} onClose={() => setBookingTour(null)} />
      )}

      {/* ── フッター（トップ・予約ページでは非表示 — 専用フッターあり） ── */}
      {showAppChrome && <footer className="l-footer">
        <div className="l-footer_inner">
          <div>
            <div className="l-footer_brand">SAMURAI SPIRIT</div>
            <p className="l-footer_tag">武道体験予約プラットフォーム。</p>
          </div>

          <div className="l-footer_links">
            <h4>Experiences</h4>
            {["剣道", "柔道", "弓道", "空手", "相撲"].map((name) => (
              <a key={name} href="#" onClick={(e) => { e.preventDefault(); setCurrentPage("experiences"); }}>
                {name}
              </a>
            ))}
          </div>

          <div className="l-footer_links">
            <h4>Learn</h4>
            {[
              ["武士道と武道", "about"],
              ["座学ツアー", "about"],
              ["武道村構想", "vision"],
            ].map(([name, page]) => (
              <a key={name} href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(page); }}>
                {name}
              </a>
            ))}
          </div>

          <div className="l-footer_links">
            <h4>Services</h4>
            {[
              ["eSIMプラン", "sim"],
              ["交通手配", "sim"],
              ["通訳", "sim"],
            ].map(([name, page]) => (
              <a key={name} href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(page); }}>
                {name}
              </a>
            ))}
          </div>
        </div>

        <div className="l-footer_bottom">
          <span>© 2025 SAMURAI SPIRIT</span>
          <span>Made with 武士道</span>
        </div>
      </footer>}
    </>
  );
}
