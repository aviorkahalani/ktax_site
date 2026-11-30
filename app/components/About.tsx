import { business, fullAddress, links } from "../data/business";

export function About() {
  return (
    <section className="about sec" id="about">
      <div className="wrap about-grid">
        <div className="body">
          <p className="eyebrow">אודות</p>
          <h2>משרד משפחתי, יחס אישי</h2>
          <p>
            {business.name} מלווה כבר יותר מ-25 שנה שכירים ועצמאים בכל מה שקשור למס.
            היום אנחנו מטפלים ביותר מ-400 לקוחות פעילים, וכל אחד מהם יודע בדיוק מי מטפל בתיק שלו.
          </p>
          <p>
            אנחנו מאמינים שכל אחד זכאי להבין את המס שלו ולשלם בדיוק את מה שצריך, לא שקל יותר.
            לכן אנחנו מסבירים, בודקים לעומק ולא משאירים שאלות פתוחות.
          </p>
        </div>
        <aside className="card-office" aria-label="פרטי המשרד">
          <div className="office-row">
            <span>כתובת</span>
            <b>{fullAddress}</b>
            <small>{business.address.detail}</small>
          </div>
          <div className="office-row">
            <span>שעות פעילות</span>
            <b>{business.hours.days}: <span className="ltr">{business.hours.time}</span></b>
          </div>
          <div className="office-links">
            <a href={links.waze} target="_blank" rel="noopener">ניווט ב-Waze</a>
            <a href={links.maps} target="_blank" rel="noopener">Google Maps</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
