import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { IconArrowRight } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Say where it goes, in sentence case: "Packing list", never "click here". */
  children: ReactNode;
  /** Inside a sentence. It gets an underline, so colour isn't the only sign that it's a link. */
  inline?: boolean;
  /** An arrow after the words, for a link to a longer list: "Show all 12 events". */
  arrow?: boolean;
}

/** For going somewhere. Use a Button for doing something. */
export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(function TextLink({ inline, arrow, href, className, children, ...rest }, ref) {
  return (
    <a ref={ref} href={safeHref(href)} className={["sa-link", inline && "sa-link--inline", arrow && "sa-link--arrow", className].filter(Boolean).join(" ")} {...rest}>
      {children}
      {arrow ? <IconArrowRight size={18} /> : null}
    </a>
  );
});
