import type { ReactNode } from "react";
import { IconChevronLeft, IconChevronRight } from "../../icons/icons";
import { IconButton } from "../IconButton/IconButton";

export interface FeatureBannerProps {
  /** In sentence case: "Nights under the stars". */
  title: ReactNode;
  /** One short line. */
  text?: ReactNode;
  /** A photo with a quiet left side, as the words sit over it. It's decoration, so it isn't read out. */
  photoSrc: string;
  /** One primary Button or ButtonLink. */
  action?: ReactNode;
  /** When there are several: which one this is, and how to reach the others. Use addresses on pages with no scripts. */
  steps?: {
    number: number;
    of: number;
    previousHref?: string;
    nextHref?: string;
    onPrevious?: () => void;
    onNext?: () => void;
  };
}

const isPhoto = (url: string) => /^https:\/\//i.test(url) || !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url);

/**
 * One thing worth noticing at the top of a page, over a photo. Use one to a
 * page. It never moves by itself: with several, people step through them.
 */
export function FeatureBanner({ title, text, photoSrc, action, steps }: FeatureBannerProps) {
  return (
    <section className="sa-banner">
      {isPhoto(photoSrc) ? <img className="sa-banner__photo" src={photoSrc} alt="" /> : null}
      <div className="sa-banner__words">
        <h2 className="sa-banner__title">{title}</h2>
        {text ? <p className="sa-banner__text">{text}</p> : null}
        {action}
      </div>
      {steps ? (
        <div className="sa-banner__steps">
          <IconButton label="Previous" icon={IconChevronLeft} variant="text" href={steps.previousHref} onClick={steps.onPrevious} />
          <span role="status">
            {steps.number} of {steps.of}
          </span>
          <IconButton label="Next" icon={IconChevronRight} variant="text" href={steps.nextHref} onClick={steps.onNext} />
        </div>
      ) : null}
    </section>
  );
}
