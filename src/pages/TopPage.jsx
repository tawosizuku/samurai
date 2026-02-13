import SiteNav, { NAV_ITEMS } from "../components/SiteNav";

const B = import.meta.env.BASE_URL;

const TOUR_BLOCKS = [
  {
    num: 1,
    title: "豊富なツアー選択",
    desc: "「1日」「2〜4日」「1週間」の3パターンのツアープランからお好きなプランを選ぶことができます。お客様の都合に合わせた多様なパターンをご提供いたします",
    descEn: 'You can choose your preferred tour plan from three options: "1 day," "2-4 days," and "1 week." We offer a variety of plans to suit your needs.',
    img: `${B}images/tour_block1.webp`,
  },
  {
    num: 2,
    title: "武道の「精神面」「技術面」どちらも学べる",
    desc: "実際に道場で体験するだけでなく、座学を通じて「武道」についての知識を身に着けることが出来ます。日本文化に興味のある方はぜひご検討ください",
    descEn: "Not only can you experience it at the dojo, but you can also gain knowledge about martial arts through classroom lectures. If you are interested in Japanese culture, please consider joining us!",
    img: `${B}images/tour_block2.webp`,
    reverse: true,
  },
  {
    num: 3,
    title: "便利なオプションについて",
    desc: "実際に道場で体験するだけでなく、座学を通じて「武道」についての知識を身に着けることが出来ます。日本文化に興味のある方はぜひご検討ください",
    descEn: "Not only can you experience it at the dojo, but you can also gain knowledge about martial arts through classroom lectures. If you are interested in Japanese culture, please consider joining us!",
    img: `${B}images/tour_block3.webp`,
  },
];

const BUDO_TYPES = [
  { name: "剣道",       nameEn: "kendo",           id: "kendo",    img: `${B}images/budo/kendo.webp` },
  { name: "柔道",       nameEn: "judo",            id: "judo",     img: `${B}images/budo/judo.webp` },
  { name: "弓道",       nameEn: "Kyudo",           id: "kyudo",    img: `${B}images/budo/kyudo.webp` },
  { name: "相撲",       nameEn: "Sumo",            id: "sumo",     img: `${B}images/budo/sumo.webp` },
  { name: "薙刀",       nameEn: "naginata",        id: "naginata", img: `${B}images/budo/naginata.webp` },
  { name: "空手",       nameEn: "karate",          id: "karate",   img: `${B}images/budo/karate.webp` },
  { name: "少林寺拳法", nameEn: "Shorinji Kempo",  id: "shorinji", img: `${B}images/budo/shorinji.webp` },
  { name: "合気道",     nameEn: "Aikido",          id: "aikido",   img: `${B}images/budo/aikido.webp` },
];

export default function TopPage({ setPage }) {
  return (
    <div className="p-top">
      {/* ── ヒーロー（メインビジュアル） ── */}
      <section className="p-mv">
        <div className="p-mv_photo" />
        <div className="p-mv_overlay" />

        <SiteNav setPage={setPage} />

        <div className="p-mv_heading">
          <span className="p-mv_headingLine1">SAMURAI</span>
          <span className="p-mv_headingLine2">{"\u3000SPIRIT"}</span>
        </div>

        <div className="p-mv_bars">
          <div className="p-mv_bar --right">
            <span className="p-mv_barText">武道を通して、日本の精神と伝統に触れる体験型ツアー</span>
          </div>
          <div className="p-mv_bar --left">
            <span className="p-mv_barText">身体で感じる、日本文化の核心。</span>
          </div>
        </div>
      </section>

      {/* ── 武道とは（About） ── */}
      <section className="p-about" id="About martial arts">
        <div className="p-about_ja">
          <h2 className="p-about_jaTitle">
            <span className="p-about_jaBracket">【</span>
            武道とは
            <span className="p-about_jaBracket">】</span>
          </h2>
          <p className="p-about_jaCol">
            武道の精神に<br />「自己確立」の精神<br />が合わさったもの。
          </p>
          <p className="p-about_jaCol">平和の道を探す手段</p>
          <p className="p-about_jaCol" style={{ marginLeft: "2rem" }}>日本の文化の一つである</p>
          <p className="p-about_jaCol">
            世界中に「正しい武道」<br />の在り方を広めたい。
          </p>
          <p className="p-about_jaCol">
            そのために多くの経験と<br />選択肢を与えるサービス<br />の提供を。
          </p>
          <p className="p-about_jaCol">
            あなたも「武道」と「旅行」<br />を共に味わってみませんか。
          </p>
        </div>

        <div className="p-about_en">
          <h2 className="p-about_enTitle">What is BUDOU</h2>
          <p className="p-about_enBody">
            It combines the spirit of BUDOU with the spirit of
            &ldquo;self-establishment.&rdquo; It is a culture that Japan can be
            proud of, and can be a means of finding a path to peace. I want to
            spread the way of &ldquo;correct martial arts&rdquo; throughout the
            world.
            <br />
            To achieve this, I will gain many experiences and options.
          </p>
        </div>

        <hr className="p-about_divider" />
      </section>

      {/* ── ツアーについて ── */}
      <section className="p-topTour" id="Tour introduction">
        <div className="p-topTour_inner">
          <header className="p-topTour_ttl">
            <span className="p-topTour_ttlJa">ツアーについて</span>
            <span className="p-topTour_ttlEn">About the tour</span>
          </header>

          {TOUR_BLOCKS.map((block) => (
            <div
              className={`p-topTour_block${block.reverse ? " --reverse" : ""}`}
              key={block.num}
            >
              <div className="p-topTour_blockImg" style={{ backgroundImage: `url(${block.img})` }} />
              <div className="p-topTour_blockText">
                <h3 className="p-topTour_blockTitle">
                  {block.num}．{block.title}
                </h3>
                <p className="p-topTour_blockDesc">{block.desc}</p>
                <p className="p-topTour_blockDescEn">{block.descEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 詳しくみる ── */}
      <div className="p-top_more" onClick={() => setPage("tour")} style={{ cursor: "pointer" }}>
        <span className="p-top_moreJa">詳しくみる</span>
        <span className="p-top_moreEn">See details</span>
        <span className="p-top_moreLine" />
        <span className="p-top_moreArrow">→</span>
      </div>

      {/* ── 八つの武道 ── */}
      <section className="p-type">
        <div className="p-type_inner">
          <header className="p-type_ttl">
            <span className="p-type_ttlJa">八つの武道</span>
            <span className="p-type_ttlEn">8 types of BUDOU</span>
          </header>

          <div className="p-type_grid">
            {BUDO_TYPES.map((budo) => (
              <div className="p-type_item" key={budo.id} onClick={() => setPage(`budo#${budo.id}`)} style={{ cursor: "pointer" }}>
                <div className="p-type_itemCircle">
                  <img
                    className="p-type_itemImg"
                    src={budo.img}
                    alt={budo.name}
                  />
                </div>
                <span className="p-type_itemName">{budo.name}</span>
                <span className="p-type_itemNameEn">{budo.nameEn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ページフッター ── */}
      <footer className="p-topFooter">
        <div className="p-topFooter_inner">
          <div className="p-topFooter_logoWrap">
            <div className="p-topFooter_icon">
              <img className="p-mv_iconImg" src={`${B}images/logo.png`} alt="SAMURAI SPIRIT" />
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
    </div>
  );
}
