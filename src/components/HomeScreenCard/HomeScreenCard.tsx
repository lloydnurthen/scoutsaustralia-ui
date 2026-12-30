import { useEffect, useId, useState } from "react";
import { IconAddSquare, IconMoreVertical, IconPhone, IconShareApple } from "../../icons/icons";
import { safeAction } from "../../hooks/safeUrl";

export interface HomeScreenCardProps {
  /** The app's name: "Campfire". */
  appName: string;
  /** The app's home screen icon, at least 96px square. Decorative. */
  iconSrc?: string;
  /**
   * Not now posts a form here, so the server can remember it (a cookie) and
   * stop showing the card, with no page scripts. Leave out to hide Not now.
   */
  dismissAction?: string;
  /** With React, called instead of posting the form when Not now is pressed. */
  onDismiss?: () => void;
  /** Add the line about notifications on iPhone, for apps that send push notifications. */
  mentionsNotifications?: boolean;
  /** Starts with the steps showing. For stories. */
  defaultOpen?: boolean;
  /** Which steps to show. Defaults to both with no scripts, and the person's own phone with React. */
  platform?: "ios" | "android" | "both";
  /**
   * Show the card on computers too. Off by default: the card is for phones,
   * and computers hide it from 768px. Docs pages turn it on so it can be seen.
   */
  alsoOnComputers?: boolean;
}

/** Chrome's install prompt, which only Android and computers fire. */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * A card that suggests putting the app on the home screen, where it opens
 * full screen like an app. Show it on phones, near the top of the home page.
 *
 * Show me how opens the steps (a details disclosure, so it works with no
 * page scripts): Share then Add to Home Screen on iPhone; the menu then Add
 * to Home Screen or Install app on Android. The card hides itself when the
 * app is already opened from the home screen, and on computers.
 *
 * With React it shows only the person's own phone's steps, and on Android,
 * when Chrome allows it, Show me how becomes a one-tap Install app button.
 *
 * ```html
 * <section class="sa-homescreen" aria-labelledby="hs-title">
 *   <div class="sa-homescreen__head">
 *     <img class="sa-homescreen__icon" src="/icon-192.png" alt="">
 *     <div><h2 id="hs-title" class="sa-homescreen__title">Put Campfire on your home screen</h2>
 *     <p class="sa-homescreen__lead">Opens full screen, like an app.</p></div>
 *   </div>
 *   <details class="sa-homescreen__how">
 *     <summary class="sa-button sa-button--primary">Show me how</summary>
 *     <div class="sa-homescreen__steps">...</div>
 *   </details>
 *   <form method="post" action="/home-screen/not-now"><button class="sa-button sa-button--secondary">Not now</button></form>
 * </section>
 * ```
 */
export function HomeScreenCard({
  appName,
  iconSrc,
  dismissAction,
  onDismiss,
  mentionsNotifications,
  defaultOpen,
  platform: forced,
  alsoOnComputers,
}: HomeScreenCardProps) {
  const [platform, setPlatform] = useState<"ios" | "android" | "both">(forced ?? "both");
  const [install, setInstall] = useState<InstallPromptEvent | null>(null);
  const [hidden, setHidden] = useState(false);
  const titleId = `sa-hs-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (forced) return;
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) setPlatform("ios");
    else if (/Android/.test(ua)) setPlatform("android");
  }, [forced]);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstall(e as InstallPromptEvent);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (hidden) return null;
  const showIos = platform !== "android";
  const showAndroid = platform !== "ios";

  return (
    <section className={alsoOnComputers ? "sa-homescreen sa-homescreen--everywhere" : "sa-homescreen"} aria-labelledby={titleId}>
      <div className="sa-homescreen__head">
        {iconSrc ? <img className="sa-homescreen__icon" src={iconSrc} alt="" width={44} height={44} /> : (
          <span className="sa-homescreen__icon">
            <IconPhone size={20} />
          </span>
        )}
        <div>
          <h2 id={titleId} className="sa-homescreen__title">
            Put {appName} on your home screen
          </h2>
          <p className="sa-homescreen__lead">Opens full screen, like an app.</p>
        </div>
      </div>
      {mentionsNotifications ? (
        <p className="sa-homescreen__note">On iPhone, notifications only work once {appName} is on your home screen and you open it from there.</p>
      ) : null}
      {install ? (
        <div className="sa-homescreen__actions">
          {dismissAction || onDismiss ? <NotNow action={dismissAction} onDismiss={onDismiss} onHide={() => setHidden(true)} /> : null}
          <button
            type="button"
            className="sa-button sa-button--primary"
            onClick={async () => {
              await install.prompt();
              const { outcome } = await install.userChoice;
              if (outcome === "accepted") setHidden(true);
              setInstall(null);
            }}
          >
            Install app
          </button>
        </div>
      ) : (
        <div className="sa-homescreen__actions">
        <details className="sa-homescreen__how" open={defaultOpen || undefined}>
          <summary className="sa-button sa-button--primary">Show me how</summary>
          <div className="sa-homescreen__steps">
            {showIos ? (
              <div>
                {showAndroid ? <h3 className="sa-homescreen__platform">On iPhone or iPad</h3> : null}
                <ol>
                  <li>
                    Tap <IconShareApple className="sa-homescreen__glyph" size={20} /> <strong>Share</strong>. It&apos;s at the bottom in Safari,
                    and beside the address in Chrome and Edge.
                  </li>
                  <li>
                    Tap <IconAddSquare className="sa-homescreen__glyph" size={20} /> <strong>Add to Home Screen</strong>. Scroll down if you
                    don&apos;t see it.
                  </li>
                  <li>
                    Tap <strong>Add</strong>. {appName} now opens from its icon, full screen.
                  </li>
                </ol>
              </div>
            ) : null}
            {showAndroid ? (
              <div>
                {showIos ? <h3 className="sa-homescreen__platform">On Android</h3> : null}
                <ol>
                  <li>
                    Tap <IconMoreVertical className="sa-homescreen__glyph" size={20} /> <strong>the menu</strong> at the top right of Chrome.
                  </li>
                  <li>
                    Tap <strong>Add to home screen</strong> or <strong>Install app</strong>.
                  </li>
                  <li>
                    Tap <strong>Install</strong>. {appName} now opens from its icon, full screen.
                  </li>
                </ol>
              </div>
            ) : null}
          </div>
        </details>
          {dismissAction || onDismiss ? <NotNow action={dismissAction} onDismiss={onDismiss} onHide={() => setHidden(true)} /> : null}
        </div>
      )}
    </section>
  );
}

function NotNow({ action, onDismiss, onHide }: { action?: string; onDismiss?: () => void; onHide: () => void }) {
  if (onDismiss) {
    return (
      <button
        type="button"
        className="sa-button sa-button--secondary"
        onClick={() => {
          onDismiss();
          onHide();
        }}
      >
        Not now
      </button>
    );
  }
  return (
    <form method="post" action={safeAction(action)}>
      <button type="submit" className="sa-button sa-button--secondary">
        Not now
      </button>
    </form>
  );
}
