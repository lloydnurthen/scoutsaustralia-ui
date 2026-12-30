export interface SegmentedOption {
  /** A short id, matched against `current`: "upcoming". */
  key: string;
  /** One or two words: "Upcoming", "Past". */
  label: string;
  /** Each option is a page, so each is a link. */
  href: string;
}

export interface SegmentedSwitchProps {
  /** What the options switch between, read out with the nav: "Events to show". */
  label: string;
  /** Two to four options. */
  options: SegmentedOption[];
  /** The key of the view you're on. */
  current: string;
  /** Can't be used right now. The options stay in place as plain words. */
  disabled?: boolean;
}

/**
 * Two to four views of the same list, such as Upcoming and Past. Each option
 * is a link to its own page, so it works with no page scripts and the view
 * can be shared or bookmarked. It goes under the page heading, above any
 * filters. Downloads and other actions stay out of it.
 *
 * ```html
 * <nav class="sa-segmented" aria-label="Events to show">
 *   <ul>
 *     <li><a href="?view=upcoming" aria-current="page">Upcoming</a></li>
 *     <li><a href="?view=past">Past</a></li>
 *   </ul>
 * </nav>
 * ```
 */
export function SegmentedSwitch({ label, options, current, disabled = false }: SegmentedSwitchProps) {
  return (
    <nav className={disabled ? "sa-segmented sa-segmented--disabled" : "sa-segmented"} aria-label={label}>
      <ul style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((option) => (
          <li key={option.key}>
            <a href={disabled ? undefined : option.href} aria-disabled={disabled || undefined} role={disabled ? "link" : undefined} aria-current={option.key === current ? "page" : undefined}>
              {option.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
