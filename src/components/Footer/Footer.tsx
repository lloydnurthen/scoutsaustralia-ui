import type { ReactNode } from "react";
import { safeHref } from "../../hooks/safeUrl";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  /** The app's own links: "Privacy", "Contact us", "Accessibility". */
  links?: FooterLink[];
  /** One line about the app, such as what it is and how it looks after people's information. */
  note?: ReactNode;
  /** Whose app it is. Defaults to "Scouts Australia"; a Branch app says its Branch. */
  name?: string;
  /** Where the name goes, such as the organisation's website. Plain words when left out. */
  nameHref?: string;
  /** A Branch logo in place of the name. It must suit a light and a dark page. */
  logoSrc?: string;
}

/** The two lines every Scout app ends with. */
export const ACKNOWLEDGEMENT =
  "Scouts Australia acknowledges the Traditional Custodians of the lands we meet, camp and travel on, and pays respect to Elders past and present.";
export const CHILD_SAFE = "Scouts Australia is a child safe organisation. Membership enquiries 1800 SCOUTS (1800 726 887).";

/**
 * The quiet footer at the end of every page, on the page's own ground with
 * one line above it: whose app it is and the app's links in a row, a line
 * about the app, then the Acknowledgement of Country and the child safe
 * line. Plain links, no scripts. Hidden when printing. Put sa-has-phonetabs
 * on the body so PhoneTabs never covers it.
 *
 * ```html
 * <footer class="sa-footer">
 *   <div class="sa-footer__inner">
 *     <div class="sa-footer__row">
 *       <span class="sa-footer__name">Scouts Australia</span>
 *       <ul class="sa-footer__links"><li><a href="/privacy">Privacy</a></li></ul>
 *     </div>
 *     <div class="sa-footer__words"><p class="sa-footer__small">...</p></div>
 *   </div>
 * </footer>
 * ```
 */
export function Footer({ links = [], note, name = "Scouts Australia", nameHref, logoSrc }: FooterProps) {
  const mark = logoSrc ? <img className="sa-footer__logo" src={logoSrc} alt={name} /> : name;
  return (
    <footer className="sa-footer">
      <div className="sa-footer__inner">
        <div className="sa-footer__row">
          {nameHref ? (
            <a className="sa-footer__name" href={safeHref(nameHref)}>
              {mark}
            </a>
          ) : (
            <span className="sa-footer__name">{mark}</span>
          )}
          {links.length ? (
            <ul className="sa-footer__links">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={safeHref(link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="sa-footer__words">
          {note ? <p className="sa-footer__note">{note}</p> : null}
          <p className="sa-footer__small">{ACKNOWLEDGEMENT}</p>
          <p className="sa-footer__small">{CHILD_SAFE}</p>
        </div>
      </div>
    </footer>
  );
}
