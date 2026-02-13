const NAV_ITEMS = [
  { ja: "武道について", en: "About martial arts", page: "budo" },
  { ja: "ツアー紹介", en: "Tour introduction", page: "tour" },
  { ja: "旅の予約", en: "Book your trip", page: "booking" },
  { ja: "お問い合わせ", en: "inquiry", page: "inquiry" },
];

export { NAV_ITEMS };

export default function SiteNav({ setPage }) {
  return (
    <div className="c-siteNav">
      <div className="c-siteNav_icon" onClick={() => setPage("top")}>
        <img className="c-siteNav_iconImg" src={`${import.meta.env.BASE_URL}images/logo.png`} alt="SAMURAI SPIRIT" />
      </div>

      <nav className="c-siteNav_nav">
        {NAV_ITEMS.map((item) => (
          <a
            className="c-siteNav_navItem"
            key={item.en}
            href={item.page ? undefined : `#${item.en}`}
            onClick={(e) => { e.preventDefault(); setPage(item.page || "top"); }}
          >
            <span className="c-siteNav_navItemJa">{item.ja}</span>
            <span className="c-siteNav_navItemLine" />
            <span className="c-siteNav_navItemEn">{item.en}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
