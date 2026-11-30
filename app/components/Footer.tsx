import { business, links } from "../data/business";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>המידע באתר הוא כללי ואינו מהווה ייעוץ מס אישי.</span>
        </div>
      </footer>
      <a className="wa-float" href={links.whatsapp()} target="_blank" rel="noopener" aria-label="שליחת הודעה בוואטסאפ">
        <Icon name="whatsapp" />
      </a>
    </>
  );
}
