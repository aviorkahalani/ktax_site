import { business } from "../data/business";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">ייעוץ מס אישי לשכירים ולעצמאים · {business.address.city}</p>
          <h1>
            העסק שלך,
            <br />
            <span className="accent">בידיים הכי מקצועיות.</span>
          </h1>
          <p className="lede">
            מהדוח השנתי ועד החזר המס שלא ידעת שמגיע לך. אנחנו מטפלים בכל מה שבין הכסף שלך
            לרשות המסים, בשפה ברורה ובלי הפתעות.
          </p>
          <div className="cta">
            <a className="btn btn-accent" href="#contact">בדיקת זכאות להחזר מס</a>
            <a className="btn btn-ghost" href="#services">השירותים שלנו</a>
          </div>
          <dl className="facts">
            {business.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="forms" aria-hidden="true">
          <div className="sheet"><span className="no">טופס 106</span><h3>ריכוז שכר שנתי</h3></div>
          <div className="sheet"><span className="no">טופס 1301</span><h3>דוח שנתי ליחיד</h3></div>
          <div className="sheet">
            <span className="no">טופס 135</span>
            <h3>בקשה להחזר מס</h3>
            <div className="rows">
              <div className="row"><span>נקודות זיכוי</span><span>נבדק</span></div>
              <div className="row"><span>תרומות (סעיף 46)</span><span>נבדק</span></div>
              <div className="row"><span>הפקדות לפנסיה וביטוח</span><span>נבדק</span></div>
              <div className="row"><span>שנות מס פתוחות</span><span>עד 6 שנים</span></div>
            </div>
            <span className="stamp">הוגש</span>
          </div>
        </div>
      </div>
    </section>
  );
}
