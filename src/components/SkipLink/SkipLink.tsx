export interface SkipLinkProps {
  /** The id of the page's main content. Defaults to "main". */
  mainId?: string;
}

/**
 * The first stop for anyone using a keyboard. It appears when it has focus
 * and jumps past the navigation. TopBar already has one, so use this only on
 * a page with no TopBar.
 */
export function SkipLink({ mainId = "main" }: SkipLinkProps) {
  return (
    <a className="sa-skip-link" href={`#${mainId}`}>
      Skip to main content
    </a>
  );
}
