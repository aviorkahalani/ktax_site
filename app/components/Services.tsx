import { services } from "../data/business";
import { Icon } from "./Icon";

export function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">שירותים</p>
          <h2>מה אנחנו עושים בשבילך</h2>
          <p className="lede">
            שירות מלא בתחום המס והחשבונאות, לשכירים ולעצמאים. מגיעים עם שאלה, יוצאים עם תשובה.
          </p>
        </div>
        <div className="services">
          {services.map((s) => (
            <article className="svc" key={s.id}>
              <Icon name={s.icon} className="svc-ic" />
              <span className="tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
