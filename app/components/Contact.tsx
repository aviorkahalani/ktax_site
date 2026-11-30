import { useState } from "react";
import { business, fullAddress, links, services } from "../data/business";
import { Icon } from "./Icon";
import { Select } from "./Select";

const topics = [...services.filter((s) => s.id !== "more").map((s) => s.title), "אחר"];

export function Contact() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const msg = String(data.get("msg") ?? "").trim();
    setSent(false);
    if (!name) return setError("נא למלא שם מלא.");
    if (phone.replace(/\D/g, "").length < 9) return setError("נא למלא מספר טלפון תקין (לפחות 9 ספרות).");
    setError(null);
    const text = `שלום, אני ${name} (${phone}).\nנושא: ${topic}${msg ? `\n${msg}` : ""}`;
    window.open(links.whatsapp(text), "_blank", "noopener");
    setSent(true);
  }

  return (
    <section className="contact sec" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <p className="eyebrow">צור קשר</p>
          <h2>בואו נדבר</h2>
          <p className="lede">שיחת היכרות ראשונה ללא התחייבות. נחזור אליך תוך יום עבודה.</p>
          <div className="ways">
            <a className="way way-wa" href={links.whatsapp()} target="_blank" rel="noopener">
              <Icon name="whatsapp" />
              <span><small>וואטסאפ</small><b className="ltr">{business.whatsapp.display}</b></span>
            </a>
            <a className="way" href={links.tel}>
              <Icon name="phone" />
              <span><small>טלפון</small><b className="ltr">{business.whatsapp.display}</b></span>
            </a>
            <a className="way" href={links.mail}>
              <Icon name="mail" />
              <span><small>אימייל</small><b className="ltr">{business.email}</b></span>
            </a>
            <a className="way" href={links.waze} target="_blank" rel="noopener">
              <Icon name="pin" />
              <span><small>כתובת המשרד</small><b>{fullAddress}</b> · {business.address.detail}</span>
            </a>
          </div>
          <p className="hours">שעות פעילות · {business.hours.days}: <span className="ltr">{business.hours.time}</span></p>
        </div>

        <form className="lead-form" onSubmit={onSubmit} noValidate>
          <h3>השאירו פרטים ונחזור אליכם</h3>
          <div className="two">
            <div className="field">
              <label htmlFor="f-name">שם מלא</label>
              <input id="f-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-phone">טלפון</label>
              <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-topic">במה אפשר לעזור?</label>
            <Select id="f-topic" name="topic" options={topics} defaultValue={topics[1]} />
          </div>
          <div className="field">
            <label htmlFor="f-msg">פרטים נוספים (לא חובה)</label>
            <textarea id="f-msg" name="msg" />
          </div>
          {error && <p className="err" role="alert">{error}</p>}
          <button className="btn btn-wa" type="submit">
            <Icon name="whatsapp" /> שליחה בוואטסאפ
          </button>
          <p className="note">הטופס מכין הודעה מוכנה ופותח אותה בוואטסאפ.</p>
          {sent && (
            <p className="sent" role="status">
              ההודעה נפתחה בוואטסאפ. כדי שתגיע אלינו צריך ללחוץ שם על שליחה.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
