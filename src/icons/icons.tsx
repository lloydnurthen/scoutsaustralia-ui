import type { ReactNode, SVGProps } from "react";
import { createElement } from "react";
import CheckmarkCircle02Icon from "@hugeicons/core-free-icons/CheckmarkCircle02Icon";
import AlertCircleIcon from "@hugeicons/core-free-icons/AlertCircleIcon";
import Alert02Icon from "@hugeicons/core-free-icons/Alert02Icon";
import InformationCircleIcon from "@hugeicons/core-free-icons/InformationCircleIcon";
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import UserGroupIcon from "@hugeicons/core-free-icons/UserGroupIcon";
import File01Icon from "@hugeicons/core-free-icons/File01Icon";
import WifiDisconnected01Icon from "@hugeicons/core-free-icons/WifiDisconnected01Icon";
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon";
import Calendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon";
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon";
import ArrowDown01Icon from "@hugeicons/core-free-icons/ArrowDown01Icon";
import Tick02Icon from "@hugeicons/core-free-icons/Tick02Icon";
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import Upload01Icon from "@hugeicons/core-free-icons/Upload01Icon";
import UserIcon from "@hugeicons/core-free-icons/UserIcon";
import HelpCircleIcon from "@hugeicons/core-free-icons/HelpCircleIcon";
import SlidersHorizontalIcon from "@hugeicons/core-free-icons/SlidersHorizontalIcon";
import MoreHorizontalIcon from "@hugeicons/core-free-icons/MoreHorizontalIcon";
import Download04Icon from "@hugeicons/core-free-icons/Download04Icon";
import AddSquareIcon from "@hugeicons/core-free-icons/AddSquareIcon";
import MoreVerticalIcon from "@hugeicons/core-free-icons/MoreVerticalIcon";
import Notification01Icon from "@hugeicons/core-free-icons/Notification01Icon";
import SmartPhone01Icon from "@hugeicons/core-free-icons/SmartPhone01Icon";
import Delete02Icon from "@hugeicons/core-free-icons/Delete02Icon";
import Clock01Icon from "@hugeicons/core-free-icons/Clock01Icon";
import GridViewIcon from "@hugeicons/core-free-icons/GridViewIcon";

/**
 * Line icons from the Hugeicons free set (MIT licence), chosen by Lloyd on
 * 14 December 2026. Drawn as inline SVG at 1.5px strokes with round ends, in
 * the colour of the text beside them (currentColor). No icon font and no
 * emoji. Only the icons below are bundled, so apps don't need Hugeicons.
 *
 * They are decorative by default (aria-hidden), because the words next to
 * them carry the meaning. Pass `title` when an icon stands on its own.
 */
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Width and height in pixels. Defaults to 24. */
  size?: number;
  /** Text for screen readers when the icon has no words beside it. */
  title?: string;
}

/** Hugeicons' own format: a list of [tag, attributes] pairs. */
type IconData = readonly (readonly [string, { readonly [key: string]: string | number }])[];

const STROKE = 1.5;

/** Draws Hugeicons data with our stroke width, so every icon matches. */
function draw(data: IconData): ReactNode {
  return data.map(([tag, { key, strokeWidth: _w, ...attrs }], i) =>
    createElement(tag, { key: key ?? i, ...attrs, ...(attrs.stroke ? { strokeWidth: STROKE } : null) }),
  );
}

function makeIcon(displayName: string, paths: ReactNode) {
  function Icon({ size = 24, title, ...rest }: IconProps) {
    const labelled = Boolean(title);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden={labelled ? undefined : true}
        role={labelled ? "img" : undefined}
        {...rest}
      >
        {labelled ? <title>{title}</title> : null}
        {paths}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

/** A tick in a circle: something worked. */
export const IconSuccess = makeIcon("IconSuccess", draw(CheckmarkCircle02Icon));

/** An exclamation mark in a circle: something needs fixing. */
export const IconError = makeIcon("IconError", draw(AlertCircleIcon));

/** An exclamation mark in a triangle: something to watch out for. */
export const IconWarning = makeIcon("IconWarning", draw(Alert02Icon));

/** A letter i in a circle: neutral help. */
export const IconInfo = makeIcon("IconInfo", draw(InformationCircleIcon));

/**
 * Our own spinning ring (not from Hugeicons) for a button that is busy. It turns only when the person
 * hasn't asked for reduced motion; the words beside it ("Saving") always say
 * what is happening.
 */
export const IconSpinner = makeIcon(
  "IconSpinner",
  <>
    <circle cx="12" cy="12" r="9" opacity="0.35" />
    <path d="M21 12a9 9 0 0 0-9-9" />
  </>,
);

/** A magnifying glass: search. */
export const IconSearch = makeIcon("IconSearch", draw(Search01Icon));

/** Two people: a team or a list of members. */
export const IconPeople = makeIcon("IconPeople", draw(UserGroupIcon));

/** A page with a folded corner and a line: a document or a list with nothing in it. */
export const IconDocument = makeIcon("IconDocument", draw(File01Icon));

/** A cloud with a line through it: no connection. */
export const IconOffline = makeIcon("IconOffline", draw(WifiDisconnected01Icon));

/** A chevron pointing right: this row opens something. */
export const IconChevronRight = makeIcon("IconChevronRight", draw(ArrowRight01Icon));

/** A calendar page: pick a date. */
export const IconCalendar = makeIcon("IconCalendar", draw(Calendar03Icon));

/** A chevron pointing left. */
export const IconChevronLeft = makeIcon("IconChevronLeft", draw(ArrowLeft01Icon));

/** A chevron pointing down: something opens below. */
export const IconChevronDown = makeIcon("IconChevronDown", draw(ArrowDown01Icon));

/** A tick. */
export const IconTick = makeIcon("IconTick", draw(Tick02Icon));

/** A cross: close or remove. */
export const IconClose = makeIcon("IconClose", draw(Cancel01Icon));

/** A page with an arrow up: upload a file. */
export const IconUpload = makeIcon("IconUpload", draw(Upload01Icon));

/** A person: a profile. */
export const IconUser = makeIcon("IconUser", draw(UserIcon));

/** A question mark in a circle: help. */
export const IconHelp = makeIcon("IconHelp", draw(HelpCircleIcon));

/** Three sliders: settings or Manage. */
export const IconSliders = makeIcon("IconSliders", draw(SlidersHorizontalIcon));

/** Three dots in a row: more actions. */
export const IconMore = makeIcon("IconMore", draw(MoreHorizontalIcon));

/** An arrow down into a tray: download a file. */
export const IconDownload = makeIcon("IconDownload", draw(Download04Icon));

/** A box with an arrow out of the top: Share on iPhone and iPad. Drawn to match Apple's Share button, so the steps point at what people see. */
export const IconShareApple = makeIcon(
  "IconShareApple",
  <>
    <path d="M12 3v12" />
    <path d="M8 7l4-4 4 4" />
    <path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" />
  </>,
);

/** A plus in a rounded square: Add to Home Screen. */
export const IconAddSquare = makeIcon("IconAddSquare", draw(AddSquareIcon));

/** Three dots stacked: the browser menu on Android. */
export const IconMoreVertical = makeIcon("IconMoreVertical", draw(MoreVerticalIcon));

/** A bell: notifications. */
export const IconBell = makeIcon("IconBell", draw(Notification01Icon));

/** A phone: a device. */
export const IconPhone = makeIcon("IconPhone", draw(SmartPhone01Icon));

/** A bin: remove. */
export const IconDelete = makeIcon("IconDelete", draw(Delete02Icon));

/** A clock face: a time. */
export const IconClock = makeIcon("IconClock", draw(Clock01Icon));

/** Four squares: the app switcher button that lists other Scout Apps. */
export const IconApps = makeIcon("IconApps", draw(GridViewIcon));
