export type Section = "joeys" | "cubs" | "scouts" | "venturers" | "rovers";

export interface SectionBadgeProps {
  section: Section;
  /** Use the short name ("Cubs") where space is tight. The full name ("Cub Scouts") is the default. */
  short?: boolean;
}

const names: Record<Section, [full: string, short: string]> = {
  joeys: ["Joey Scouts", "Joeys"],
  cubs: ["Cub Scouts", "Cubs"],
  scouts: ["Scouts", "Scouts"],
  venturers: ["Venturer Scouts", "Venturers"],
  rovers: ["Rover Scouts", "Rovers"],
};

/**
 * A Section's name on its official colour from the Scouts Australia Brand
 * Guidelines. The words always say the Section, so the colour is never the
 * only signal.
 *
 * ```html
 * <span class="sa-section sa-section--cubs">Cub Scouts</span>
 * ```
 */
export function SectionBadge({ section, short = false }: SectionBadgeProps) {
  const [full, brief] = names[section];
  return <span className={`sa-section sa-section--${section}`}>{short ? brief : full}</span>;
}

/** The full Section name, such as "Venturer Scouts". */
export const sectionName = (section: Section) => names[section][0];

/** Finds the Section for a key ("cubs") or a full or short name ("Cub Scouts", "Cubs"). */
export function toSection(value: string): Section | undefined {
  const v = value.trim().toLowerCase();
  return (Object.keys(names) as Section[]).find(
    (key) => key === v || names[key][0].toLowerCase() === v || names[key][1].toLowerCase() === v,
  );
}
