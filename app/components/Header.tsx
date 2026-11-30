import { business, links } from "../data/business";
import { Icon } from "./Icon";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#top">
          <b>{business.name}</b>
          <small>{business.tagline}</small>
        </a>
        <a className="btn btn-wa btn-sm" href={links.whatsapp()} target="_blank" rel="noopener">
          <Icon name="whatsapp" />
          <span className="hide-xs">דברו איתנו</span>
        </a>
      </div>
    </header>
  );
}
