import Image from "next/image";
import WeddingInteractions from "./wedding-interactions";
import { mapUrl, photoUrl, venueMapEmbedUrl } from "./wedding-data";

const galleryPhotos = [
  { caption: "Photo placeholder 1", alt: "Placeholder illustration for wedding photo 1" },
  { caption: "Photo placeholder 2", alt: "Placeholder illustration for wedding photo 2" },
  { caption: "Photo placeholder 3", alt: "Placeholder illustration for wedding photo 3" },
  { caption: "Photo placeholder 4", alt: "Placeholder illustration for wedding photo 4" },
  { caption: "Photo placeholder 5", alt: "Placeholder illustration for wedding photo 5" },
  { caption: "Photo placeholder 6", alt: "Placeholder illustration for wedding photo 6" },
];

export default function Home() {
  return (
    <>
      <div className="scroll-progress" id="scrollProgress" aria-hidden="true" />
      <header className="topbar" id="top">
        <a
          className="brand"
          href="#top"
          aria-label="លិខិតអញ្ជើញមង្គលការ សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា"
        >
          សំរិទ្ធ រតនា <span style={{ color: "var(--gold)" }}>&amp;</span> រាជ្យ ពៅរដ្ឋា
        </a>
        <div className="mini">ថ្ងៃពិសេសរបស់យើង</div>
      </header>
      <main>
        <section className="hero wrap" aria-labelledby="heroTitle">
          <div className="hero-aura" aria-hidden="true" />
          <div className="gold-dust" id="goldDust" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-photo-wrap">
              <span className="frame-corner tl" aria-hidden="true">✧</span>
              <span className="frame-corner br" aria-hidden="true">✧</span>
              <Image
                className="hero-photo"
                src={photoUrl}
                width={820}
                height={1050}
                alt="រូបគំនូរជំនួសរូបថតអនុស្សាវរីយ៍របស់ សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា"
                fetchPriority="high"
                unoptimized
              />
              <div className="photo-ribbon" aria-hidden="true">
                <span className="ribbon-names">
                  <span className="ribbon-initials">រ&nbsp; រ</span>
                  <span className="ribbon-full">រតនា&nbsp; ពៅរដ្ឋា</span>
                </span>
                <small>PHOTO PLACEHOLDER · 25 FEB 2027</small>
              </div>
            </div>
            <div className="hero-copy">
              <div className="hero-float" aria-hidden="true" />
              <div className="gold-crest" aria-hidden="true">
                <span>✦</span> រ &amp; រ <span>✦</span>
              </div>
              <h1 className="kh-hero" id="heroTitle">
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </h1>
              <p className="en-sub">The Wedding Celebration</p>
              <div className="fine-line" aria-hidden="true">❧</div>
              <p
                className="names khmer-names"
                aria-label="សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា"
              >
                <span className="groom">សំរិទ្ធ រតនា</span>
                <span className="amp">&amp;</span>
                <span className="bride">រាជ្យ ពៅរដ្ឋា</span>
              </p>
              <p className="hero-date-label">Together, a beautiful beginning</p>
              <p className="hero-date">25 · 02 · 2027</p>
              <p className="hero-date-kh">
                ថ្ងៃព្រហស្បតិ៍ ទី២៥ ខែកុម្ភៈ ឆ្នាំ២០២៧
              </p>
              <div className="hero-ornament" aria-hidden="true">
                ✧ <span>❦</span> ✧
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#invitation">
            បើកមើលលិខិតអញ្ជើញ <span className="arrow" aria-hidden="true">↓</span>
          </a>
        </section>

        <div className="paper-edge" aria-hidden="true" />
        <section
          className="scrap"
          id="invitation"
          aria-labelledby="inviteHeading"
        >
          <div className="wrap scrap-inner">
            <div className="tape" data-reveal>
              <h2 className="section-h" id="inviteHeading">
                លិខិតអញ្ជើញមង្គលការ
              </h2>
              <p className="invite-text">
                យើងខ្ញុំមានកិត្តិយសយ៉ាងក្រៃលែង សូមគោរពអញ្ជើញ លោក លោកស្រី
                អ្នកនាងកញ្ញា និងបងប្អូនញាតិមិត្តជាទីគោរពទាំងអស់
                មេត្តាអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស
                និងជាសាក្សីក្នុងពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំទាំងពីរ។
              </p>
              <p className="invite-text invite-highlight">
                <span>កូនកំលោះ សំរិទ្ធ រតនា</span>
                <span className="kh-and">និង</span>
                <span>កូនក្រមុំ រាជ្យ ពៅរដ្ឋា</span>
              </p>
              <div className="event-date-frame">
                <Image
                  className="invitation-divider"
                  src="/assets/invitation-divider.png"
                  width={1736}
                  height={216}
                  alt=""
                  aria-hidden="true"
                  unoptimized
                />
                <div className="event-date">
                  <div className="number">25</div>
                  <div className="meta">
                    <strong>February 2027</strong>
                    <br />
                    ថ្ងៃព្រហស្បតិ៍ ទី២៥ ខែកុម្ភៈ ឆ្នាំ២០២៧
                    <br />
                    ដោយសេចក្តីសោមនស្សរីករាយ
                  </div>
                </div>
              </div>
              <h3 className="location-title">ទីតាំងប្រារព្ធពិធីមង្គលការ</h3>
              {venueMapEmbedUrl ? (
                <iframe
                  className="venue-map"
                  src={venueMapEmbedUrl}
                  title="ផែនទីទីតាំងពិធីមង្គលការ"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : null}
              <div className="buttons">
                <a
                  className="btn"
                  id="mapLink"
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  បើក Google Maps <span aria-hidden="true">↗</span>
                </a>
                <button
                  className="btn secondary"
                  id="calendarButton"
                  type="button"
                >
                  បន្ថែមទៅប្រតិទិន
                </button>
              </div>
            </div>
          </div>
        </section>
        <div className="paper-edge reverse" aria-hidden="true" />

        <section className="blessing" aria-labelledby="blessingHeading">
          <Image
            className="side-photo left"
            src={photoUrl}
            width={820}
            height={1050}
            alt="Placeholder illustration for a couple photo"
            loading="lazy"
            unoptimized
          />
          <Image
            className="side-photo right"
            src={photoUrl}
            width={820}
            height={1050}
            alt="Placeholder illustration for a couple photo"
            loading="lazy"
            unoptimized
          />
          <div className="title-wrap wrap" data-reveal>
            <p className="section-label">Made with love</p>
            <h2 id="blessingHeading">វត្តមានរបស់លោកអ្នកជាពរជ័យ</h2>
            <div className="fine-line" aria-hidden="true">
              ❧
            </div>
            <p className="message">
              វត្តមានដ៏ថ្លៃថ្លារបស់{" "}
              <b>លោក លោកស្រី អ្នកនាងកញ្ញា និងញាតិមិត្តជាទីគោរព</b>{" "}
              គឺជាកិត្តិយសដ៏ឧត្តុង្គឧត្តម និងជាពរជ័យដ៏ប្រពៃសម្រាប់យើងខ្ញុំទាំងពីរ
              និងក្រុមគ្រួសារ។
              <br />
              យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅអស់ពីដួងចិត្ត។
            </p>
            <Image
              className="rose-deco"
              src="/assets/flower.svg"
              width="180"
              height="180"
              alt=""
              aria-hidden="true"
              unoptimized
            />
          </div>
        </section>

        <section className="gift-section" id="gifts" aria-labelledby="giftHeading">
          <div className="gift-card" data-reveal>
            <p className="section-label">A gift from the heart</p>
            <h2 className="section-h" id="giftHeading">
              ចំណងដៃអាពាហ៍ពិពាហ៍
            </h2>
            <p className="gift-intro">
              សារជូនពរដ៏កក់ក្តៅរបស់អ្នក គឺជាចំណងដៃដ៏មានតម្លៃសម្រាប់យើង។
            </p>
            <figure className="gift-qr">
              <Image
                src="/IMG_0292.JPG"
                alt="ABA Bank KHQR gift payment card for Ratana Samrith"
                width={1730}
                height={2445}
                sizes="(max-width: 600px) 85vw, 360px"
              />
              <figcaption>សូមស្កេន ABA KHQR ដើម្បីផ្ញើចំណងដៃ</figcaption>
            </figure>
            <form className="blessing-form" id="blessingForm">
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="blessingWebsite">Website</label>
                <input
                  id="blessingWebsite"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <label htmlFor="blessingName">ឈ្មោះរបស់អ្នក</label>
              <input
                id="blessingName"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="បញ្ចូលឈ្មោះរបស់អ្នក (មិនចាំបាច់)"
              />
              <label htmlFor="blessingMessage">សារជូនពរ</label>
              <textarea
                id="blessingMessage"
                name="message"
                rows={4}
                maxLength={500}
                required
                placeholder="សរសេរសារជូនពររបស់អ្នកនៅទីនេះ..."
              />
              <button className="btn" type="submit">
                ផ្ញើសារជូនពរ
              </button>
            </form>
          </div>
        </section>

        {/* Keep the sample schedule hidden until confirmed ceremony times are available. */}
        <section
          hidden
          className="schedule"
          id="program"
          aria-labelledby="programHeading"
        >
          <div className="wrap" data-reveal>
            <p className="section-label">Wedding celebration</p>
            <h2 className="section-h" id="programHeading">
              កម្មវិធីអាពាហ៍ពិពាហ៍
            </h2>
            <p className="schedule-intro">
              សូមអញ្ជើញចូលរួមអបអរសាទរថ្ងៃដ៏ពិសេស
              និងចែករំលែកស្នាមញញឹមជាមួយយើងខ្ញុំ។
            </p>
            <div className="program">
              <div className="program-card">
                <div className="program-icon" aria-hidden="true">❀</div>
                <h3>ពិធីសិរីមង្គល</h3>
                <p>Wedding blessings</p>
              </div>
              <div className="program-card">
                <div className="program-icon" aria-hidden="true">♧</div>
                <h3>ទទួលភ្ញៀវកិត្តិយស</h3>
                <p>Guest reception</p>
              </div>
              <div className="program-card">
                <div className="program-icon" aria-hidden="true">♡</div>
                <h3>ជួបជុំអបអរសាទរ</h3>
                <p>Celebrate together</p>
              </div>
            </div>
            <p className="schedule-note">
              * ផ្នែកកម្មវិធីនេះជាគំរូ។ សូមកែប្រែលំដាប់កម្មវិធី
              និងបន្ថែមម៉ោងពិតប្រាកដមុនផ្សព្វផ្សាយ។
            </p>
          </div>
        </section>

        <section
          className="gallery wrap"
          id="gallery"
          aria-labelledby="galleryHeading"
        >
          <div data-reveal>
            <p className="section-label">Our precious memories</p>
            <h2 className="section-h" id="galleryHeading">
              អនុស្សាវរីយ៍របស់យើង
            </h2>
            <p className="gallery-intro">
              A little collection of moments leading to forever.
            </p>
          </div>
          <div className="gallery-grid" data-reveal>
            {galleryPhotos.map((photo, index) => (
              <button
                type="button"
                className="photo-button"
                data-photo={photoUrl}
                data-caption={photo.caption}
                aria-label={`View wedding photo placeholder ${index + 1}`}
                key={photo.caption}
              >
                <Image
                  src={photoUrl}
                  width="820"
                  height="1050"
                  alt={photo.alt}
                  loading="lazy"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </section>

        <section
          className="countdown"
          id="countdown"
          aria-labelledby="countdownHeading"
        >
          <div className="wrap" data-reveal>
            <p className="section-label">Counting down to forever</p>
            <h2 className="section-h" id="countdownHeading">
              រាប់ថយក្រោយដល់ថ្ងៃមង្គលការ
            </h2>
            <div className="count-grid" role="timer" aria-live="off">
              <div className="count-item">
                <strong id="days">--</strong><span>ថ្ងៃ</span>
              </div>
              <div className="count-item">
                <strong id="hours">--</strong><span>ម៉ោង</span>
              </div>
              <div className="count-item">
                <strong id="minutes">--</strong><span>នាទី</span>
              </div>
              <div className="count-item">
                <strong id="seconds">--</strong><span>វិនាទី</span>
              </div>
            </div>
            <p className="countdown-status" id="countdownStatus" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="section-label">With all our love</p>
        <p className="names-mini khmer-names-mini">
          <span className="full-name">សំរិទ្ធ រតនា</span>
          <span className="amp">&amp;</span>
          <span className="full-name">រាជ្យ ពៅរដ្ឋា</span>
        </p>
        <h2 className="thanks-heading">សេចក្តីថ្លែងអំណរគុណ</h2>
        <div className="thanks-copy">
          <p className="thanks-paragraph">
            យើងខ្ញុំទាំងពីរនាក់ សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។
          </p>
          <p className="thanks-paragraph">
            យើងខ្ញុំសូមចងចាំនូវទឹកចិត្តដ៏ថ្លៃថ្លា ការជូនពរ និងចំណងដៃដ៏មានអត្ថន័យរបស់លោកអ្នកទាំងអស់គ្នា។
          </p>
          <p className="thanks-paragraph">
            សូមគោរពជូនពរលោកអ្នក និងក្រុមគ្រួសារ ជួបប្រទះតែសេចក្តីសុខ សុភមង្គល សុខភាពល្អ និងជោគជ័យគ្រប់ភារកិច្ច។
          </p>
          <p className="thanks-signoff">
            <strong>សូមថ្លែងអំណរគុណដោយសេចក្តីគោរព និងក្តីស្រឡាញ់រាប់អានដ៏ស្មោះស្ម័គ្រ។</strong>
            <span className="heart" aria-hidden="true">♥</span>
          </p>
        </div>
        <div className="footer-actions">
          <button type="button" id="shareButton" className="btn">
            ចែករំលែកលិខិតអញ្ជើញ
          </button>
          <a className="btn secondary" href="#top">
            ត្រឡប់ទៅខាងលើ ↑
          </a>
        </div>
        <small>25 FEBRUARY 2027 · MADE WITH LOVE</small>
      </footer>

      <nav className="bottom-nav" aria-label="Wedding website navigation">
        <a href="#top">
          <Image className="nav-icon" src="/assets/icons/home.svg" width={24} height={24} alt="" aria-hidden="true" unoptimized />
          <span>ដើម</span>
        </a>
        <a href="#invitation">
          <Image className="nav-icon" src="/assets/icons/invitation.svg" width={24} height={24} alt="" aria-hidden="true" unoptimized />
          <span>លិខិត</span>
        </a>
        <a href="#gallery">
          <Image className="nav-icon" src="/assets/icons/gallery.svg" width={24} height={24} alt="" aria-hidden="true" unoptimized />
          <span>រូបថត</span>
        </a>
        <a
          className="nav-gold"
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image className="nav-icon" src="/assets/icons/location.svg" width={24} height={24} alt="" aria-hidden="true" unoptimized />
          <span>ទីតាំង</span>
        </a>
      </nav>

      <div
        className="lightbox"
        id="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="មើលរូបថត"
        hidden
      >
        <button id="closeLightbox" type="button" aria-label="បិទរូបថត">
          ×
        </button>
        <div>
          <Image
            id="lightboxImage"
            src={photoUrl}
            width="820"
            height="1050"
            alt="Wedding photo"
            unoptimized
          />
          <p id="lightboxCaption" />
        </div>
      </div>
      <div className="toast" id="toast" role="status" aria-live="polite" hidden />
      <WeddingInteractions />
    </>
  );
}
