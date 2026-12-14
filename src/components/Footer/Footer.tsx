import type { ReactNode } from "react";
import logo from "../../brand/sa-vertical-full-colour-reversed.png";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  /** The app's own links: "Privacy", "Contact us", "Accessibility". */
  links?: FooterLink[];
  /** One line about the app, such as what it is and how it looks after people's information. */
  note?: ReactNode;
  /** Swap the logo for a Branch logo. Defaults to the official national logo. */
  logoSrc?: string;
}

/** The two lines every Scout app ends with. */
export const ACKNOWLEDGEMENT =
  "Scouts Australia acknowledges the Traditional Custodians of the lands we meet, camp and travel on, and pays respect to Elders past and present.";
export const CHILD_SAFE = "Scouts Australia is a child safe organisation. Membership enquiries 1800 SCOUTS (1800 726 887).";

/**
 * The navy footer at the end of every page: the stacked Scouts Australia
 * logo, the app's links and a line about it, then the Acknowledgement of
 * Country and the child safe line. Plain links, no scripts. Hidden when
 * printing. Put sa-has-phonetabs on the body so PhoneTabs never covers it.
 */
export function Footer({ links = [], note, logoSrc = logo }: FooterProps) {
  return (
    <footer className="sa-footer">
      <div className="sa-footer__inner">
        <img className="sa-footer__logo" src={logoSrc} alt="Scouts Australia" width={96} height={117} />
        <div className="sa-footer__text">
          {links.length ? (
            <ul className="sa-footer__links">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          ) : null}
          {note ? <p className="sa-footer__note">{note}</p> : null}
          <p className="sa-footer__small">{ACKNOWLEDGEMENT}</p>
          <p className="sa-footer__small">{CHILD_SAFE}</p>
        </div>
      </div>
    </footer>
  );
}
