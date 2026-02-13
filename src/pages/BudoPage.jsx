import SiteNav, { NAV_ITEMS } from "../components/SiteNav";

const B = import.meta.env.BASE_URL;

const BUDO_DETAILS = [
  {
    id: "kendo",
    nameJa: "剣道",
    nameEn: "KENDO",
    largeImg: `${B}images/budo/kendo_large.webp`,
    smallImgs: [`${B}images/budo/kendo_sm1.webp`, `${B}images/budo/kendo_sm2.webp`],
    descJa:
      "剣道は、竹刀と防具を用いて相手と打ち合い、正しい打突を競う武道である。技の優劣だけでなく、姿勢・気迫・礼法といった精神面も重視される。心身の鍛錬と人間形成を目的としている。",
    descEn:
      "Kendo is a BUDOU in which practitioners face one another using bamboo swords and protective armor, striking and counter-striking to compete in delivering correct and decisive blows. It emphasizes not only technical skill but also posture, spirit, and etiquette. Its purpose is the cultivation of both body and mind, as well as the development of character.",
  },
  {
    id: "judo",
    nameJa: "柔道",
    nameEn: "JUDO",
    largeImg: `${B}images/budo/judo_large.webp`,
    smallImgs: [`${B}images/budo/judo_sm1.webp`, `${B}images/budo/judo_sm2.webp`],
    descJa:
      "投技や固技によって相手を制することを目的とした武道である。力任せではなく、相手の力を利用する合理的な動きが重視される。心身の鍛錬と礼節を通じた人間形成を目指している。",
    descEn:
      "It is a BUDOU that aims to control an opponent through throwing techniques and grappling techniques. Rather than relying on brute strength, it emphasizes rational movement that makes use of the opponent's force. Through the training of body and mind, as well as the practice of courtesy and respect, it seeks to cultivate character.",
  },
  {
    id: "kyudo",
    nameJa: "弓道",
    nameEn: "KYUDO",
    largeImg: `${B}images/budo/kyudo_large.webp`,
    smallImgs: [`${B}images/budo/kyudo_sm1.webp`, `${B}images/budo/kyudo_sm2.webp`],
    descJa:
      "弓で矢を射て的を狙う武道である。的中だけでなく、姿勢や呼吸、心の在り方を含めた射法八節が重視される。技と精神の調和を通して、自己修養を目的としている。",
    descEn:
      "It is a BUDOU in which practitioners shoot arrows at a target using a bow. Beyond simply hitting the target, great importance is placed on the Shahō Hassetsu—the eight stages of shooting—which include posture, breathing, and the state of mind. Through the harmony of technique and spirit, it aims at self-discipline and personal cultivation.",
  },
  {
    id: "sumo",
    nameJa: "相撲",
    nameEn: "SUMO",
    largeImg: `${B}images/budo/sumo_large.webp`,
    smallImgs: [`${B}images/budo/sumo_sm1.webp`, `${B}images/budo/sumo_sm2.webp`],
    descJa:
      "土俵上で相手を倒す、または土俵外に出すことで勝敗を決める武道である。力強さだけでなく、体の使い方や駆け引き、精神的な集中力が重要とされる。礼儀や伝統を重んじ、心身の鍛錬と人格形成を目的としている。",
    descEn:
      "It is a BUDOU in which victory is decided by either forcing the opponent to the ground or driving them out of the ring. In addition to physical strength, proper body control, tactical strategy, and mental concentration are considered essential. Valuing etiquette and tradition, it aims at the cultivation of both body and mind, as well as the development of character.",
  },
  {
    id: "naginata",
    nameJa: "薙刀",
    nameEn: "NAGINATA",
    largeImg: `${B}images/budo/naginata_large.webp`,
    smallImgs: [`${B}images/budo/naginata_sm1.webp`, `${B}images/budo/naginata_sm2.webp`],
    descJa:
      "長い柄を持つ薙刀を用いて間合いを取り、打突や払いを行う武道である。全身を使ったしなやかな動きと正確な操作が重視される。技術の習得を通して、心身の鍛錬と礼節を養うことを目的としている。",
    descEn:
      "It is a BUDOU that uses a long-handled naginata to control distance and execute strikes and sweeping techniques. Emphasis is placed on fluid, full-body movement and precise handling. Through the mastery of its techniques, it aims to cultivate both body and mind, as well as to foster courtesy and discipline.",
  },
  {
    id: "karate",
    nameJa: "空手",
    nameEn: "KARATE",
    largeImg: `${B}images/budo/karate_large.webp`,
    smallImgs: [`${B}images/budo/karate_sm1.webp`, `${B}images/budo/karate_sm2.webp`],
    descJa:
      "突き・蹴り・受けなどの技を用いて相手と向き合う武道である。型や組手を通して、正確な技術と強い精神力を身につけることが重視される。心身を鍛え、自制心と規律ある態度を育むことを目指している。",
    descEn:
      "It is a BUDOU in which practitioners confront an opponent using techniques such as punches, kicks, and blocks. Through kata and sparring practice, emphasis is placed on acquiring precise technique and strong mental fortitude. It seeks to discipline both body and mind, fostering self-control and a respectful, disciplined attitude.",
  },
  {
    id: "shorinji",
    nameJa: "少林寺拳法",
    nameEn: "Shorinji Kempo",
    largeImg: `${B}images/budo/shorinji_large.webp`,
    smallImgs: [`${B}images/budo/shorinji_sm1.webp`, `${B}images/budo/shorinji_sm2.webp`],
    descJa:
      "突き・蹴り・投げ・関節技などを組み合わせた総合的な武道である。護身を基本とし、技術だけでなく教えや修練の過程を重視する。自己を高め、他者と共に生きる力を養うことを目的としている。",
    descEn:
      "It is a comprehensive BUDOU that combines techniques such as strikes, kicks, throws, and joint locks. Based on the principle of self-defense, it values not only technical skill but also its teachings and the process of disciplined training. Its aim is to cultivate self-improvement and the ability to live in harmony with others.",
  },
  {
    id: "aikido",
    nameJa: "合気道",
    nameEn: "AIKIDO",
    largeImg: `${B}images/budo/aikido_large.webp`,
    smallImgs: [`${B}images/budo/aikido_sm1.webp`, `${B}images/budo/aikido_sm2.webp`],
    descJa:
      "相手の力や動きを利用して技をかける武道である。争わずに相手を制することを理想とし、力の衝突を避けた円滑な動きが特徴である。心身の調和を図り、平和的な人間関係を築く力を養うことを目的としている。",
    descEn:
      "It is a BUDOU that applies techniques by making use of the opponent's strength and movement. Ideally, it seeks to control an opponent without direct confrontation, and is characterized by smooth, circular movements that avoid clashes of force. Its purpose is to cultivate harmony of body and mind, and to foster the ability to build peaceful human relationships.",
  },
];

export default function BudoPage({ setPage }) {
  return (
    <div className="p-budo">
      {/* ── ヒーロー（メインビジュアル） ── */}
      <section className="p-budo_mv">
        <div className="p-budo_mvPhoto" />
        <div className="p-budo_mvOverlay" />

        <SiteNav setPage={setPage} />

        <div className="p-budo_mvTitle">
          <span className="p-budo_mvTitleJa">八つの武道</span>
          <span className="p-budo_mvTitleEn">8 types of BUDOU</span>
        </div>
      </section>

      {/* ── イントロ ── */}
      <section className="p-budo_intro">
        <p className="p-budo_introJa">
          これらの競技は日本発祥の武道を中心に、身体技術と精神性の両立を重視するものである。
          勝敗や強さだけでなく、礼節・自己制御の心を学ぶことができる
          いざ、武道の世界へ
        </p>
        <p className="p-budo_introEn">
          These sports, centered on martial arts originating in Japan, emphasize
          both physical technique and spirituality. Not only do they focus on
          winning and losing and strength, but they also teach the spirit of
          courtesy and self-control. Let&rsquo;s enter the world of martial arts.
        </p>
      </section>

      {/* ── 各武道セクション ── */}
      {BUDO_DETAILS.map((budo) => (
        <section className="p-budo_section" key={budo.id} id={budo.id}>
          <header className="p-budo_sectionTtl">
            <span className="p-budo_sectionTtlJa">{budo.nameJa}</span>
            <span className="p-budo_sectionTtlEn">{budo.nameEn}</span>
          </header>

          <div className="p-budo_sectionImages">
            <div
              className="p-budo_sectionImgLarge"
              style={budo.largeImg ? { backgroundImage: `url(${budo.largeImg})` } : undefined}
            />
            <div
              className="p-budo_sectionImgSmall"
              style={budo.smallImgs?.[0] ? { backgroundImage: `url(${budo.smallImgs[0]})` } : undefined}
            />
            <div
              className="p-budo_sectionImgSmall"
              style={budo.smallImgs?.[1] ? { backgroundImage: `url(${budo.smallImgs[1]})` } : undefined}
            />
          </div>

          <div className="p-budo_sectionDesc">
            <p className="p-budo_sectionDescJa">{budo.descJa}</p>
            <p className="p-budo_sectionDescEn">{budo.descEn}</p>
          </div>
        </section>
      ))}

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
