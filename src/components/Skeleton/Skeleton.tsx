import type { CSSProperties, ReactNode } from "react";

export interface SkeletonProps {
  /** "text" is one line of text; "block" a box such as a card or picture; "circle" an avatar; "button" a button. */
  shape?: "text" | "block" | "circle" | "button";
  /** Any CSS width. Text lines default to 100%. */
  width?: CSSProperties["width"];
  /** Any CSS height. Defaults by shape. */
  height?: CSSProperties["height"];
}

/** One grey placeholder shape. Hidden from screen readers: wrap shapes in Loading. */
export function Skeleton({ shape = "text", width, height }: SkeletonProps) {
  return <span className={`sa-skeleton sa-skeleton--${shape}`} style={{ width, height }} aria-hidden="true" />;
}

export interface LoadingProps {
  /** What's loading, read out once: "Loading events". */
  label?: string;
  /** The placeholder shapes, laid out like the page they stand in for. */
  children?: ReactNode;
}

/**
 * Grey placeholder shapes while a page or list loads, so the layout doesn't
 * jump when it arrives. Screen readers hear the label once instead of the
 * shapes. The shapes pulse gently, and stay still when reduced motion is on.
 */
export function Loading({ label = "Loading", children }: LoadingProps) {
  return (
    <div className="sa-loading" role="status" aria-busy="true">
      <span className="sa-visually-hidden">{label}</span>
      {children ?? <SkeletonRows />}
    </div>
  );
}

/** A ready-made list of rows: a circle and two lines each, like ResultList. */
export function SkeletonRows({ rows = 3 }: { rows?: number }) {
  return (
    <div className="sa-skeleton-rows" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="sa-skeleton-row">
          <Skeleton shape="circle" />
          <div className="sa-skeleton-row__lines">
            <Skeleton width="60%" />
            <Skeleton width="35%" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** A ready-made card: a heading line, three text lines and a button shape. */
export function SkeletonCard() {
  return (
    <div className="sa-skeleton-card" aria-hidden="true">
      <Skeleton width="45%" height="1.5rem" />
      <Skeleton />
      <Skeleton />
      <Skeleton width="70%" />
      <Skeleton shape="button" />
    </div>
  );
}
