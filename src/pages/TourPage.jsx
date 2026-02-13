import SiteNav, { NAV_ITEMS } from "../components/SiteNav";
import { TOURS } from "../data/constants";

const B = import.meta.env.BASE_URL;

const SECTION_IMAGES = {
  1: [`${B}images/booking/tour_main1.webp`, `${B}images/booking/tour_sub1.webp`],
  2: [`${B}images/booking/tour_main2.webp`, `${B}images/booking/tour_sub2.webp`],
  3: [`${B}images/booking/tour_main3.webp`, `${B}images/booking/tour_sub3.webp`],
};

export default function TourPage({ setPage }) {
  return (
    <div className="p-tour">
      {/* ── ヒーロー（メインビジュアル） ── */}
      <section className="p-tour_mv">
        <div className="p-tour_mvPhoto" />
        <div className="p-tour_mvOverlay" />

        <SiteNav setPage={setPage} />

        <div className="p-tour_mvTitle">
          <span className="p-tour_mvTitleJa">ツアー紹介</span>
          <span className="p-tour_mvTitleEn">Tour Introduction</span>
        </div>
      </section>

      {/* ── イントロ ── */}
      <section className="p-tour_intro">
        <p className="p-tour_introJa">
          SAMURAI SPIRITでは、初心者の方から武道経験者まで楽しめる3つのコースをご用意しております。
          短期間で気軽に参加できる入門コースから、日本文化と融合した没入型体験、
          そして全9武道を制覇する本格的な長期コースまで、
          お客様のご希望に合わせてお選びいただけます。
        </p>
        <p className="p-tour_introEn">
          SAMURAI SPIRIT offers three courses for both beginners and experienced martial
          artists. From a short introductory course to an immersive cultural experience
          and a full week-long mastery program covering all 9 martial arts &mdash;
          choose the journey that suits you best.
        </p>
      </section>

      {/* ── 各コースセクション ── */}
      {TOURS.map((tour) => {
        const imgs = SECTION_IMAGES[tour.id] || [];
        return (
          <section className="p-tour_section" key={tour.id}>
            {/* 上部：画像（左） + 情報（右） */}
            <div className="p-tour_sectionTop">
              {/* 画像2枚（重なり） */}
              <div className="p-tour_sectionImages">
                <div
                  className="p-tour_sectionImgMain"
                  style={{ backgroundImage: `url(${imgs[0]})` }}
                />
                <div
                  className="p-tour_sectionImgSub"
                  style={{ backgroundImage: `url(${imgs[1]})` }}
                />
              </div>

              {/* 右側：タイトル・日程・概要 */}
              <div className="p-tour_sectionInfo">
                <h2 className="p-tour_sectionTtlJa">{tour.title}</h2>
                <p className="p-tour_sectionTtlEn">{tour.titleEn}</p>
                <p className="p-tour_sectionDuration">
                  日程{tour.duration}
                </p>
                <p className="p-tour_sectionDurationEn">
                  Schedule: {tour.durationEn}
                </p>

                <h3 className="p-tour_sectionOverviewTtl">概要/overview</h3>
                <p className="p-tour_sectionDescJa">{tour.desc}</p>
                {tour.descEn && (
                  <p className="p-tour_sectionDescEn">{tour.descEn}</p>
                )}
              </div>
            </div>

            {/* 下部：タイムテーブル（日本語 | 英語 2列） */}
            <div className="p-tour_timetable">
              <div className="p-tour_timetableCol">
                <h4 className="p-tour_timetableColTtl">タイムスケジュール</h4>
                {tour.schedule.map((dayBlock, di) => (
                  <div className="p-tour_timetableDay" key={di}>
                    <div className="p-tour_timetableDayLabel">{dayBlock.day}</div>
                    {dayBlock.items.map((item, ii) => (
                      <div className="p-tour_timetableItem" key={ii}>
                        {item.time && (
                          <span className="p-tour_timetableTime">{item.time}</span>
                        )}
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="p-tour_timetableCol">
                <h4 className="p-tour_timetableColTtl">timetable</h4>
                {tour.schedule.map((dayBlock, di) => (
                  <div className="p-tour_timetableDay" key={di}>
                    <div className="p-tour_timetableDayLabel">{dayBlock.dayEn || dayBlock.day}</div>
                    {dayBlock.items.map((item, ii) => (
                      <div className="p-tour_timetableItem" key={ii}>
                        {item.time && (
                          <span className="p-tour_timetableTime">{item.time}</span>
                        )}
                        <span>{item.labelEn || item.label}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* 予約ボタン */}
            <div className="p-tour_sectionAction">
              <button className="p-tour_sectionBtn" onClick={() => setPage("booking")}>
                予約する / Book Now
              </button>
            </div>
          </section>
        );
      })}

      {/* ── ページフッター ── */}
      <footer className="p-topFooter">
        <div className="p-topFooter_inner">
          <div className="p-topFooter_logoWrap">
            <div className="p-topFooter_icon">
              <img
                className="p-mv_iconImg"
                src={`${B}images/logo.png`}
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
