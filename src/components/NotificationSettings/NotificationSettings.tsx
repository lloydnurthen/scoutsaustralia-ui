import { useId } from "react";
import type { MouseEventHandler, ReactNode } from "react";
import { IconPhone } from "../../icons/icons";
import { Notice } from "../Notice/Notice";
import { Select } from "../Select/Select";
import { Tag } from "../Tag/Tag";
import { safeAction, safeHref } from "../../hooks/safeUrl";

export interface NotificationTopic {
  /** Sent with the form: push=approvals, email=approvals. */
  key: string;
  /** What you'll hear about, in sentence case: "Appointments waiting for you". */
  label: string;
  /** One line on when it's sent: "When someone in your team asks for an appointment". */
  hint?: string;
  push?: boolean;
  email?: boolean;
  /** Always sent by email, such as safety notices. The box is ticked and can't be changed. */
  emailAlways?: boolean;
}

/** Where push notifications stand on the phone or computer you're using. */
export type PushState = "on" | "off" | "blocked" | "needs-home-screen" | "unsupported";

export interface NotificationSettingsProps {
  /** The app's name: "National Directory". */
  appName: string;
  /** Where Save settings posts the form. */
  action: string;
  topics: NotificationTopic[];
  /**
   * Push on this device. The page's script reads it from the browser; with no
   * script, leave it out and the section isn't shown.
   */
  pushState?: PushState;
  /** Called by Turn on when push is off. It should ask the browser for permission. */
  onTurnOnPush?: MouseEventHandler<HTMLButtonElement>;
  /** Where the iPhone note links to: the home screen steps. */
  homeScreenHref?: string;
  /** Send one summary a day instead of each as it happens. */
  summary?: "each" | "daily";
  /** The time the daily summary is sent, as 24-hour "07:00". */
  summaryTime?: string;
  /** Devices that get push notifications. Each has its own Remove form. */
  devices?: NotificationDevice[];
  /** Where Remove posts, with the device's id as device. */
  removeDeviceAction?: string;
  /** Extra hidden fields for the form, such as a CSRF token. */
  hiddenFields?: ReactNode;
}

export interface NotificationDevice {
  id: string;
  /** What the browser calls it: "iPhone, Safari". */
  name: string;
  /** When it was last used: "Last used today". */
  detail?: string;
  /** The device you're using now. */
  thisDevice?: boolean;
}

const times = Array.from({ length: 24 }, (_, h) => {
  const value = `${String(h).padStart(2, "0")}:00`;
  const label = `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? "am" : "pm"}`;
  return { value, label };
});

/**
 * The notification settings page, behind the photo: push on this phone, what
 * to tell you about (Push and Email for each topic), when (as it happens or a
 * daily summary) and the devices that get push notifications.
 *
 * Everything is a plain form, so it works with no page scripts. The one part
 * that needs a script is turning push on, because only the browser can ask
 * for permission; pass `pushState` and `onTurnOnPush` from the page's script.
 *
 * On iPhone, push works only once the app is on the home screen. Show
 * `needs-home-screen` there, linking to the HomeScreenCard steps. Android and
 * computers don't need this.
 *
 * ```html
 * <form class="sa-notify" method="post" action="/settings/notifications">
 *   <section class="sa-notify__section" aria-labelledby="n-topics">
 *     <h2 id="n-topics">What to tell you about</h2>
 *     <fieldset class="sa-notify__topic">
 *       <legend>Appointments waiting for you</legend>
 *       <p class="sa-notify__hint" id="t1-hint">When someone in your team asks for an appointment</p>
 *       <div class="sa-notify__channels">
 *         <label class="sa-notify__channel"><input className="sa-choice__input" type="checkbox" name="push" value="approvals" aria-describedby="t1-hint"><span>Push</span></label>
 *         <label class="sa-notify__channel"><input class="sa-choice__input" type="checkbox" name="email" value="approvals" aria-describedby="t1-hint"><span>Email</span></label>
 *       </div>
 *     </fieldset>
 *   </section>
 *   <button class="sa-button sa-button--primary">Save settings</button>
 * </form>
 * ```
 */
export function NotificationSettings({
  appName,
  action,
  topics,
  pushState,
  onTurnOnPush,
  homeScreenHref,
  summary = "each",
  summaryTime = "07:00",
  devices,
  removeDeviceAction,
  hiddenFields,
}: NotificationSettingsProps) {
  const base = `sa-notify-${useId().replace(/:/g, "")}`;
  return (
    <div className="sa-notify">
      {pushState ? <PushStatus appName={appName} state={pushState} onTurnOn={onTurnOnPush} homeScreenHref={homeScreenHref} /> : null}
      <form className="sa-notify__form" method="post" action={safeAction(action)}>
        {hiddenFields}
        <section className="sa-notify__section" aria-labelledby={`${base}-topics`}>
          <h2 className="sa-notify__heading" id={`${base}-topics`}>
            What to tell you about
          </h2>
          <p className="sa-notify__intro">Push notifications show on your phone or computer. Emails go to the address on your profile.</p>
          <div className="sa-notify__topics">
            {topics.map((t) => {
              const hintId = t.hint || t.emailAlways ? `${base}-${t.key}-hint` : undefined;
              return (
                <fieldset key={t.key} className="sa-notify__topic" aria-describedby={hintId}>
                  <legend className="sa-notify__label">{t.label}</legend>
                  {hintId ? (
                    <p className="sa-notify__hint" id={hintId}>
                      {t.hint}
                      {t.hint && t.emailAlways ? <br /> : null}
                      {t.emailAlways ? <strong className="sa-notify__always">Always sent by email.</strong> : null}
                    </p>
                  ) : null}
                  <div className="sa-notify__channels">
                    <label className="sa-notify__channel">
                      <input className="sa-choice__input" type="checkbox" name="push" value={t.key} defaultChecked={t.push} />
                      <span>Push</span>
                    </label>
                    <label className="sa-notify__channel">
                      <input
                        className="sa-choice__input"
                        type="checkbox"
                        name="email"
                        value={t.key}
                        defaultChecked={t.emailAlways || t.email}
                        disabled={t.emailAlways}
                      />
                      <span>Email</span>
                    </label>
                  </div>
                </fieldset>
              );
            })}
          </div>
        </section>
        <section className="sa-notify__section" aria-labelledby={`${base}-when`}>
          <h2 className="sa-notify__heading" id={`${base}-when`}>
            When to send them
          </h2>
          <fieldset className="sa-choices">
            <legend className="sa-visually-hidden">When to send them</legend>
            <div className="sa-choices__list">
              <label className="sa-choice">
                <input className="sa-choice__input" type="radio" name="summary" value="each" defaultChecked={summary === "each"} />
                <span className="sa-choice__text">
                  <span className="sa-choice__label">As they happen</span>
                </span>
              </label>
              <label className="sa-choice">
                <input className="sa-choice__input" type="radio" name="summary" value="daily" defaultChecked={summary === "daily"} />
                <span className="sa-choice__text">
                  <span className="sa-choice__label">One summary a day</span>
                  <span className="sa-choice__hint">Urgent ones, such as safety notices, still come straight away.</span>
                </span>
              </label>
            </div>
          </fieldset>
          <Select
            label="Time for the daily summary"
            name="summaryTime"
            options={times}
            placeholder={null}
            defaultValue={summaryTime}
          />
        </section>
        <div className="sa-notify__save">
          <button type="submit" className="sa-button sa-button--primary">
            Save settings
          </button>
        </div>
      </form>
      {devices && devices.length > 0 ? <DeviceList devices={devices} action={removeDeviceAction} hiddenFields={hiddenFields} /> : null}
    </div>
  );
}

export interface PushStatusProps {
  appName: string;
  state: PushState;
  onTurnOn?: MouseEventHandler<HTMLButtonElement>;
  homeScreenHref?: string;
}

/** Where push notifications stand on this device, and what to do next. */
export function PushStatus({ appName, state, onTurnOn, homeScreenHref }: PushStatusProps) {
  if (state === "on") {
    return <Notice tone="success" title="Notifications are on for this device" />;
  }
  if (state === "off") {
    return (
      <Notice tone="info" title="Notifications are off for this device">
        <p>Turn them on to hear about things as they happen, even when {appName} is closed.</p>
        {onTurnOn ? (
          <p>
            <button type="button" className="sa-button sa-button--primary" onClick={onTurnOn}>
              Turn on notifications
            </button>
          </p>
        ) : null}
      </Notice>
    );
  }
  if (state === "blocked") {
    return (
      <Notice tone="warning" title="Notifications are blocked for this device">
        <p>
          You said no when your browser asked. To turn them on, open your browser&apos;s settings for this site and allow notifications.
        </p>
      </Notice>
    );
  }
  if (state === "needs-home-screen") {
    return (
      <Notice tone="info" title={`Put ${appName} on your home screen first`}>
        <p>
          On iPhone and iPad, notifications only work once {appName} is on your home screen and you open it from there.
          {homeScreenHref ? (
            <>
              {" "}
              <a href={safeHref(homeScreenHref)}>Show me how</a>
            </>
          ) : null}
        </p>
      </Notice>
    );
  }
  return (
    <Notice tone="info" title="This browser can't show notifications">
      <p>You&apos;ll still get emails for the topics you tick below.</p>
    </Notice>
  );
}

export interface DeviceListProps {
  devices: NotificationDevice[];
  /** Where Remove posts, with the device's id as device. */
  action?: string;
  hiddenFields?: ReactNode;
}

/** The phones and computers that get push notifications, each with Remove. */
export function DeviceList({ devices, action, hiddenFields }: DeviceListProps) {
  const id = `sa-devices-${useId().replace(/:/g, "")}`;
  return (
    <section className="sa-notify__section" aria-labelledby={id}>
      <h2 className="sa-notify__heading" id={id}>
        Devices that get push notifications
      </h2>
      <ul className="sa-devices">
        {devices.map((d) => (
          <li key={d.id} className="sa-devices__item">
            <IconPhone className="sa-devices__icon" size={44} />
            <span className="sa-devices__text">
              <span className="sa-devices__name">
                {d.name} {d.thisDevice ? <Tag tone="info">This device</Tag> : null}
              </span>
              {d.detail ? <span className="sa-devices__detail">{d.detail}</span> : null}
            </span>
            {action ? (
              <form method="post" action={safeAction(action)} className="sa-devices__remove">
                {hiddenFields}
                <input type="hidden" name="device" value={d.id} />
                <button type="submit" className="sa-button sa-button--outline sa-button--small" aria-label={`Remove ${d.name}`}>
                  Remove
                </button>
              </form>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
