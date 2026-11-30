import { reasons, steps } from "../data/business";
import { Icon } from "./Icon";

export function WhyUs() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">למה אנחנו</p>
          <h2>מה מקבלים כשעובדים איתנו</h2>
        </div>
        <div className="why">
          {reasons.map((r) => (
            <div key={r.title}>
              <Icon name={r.icon} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
        <ol className="steps" aria-label="איך מתחילים">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step-no">שלב {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
