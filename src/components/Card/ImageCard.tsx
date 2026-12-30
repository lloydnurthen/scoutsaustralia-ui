import { useId } from "react";
import type { ChangeEventHandler, ComponentType, ReactNode } from "react";
import { IconPhoto } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";
import { Skeleton } from "../Skeleton/Skeleton";

export interface ImageCardProps {
  /** Its name, on one line: "Sunset ridge walk". */
  title: string;
  /** Up to three images, the main one first. With none, a picture icon shows. They're decoration, so they aren't read out. */
  images?: string[];
  /** How many images there are, when it's more than three. */
  imageCount?: number;
  /** One line of facts: "2h", "4 ideas". */
  facts?: ReactNode;
  factsIcon?: ComponentType<IconProps>;
  /** Makes the whole card a link. */
  href?: string;
  /** One IconButton in the corner with variant "over", such as Favourite. */
  action?: ReactNode;
  /** Makes the card a tick box, for choosing one or more. */
  choice?: { name: string; value: string; checked?: boolean; defaultChecked?: boolean; onChange?: ChangeEventHandler<HTMLInputElement> };
  /** h2 for cards on a page, h3 for cards in a section. Defaults to 3. */
  level?: 2 | 3;
}

const isImage = (url: string) => /^(https|blob):/i.test(url) || !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url);

/**
 * A card led by a picture, for things people pick by how they look. The
 * image is 16:9 and runs to the edges, with a name and one line of facts
 * under it. Put them in a CardGrid with four columns.
 */
export function ImageCard({ title, images = [], imageCount, facts, factsIcon: Icon, href, action, choice, level = 3 }: ImageCardProps) {
  const id = useId();
  const H = level === 2 ? "h2" : "h3";
  const safe = images.filter(isImage);
  const extra = (imageCount ?? safe.length) - 2;
  return (
    <div className={href ? "sa-image-card sa-image-card--link" : "sa-image-card"}>
      <div className="sa-image-card__image">
        {safe.length === 0 ? (
          <span className="sa-image-card__none">
            <IconPhoto size={32} />
          </span>
        ) : safe.length === 1 ? (
          <img src={safe[0]} alt="" loading="lazy" />
        ) : (
          <div className="sa-image-card__split">
            <img src={safe[0]} alt="" loading="lazy" />
            <img src={safe[1]} alt="" loading="lazy" />
            {extra > 0 ? (
              <span className="sa-image-card__more" aria-hidden="true">
                +{extra}
              </span>
            ) : null}
          </div>
        )}
      </div>
      {choice ? (
        <span className="sa-image-card__corner">
          <input type="checkbox" className="sa-image-card__tick" id={id} name={choice.name} value={choice.value} checked={choice.checked} defaultChecked={choice.defaultChecked} onChange={choice.onChange} />
        </span>
      ) : action ? (
        <span className="sa-image-card__corner">{action}</span>
      ) : null}
      <div className="sa-image-card__words">
        <H className="sa-image-card__name">{choice ? <label htmlFor={id}>{title}</label> : href ? <a href={safeHref(href)}>{title}</a> : title}</H>
        {facts ? (
          <p className="sa-image-card__facts">
            {Icon ? <Icon size={16} /> : null}
            {facts}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** The shape of an ImageCard while it loads. Put it inside Loading, which says so. */
export function ImageCardSkeleton() {
  return (
    <div className="sa-image-card" aria-hidden="true">
      <div className="sa-image-card__image">
        <Skeleton shape="block" height="100%" />
      </div>
      <div className="sa-image-card__words">
        <Skeleton width="70%" />
        <Skeleton width="40%" />
      </div>
    </div>
  );
}
